// Les Heaumes : 22 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ coup-jambes.js
'use strict'
const coupJambes={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof coupTete==='object'&&coupTete.coupe&&typeof empoigne==='object'&&empoigne.outils){
 const Z=coupJambes,F=fatal,A=apparat,{etape,secousse,clameur}=A.outils,{repere,ici,vers,tourne,cote9,etatDe}=empoigne.outils,{coupe,tourner,suite,chair:chairM,jet,sillon}=coupTete,v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4(),m2=new T.Matrix4(),haut=V(0,1,0),un=V(1,1,1)
 const T9={tombe:1.12,sol:1.42,bas:1.80,leve:3.05,prend:4.05,tient:4.45,essaie:4.75,lache:5.70,bascule:6.20,dos:6.98,foule:7.30,grue:7.75,epaule:8.75,rend:99,fin:10.5}
 Z.T=T9
 const style=Z.style={nom:'jambes',lent:true,pres:1.62,son:'jambes',coup:3.42,T:{...T9},
  convient:(p,q)=>Z.on&&bot&&fatal.libre()&&gore&&saignee.on&&p.armed&&blades.has(p.weapon)&&p.geste==='fauche'&&q.chair&&q.outfit!=='mannequin'&&!q.light&&!p.light&&!q.tronc10&&!q.sanstete11&&!q.jambes33&&!(q.corps?.perdu.has('jambeG')&&q.corps.perdu.has('jambeD')),
  allure:S=>{const u=S.u;return u<.34?.13:u<T9.tombe?.42:1}}
 style.debut=S=>{Object.assign(T9,S.style.T);const p=S.p;S.sens=S.sens31=p.cote<0?-1:1;S.cam=S.q.gaucher?1:-1}
 const RJ=.122,JAMBE={cle:'jambe33',R:RJ,os:[0,-.012,.052,.25],arteres:[[.045,.062,.014],[-.05,.058,.011]],paquets:9},peauJ=tourner(suite([RJ*1.003,.001],[RJ*1.04,-.10],8),0,0)
 const tranche=(p,par)=>{const g=new T.Group(),d9=new T.Mesh(coupe(p.skinMat.color.getHex(),JAMBE),chairM),c=new T.Mesh(peauJ,p.skinMat);d9.castShadow=c.castShadow=true;d9.receiveShadow=true;g.add(d9,c);par.add(g);return g}
 const nues=new Map(),jambeNue=(p,g)=>{const c=p.skinMat.color.getHex(),cle=(g?'-':'')+c;let q=nues.get(cle);if(!q){const M=(y,s,rz)=>new T.Matrix4().compose(V(0,y,0),new T.Quaternion().setFromEuler(new T.Euler(0,0,rz)),V(1,s,1));q=saignee.souder([[chair('mollet',0,g),M(0,.34,PI)],[chair('pied',0,g),M(-.19,1,0)]],c,(x,y,z)=>{const a=atan2(x,z),h=.13-.03*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4));return clamp((y-h)/.012)*.9});if(nues.size>12)nues.clear();nues.set(cle,q)}const m=new T.Mesh(q,saignee.matiereChair);m.castShadow=m.receiveShadow=true;return m}
 const bouts=z=>z==='jambeG'?['shinL','footL']:['shinR','footR']
 const couper=Z.couper=p=>{if(p.jambes33)return p.jambes33;p.root.updateMatrixWorld(true);const J=p.jambes33={B:[null,null],M:[new T.Matrix4(),new T.Matrix4()]}
  for(const i of [0,1]){const l=p.legs[i],z=i?'jambeD':'jambeG';if(p.corps.perdu.has(z))continue;const fer=p.outfit==='armure'&&!l.nu&&p.corps.fer[z]>0,pied=l.foot.getWorldPosition(V()),genou=l.b.knee.getWorldPosition(V()),base=V(pied.x,level(pied.x,pied.z),pied.z),b=J.B[i]={fer,z,base,genou,pied}
   if(fer){b.S=l.b.shin.matrixWorld.clone();b.P=l.foot.matrixWorld.clone();b.haut=tranche(p,world);b.bas=tranche(p,l.leg);v1.copy(genou).sub(pied).normalize();b.H=new T.Matrix4().compose(v2.copy(genou).addScaledVector(v1,-.050),q1.setFromUnitVectors(haut,v1),un);b.haut.matrixAutoUpdate=false}
   else{p.corps.perdu.add(z);dressLimb(p,z);const g=b.g=new T.Group();g.add(jambeNue(p,i===0));{const h=tranche(p,g);h.position.y=.212;h.scale.set(.90,1,.90)}g.matrixAutoUpdate=false;world.add(g);b.G=new T.Matrix4().compose(v1.copy(base).setY(base.y+.30),q1.setFromEuler(e9.set(0,p.h+(i?-.10:.10),0,'YXZ')),un);b.H=b.G.clone().multiply(m1.makeTranslation(0,.212,0))}}
  return J}
 const recoudre=Z.recoudre=p=>{const J=p.jambes33;if(!J)return;for(const b of J.B)if(b){b.coule?.g.dispose();b.haut?.removeFromParent();b.bas?.removeFromParent();b.g?.removeFromParent();b.forme?.dispose();if(b.libre&&b.S&&p.corps.fer[b.z]>0&&p.outfit==='armure')for(const n of bouts(b.z))setJoint(p,n,identity)}p.jambes33=null;for(const l of p.legs){l.px=null;l.swing=null}}
 const deplacer=(b,M,dx,dy,dz,q)=>{M.makeTranslation(b.base.x+dx,b.base.y+dy,b.base.z+dz).multiply(m1.makeRotationFromQuaternion(q)).multiply(m1.makeTranslation(-b.base.x,-b.base.y,-b.base.z))}
 {const j0=jamber13;jamber13=(p,l,hanche,genou,pied,pli)=>{j0(p,l,hanche,genou,pied,pli);const J=p.jambes33;if(!J)return;const i=p.legs.indexOf(l),b=J.B[i];if(!b)return
  if(!b.fer)return;if(l.nu&&!l.perdu){p.corps.perdu.add(b.z);dressLimb(p,b.z);b.bas.visible=b.haut.visible=false;b.fer=false;return}
  v1.copy(pied).sub(hanche).normalize();v2.copy(hanche).addScaledVector(v1,.34);v3.copy(v2).addScaledVector(v1,.34);frame3(l.b.thigh,hanche,v2,pli);frame3(l.b.knee,hanche,v3,pli,.5,true);l.b.knee.position.copy(v2);l.knee.position.copy(v2);b.bas.position.copy(v2).addScaledVector(v1,.108);b.bas.quaternion.setFromUnitVectors(haut,v4.copy(v1))
  if(b.libre)return;l.leg.updateWorldMatrix(true,false);m2.copy(l.leg.matrixWorld).invert();const M=J.M[i];m1.multiplyMatrices(m2,M).multiply(b.S).decompose(l.b.shin.position,l.b.shin.quaternion,l.b.shin.scale);m1.multiplyMatrices(m2,M).multiply(b.P).decompose(l.foot.position,l.foot.quaternion,l.foot.scale)}}
 const chausser=J=>{for(const i of [0,1]){const b=J.B[i];if(!b||b.libre)continue;if(b.haut){b.haut.matrix.multiplyMatrices(J.M[i],b.H);b.haut.matrixWorldNeedsUpdate=true}if(b.g){b.g.matrix.multiplyMatrices(J.M[i],b.G);b.g.matrixWorldNeedsUpdate=true}}}
 const chemin=(P9,I9,al,k)=>{const L=[[sin(al)*RJ*.95,.013,-cos(al)*RJ*.95]];let rate=0;for(let j=0;j<12&&rate<4;j++){const y=.050-.021*j,c=al+.10*sin(j*.7+k*2.1),dx=-sin(c),dz=cos(c),ox=-dx*.6,oz=-dz*.6;let t9=9;for(let i=0;i<I9.length;i+=3){const a=I9[i]*3,b=I9[i+1]*3,e=I9[i+2]*3,ya=P9[a+1]-y,yb=P9[b+1]-y,ye=P9[e+1]-y;if(ya>0&&yb>0&&ye>0||ya<0&&yb<0&&ye<0)continue
   let x0,z0,x1,z1,n=0;for(const [u9,v9,p9,q9] of [[ya,yb,a,b],[yb,ye,b,e],[ye,ya,e,a]]){if(u9>0===v9>0)continue;const w=u9/(u9-v9),x=mix(P9[p9],P9[q9],w),z=mix(P9[p9+2],P9[q9+2],w);if(n++){x1=x;z1=z}else{x0=x;z0=z}}if(n<2)continue
   const ex=x1-x0,ez=z1-z0,det=dx*-ez+dz*ex;if(abs(det)<1e-9)continue;const wx=x0-ox,wz=z0-oz,t=(wx*-ez+wz*ex)/det,s9=(dx*wz-dz*wx)/det;if(t>0&&s9>=-.01&&s9<=1.01&&t<t9)t9=t}
   if(t9>.56){if(L.length>1)rate++;continue}const r=.6-t9+.0035;if(L.length===1)L.push([-dx*(r-.006),y+.012,-dz*(r-.006)]);L.push([-dx*r,y,-dz*r])}return L}
 const NC=5,RC9=13,couler=(p,b,u)=>{const C=b.coule??=(()=>{const g=new T.BufferGeometry(),n=NC*(RC9+1)*3,I=[];for(let k=0;k<NC;k++)for(let i=0;i<RC9;i++)for(let c=0;c<2;c++){const o=(k*(RC9+1)+i)*3+c;I.push(o,o+3,o+1,o+1,o+3,o+4)}
   g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*3).fill(.577),3));const c=new Float32Array(n*3);for(let i=0;i<n;i++){const v=i%3===1?1:.30;c[i*3]=.27*v;c[i*3+1]=.003*v;c[i*3+2]=.007*v}g.setAttribute('color',new T.BufferAttribute(c,3));g.setAttribute('luit',new T.BufferAttribute(new Float32Array(n).fill(.95),1));g.setIndex(I);g.boundingSphere=new T.Sphere(V(),.5)
   const m=new T.Mesh(g,chairM);m.name='coulures33';b.haut.add(m);const q=pieceOf(p.suit,[bouts(b.z)[0]]).g,A9=q.attributes.position,P9=new Float32Array(A9.count*3),W=m2.copy(b.H).invert().multiply(b.S);for(let i=0;i<A9.count;i++){v1.fromBufferAttribute(A9,i).applyMatrix4(W);v1.toArray(P9,i*3)}
   const I0=q.index?.array||Array.from({length:A9.count},(_,i)=>i),I9=[];for(let i=0;i<I0.length;i+=3){const y=[0,1,2].map(j=>P9[I0[i+j]*3+1]);if(max(...y)>-.24&&min(...y)<.08)I9.push(I0[i],I0[i+1],I0[i+2])}
   return {m,g,P9,I9,L:[],r:dice(b.z==='jambeG'?31:87)}})()
  if(C.L.length<NC){const k=C.L.length,L=chemin(C.P9,C.I9,PI+(k-2)*.62+C.r(-.16,.16),k);C.L.push({L,d:.10+C.r(0,1.1)+.35*k%1,long:C.r(.45,1),w:C.r(.0062,.0098)});if(C.L.length===NC)C.P9=C.I9=null;return}
  if(C.fini)return;const P=C.g.attributes.position.array,N=C.g.attributes.normal.array;C.fini=u>6
  for(const [k,{L,d,long,w}] of C.L.entries()){const n=L.length-1,bout=n*long*(1-Math.exp(-max(0,u-d)*.95));for(let i=0;i<=RC9;i++){const f=i/RC9,q=min(n-1e-4,bout*f),j=q|0,h=q-j,A=L[j],B=L[min(n,j+1)]||A,x=mix(A[0],B[0],h),y=mix(A[1],B[1],h),z=mix(A[2],B[2],h),r=hypot(x,z)||1,nx=x/r,nz=z/r,go=clamp((f-.74)/.18),l=(bout<.02||n<2?0:1)*(f===1?.15:1)*w*mix(.45,1,clamp(f/.12))*mix(1.15,.60,clamp(f/.7))*(1+.9*go*go),e=(.0030+.0042*go)*(l>0?1:0),o=(k*(RC9+1)+i)*9
    for(let c=0;c<3;c++){const s=c-1,t9=o+c*3;P[t9]=x+nz*s*l+nx*(c===1?e:0);P[t9+1]=y;P[t9+2]=z-nx*s*l+nz*(c===1?e:0);const px=nx*.45+nz*s*.9,pz=nz*.45-nx*s*.9,py=c===1?.25:.1,m=hypot(px,py,pz);N[t9]=(c===1?nx:px/m);N[t9+1]=c===1?.12:py/m;N[t9+2]=(c===1?nz:pz/m)}}}
  C.g.attributes.position.needsUpdate=C.g.attributes.normal.needsUpdate=true}
 const poserBottes=Z.poserBottes=p=>{const J=p.jambes33;if(!J)return;p.root.updateMatrixWorld(true);for(const i of [0,1]){const b=J.B[i];if(!b||b.libre)continue;const M=J.M[i],g=new T.Group(),enfant=(o,W)=>{o.removeFromParent();o.matrixAutoUpdate=true;W.decompose(o.position,o.quaternion,o.scale);g.add(o);return o}
  v1.set(b.base.x,b.base.y+.29,b.base.z);m2.copy(M).multiply(m1.makeTranslation(v1.x,v1.y,v1.z));m2.decompose(v2,q1,v3);const pos=v2.clone(),quat=q1.clone(),inv=new T.Matrix4().compose(pos,quat,un).invert(),W=o=>new T.Matrix4().multiplyMatrices(inv,M).multiply(o);let half=[.17,.30,.24]
  if(b.g)enfant(b.g,W(b.G))
  else{if(!b.fer)continue;const [ns,np]=bouts(b.z),L=[[ns,W(b.S)],[np,W(b.P)]],X=[];for(const [n,m] of L){const q=pieceOf(p.suit,[n]),A9=q.g.attributes.position;for(let k=0;k<A9.count;k++){v1.fromBufferAttribute(A9,k).applyMatrix4(m);X.push(v1.x,v1.y,v1.z)}}
   const f=b.forme=new T.BufferGeometry();f.setAttribute('position',new T.Float32BufferAttribute(X,3));const tout=new T.Mesh(f,p.hard);tout.visible=false;g.add(tout)
   for(const [n,m] of L){const x=new T.Mesh(pieceOf(p.suit,[n]).g,p.hard);x.castShadow=x.receiveShadow=true;enfant(x,m);setJoint(p,n,null)}enfant(b.haut,W(b.H))}
  world.add(g);const o=toss(g,half,pos,quat,[0,0,0],{owner:p,kind:'membre',spin:0,quoi:b.g?'membre':'tibia'});o.w.set(0,0,0);b.libre=o;v1.set(0,1,0).applyQuaternion(quat);if(v1.y>.995&&M.elements[13]<.03){o.rest=o.down=true;o.sol=level(pos.x,pos.z)}else{o.v.set(0,-.6,0);o.w.set(.6,0,.4)}}}
 const RECUL=.44
 agonie.poses.jambes33=(p,o,A9,d)=>{
  repere(p,p.h);const D=carrure(p),cp=cos(p.h),sp=sin(p.h),S=F.S?.q===p?F.S:null,e=A9.cam33||-1,J=p.jambes33;let m=A9.mou33
  if(!m){const vu=etatDe(p).vu,loc=v=>{const x=v.x-p.x,z=v.z-p.z;return [cp*x-sp*z,v.y-p.floor,sp*x+cp*z]};m=A9.mou33={b0:loc(vu.b),M:[0,1].map(i=>loc(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),u:0,k:A9.recul33??1}}
  const u=m.u=S?S.u:m.u+d,[bx0,by0,bz0]=m.b0,hS=J&&J.B.some(b=>b&&!b.fer)?.33:.385,k9=m.k,w1=etape(0,.75,u),air=clamp(u/T9.tombe),g1=clamp((u-T9.tombe)/(T9.sol-T9.tombe)),x=u-T9.sol,g2=clamp((u-T9.bascule)/(T9.dos-T9.bascule)),w2=g2*g2*(1.30-.30*g2),y2=u-T9.dos
  const mou=x>0?Math.exp(-x*6.5)*cos(x*19)*.075:0,bat=.022*sin(u*2.4),bas9=etape(T9.bas-.15,T9.bas+.30,u)*(1-etape(T9.leve-.05,T9.leve+.35,u)),leve9=etape(T9.leve,T9.leve+.45,u)*(1-etape(T9.prend-.10,T9.prend+.20,u)),pris9=etape(T9.prend-.05,T9.prend+.35,u)*(1-etape(T9.tient,T9.tient+.45,u)),vois9=etape(T9.essaie-.1,T9.essaie+.3,u)*(1-etape(T9.lache,T9.lache+.3,u))
  let py=u<T9.tombe?by0+.07*sin(PI*.5*min(1,u/.45)):x<0?mix(by0+.07,hS,g1*g1):hS-mou*(1-g2),pz=bz0+RECUL*k9*w1,rx=-.30*etape(.10,.55,u)*(1-g1)-.10*g1*(1-g2)+bat*(1-air)-.10*bas9+.16*leve9-.34*pris9-.02*vois9,rz=.06*sin(u*7.5)*etape(.35,.6,u)*(1-g1)+.03*sin(u*1.7)*(x>0?1:0)*(1-g2),ry=0
  const th=w2*(PI/2-.04),px=bx0-e*hS*sin(th),saut9=g2>=1&&y2<.22?.045*4*(y2/.22)*(1-y2/.22):0;py=mix(py,.50,ease(g2))+saut9;rx=mix(rx,-.06,ease(g2*1.4));rz=mix(rz,e*th,ease(g2*3));ry=.10*e*w2
  ici(o.b,px,py,pz);tourne(o.q,rx,ry,rz);tourne(o.k,mix(rx*.35,-.10,w2),ry,mix(rz*.5,e*th,w2))
  const ou9=-e*.42*leve9;o.h.setFromEuler(e9.set(-.40*etape(.25,.60,u)*(1-g1)-.26*bas9+.34*leve9-.26*pris9-.10*vois9,ou9+.16*sin(u*3.1)*bas9,.10*sin(u*5.2)*etape(T9.lache+.1,T9.bascule,u)*(1-g2)-e*.12*w2))
  const inv=q2.copy(tourne(q1,0,0,0)).invert().multiply(o.q),B1=J?.B[1]||J?.B[0],tenue=m.botte;let reste=min(d,.05);do{const h=min(reste,1/120);reste-=h;for(const i of [0,1]){const s=cote9(i),q=m.M[i],v=m.VM[i],a=v1.set(s*.435,.47,0).applyQuaternion(inv),ax=px+a.x,ay=py+a.y,az=pz+a.z;let but,raide=70,fr=9;const corps=(x,y,z)=>{const c=v2.set(x,y,z).applyQuaternion(inv);return [px+c.x,py+c.y,pz+c.z]}
    if(u<T9.sol){const w=u*12+i*2.4;but=corps(s*(.66+.10*sin(w)),.52+.26*cos(w)*etape(.2,.5,u)+.18*g1,-.10+.20*sin(w*.7));raide=mix(40,95,air)}
    else if(tenue&&u<T9.lache){const c=tenue[i];but=[c[0],c[1],c[2]];raide=150;fr=13}
    else if(u<T9.prend-.10)but=corps(s*mix(.60,.52,bas9),mix(.10,-.04,bas9)+.05*Math.exp(-x*3)*sin(x*16+i),-.30-.06*bas9)
    else if(u<T9.bascule){but=corps(s*.34,.22,-.44);raide=60}
    else if(g2<1){but=corps(s*(.74),.60-.2*g2,-.25+.30*sin(u*9+i*2));raide=70}
    else{const bas=s*e<0;but=bas?[px-e*.02,.11,pz-.52]:[px-e*.10,.16,pz-.60];raide=bas?60:44;v[1]-=9.8*h}
    const f9=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h;v[c]*=f9;q[c]+=v[c]*h}
    let X=q[0]-ax,Y=q[1]-ay,Z9=q[2]-az,l=hypot(X,Y,Z9)||1e-4;const L9=clamp(l,.24,.655);if(L9!==l){const c=L9/l;q[0]=ax+X*c;q[1]=ay+Y*c;q[2]=az+Z9*c}if(q[1]<.11){q[1]=.11;if(v[1]<0)v[1]*=-.2;v[0]*=Math.exp(-h*8);v[2]*=Math.exp(-h*8)}}}while(reste>1e-6)
  for(const i of [0,1]){const s=cote9(i);ici(o.M[i],...m.M[i]);o.C[i].set(s*.95,-.35,.35).applyQuaternion(o.q)}
  for(const i of [0,1]){const s=cote9(i),f=u<T9.tombe?.10*sin(u*13+i*PI)*etape(.3,.5,u):0;v1.set(s*.222,.036,0).applyQuaternion(o.k).add(o.b);v2.set(mix(s*.03,e*1,w2),mix(-1,.02+.05*Math.exp(-max(0,y2)*4)*sin(y2*11+i),w2),mix(f,s*e>0?-.34:-.10,w2)).normalize().applyQuaternion(tourne(q1,0,0,0));o.P[i].copy(v1).addScaledVector(v2,.68);vers(o.G[i],s*.10,0,-1);tourne(o.F[i],0,0,0)}
  if(x>=0)S?.uneFois('moignons',()=>Z.auSol(S));if(g2>=1)S?.uneFois('dos',()=>Z.surLeDos(S))}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'jambes33',i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9,sens31:S.sens,cam33:S.cam,recul33:S.place};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const poudrer=(x,z,n,r,v,s)=>{for(let i=0;i<n;i++){const h=i/n*tau,w=v*(.7+.6*Math.random());F.poudre?.jette(4,x+sin(h)*r,level(x,z)+.07,z+cos(h)*r,sin(h)*w,.2+.6*Math.random(),cos(h)*w,s*(.8+.5*Math.random()),.8+.6*Math.random(),0xdfe4ee,{w:.42,p:.25})}}
 Z.auSol=S=>{const q=S.q;secousse?.(.34);fatal.onde29?.(S,q.x+S.av[0]*RECUL*S.place,q.z+S.av[2]*RECUL*S.place,.45,{fentes:0,balaie:0,portee:4.8,gerbe:false});poudrer(q.x+S.av[0]*RECUL*S.place,q.z+S.av[2]*RECUL*S.place,16,.34,1.0,.22);const M=q.body.matrixWorld;for(const s of [-1,1]){v1.set(s*.222,-.36,0).applyMatrix4(M);m1.makeTranslation(v1.x,S.sol+.06,v1.z);jet(m1,0,1,16,1.5,1.1,1)}const o=F.envoler?.(S);if(o){o.v.set(S.av[0]*2.0-S.dr[0]*S.cam*2.6,4.4,S.av[2]*2.0-S.dr[2]*S.cam*2.6);o.w?.set(S.dr[0]*7,1.2,S.dr[2]*7)}}
 Z.surLeDos=S=>{const q=S.q;secousse?.(.36);poudrer(q.x+S.av[0]*RECUL*S.place+S.dr[0]*S.cam*.9,q.z+S.av[2]*RECUL*S.place+S.dr[2]*S.cam*.9,20,.6,1.1,.24);signal('fatal',{acte:'sol',p:S.p,q})}
 const O9=new T.Quaternion(),bottes=(S,u)=>{const p=S.q,J=p.jambes33;if(!J)return;const m=p.agonie?.mou33,cp=cos(p.h),sp=sin(p.h),i1=J.B[1]?1:0
  for(const i of [0,1]){const b=J.B[i];if(!b)continue;const s=cote9(i),t9=max(0,u-.05),br=.10*Math.exp(-t9*2.6)*sin(t9*13+i*1.3)
   q1.setFromEuler(e9.set(0,p.h,0)).multiply(q2.setFromEuler(e9.set(br*.6,0,br*s))).multiply(O9.setFromEuler(e9.set(0,-p.h,0)))
   if(i!==i1||!m||u<T9.prend+.30){deplacer(b,J.M[i],0,0,0,q1);if(i===i1&&m)m.botte=u>T9.prend-.05?prises(b,p,J.M[i],cp,sp):null;continue}
   const x0=b.base.x-p.x,z0=b.base.z-p.z,bl=[cp*x0-sp*z0,0,sp*x0+cp*z0],k=ease(clamp((u-T9.prend-.30)/.55)),z1=m.b0[2]+RECUL*m.k,tenue=[.02,.80+.012*sin(u*9),z1-.60],sec=.10*sin(u*17)*etape(T9.essaie+.35,T9.essaie+.5,u)*(1-etape(T9.lache-.22,T9.lache-.05,u))
   let lx=mix(bl[0],tenue[0],k),ly=mix(bl[1],tenue[1],k)+.10*sin(PI*k),lz=mix(bl[2],tenue[2],k),ax=.42*k,az=sec,ay=0
   if(u>=T9.lache){const x=u-T9.lache,tc=sqrt(2*tenue[1]/9.8),pose=[bl[0]+.05,0,bl[2]-.10],c=clamp(x/tc);lx=mix(tenue[0],pose[0],c);lz=mix(tenue[2],pose[2],c);ly=x<tc?tenue[1]-4.9*x*x:(y=>y<.20?.055*4*(y/.20)*(1-y/.20):0)(x-tc);const w=max(0,x-tc),r=Math.exp(-w*3.2);ax=mix(.42,0,ease(c))+.20*r*sin(w*11)*(c>=1?1:0);az=.26*r*sin(w*8.5+.6)*(c>=1?1:0);ay=-.42*c;if(c>=1)S.uneFois('botte',()=>{poudrer(b.base.x,b.base.z,8,.14,.6,.14)})}
   const X=p.x+cp*lx+sp*lz,Z9=p.z-sp*lx+cp*lz;q1.setFromEuler(e9.set(0,p.h+ay,0)).multiply(q2.setFromEuler(e9.set(ax,0,az))).multiply(O9.setFromEuler(e9.set(0,-p.h,0)));deplacer(b,J.M[i],X-b.base.x,ly,Z9-b.base.z,q1);m.botte=u<T9.lache?prises(b,p,J.M[i],cp,sp):null}
  chausser(J)}
 const prises=(b,p,M,cp,sp)=>[-1,1].map(s=>{v1.set(b.genou.x,b.base.y+.36,b.genou.z);v1.x+=cp*s*.17;v1.z-=sp*s*.17;v1.applyMatrix4(M);const x=v1.x-p.x,z=v1.z-p.z;return [cp*x-sp*z,v1.y-p.floor,sp*x+cp*z]})
 const vif=typeof sangvif==='object'?sangvif:null,OZ=.30
 const flaque=(L,z1)=>(trait,coulee,v)=>{for(const [x,z] of L){const g=ease(clamp(v/1.0)),r=mix(.03,.15,g);trait(x,z+OZ,x*1.05,z-.05+OZ,r,r*.9,.05);const u=1-Math.pow(1-clamp((v-.25)/1.1),3);if(u>0)coulee(x*1.1,z-.06+OZ,x>0?-.9:-2.25,.34,x>0?.4:-.4,.06,.026,.044,u)}
  const w=v-.35;if(w>0){const g=ease(clamp(w/1.3)),r=mix(.04,.26,g)+.12*ease(clamp((v-1.7)/.9));trait(-.20,z1+OZ,.20,z1+OZ,r,r*.96,.10);for(const [x,z,a,L9,co,w0,w1,rb,re] of [[-.34,.02,2.95,.50,-.4,.10,.038,.062,.0],[.36,.0,.25,.54,.4,.10,.038,.064,.08],[-.24,-.16,-2.2,.40,.4,.09,.034,.056,.16],[.26,-.14,-.95,.42,-.4,.09,.034,.056,.12],[.05,.22,1.35,.36,.4,.09,.034,.054,.20]]){const u=1-Math.pow(1-clamp((w-.12-re)/1.1),3);if(u>0)coulee(x,z1+z+OZ,a,L9+r*.4,co,w0,w1,rb,u)}}}
 const film=A.outils.film([0,{w:0,b:[.64,.26,.02],a:[-.42,.11,-.38],l:[-1.70,-.14],c:{rx:.16,ry:-.78,rz:-.04,bas:.16,tx:.04,ty:.56},s:[-.06,.18,.06,-.28]}],[1,{w:1}],[1.05,{b:[.46,-.14,-.52],a:[-.50,.28,-.10],l:[.12,-.12],c:{rx:.46,ry:.10,rz:.05,bas:.31,tx:-.20},s:[-.12,-.10,.10,.10],v:1}],[1.30,{b:[-.30,-.08,-.46],a:[-.66,.18,.22],l:[1.52,-.05],c:{rx:.46,ry:.62,rz:.03,bas:.34,tx:-.16,ty:-.42},s:[-.16,-.32,.10,.32]}],[2.0,{b:[-.32,.02,-.40],l:[1.70,-.22],c:{rx:.34,ry:.50,bas:.26,tx:-.10,ty:-.30}}],
  [3.3,{b:[.48,.04,-.28],a:[-.52,.04,-.12],l:[-.45,-.62],c:{rx:.05,ry:0,rz:0,bas:.02,ty:.0,tx:.16},s:[-.05,-.08,.05,.08]}],[1+T9.leve+.2,{}],[1+T9.leve+.9,{c:{rx:.10,tx:.26}}],[1+T9.lache,{}],[1+T9.lache+.6,{c:{rx:.02,tx:.10,ty:-.12}}],[1+T9.epaule-.60,{}],[1+T9.epaule-.12,{b:[.54,.66,-.46],l:[-.60,1.15],c:{rx:.02,ry:-.12,bas:.02,ty:-.06,tx:.02}}],[1+T9.epaule+.30,{b:[.50,.42,-.26],a:[-.56,.06,-.10],l:[-.60,2.20],c:{rx:-.05,ry:-.10,bas:0,ty:.10,tx:.06},v:1}],[1+T9.fin+.3,{}])
 const calme=p=>{const e=p.elan9;if(e){e.lx=p.x;e.lz=p.z;e.vx=e.vz=0}}
 style.geste=S=>{const p=S.p,u=S.u;if(p.elan9)p.elan9.t=9;calme(p);calme(S.q);const m=S.geste=A.outils.poser(p,S.style.film||film,u<0?0:1+u)
  if(u<0){const w=etape(.25,1.15,S.t),x=.8*etape(F.T.lache+.16,F.T.lache+F.T.arrive+.20,S.t)**2,o=film[0],n=film[2];m.b=o.b.map((v,i)=>mix(v,n.b[i],x));m.a=o.a.map((v,i)=>mix(v,n.a[i],x));for(const k of ['rx','ry','rz','bas','tx','ty'])m[k]=mix(o.c[k]||0,n.c[k]||0,x)*w;m.w=w;p.point=o.l.map((v,i)=>mix(i?.44:-.337,mix(v,n.l[i],x),w));m.s=w>.4?o.s:null}
  if(S.sens<0&&u<T9.epaule-.7){const k9=1-etape(1.4,2.4,u);for(const k of ['ry','rz','ty'])m[k]*=mix(1,-1,k9);m.b=[mix(m.b[0],u<0?-.22:mix(-.22,.62,etape(.02,.32,u)),k9),m.b[1]+.04*k9,mix(m.b[2],u<0?-.40:m.b[2],k9)];if(p.point)p.point[0]*=mix(1,-1,k9)}
  if(p.gaucher){const a9=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-a9[0],a9[1],a9[2]];for(const k of ['ry','rz','ty'])m[k]*=-1;if(p.point)p.point[0]*=-1}
  p.pose=(A9,B9)=>{A9.lerp(v2.set(...m.a),m.w);B9.lerp(v3.set(...m.b),m.w)}}
 {const c0=fight.corps,K9=['px','py','pz','rx','ry','rz','tx','ty','tz'];fight.corps=(p,d)=>{const o=c0?.(p,d),S=F.S,m=p.mise9;if(!o||!m||p!==S?.p||S.style!==style)return o;const w=etape(.25,1.0,S.t);for(const k of K9)o[k]=mix(o[k]||0,m[k]||0,w);return o}}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),S=F.S;if(!o||p!==S?.p||S.style!==style)return o;const w=1-etape(.25,1.0,S.t);o.pos.multiplyScalar(w);o.rot.set(o.rot.x*w,o.rot.y*w,o.rot.z*w);o.tour*=w;o.sweep*=w;return o}}
 {const an=animate;animate=function(p,d){an(p,d);const S=F.S;if(S&&S.style===style&&p===S.p)p.rig.position.z*=1-etape(.25,1.0,S.t)}}
 style.contact=S=>{const q=S.q,p=S.p;q.h=S.h+PI;q.dir=S.h;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);S.Qx=[q.x,q.z];S.Px=[p.x,p.z];{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2]]}
  S.yg=S.sol+.42;const libre=(l,c)=>{const x=S.Qx[0]+S.av[0]*l+S.dr[0]*c,z=S.Qx[1]+S.av[2]*l+S.dr[2]*c;return hypot(x,z)<radius-.7&&abs(level(x,z)-S.sol)<.10};S.place=1;for(let k=.2;k<=1.01;k+=.1)if(!libre(.95*k,0)||!libre(.44,S.cam*1.7*k)){S.place=max(.25,k-.1);break}S.loin=1;for(let k=.2;k<=1.01;k+=.1)if(!libre(-1.35,-S.cam*1.25*k)){S.loin=max(.35,k-.1);break}
  S.C=[q.x,q.floor+.6,q.z];coupCote.mines?.(q);const e=-S.cam
  S.mimes29=[[0,'quoi31',0,.02,0,.26,.2],[.34,'quoi31',0,-.20,0,.24,.1],[.80,'peur31',0,-.22,.02,.18,.9],[T9.sol,'serre31',0,-.05,0,.34,.8],[T9.sol+.36,'sonne31',.05,.06,.12,.40,.3],[T9.bas+.10,'quoi31',.10,-.22,0,.28,0],[T9.bas+.60,'quoi31',-.12,-.22,0,.28,0],[T9.bas+.98,'guigne31',.02,-.24,.04,.24,.1],[T9.leve+.05,'quoi31',e*.16,.16,0,.26,0],[T9.leve+.48,'peur31',e*.18,.20,0,.18,.7],[T9.prend+.10,'guigne31',.08,-.20,0,.28,0],[T9.essaie,'quoi31',.0,-.16,.03,.24,0],[T9.essaie+.45,'peur31',0,-.18,.04,.17,1],[T9.lache+.12,'ouf31',0,.05,0,.34,0],[T9.bascule,'sonne31',0,.16,.12,.44,.2],[T9.dos,'serre31',0,0,0,.34,.8],[T9.dos+.42,'quoi31',.03,-.20,0,.28,0],[T9.dos+.95,'ouf31',0,.02,0,.34,0],[T9.dos+1.45,'sonne31',0,-.06,.03,.48,0],[T9.epaule+.1,'mort31',0,.06,.03,.55,0]];S.cils29=[[T9.sol+.70,.09],[T9.bas+1.05,.09],[T9.leve+.30,.08],[T9.leve+.80,.08],[T9.essaie+.20,.09],[T9.dos+.90,.20]]}
 style.avant=(S,ds)=>{const q=S.q,p=S.p,u=S.u;if(u<0)return;q.h=S.h+PI;q.x=S.Qx[0];q.z=S.Qx[1]
  const L0=(S.Px[0]-S.Qx[0])*S.av[0]+(S.Px[1]-S.Qx[1])*S.av[2],k=1-(1-clamp(u/1.1))**3,g=ease(clamp((u-T9.grue)/.95)),l=mix(mix(L0,-1.42,k),.35,g*.55),c=-S.cam*mix(1.22,1.55,g)*S.loin*k;p.x=S.Qx[0]+S.av[0]*l+S.dr[0]*c;p.z=S.Qx[1]+S.av[2]*l+S.dr[2]*c;p.h=S.h-S.cam*mix(.74*ease(clamp(u/1.0)),1.74,g);p.dir=p.h}
 const YEUX=[[0,0,-.02,1.2,-.4],[.34,0,-.30,1.5,-.6],[.90,0,-.34,1.6,-.8],[T9.sol,0,0,.1,.3]]
 const regarder=S=>{const p=S.q,u=S.u;if(u>=T9.sol){p.regard18=null;return}let i=0;while(i<YEUX.length-2&&u>YEUX[i+1][0])i++;const a=YEUX[i],b=YEUX[i+1],k=ease(clamp((u-a[0])/(b[0]-a[0])*1.6));p.regard18=[1,2,3,4,5].map(j=>j<5?mix(a[j],b[j],k):0)}
 const trait9=S=>{const u=S.u,o=sillon.o,k=clamp(u/.12),e=u<.24?1:Math.exp(-(u-.24)*4.2);o.visible=u>=0&&e>.02;if(!o.visible)return;const s=S.sens;o.position.set(S.Px[0]+S.av[0]*.42,S.yg,S.Px[1]+S.av[2]*.42);o.rotation.set(0,S.h,0);o.rotateZ(-.05*s);o.scale.set(s*(1+.05*u),1,1+.05*u);sillon.mat.opacity=.95*e;o.geometry.setDrawRange(0,Math.floor(sillon.n/24*k)*24)}
 const RAS=20,raser=S=>{const s=S.sens,cx=S.Px[0]+S.av[0]*.42,cz=S.Px[1]+S.av[2]*.42,n=Math.floor(clamp((S.u-.01)/.13)*RAS),neige=typeof saisons12==='object'&&saisons12.air.neige>.25,c=neige?0xe6ebf4:0xcdb894;for(let i=S.ras33||0;i<n;i++){const an=mix(-1.35,1.50,i/(RAS-1)),sa=sin(an)*s,ca=cos(an),dx=S.dr[0]*sa+S.av[0]*ca,dz=S.dr[2]*sa+S.av[2]*ca,ox=S.dr[0]*ca*s-S.av[0]*sin(an),oz=S.dr[2]*ca*s-S.av[2]*sin(an),R9=1.52,x=cx+dx*R9,z=cz+dz*R9;if(hypot(x,z)>radius-.3)continue
   if(i%2)mark(x,z,atan2(-ox,-oz),.13,.46);const f=clamp((an+.5)/1.2);for(let k=0;k<3;k++){const r=Math.random(),w=(1.8+3.0*f)*(.6+.8*r),e=.6+1.6*Math.random();F.poudre?.jette(4,x+dx*(k*.10-.10),level(x,z)+.06+.05*k*f,z+dz*(k*.10-.10),ox*w+dx*e,.5+1.6*Math.random()*(.35+.65*f),oz*w+dz*e,(.15+.15*Math.random())*(.6+.6*f),.7+.5*Math.random(),c,{w:.40,p:.22})}
   for(let k=0;k<7;k++){const w=(1.6+3.6*f)*(.5+Math.random()),e=.4+2.2*Math.random();F.poudre?.jette(5,x+(Math.random()-.5)*.2,level(x,z)+.04,z+(Math.random()-.5)*.2,ox*w+dx*e,1.0+2.8*Math.random(),oz*w+dz*e,.010+.034*Math.random()**2,.9+.8*Math.random(),neige?(k%2?0xf2f7ff:0xb9cfec):(k%2?0xc79a62:0x8a6f50),{w:S.sol})}}S.ras33=n
  if(S.u>.10)S.uneFois('onde33',()=>fatal.onde29?.(S,S.Qx[0]-S.av[0]*.3,S.Qx[1]-S.av[2]*.3,.62,{fentes:0,balaie:2.7,portee:7,gerbe:false,nu:true}))}
 const emporter=(S,J)=>{if(!vif?.on||!gore)return;for(const b of J.B)if(b){v1.setFromMatrixPosition(b.H);for(let i=0;i<20;i++){const f=Math.random(),w=1.5+4.6*f*f,m=(Math.random()-.5)*.9,g=Math.random();vif.jeter([v1.x+(Math.random()-.5)*.14,v1.y+.02,v1.z+(Math.random()-.5)*.14],[S.dr[0]*S.sens*w+S.av[0]*m,.35+1.9*g*(1-.4*f),S.dr[2]*S.sens*w+S.av[2]*m],.0055+.0105*Math.random()**2,Math.random()<.65?.55+.45*Math.random():0)}}}
 style.pas=(S,d,ds)=>{const u=S.u,q=S.q;coucher(S);if(u>=.03&&q.k==='agonie')S.uneFois('coupe33',()=>{const J=couper(q);for(const b of J.B)if(b){v1.setFromMatrixPosition(b.H);m1.makeTranslation(v1.x,v1.y,v1.z);jet(m1,0,1,7,1.2,1.0,1)}emporter(S,J)})
  if(u>=0)raser(S)
  trait9(S);regarder(S);const J=q.jambes33;if(J){bottes(S,u);if(gore&&u>.05)for(const b of J.B)if(b?.fer&&b.haut&&!b.libre){couler(q,b,u);if(!b.coule.fini&&b.coule.L.length<NC)break}
   if(vif?.on&&gore&&u<T9.dos){const n=Math.floor((u+.12)/.40);if(S.bat33!==n){S.bat33=n;const f=Math.exp(-n*.075);for(const i of [0,1]){const b=J.B[i];if(!b||i===1&&u>T9.prend&&u<T9.lache+.4)continue;v1.setFromMatrixPosition(b.H).applyMatrix4(J.M[i]);m1.makeTranslation(v1.x,v1.y,v1.z);jet(m1,.01,1,Math.round(6*f)+2,.42,2.0*f+.8,.5)}}
    if(u>.12&&u<T9.tombe){const n=Math.floor(u/.09);if(S.gou33!==n){S.gou33=n;const s=n%2?1:-1;v1.set(s*.222,-.38,0).applyMatrix4(q.body.matrixWorld);m1.makeTranslation(v1.x,v1.y,v1.z);jet(m1,0,-1,2,.35,.5,.6)}}}
   if(vif?.on&&gore&&u>=T9.sol-.3){S.uneFois('nappe',()=>{const s=sin(q.h),c=cos(q.h),L=J.B.filter(Boolean).map(b=>{const x=b.base.x-q.x,z=b.base.z-q.z;return [c*x-s*z,s*x+c*z]});m1.makeRotationY(q.h).setPosition(q.x-s*OZ,S.sol,q.z-c*OZ);vif.commencer(m1,{});vif.neuf=true;S.flaque=flaque(L,(q.agonie?.mou33?.b0[2]||0)+RECUL*S.place)});vif.verser(S.flaque,u<T9.dos?min(1.70,u-T9.sol+.30):1.72+(u-T9.dos))}}
  if(vif?.on)vif.avancer(ds)
  if(u>.03&&q.k==='agonie')S.uneFois('lache31',()=>{const e=S.cam;if(q.armed&&q.weapon!=='hands'){const o=fight.unhand(q,q.h+PI*.5*e,1.0)?.flying;if(o){o.v.set(S.dr[0]*e*3.0+S.av[0]*3.4,4.0,S.dr[2]*e*3.0+S.av[2]*3.4);o.w?.set(S.av[0]*e*2-S.dr[0]*9,0,S.av[2]*e*2-S.dr[2]*9)}}
   if(hasShield(q)){q.ecu=false;signal('shield',{p:q,h:q.h+PI});const o=heap.findLast(x=>x.owner===q&&x.quoi==='ecu');if(o){o.v.set(S.dr[0]*-e*2.6+S.av[0]*2.0,2.6,S.dr[2]*-e*2.6+S.av[2]*2.0);o.w?.multiplyScalar(.5)}}})
  if(u>T9.foule)S.uneFois('foule',()=>{cheer(2);clameur?.(1.6)})}
 const debout=()=>clamp((1.05-camera.aspect)/.4)
 style.vue=(S,O)=>{const {la,courbe,autour,sortir}=O,t9=S.t,u=S.u,d=S.cam||-1,s=-d,P9=F.T,co=v=>v*d
  if(u<0){const [l,c0,y]=la(S,S.p,1),[m,e,h]=la(S,S.q,1),B=S.sol,K=[[.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[P9.moi-.42,...autour(1.90,2.8,.40,.12),.42,.05,1.30,52,.05,0],
    [P9.moi-.40,l+1.66,c0-co(1.22),y+.10,l+.20,c0-co(.16),y-.06,43,s*.08,1],[P9.moi+.50,l+1.42,c0-co(.98),y+.20,l+.02,c0-co(.02),y-.04,34,s*.03,1],
    [P9.moi+.52,m-1.26,e-co(1.50),h-.06,m-.02,e,h-.02,31,s*.03,1],[P9.lui+.44,m-1.10,e-co(1.32),h+.02,m-.02,e,h-.02,28.5,s*.02,1],
    [P9.lui+.46,m-2.05,e+co(1.62),B+.30,m-.10,e+co(.02),B+.52,46,0,0],[P9.lache+.62,m-1.74,e+co(1.38),B+.20,m-.02,e+co(.02),B+.44,43,0,0],[P9.lache+1.10,m-1.70,e+co(1.36),B+.19,m-.02,e+co(.02),B+.44,43,0,0]]
   S.vue0=courbe(K,t9);return sortir(S.vue0,{serre:1,k:etape(0,.62,t9),de:t9<.7,net:t9>P9.moi-.41&&t9<P9.lui+.40?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.6}))(t9<P9.moi+.51?S.p:S.q):null},1)}
  const [L1,G]=S.Q,B=S.sol,k=S.place,z1=RECUL*k,P1=debout()>.5,c9=clamp((2.1-camera.aspect)/.7),K=[[0,L1-1.62,G+d*1.34,B+.15,L1-.02,G+d*.02,B+.42,43,0,0],[.20,L1-1.52,G+d*1.26,B+.30,L1-.04,G+d*.02,B+.40,42,0,0],[.62,L1-1.36,G+d*1.02,B+.84,L1-.03,G+d*.02,B+.46,43,0,0],[T9.tombe,L1-1.74,G+d*.84,B+.62,L1+z1*.8,G,B+.86,46,0,0],[T9.sol+.12,L1-2.15,G+d*.66,B+.44,L1+z1*.8,G,B+.80,43,0,0],[T9.bas+.35,L1-2.15,G+d*.54,B+.52,L1+z1*.6,G,B+.86,40,0,0],[T9.leve-.04,L1-1.95,G+d*.46,B+.50,L1+z1*.6,G,B+.90,39,0,0],
   [T9.leve,L1-2.50,G-d*.30,B+2.16,L1+z1*.9,G-d*.12,B+1.08,38,0,0],[T9.prend-.06,L1-2.28,G-d*.26,B+2.08,L1+z1*.9,G-d*.10,B+1.12,35,0,0],
   [T9.prend-.04,L1-1.95,G+d*.72,B+.86,L1+z1*.7,G,B+.86,41,0,0],[T9.essaie,L1-1.62,G+d*.66,B+1.16,L1+z1*.7,G,B+1.12,38,0,0],[T9.lache+.10,L1-1.48,G+d*.60,B+1.18,L1+z1*.7,G,B+1.14,37,0,0],[T9.bascule+.05,L1-2.20,G+d*.72,B+.92,L1+z1*.9,G+d*.12,B+.84,42,0,0],
   ...(P1?[[T9.dos+.05,L1-4.30,G+d*.95,B+.86,L1+z1*.8,G+d*.70,B+.46,48,0,0],[T9.grue+.08,L1-4.20,G+d*1.0,B+.78,L1+z1*.8,G+d*.70,B+.46,47,0,0],[T9.grue+.10,L1-2.0,G+d*4.30,B+1.10,L1+.05,G+d*.84,B+.48,57,0,0],[T9.epaule,L1-1.80,G+d*4.0,B+.86,L1+.05,G+d*.74,B+.58,56,0,0],[T9.fin,L1-1.75,G+d*3.90,B+.82,L1+.05,G+d*.72,B+.60,55,0,0]]
   :[[T9.dos+.05,L1-2.55-.35*c9,G+d*(.86+.22*c9),B+.62,L1+z1*.8,G+d*(.50+.36*c9),B+.52,43,0,0],[T9.grue+.10,L1-2.30-.35*c9,G+d*(.98+.20*c9),B+.42,L1+z1*.8,G+d*(.52+.34*c9),B+.50,42,0,0],[T9.epaule,L1-2.85-1.20*c9,G+d*(.72-.10*c9),B+.46+.10*c9,L1+z1*.8,G-d*(.10-.17*c9),B+.80,45+3*c9,0,0],[T9.fin,L1-2.98-1.20*c9,G+d*(.62-.10*c9),B+.50+.10*c9,L1+z1*.8,G-d*(.12-.17*c9),B+.84,44+3*c9,0,0]])]
  return sortir(courbe(K,u),{serre:.7,dessus:1,biais:0},1,true)}
 Z.outils={chausser,deplacer,poudrer,RECUL,debout}
 F.styles.unshift(style)
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.jambes=[style.coup,15.5,1.24];const v0=B.aVenir,lame=p=>p?.armed&&blades.has(p.weapon);B.aVenir=()=>{const L=v0();if(Z.on&&F.on&&bot&&fatal.libre()&&!roam?.active&&(lame(a)||lame(b))&&!L.includes('jambes'))L.push('jambes');return L}}}
 style.fin=S=>{sillon.o.visible=false;S.q.regard18=null;if(S.q.jambes33){if(S.q.agonie?.mou33)S.q.agonie.mou33.botte=null;poserBottes(S.q)}}
 listeners.push((name,e)=>{if(name==='mend'||name==='round'||name==='town'||name==='gore'&&!e.on)for(const p of name==='mend'?[e.p]:fighters)if(p.jambes33){recoudre(p);p.regard18=null}})
 {const c0=contacts;contacts=(...r)=>{if(F.S?.style!==style)return c0(...r);for(const p of fighters)terrain(p)}}
 if(typeof traitLong==='object')traitLong.brancher?.(style,Z.trait={haut:.52,t0:.10,mur:.66,ensemble:true,glisse:.86,bascule:T9.tombe+.02,sol:T9.sol})
}
//@@ coup-demi.js
'use strict'
const coupDemi={on:true,tour:Math.random()<.5?0:1,force:null}
if(typeof coupJambes==='object'&&coupJambes.outils){
 const Z=coupJambes,U=coupDemi,F=fatal,{chausser,poudrer,RECUL,debout}=Z.outils,{etape,secousse}=apparat.outils,{ici,vers,tourne,cote9}=empoigne.outils,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4(),haut=V(0,1,0)
 const T0=Z.style.T,POINGS=3.92,FONCE=4.42,BUTE=5.46,SEC=7.42,D=U.duree=1.90,ARRET=1.56,BASCULE=T0.bascule+D
 const long={...T0,prend:99,tient:99,essaie:99,lache:99};for(const k of ['bascule','dos','foule','grue','epaule','fin'])long[k]+=D
 Object.assign(U,{POINGS,FONCE,BUTE,SEC,BASCULE,ARRET})
 const chemin=S=>{const k=S.place,p=S.p,x=p.x-S.Qx[0],z=p.z-S.Qx[1],b=RECUL*k,l0=x*S.av[0]+z*S.av[2]-b,c0=x*S.dr[0]+z*S.dr[2],n=hypot(l0,c0)||1,l=l0/n,c=c0/n,libre=m=>{const o=b+l*(n+m),e=c*(n+m),X=S.Qx[0]+S.av[0]*o+S.dr[0]*e,Z9=S.Qx[1]+S.av[2]*o+S.dr[2]*e;return hypot(X,Z9)<radius-.35&&abs(level(X,Z9)-S.sol)<.06}
  let r=0;while(r<.85&&libre(r+.5))r+=.1;const L=n+r;return {k,b,L,l,c,loin:max(0,L-(p.shield?.visible?ARRET:ARRET+.10)),P0:[b+l0,c0],P:[b+l*L,c*L],pas:0,botte:S.cam>0?1:0}}
 const avance=(C,u)=>{if(u<FONCE)return -.05*etape(FONCE-.22,FONCE,u);const x=clamp((u-FONCE)/(BUTE-FONCE)),a=mix(-.05,C.loin,x**1.30);if(u<BUTE)return a;const w=u-BUTE,j=u<SEC?.030*sin(u*9.4)*etape(0,.5,w):0,r=u<SEC?-.055*Math.exp(-w*7)*Math.cos(w*22):-.17*ease(clamp((u-SEC)/.13));return C.loin+r+j}
 const cap=(C,u)=>etape(POINGS-.05,POINGS+.42,u)
 const place=(S,u)=>{const C=S.D32,a=avance(C,u),g=cap(C,u),t9=atan2(C.c,-C.l)*g,fl=-Math.cos(t9),fc=sin(t9);return {l:C.b+C.l*a,c:C.c*a,fl,fc,r:[C.b+C.l*a+fl*C.b,C.c*a+fc*C.b]}}
 const pas9=u=>u<FONCE?0:u<BUTE?(u-FONCE)*9.2:(BUTE-FONCE)*9.2+(min(u,SEC)-BUTE)*7.2
 const avant=(S,ds)=>{Z.style.avant(S,ds);const u=S.u,q=S.q,p=S.p;if(u<T0.leve)return;S.D32??=chemin(S);const C=S.D32
  const W=u<POINGS-.02?C.P0:C.P;p.x=S.Qx[0]+S.av[0]*W[0]+S.dr[0]*W[1];p.z=S.Qx[1]+S.av[2]*W[0]+S.dr[2]*W[1];const vers9=atan2(S.av[0]*C.l+S.dr[0]*C.c,S.av[2]*C.l+S.dr[2]*C.c),h0=S.h-S.cam*.74,g=etape(T0.leve,T0.leve+.7,u),z=ease(clamp((u-long.grue)/.95));p.h=h0+angleDiff(vers9,h0)*g-S.cam*1.0*z;p.dir=p.h
  if(u<POINGS-.06)return;const o=place(S,u);q.h=atan2(-(S.av[0]*o.fl+S.dr[0]*o.fc),-(S.av[2]*o.fl+S.dr[2]*o.fc));q.x=S.Qx[0]+S.av[0]*o.r[0]+S.dr[0]*o.r[1];q.z=S.Qx[1]+S.av[2]*o.r[0]+S.dr[2]*o.r[1]}
 const tourMoulin=u=>u<FONCE?0:u<BUTE?(u-FONCE)*2.1:(BUTE-FONCE)*2.1+(min(u,SEC+.05)-BUTE)*2.7
 {const p0=agonie.poses.jambes33;agonie.poses.jambes33=(p,o,A9,d)=>{p0(p,o,A9,d);const S=F.S,m=A9.mou33;if(!S||S.style!==U.style||S.q!==p||!m)return;const u=S.u;if(u<POINGS-.05||u>BASCULE+.5)return
  const raide=etape(SEC,SEC+.06,u),court=etape(FONCE-.05,FONCE+.18,u)*(1-raide),serre=etape(POINGS-.02,POINGS+.24,u),n=pas9(u)*PI,sa=sin(n),bond=abs(sa)*.040*court,pousse=etape(BUTE-.1,BUTE+.12,u)*(1-raide),quille=raide*(1-etape(BASCULE-.05,BASCULE+.2,u)),w=1-etape(BASCULE,BASCULE+.42,u)
  const osc=quille*Math.exp(-(u-SEC)*1.1)*.15*sin((u-SEC)*11.5),y9=o.b.y-p.floor,rx=mix(0,-.10*serre-.20*court-.10*pousse+.26*raide,w),ry=.15*sa*court*w,rz=(.12*sa*court)*w+osc
  if(w>.001){ici(o.b,m.b0[0]+.028*sa*court*w-osc*.3,y9+bond*w,m.b0[2]+RECUL*m.k);tourne(q1,rx,ry,rz);o.q.slerp(q1,w);tourne(q1,rx*.35,ry*.6,rz*.7);o.k.slerp(q1,w)
   q2.setFromEuler(e9.set(mix(.34,.52,court)-.16*pousse-.18*raide,-.10*sa*court,.05*sin(u*31)*quille*Math.exp(-(u-SEC)*2)));o.h.slerp(q2,w*serre)}
  for(const i of [0,1]){const s=cote9(i),a=tourMoulin(u)*tau+i*PI-.6,r=.45,garde=[s*.25,.40+.02*sin(u*17+i*2),-.47],moulin=[s*(.50+.05*sin(a)),.47+r*sin(a),-.12-r*Math.cos(a)],k=etape(FONCE-.06,FONCE+.16,u),x=mix(garde[0],moulin[0],k),y=mix(garde[1],moulin[1],k),z=mix(garde[2],moulin[2],k)
   v1.set(x,y,z).applyQuaternion(o.q).add(o.b);v1.y=max(v1.y,p.floor+.12);o.M[i].lerp(v1,serre*w)
   v1.set(s*.222,.036,0).applyQuaternion(o.k).add(o.b);v2.set(s*.05,-1,.62*sin(n*.5+i*PI)*court).normalize();vers(v3,v2.x,v2.y,v2.z);v2.copy(v3);v3.copy(v1).addScaledVector(v2,.68);o.P[i].lerp(v3,w*serre)}}}
 const botte=(S,u)=>{const J=S.q.jambes33,C=S.D32;if(!J||!C)return;const b=J.B[C.botte];if(!b||b.libre)return;const o=place(S,min(u,BUTE));if(S.kick32===undefined){const x=b.base.x-S.Qx[0],z=b.base.z-S.Qx[1],bl=x*S.av[0]+z*S.av[2],bc=x*S.dr[0]+z*S.dr[2],dl=bl-o.l,dc=bc-o.c,long9=dl*C.l+dc*C.c,cote=dl*-C.c+dc*C.l;if(u>FONCE&&long9<.40&&abs(cote)<.46){S.kick32=u;{const e=S.cam>0?-1:1;S.dir32=[C.l*.30-C.c*1.0*e,C.c*.30+C.l*1.0*e]};S.uneFois('tac32',()=>{secousse?.(.10);poudrer(b.base.x,b.base.z,9,.12,.8,.15)})}else return}
  const w=u-S.kick32,VY=2.9,tv=2*VY/9.8*1.06,x=min(w,tv),r=w>tv?1-Math.exp(-(w-tv)*4.2):0,av=1.9*x+.36*r,y=max(0,VY*x-4.9*x*x),rebond=w>tv?.05*abs(sin((w-tv)*15))*Math.exp(-(w-tv)*6):0,couche=clamp(w/tv),tourne9=-(PI*.5+tau)*ease(couche)*1.0,[dl,dc]=S.dir32,wx=S.av[0]*dl+S.dr[0]*dc,wz=S.av[2]*dl+S.dr[2]*dc,n=hypot(wx,wz)||1
  q1.setFromAxisAngle(v1.set(wz/n,0,-wx/n),-tourne9);q2.setFromAxisAngle(haut,.9*ease(couche)+.5*r);q1.premultiply(q2);const X=b.base.x+wx*av,Z9=b.base.z+wz*av,h=mix(.29,.155,ease(couche));J.M[C.botte].makeTranslation(X,level(X,Z9)+h+y+rebond,Z9).multiply(m1.makeRotationFromQuaternion(q1)).multiply(m1.makeTranslation(-b.base.x,-b.base.y-.29,-b.base.z));if(w>tv)S.uneFois('toc32',()=>{secousse?.(.08);poudrer(X,Z9,7,.14,.6,.13)});chausser(J)}
 const geste9=(t0,t1,t2,t3,t4,e=0)=>apparat.outils.film([0,{w:0,b:[.64,.26,.02],a:[-.42,.11,-.38],l:[-1.70,-.14],c:{rx:.16,ry:-.78,rz:-.04,bas:.16,tx:.04,ty:.56},s:[-.06,.18,.06,-.28]}],[1,{w:1}],[1.05,{b:[.46,-.14,-.52],a:[-.50,.28,-.10],l:[.12,-.12],c:{rx:.46,ry:.10,rz:.05,bas:.31,tx:-.20},s:[-.12,-.10,.10,.10],v:1}],[1.30,{b:[-.30,-.08,-.46],a:[-.66,.18,.22],l:[1.52,-.05],c:{rx:.46,ry:.62,rz:.03,bas:.34,tx:-.16,ty:-.42},s:[-.16,-.32,.10,.32]}],[2.0,{b:[-.32,.02,-.40],l:[1.70,-.22],c:{rx:.34,ry:.50,bas:.26,tx:-.10,ty:-.30}}],
  [3.3,{b:[.48,.04,-.28],a:[-.52,.04,-.12],l:[-.45,-.62],c:{rx:.05,ry:0,rz:0,bas:.02,ty:.0,tx:.16},s:[-.05,-.08,.05,.08]}],[1+T0.leve+.2,{}],[1+T0.leve+.8,{c:{rx:.08,tx:.28}}],[1+BUTE-.62,{}],[1+BUTE-.20,{a:t0,c:{rx:.04,ry:-.16-e,tx:.26,ty:.10+e}}],[1+BUTE+.05,{a:t1,c:{rx:.0}}],[1+BUTE+.55,{}],[1+BUTE+.86,{c:{tx:-.04,ty:.95+e,ry:-.12-e}}],[1+BUTE+1.36,{}],[1+BUTE+1.60,{c:{tx:.26,ty:.10+e,ry:-.10-e}}],
  [1+SEC-.20,{a:t2,c:{ry:.10-e*.5,rx:-.02}}],[1+SEC,{a:t3,c:{ry:-.26-e,rx:.10},v:1}],[1+SEC+.30,{a:t4,c:{ry:-.12-e*.6,rx:.05}}],[1+SEC+.80,{a:[-.50,.05,-.14],c:{ry:0,rx:.04,tx:.24,ty:0}}],[1+long.dos+.2,{}],[1+long.dos+.7,{c:{rx:.02,tx:.10,ty:-.12}}],[1+long.epaule-.60,{}],[1+long.epaule-.12,{b:[.54,.66,-.46],l:[-.60,1.15],c:{rx:.02,ry:-.12,bas:.02,ty:-.06,tx:.02}}],[1+long.epaule+.30,{b:[.50,.42,-.26],a:[-.56,.06,-.10],l:[-.60,2.20],c:{rx:-.05,ry:-.10,bas:0,ty:.10,tx:.06},v:1}],[1+long.fin+.3,{}])
 const filmE=geste9([-.20,.02,-.60],[-.20,.02,-.55],[-.26,.06,-.34],[-.16,.04,-.68],[-.24,.03,-.52]),filmN=geste9([-.06,.36,-.86],[-.06,.36,-.82],[-.16,.34,-.56],[-.04,.38,-.92],[-.16,.28,-.66],.36)
 const vif=typeof sangvif==='object'?sangvif:null
 const YEUX=[[T0.leve,0,.02,1.3,-.2],[POINGS,0,.02,.7,.8],[FONCE,0,.02,1.2,1.0],[SEC-.04,0,.02,1.1,1.0],[SEC+.05,0,0,1.75,-.9],[BASCULE,0,0,1.4,-.5],[long.dos,0,0,.06,.3],[long.dos+.5,0,0,.6,-.2],[long.epaule,0,0,.05,.2]]
 const pas=(S,d,ds)=>{Z.style.pas(S,d,ds);const u=S.u,q=S.q,M=q.body.matrixWorld;if(u<T0.leve||!S.D32)return;botte(S,u)
  {let i=0;while(i<YEUX.length-2&&u>YEUX[i+1][0])i++;const a=YEUX[i],b=YEUX[i+1],k=ease(clamp((u-a[0])/(b[0]-a[0])*2.2));q.regard18=[1,2,3,4].map(j=>mix(a[j],b[j],k)).concat(0)}
  const n=Math.floor(pas9(u));if(n!==S.pas32&&u>FONCE&&u<SEC){S.pas32=n;const s=n%2?1:-1;v1.set(s*.222,-.34,0).applyMatrix4(M);if(gore&&u<BUTE+.1)saignee.tache?.(v1.x,v1.z,.105+.02*Math.random(),{genre:0});poudrer(v1.x,v1.z,3,.08,.5,.10);if(vif?.on&&gore)for(let i=0;i<2;i++)vif.jeter([v1.x,S.sol+.06,v1.z],[(Math.random()-.5)*.9,.5+.6*Math.random(),(Math.random()-.5)*.9],.008+.008*Math.random(),0)}
  if(u>=BUTE)S.uneFois('bute32',()=>{secousse?.(.30);v1.set(0,.62,-.46).applyMatrix4(M);fight.etincelle?.(v1);cheer?.(.6)})
  {const c=Math.floor((tourMoulin(u)*tau-.6+.2)/PI);if(u>BUTE+.05&&u<SEC&&c!==S.coup32){S.coup32=c;secousse?.(.07)}}
  if(u>=SEC)S.uneFois('sec32',()=>{secousse?.(.38);v1.set(0,.75,-.40).applyMatrix4(M);poudrer(v1.x,v1.z,8,.2,.7,.12);F.onde29?.(S,v1.x,v1.z,.30,{fentes:0,balaie:0,portee:3.6,gerbe:false,nu:true})})}
 const vue=(S,O)=>{const u=S.u;if(u<T0.leve+.01||!S.D32)return Z.style.vue(S,O);const {courbe,sortir}=O,d=S.cam||-1,B=S.sol,C=S.D32,[QL,QG]=S.Q,P9=debout(),n=1+.34*P9
  const W=C.P,x=-C.l,y=-C.c,fin=place(S,BASCULE),mil=[mix(W[0],C.b+C.l*C.loin,.5),mix(W[1],C.c*C.loin,.5)],R=(o,l,c)=>[QL+o[0]+x*l-y*c*1,QG+o[1]+y*l+x*c*1],corps=[C.b+C.l*C.loin,C.c*C.loin],depart=[C.b,0],di=2.25*n,pr=min(di*.97,C.L-.78),co9=Math.sqrt(di*di-pr*pr)
  const K9=(t,o,l,c,h,o2,l2,c2,h2,f)=>[t,...R(o,l*n,c*n*d),B+h,...R(o2,l2,c2*d),B+h2,f,0,0]
  const K=[[T0.leve,QL-2.50,QG-d*.30,B+2.16,QL+C.b*.9,QG-d*.12,B+1.08,38,0,0],[POINGS-.03,QL-2.28,QG-d*.26,B+2.08,QL+C.b*.9,QG-d*.10,B+1.12,35,0,0],
   K9(POINGS-.01,depart,-pr/n,co9/n,.78,depart,0,0,1.06,45),K9(FONCE+.22,depart,-pr*1.03/n,co9*1.06/n,.72,depart,-.10,0,1.12,46),
   K9(FONCE+.24,mil,-1.80,2.95,1.42,mil,.42,0,.80,47),K9(BUTE-.05,mil,-1.72,2.62,1.50,mil,.34,0,.82,46),K9(BUTE+.62,mil,-1.64,2.40,1.56,mil,.30,0,.84,45),
   K9(BUTE+.64,corps,-.16,1.52,.20,corps,-.24,.0,.27,46),K9(BUTE+1.18,corps,-.20,1.38,.18,corps,-.26,.0,.27,45),
   K9(BUTE+1.20,W,1.02,2.10,1.22,W,.34,.0,1.18,46),K9(SEC-.42,W,.96,1.96,1.24,W,.32,.0,1.20,44),
   K9(SEC-.40,mil,-1.40,2.36,1.50,mil,.28,0,.84,45),K9(BASCULE+.05,mil,-1.20,2.34,1.36,mil,.40,0,.84,43)]
  const r=[fin.r[0],fin.r[1]],a=[-fin.fl,-fin.fc],Q9=(t,l,c,h,l2,c2,h2,f)=>[t,QL+r[0]+a[0]*l-a[1]*c*d,QG+r[1]+a[1]*l+a[0]*c*d,B+h,QL+r[0]+a[0]*l2-a[1]*c2*d,QG+r[1]+a[1]*l2+a[0]*c2*d,B+h2,f,0,0]
  if(P9>.5)K.push(Q9(BASCULE+.07,-1.9,3.8,.95,.1,0,.66,48),Q9(long.dos+.05,-1.5,4.2,.90,.30,.4,.46,48),Q9(long.foule+.10,-1.45,4.1,.88,.32,.45,.46,48),Q9(long.foule+.12,-.35,3.55,1.15,.44,1.15,.48,43),Q9(long.epaule-.12,-.28,3.40,1.08,.46,1.18,.48,41),Q9(long.epaule-.10,.80,5.2,1.02,-.42,.35,.86,48),Q9(long.fin,.72,5.0,.96,-.42,.35,.90,47))
  else K.push(Q9(BASCULE+.07,-.50,3.20,.84,.02,0,.78,44),Q9(long.dos+.05,-.46,3.70,.72,.16,.2,.56,45),Q9(long.foule+.10,-.44,3.62,.70,.18,.25,.55,45),Q9(long.foule+.12,.02,2.98,.98,.44,1.20,.50,38),Q9(long.epaule-.12,.10,2.82,.90,.47,1.22,.50,36),Q9(long.epaule-.10,-.30,3.85,.70,-.16,0,.82,46),Q9(long.fin,-.36,3.60,.64,-.16,0,.86,45))
  for(const k of K){const e=k[1]-QL,g=k[2]-QG,e2=k[4]-QL,g2=k[5]-QG;let m=1;while(m>.36&&hypot(S.Qx[0]+S.av[0]*mix(e2,e,m)+S.dr[0]*mix(g2,g,m),S.Qx[1]+S.av[2]*mix(e2,e,m)+S.dr[2]*mix(g2,g,m))>radius-.25)m-=.04;if(m<1){k[1]=QL+mix(e2,e,m);k[2]=QG+mix(g2,g,m);k[3]+=(1-m)*1.5;k[7]=min(66,Math.atan(Math.tan(k[7]*PI/360)/m**.75)*360/PI)}}
  return sortir(courbe(K,u),{serre:.7,dessus:1,biais:0},1,true)}
 const contact=S=>{Z.style.contact(S);style.film=S.p.shield?.visible?filmE:filmN;S.D32=null;S.kick32=undefined;S.pas32=S.coup32=-1;if(typeof stupeur29==='object'&&stupeur29.mines)Object.assign(stupeur29.mines,{rage32:{sf:1.25,sh:-.10,pb:.30,pg:-.15,pd:-.15,m:.054,lh:.015,lb:.013,la:.16,co:-.45,av:.12,lg:.08},dents32:{sf:1.10,sh:-.30,pb:.60,pg:.15,pd:.15,m:.012,lh:.016,lb:.016,la:.24,co:-.20,av:.05,lg:.04}})
  const e=-S.cam;S.mimes29=[...S.mimes29.filter(o=>o[0]<T0.leve+.2),[T0.leve+.48,'quoi31',e*.12,.18,0,.20,.2],[POINGS-.02,'dents32',0,.14,0,.18,.3],[FONCE,'rage32',0,.16,0,.12,.8],[FONCE+.60,'dents32',0,.14,0,.12,.6],[BUTE+.02,'serre31',0,.05,0,.10,.6],[BUTE+.22,'rage32',0,.18,0,.14,1],[BUTE+.95,'dents32',0,.16,0,.14,.8],[BUTE+1.35,'rage32',0,.18,0,.14,1],[SEC,'sonne31',0,.04,.04,.06,.5],[SEC+.35,'peur31',0,.02,0,.22,.3],[BASCULE+.10,'sonne31',0,.16,.12,.36,.2],[long.dos,'serre31',0,0,0,.34,.8],[long.dos+.42,'quoi31',.03,-.20,0,.28,0],[long.dos+.95,'ouf31',0,.02,0,.34,0],[long.dos+1.45,'sonne31',0,-.06,.03,.48,0],[long.epaule+.1,'mort31',0,.06,.03,.55,0]];S.cils29=[[T0.sol+.70,.09],[T0.bas+1.05,.09],[T0.leve+.30,.08],[SEC+.30,.10],[SEC+.52,.10],[long.dos+.90,.20]]}
 const style=U.style=Object.assign(Object.create(Z.style),{demi:true,son:'demi',T:long,film:filmE,avant,pas,vue,contact,convient:(p,q)=>U.on&&Z.style.convient(p,q)&&!(q.corps?.perdu.has('jambeG')||q.corps?.perdu.has('jambeD')||p.corps?.perdu.has('brasG'))&&(U.force??U.tour%2===1),fin:S=>{Z.style.fin(S);S.D32=null}})
 {const d0=Z.style.debut;Z.style.debut=S=>{U.tour++;d0(S)}}
 F.styles.splice(F.styles.indexOf(Z.style),0,style)
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.demi=[style.coup,15.5+D,1.24];const v0=B.aVenir;B.aVenir=()=>{const L=v0();if(U.on&&L.includes('jambes')&&!L.includes('demi')&&(U.force??U.tour%2===1))L.splice(L.indexOf('jambes'),1,'demi');return L}}}
}
//@@ mur-brise.js
'use strict'
const murBrise={on:true,pret:false,actif:false,reste:0,travee:-1}
if(!R.software&&typeof tribunes==='object'&&tribunes.outils&&typeof faille==='object'&&typeof piste==='object'&&piste?.sol){
 const Z=murBrise,PAS=tribunes.pas,{ruban,portail,loge,couleurs:{pale,miel,miel2,chene2,azurT,gueules,or}}=tribunes.outils,g=grain,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4()
 const RAYON=Z.rayon=20.72,CY=1.26,LX=1.02,LY=.90;let graine=31337;const r=(a=0,b=1)=>{graine=(graine*16807)%2147483647;return a+(b-a)*(graine-1)/2147483646}
 const BONNES=Z.bonnes=[...Array(40).keys()].filter(i=>!portail(i)&&!loge(i)&&![14,26,15,19].includes(i)&&(i%2===0||![1,3].includes(i%10)))
 const PIERRES=[],SAUTE=[]
 for(let j=0;j<8;j++){const y=.44+.1075+.215*j;let x=-1.62-(j%2)*.23+r(-.04,.04);while(x<1.62){const w=r(.38,.52),c=x+w/2,a=max(-1.62,x),b=min(1.62,x+w);if(b-a>.06){const X=(a+b)/2,e=hypot(X/LX,(y-CY)/LY)+r(-.08,.08),q={x:X,y,w:b-a-.008,h:.207,e,ton:r(.80,1.08)};(e<.93?SAUTE:PIERRES).push(q)}x+=w}}
 const bol=(x,y)=>{const e=hypot(x/(LX+.16),(y-CY)/(LY+.14));return .55*clamp(1-e*e*e)}
 const batir=()=>{const M=new Mason(),fin=(x,y,w,h,d,z,ton,o={})=>{const t0=M.tone;M.tone=ton;M.at(0,0,0,x/RAYON,()=>M.box(0,y,RAYON+d/2+z,w,h,d,o.c??miel,o.g??g.pierre,o));M.tone=t0}
  for(const q of PIERRES){const k=clamp((1.36-q.e)/.42),t0=q.ton
   if(k<.55){M.at(0,0,0,q.x/RAYON,()=>M.sheet([[q.w/2+.012,q.y-.110,RAYON+.030],[-q.w/2-.012,q.y-.110,RAYON+.030],[-q.w/2-.012,q.y+.110,RAYON+.030],[q.w/2+.012,q.y+.110,RAYON+.030]],0x5a4433,0,{single:true}))}
   if(k<=0)fin(q.x,q.y,q.w,q.h,.09,r(-.004,.004),t0,{skip:'btulr'})
   else fin(q.x,q.y,q.w*(k>.6&&r()<.4?r(.55,.8):1),q.h*r(.94,1),.30,.17*k*r(.35,1),t0*mix(1,.86,k),{rx:r(-.17,.17)*k,ry:r(-.24,.24)*k,rz:r(-.13,.13)*k,skip:k<.4?'b':''})}
  {const N=14,L=8;M.color(0x4a3527);const f=M.n,P=(i,j)=>{const a=i/N*tau,e=j/L*1.22,x=(LX+.1)*e*sin(a),y=CY+(LY+.1)*e*cos(a),b=bol(x,y)*(1+.18*sin(x*9+y*7)*cos(y*11-x*5));return [x,y,RAYON+.02+b]};for(let j=0;j<=L;j++)for(let i=0;i<=N;i++){const [x,y,z]=P(i,j),[x1,y1,z1]=P(i+.2,j),[x2,y2,z2]=P(i,j+.2),ux=x1-x,uy=y1-y,uz=z1-z,wx=x2-x,wy=y2-y,wz=z2-z;let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;if(nz>0){nx=-nx;ny=-ny;nz=-nz}if(!j){nx=ny=0;nz=-1}const a=x/RAYON;M.vert(z*sin(a),y,z*cos(a),nx,ny,nz,x,y,g.dalle,0,0,mix(.42,.80,j/L))}
   for(let j=0;j<L;j++)for(let i=0;i<N;i++){const a=f+j*(N+1)+i,b=a+N+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}}
  for(let i=0;i<64;i++){const a=r(0,tau),e=Math.sqrt(r(.02,1))*1.04,x=LX*e*sin(a),y=CY+LY*e*cos(a);if(y<.42)continue;const s=r(.09,.27)*(e<.45?1.1:.9),b=bol(x,y);fin(x,y,s*r(.9,1.5),s*r(.7,1.1),s,b-s*r(.35,.8)-.02,r(.50,.92)*mix(.72,1,e),{c:i%5===0?0xb98f66:i%2?0x9a7753:0xc7a27a,g:i%3?g.dalle:g.pierre,rx:r(-.7,.7),ry:r(-.7,.7),rz:r(-.8,.8)})}
  const a0=-PAS/2,a1=PAS/2;ruban(M,a0,a1,4,[[20.5,0,.5],[20.5,.36,.86],[20.7,.46]],miel2,g.dalle)
  const PROFIL=[[20.72,2.14,.7],[20.56,2.24,.86],[20.52,2.44],[20.62,2.52],[21.34,2.52,.9]],W=(a1-a0)/7,bout=(M,a,s)=>{const L=[[20.72,2.14],[20.56,2.24],[20.52,2.44],[20.62,2.52],[21.34,2.52],[21.34,2.14]].map(([R9,y])=>[R9*sin(a),y,R9*cos(a),0,.62]);M.sheet(s>0?L:L.reverse(),0xd9bd95,g.dalle,{single:true})}
  Z.pierreDe=M9=>{ruban(M9,-W/2+.0006,W/2-.0006,1,PROFIL,pale,g.dalle);bout(M9,W/2-.0006,1);bout(M9,-W/2+.0006,-1);const c=[];for(const a of [-W/2,W/2])for(const R9 of [20.72,21.34])c.push([R9*sin(a),2.14,R9*cos(a),0,.55]);M9.sheet([c[0],c[2],c[3],c[1]],0xc7a884,g.dalle,{single:true});M9.sheet([[21.34*sin(W/2),2.14,21.34*cos(W/2)],[21.34*sin(W/2),2.52,21.34*cos(W/2)],[21.34*sin(-W/2),2.52,21.34*cos(W/2)],[21.34*sin(-W/2),2.14,21.34*cos(W/2)]],0xb99a78,g.dalle,{single:true})}
  for(let i=0;i<7;i++){if(i===3)continue;const m=a0+W*(i+.5),k=i===2||i===4?1:0,s=i<3?1:-1;M.at(20.9*sin(m),2.33,20.9*cos(m),0,()=>M.at(-20.9*sin(m),-2.33,-20.9*cos(m),0,()=>{ruban(M,m-W/2+.0006,m+W/2-.0006,1,PROFIL,pale,g.dalle);bout(M,m+W/2-.0006,1);bout(M,m-W/2+.0006,-1)}),{rx:-.045*k,rz:-.055*k*s});if(k)M.at(0,0,0,m,()=>M.box(0,2.12,20.86,.40,.05,.26,0x6b4f3a,0,{skip:'t'}))}
  const fente=(a,l0,long,w0)=>{let x=LX*l0*sin(a),y=CY+LY*l0*cos(a),h=a,l=0;const n=Math.ceil(long/.11);for(let i=0;i<n;i++){const d=long/n;h+=r(-.55,.55);h=mix(h,a,.3);const X=x+sin(h)*d,Y=y+cos(h)*d,w=w0*(1-i/n)+.0015,W2=w0*(1-(i+1)/n)+.0015;if(abs(X)>1.60||Y<.46||Y>2.13)break;const px=cos(h),py=-sin(h),b=RAYON-.006,p=(x,y)=>[b*sin(x/RAYON),y,b*cos(x/RAYON)];M.sheet([p(x+px*w,y+py*w),p(x-px*w,y-py*w),p(X-px*W2,Y-py*W2),p(X+px*W2,Y+py*W2)],0x1c120c,0,{single:false});x=X;y=Y;l+=d;if(l>.2&&r()<.16&&w0>.008)fente(h+(r()<.5?-1:1)*r(.6,1.1),hypot(x/LX,(y-CY)/LY),long*.35,w0*.5)}}
  for(let i=0;i<13;i++)fente(i/13*tau+r(-.2,.2),1.10,r(.35,.80),r(.009,.018))
  const G=M.geometry();G.setAttribute('sect',new T.BufferAttribute(new Float32Array(M.n).fill(41),1));return G}
 const accroche={ecu:(M,c)=>{M.lathe(0,0,0,[[.54,-.04],[.5,.02],[.26,.09],[0,.12]],c,0,18,{rx:-PI/2});M.lathe(0,0,.02,[[.54,.0],[.5,-.01],[0,-.02]],chene2,g.bois,18,{rx:PI/2});M.lathe(0,0,-.02,[[.55,0],[.52,.06],[.47,.05]],or,0,18,{rx:-PI/2});const s=.62,q=s*.3,b=-s*.16;M.sheet([...Array(8)].map((_,i)=>{const a=-PI/2+PI*i/7;return [q*sin(a),b+q*cos(a),-.15]}),or,0);for(let i=-2;i<=2;i++){const a=i*.62,p=(R9,x)=>[R9*sin(a)+x*cos(a),b+R9*cos(a)-x*sin(a),-.12+.02*abs(i)];M.sheet([p(s*.38,-s*.05),p(s*.38,s*.05),p(s*.6,s*.09),p(s*.6,-s*.09)],or,0)}},
  grille:M=>{for(let k=-2;k<=2;k++){const x=k*.22,h=1.28-.46+.62*.86*sqrt(1-(x/.62)**2);M.strand([[x,-.62,0],[x*1.25,-.25,.10-.05*abs(k)],[x*1.3,.10,.16-.07*abs(k)],[x,-.62+h,0]],()=>.024,iron,0,6)}for(const y of [-.30,.20])M.strand([[-.62,y,0],[-.25,y+.03,.12],[.2,y-.02,.14],[.62,y,0]],()=>.026,iron,0,6)}}
 const NB=min(30,SAUTE.length+6),NE=70,B9=Array.from({length:NB+NE},(_,i)=>({gros:i<NB,p:[0,0,0],v:[0,0,0],q:new T.Quaternion(),w:[0,0,0],s:[.1,.1,.1],t:0,pose:0,sol:0}));let blocs=null,eclats=null,mur=null,pierre=null,objets={}
 const pave=()=>{const b=new T.BoxGeometry(1,1,1,2,2,2).toNonIndexed(),P=b.attributes.position,h=(x,y,z)=>{const s=sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),c=(abs(x)>.4)+(abs(y)>.4)+(abs(z)>.4),k=c===3?1-.26*h(x,y,z):c===2?1-.10*h(x+3,y,z):1+.05*(h(x,y+5,z)-.5);P.setXYZ(i,x*k,y*k,z*k)}b.computeVertexNormals();b.deleteAttribute('uv');return b}
 const loose=(o,x,y,z,h)=>{const R9=z,a=h+x/RAYON;o.p=[R9*sin(a),y,R9*cos(a)]}
 Z.poser=(i,force=1,oeil=0)=>{if(!Z.on||!Z.pret)return false;const h=i*PAS,s=sin(h),c=cos(h);Z.travee=i;Z.cap=h;Z.force=1;Z.reste=18;Z.actif=true;Z.age=0;mur.rotation.y=h;mur.visible=true;mur.updateMatrixWorld();tribunes.breche.value=i;Z.chute=0;pierre.visible=true;poserPierre(0)
  graine=9001+i*77;B9.forEach((o,k)=>{const q=SAUTE[k%SAUTE.length],gros=o.gros;let x,y,z;if(gros){x=q.x;y=q.y;z=RAYON-.02;o.s=[q.w*r(.55,1),q.h*r(.85,1),r(.16,.27)]}else{const a=r(0,tau),e=Math.sqrt(r())*1.05;x=LX*e*sin(a);y=CY+LY*e*cos(a);z=RAYON-.08;const t9=.012+.055*r()**2.4;o.s=[t9*r(.8,1.5),t9*r(.7,1.2),t9*r(.8,1.4)]}
   loose(o,x,y,z,h);const e=hypot(x/LX,(y-CY)/LY),u0=r(gros?1.6:1.5,gros?4.6:9.5)*force*(1.15-.45*e),u=gros&&x*oeil>-.2?min(u0,1.9):u0,l=x*r(1.2,2.9)*force+r(-.7,.7),up=(y-CY)*r(1.0,2.4)+r(.4,gros?2.6:4.8);o.v=[-s*u+c*l,up,-c*u-s*l];o.w=[r(-9,9),r(-7,7),r(-9,9)];o.q.setFromEuler(e9.set(gros?0:r(0,6),h+(gros?0:r(0,6)),0,'YXZ'));o.t=1;o.pose=0});for(const o of [blocs,eclats]){o.visible=true}
  const quoi=i%2?'ecu':'grille',O=objets[quoi+(i%2?(floor(((i+38)%40)/10)%2?1:0):'')];if(O&&typeof toss==='function'){const G=new T.Group();for(const m of O)G.add(new T.Mesh(m.geometry,m.material));G.children.forEach(m=>{m.castShadow=m.receiveShadow=true});world.add(G);v1.set((RAYON-.35)*s,1.45,(RAYON-.35)*c);q1.setFromAxisAngle(v2.set(0,1,0),h);const o=toss(G,quoi==='ecu'?[.55,.55,.08]:[.62,.72,.08],v1.clone(),q1.clone(),[-s*3.4+c*1.9,3.1,-c*3.4-s*1.9],{owner:null,spin:4,quoi:quoi==='ecu'?'ecu':'plaque'});o.mur29=true;o.w?.set(c*-5,2.2,s*5);Z.objet=o}
  return true}
 const poserPierre=(k,y=0,z=0,w=0,x=0)=>{const R9=20.62-z,h=(Z.cap||0)+x/R9;e9.set(-(.10+.52*k)-w,h,.05*k,'YXZ');pierre.quaternion.setFromEuler(e9);pierre.position.set(R9*sin(h),2.33+.02*k-y,R9*cos(h));pierre.updateMatrix();pierre.matrixWorldNeedsUpdate=true}
 Z.pierreA=(k,y,z,w,x)=>{if(Z.actif)poserPierre(k,y,z,w,x)}
 const PAS9=1/90,G9=9.8
 Z.avancer=d=>{if(!Z.actif)return;Z.age+=d;let nb=0,ne=0,vifs=0
  for(const o of B9){if(!o.t)continue;if(!o.pose){vifs++;let h=min(d,.1);while(h>1e-5){const k=min(h,PAS9);h-=k;o.v[1]-=G9*k;for(let c=0;c<3;c++)o.p[c]+=o.v[c]*k;const w=hypot(...o.w)||1e-4;q1.setFromAxisAngle(v2.set(o.w[0]/w,o.w[1]/w,o.w[2]/w),w*k);o.q.premultiply(q1).normalize()
      m1.makeRotationFromQuaternion(o.q);const E=m1.elements,H=.5*(abs(E[1])*o.s[0]+abs(E[5])*o.s[1]+abs(E[9])*o.s[2]),R9=hypot(o.p[0],o.p[2]);if(R9>20.45){const x=o.p[0]/R9,z=o.p[2]/R9,n=o.v[0]*x+o.v[2]*z;o.p[0]=x*20.45;o.p[2]=z*20.45;if(n>0){o.v[0]-=1.3*n*x;o.v[2]-=1.3*n*z}}const y=level(o.p[0],o.p[2])+H*.94
      if(o.p[1]<y){o.p[1]=y;if(o.gros&&o.v[1]<-1.6&&Z.tombe)Z.tombe(o,-o.v[1]);if(abs(o.v[1])<.62){o.v[1]=0;o.sol+=k;const f=Math.exp(-k*(o.gros?7:5));o.v[0]*=f;o.v[2]*=f;for(let c=0;c<3;c++)o.w[c]*=f
        let m=0;for(let c=1;c<3;c++)if(abs(E[c*4+1])*(1/o.s[c])>abs(E[m*4+1])*(1/o.s[m]))m=c;const sg=E[m*4+1]<0?-1:1;v1.set(E[m*4],E[m*4+1],E[m*4+2]).multiplyScalar(sg);q2.setFromUnitVectors(v1,v2.set(0,1,0));q1.identity().slerp(q2,1-Math.exp(-k*14));o.q.premultiply(q1).normalize();if(o.sol>.55){o.pose=1;break}}
       else{o.v[1]*=-.26;o.v[0]*=.62;o.v[2]*=.62;for(let c=0;c<3;c++)o.w[c]*=.55}}}}
   m1.compose(v1.set(...o.p),o.q,v2.set(o.s[0]*Z.force,o.s[1]*Z.force,o.s[2]*Z.force));o.gros?blocs.setMatrixAt(nb++,m1):eclats.setMatrixAt(ne++,m1)}
  if(vifs||Z.force<1||blocs.count!==nb){blocs.count=nb;eclats.count=ne;blocs.instanceMatrix.needsUpdate=eclats.instanceMatrix.needsUpdate=true}}
 Z.cacher=()=>{Z.actif=false;Z.travee=-1;tribunes.breche.value=-1;for(const o of [mur,pierre,blocs,eclats])if(o)o.visible=false;Z.objet=null}
 Z.choisir=(x,z,cap,ecart=0)=>{let best=null,B=9;const y0=level(x,z);for(const i of BONNES){const h=i*PAS,X=20.2*sin(h),Z9=20.2*cos(h),dx=X-x,dz=Z9-z,L=hypot(dx,dz),dir=atan2(-dx,-dz),e=abs(angleDiff(dir,cap+ecart));if(L<3.2)continue
   let ok=true;for(let k=1;k<=12&&ok;k++){const s=k/12,hy=mix(y0+.95,.98,s)+1.0*4*s*(1-s)*.55;if(level(x+dx*s,z+dz*s)>hy-.62)ok=false}for(const l of [17.6,18.6,19.6])for(const w of [-.05,0,.05])if(level(l*sin(h+w),l*cos(h+w))>.05)ok=false;if(!ok)continue
   for(const b of barrels)if((b.state==='ground'||b.state===undefined)&&hypot(b.x-19.3*sin(h),b.z-19.3*cos(h))<1.25)ok=false;if(!ok)continue
   const rase=abs(angleDiff(atan2(dx,dz),h));if(rase>.95)continue;const c=e+.55*rase+(L>27?.3:0)+(L<6?.5:0);if(c<B){B=c;best={i,h,L,dir,e,rase}}}
  return best}
 const roche=()=>{const m=new T.MeshLambertMaterial({color:0xffffff,flatShading:true});m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vR9;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vR9=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz))+vec3(instanceColor.r*17.,instanceColor.g*31.,0.);`)
   s.fragmentShader=`varying vec3 vR9;
   float hR9(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
   float nR9(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hR9(i),hR9(i+vec3(1.,0.,0.)),f.x),mix(hR9(i+vec3(0.,1.,0.)),hR9(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(hR9(i+vec3(0.,0.,1.)),hR9(i+vec3(1.,0.,1.)),f.x),mix(hR9(i+vec3(0.,1.,1.)),hR9(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
   `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   diffuseColor.rgb*=.66+.34*nR9(vR9*8.)+.24*nR9(vR9*31.)+.18*nR9(vR9*90.);diffuseColor.rgb*=1.-.42*smoothstep(.72,.86,nR9(vR9*19.+4.));`)};m.customProgramCacheKey=()=>'pierre-mur29';return m}
 Z.tiedir=()=>{if(Z.tiede||!Z.pret||typeof R.compile!=='function')return;Z.tiede=true;try{for(const o of [blocs,eclats,mur])R.compile(o,camera,world)}catch{}}
 Z.preparer=function*(){while(!tribunes.secteurs.length||!faille.pret||!faille.eclats)yield;const G=batir();yield;mur=Z.mur=new T.Mesh(G,tribunes.secteurs[0].murs[0]);mur.name='mur-brise29';mur.receiveShadow=true;mur.castShadow=true;mur.visible=false;mur.frustumCulled=false;world.add(mur);yield
  {const M=new Mason();M.at(0,-2.33,-20.62,0,()=>Z.pierreDe(M));const G2=M.geometry();G2.setAttribute('sect',new T.BufferAttribute(new Float32Array(M.n).fill(41),1));pierre=Z.pierre=new T.Mesh(G2,tribunes.secteurs[0].murs[0]);pierre.name='pierre-corniche29';pierre.castShadow=pierre.receiveShadow=true;pierre.visible=false;pierre.matrixAutoUpdate=false;world.add(pierre)}yield
  for(const [k,c] of [['ecu1',gueules],['ecu0',azurT],['grille',0]]){const M=new Mason(),G3=new T.Group();accroche[k.replace(/\d/,'')](M,c);const m=M.build(G3);objets[k]=[m&&m.isMesh?m:G3.children[0]]}yield
  const c=new T.Color(),gp=pave();blocs=new T.InstancedMesh(gp,roche(),NB);eclats=new T.InstancedMesh(faille.eclats.geometry,faille.eclats.material,NE);for(const [o,n,k] of [[blocs,NB,1],[eclats,NE,0]]){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.visible=false;o.count=0;o.name=k?'pierres-mur29':'eclats-mur29';for(let i=0;i<n;i++)o.setColorAt(i,c.setRGB(...(k?i%4===0?[.62,.42,.245]:i%3?[.50,.325,.18]:[.70,.49,.30]:i%4===0?[.62,.47,.33]:i%3?[.50,.37,.255]:[.70,.55,.40])).multiplyScalar(r(.78,1.12)));world.add(o)}
  yield;Z.pret=true}
 listeners.push((name,e)=>{if(name==='round'||name==='town')Z.cacher();if(name==='tick'&&Z.actif&&!(typeof fatal==='object'&&fatal.S))Z.avancer(e.d)})
 {const k=Z.preparer(),pas=()=>{if(!Z.pret&&!k.next().done)coulisses.file.push(pas)};coulisses.file.push(pas)}
}
//@@ coup-marteau.js
'use strict'
const coupMarteau={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof murBrise==='object'&&murBrise.poser&&typeof empoigne==='object'&&empoigne.outils){
 const Z=coupMarteau,F=fatal,A=apparat,W9=murBrise,{etape,secousse,clameur}=A.outils,{repere,ici,vers,tourne,cote9,etatDe}=empoigne.outils,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler()
 const T9={part:.46,choc:2.30,bras:4.05,glisse:4.80,assis:5.55,main:6.70,pierre:7.18,verse:7.52,foule:7.85,rend:99,fin:10.9},CHU=.41,PLANTE=W9.rayon?W9.rayon+.05:20.77,ASSIS=20.16,BORD=19.15
 Z.T=T9
 const style=Z.style={nom:'marteau',lent:true,pres:1.52,son:'marteau',coup:3.42,T:T9,
  convient:(p,q)=>{if(!(Z.on&&bot&&fatal.libre()&&p.armed&&p.weapon==='hammer'&&W9.on&&W9.pret&&q.outfit!=='mannequin'&&!q.light&&!p.light&&!q.sanstete11&&!q.tronc10&&!q.jambes33))return false;Z.but=W9.choisir(q.x,q.z,angle(p,q),sensDe9(p)*.35);return !!Z.but},
  allure:S=>{const u=S.u;return u<T9.part-.10?.035:u<T9.part+.08?mix(.035,.55,etape(T9.part-.10,T9.part+.08,u)):u<T9.choc-.03?.62:u<T9.choc+.62?mix(.20,1,etape(T9.choc+.10,T9.choc+.62,u)):1}}
 const sensDe9=p=>p.second||p.cote<0&&(p.geste==='revers'||p.geste==='fauche')?-1:1
 style.debut=S=>{S.sens=S.sens31=sensDe9(S.p);S.but=Z.but;W9.tiedir()}
 const DESCENTE=[[T9.choc,PLANTE,.98,.03],[T9.glisse,PLANTE,.97,.02],[T9.glisse+.24,20.50,.92,-.24],[T9.glisse+.50,20.25,.62,-.10],[T9.assis,ASSIS,.245,.12],[T9.assis+.10,ASSIS+.01,.300,.16],[T9.assis+.24,ASSIS,.245,.13]]
 const descente=u=>{const K=DESCENTE;if(u<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],k=ease((u-a[0])/(b[0]-a[0]));return [mix(a[1],b[1],k),mix(a[2],b[2],k),mix(a[3],b[3],k)]}return K[K.length-1].slice(1)}
 const lieu=(S,u)=>{const b=S.but,H=b.h,sH=sin(H),cH=cos(H);if(u>=T9.choc){const [R9,y,r]=descente(u);return {x:R9*sH,z:R9*cH,y,h:H,r}}
  const s=clamp((u-T9.part)/(T9.choc-T9.part)),k=clamp(u/T9.part),x0=S.Qx[0]-S.dr[0]*S.sens*.10*ease(k)+S.av[0]*.05*k,z0=S.Qx[1]-S.dr[2]*S.sens*.10*ease(k)+S.av[2]*.05*k,X=PLANTE*sH,Z9=PLANTE*cH,haut=max(.42+.016*b.L,mix(4.1,.70,clamp((b.L-4)/9)))
  let h=S.h+PI;h+=angleDiff(S.hv,h)*ease(clamp((u-T9.part)/.42));h+=angleDiff(H,S.hv)*ease(clamp((u-T9.choc+.40)/.40))*(u>T9.part?1:0);return {x:mix(x0,X,s),z:mix(z0,Z9,s),y:mix(S.y0+S.yb0,.98,s)+haut*4*s*(1-s),h,r:0}}
 Z.lieu=lieu
 agonie.poses.mur33=(p,o,A9,d)=>{
  repere(p,p.h);const S=F.S?.q===p?F.S:null,cp=cos(p.h),sp=sin(p.h);let m=A9.mou35
  if(!m){const vu=etatDe(p).vu,loc=v=>{const x=v.x-p.x,z=v.z-p.z;return [cp*x-sp*z,v.y-p.floor,sp*x+cp*z]};m=A9.mou35={b0:loc(vu.b),M:[0,1].map(i=>loc(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),P:[0,1].map(i=>loc(vu.P[i])),VP:[0,1].map(()=>[0,0,0]),e:A9.sens35||1,u:0,a:[0,0,0,0,0],va:[0,0,0,0,0],L:null}}
  const u=S?S.u:max(m.u,T9.verse+.6)+d,e=m.e;d=clamp(u-m.u,0,.05);m.u=u;if(S?.L35)m.L=S.L35;const L=m.L
  let bx=m.b0[0],by=m.b0[1],bz=m.b0[2];if(L){const X=L.x-p.x,Z9=L.z-p.z,k=S?ease(clamp(u/.12)):1;bx=mix(m.b0[0],cp*X-sp*Z9,k);bz=mix(m.b0[2],sp*X+cp*Z9,k);by=mix(m.b0[1],L.y-p.floor,k)}
  const pris=clamp(u/.30),vol=u>=T9.part&&u<T9.choc,mur=u>=T9.choc&&u<T9.glisse,x=u-T9.choc,assis=u>=T9.assis-.08,mur9=L?hypot(L.x,L.z):0,zMur=bz+(W9.rayon-mur9)-.12
  const B=u<T9.part?[-.20*pris,.46*e*ease(pris),.12*pris,.42*e*ease(pris),0]:vol?[-.70+.05*sin(u*7),.10*sin(u*3.3),-.30+.06*sin(u*9),.10*sin(u*4.1+1),0]:mur?[L?.r||0,.02*e,u<T9.choc+.9?-.10:-.24+.05*sin(u*2.1),.16*e,0]:u<T9.assis?[L?.r||0,0,-.12,.05*e,0]
   :u<T9.main-.25?[L?.r||.13,0,-.42+.10*sin((u-T9.assis)*3.2),.10*e*sin((u-T9.assis)*4.2),.22*sin((u-T9.assis)*3.1)]:u<T9.pierre?[.10,0,.16,-.04*e,0]:u<T9.verse?[.02,.05*e,-.40,.12*e,0]:[-.02,-.30*e*ease(clamp((u-T9.verse)/.7)),-.46,-.24*e*ease(clamp((u-T9.verse)/.6)),.10*e]
  const K=u<T9.part?[260,260,120,90,60]:vol?[90,60,60,40,40]:x<.5?[900,420,150,120,80]:[220,70,85,60,50],C9=u<T9.part?[24,24,10,8,9]:vol?[12,9,7,6,8]:x<.5?[52,30,9,9,9]:[26,10,8.5,8,9]
  if(u>=T9.choc&&!m.choc){m.choc=1;m.va[2]+=15;m.va[0]+=6;m.va[3]+=5*e}if(u>=T9.assis&&!m.pose){m.pose=1;m.va[2]-=5}if(u>=T9.pierre&&!m.tape){m.tape=1;m.va[2]-=13;m.va[0]-=2.2}
  const inv=q2;let reste=min(d,.05);do{const h=min(reste,1/120);reste-=h;for(let i=0;i<5;i++){m.va[i]+=((B[i]-m.a[i])*K[i]-m.va[i]*C9[i])*h;m.a[i]+=m.va[i]*h}m.a[2]=clamp(m.a[2],-.62,.50)
   inv.copy(tourne(q1,0,0,0)).invert().multiply(tourne(o.q,m.a[0],0,m.a[1]));const corps=(x,y,z)=>{const c=v2.set(x,y,z).applyQuaternion(inv);return [bx+c.x,by+c.y,bz+c.z]},lie=(q,v,a,mx,mn)=>{const X=q[0]-a[0],Y=q[1]-a[1],Z9=q[2]-a[2],l=hypot(X,Y,Z9)||1e-4,g=clamp(l,mn,mx);if(g!==l){const c=g/l;q[0]=a[0]+X*c;q[1]=a[1]+Y*c;q[2]=a[2]+Z9*c;const n=(v[0]*X+v[1]*Y+v[2]*Z9)/l;if((l>mx)===(n>0)){v[0]-=n*X/l;v[1]-=n*Y/l;v[2]-=n*Z9/l}}}
   for(const i of [0,1]){const s=cote9(i),q=m.M[i],v=m.VM[i],a=corps(s*.435,.47,0),mou=i===(e>0?1:0);let but,raide=80,fr=9,g9=0
    if(u<T9.part)but=corps(s*.36-e*.40*pris,.56,-.52),raide=110
    else if(vol)but=corps(s*(.30+.07*sin(u*9+i*2)),.50+.12*sin(u*11+i*2.4),-.66),raide=70,fr=7
    else if(mur&&!(mou&&u>T9.bras))but=[bx+s*1.02,by+.60+.05*i,zMur],raide=x<.4?620:150,fr=x<.4?30:16
    else if(mur)but=corps(s*.52,-.14,-.20),raide=14,fr=2.2,g9=9.8
    else if(!assis)but=corps(s*.56,.02,-.22),raide=46,fr=6,g9=5
    else if(i===(e>0?0:1)&&u>T9.main-.28&&u<T9.pierre)but=corps(s*(.40+.05*sin(u*15)),.86,-.42),raide=120,fr=12
    else but=[bx+s*.60,.125,bz-.16],raide=60,fr=8,g9=6
    v[1]-=g9*h;const f=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h;v[c]*=f;q[c]+=v[c]*h}lie(q,v,a,.655,.24);if(q[1]<.12){q[1]=.12;if(v[1]<0)v[1]*=-.25;v[0]*=Math.exp(-h*8);v[2]*=Math.exp(-h*8)}}
   for(const i of [0,1]){const s=cote9(i),q=m.P[i],v=m.VP[i],a=corps(s*.222,.036,0);let but,raide=90,fr=10
    if(u<T9.part)but=[m.P[i][0],.151+.10*ease(clamp((u-.15)/.3)),m.P[i][2]],raide=60
    else if(vol)but=corps(s*(.20+.05*sin(u*8+i)),-.10+.10*sin(u*10+i*2.7),-.64),raide=80,fr=7
    else if(mur)but=[bx+s*.50,by-.52,zMur+.02],raide=x<.4?560:140,fr=x<.4?28:15
    else but=[bx+s*(assis?.36:.34),.151,bz-(assis?.64:.50)],raide=assis?120:60,fr=assis?12:7
    const f=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h;v[c]*=f;q[c]+=v[c]*h}lie(q,v,a,.70,.30);if(q[1]<.151){q[1]=.151;if(v[1]<0)v[1]*=-.2}}
  }while(reste>1e-6)
  ici(o.b,bx,by,bz);tourne(o.q,m.a[0],0,m.a[1]);o.k.copy(o.q);o.h.setFromEuler(e9.set(m.a[2],m.a[4],m.a[3]))
  for(const i of [0,1]){const s=cote9(i);ici(o.M[i],...m.M[i]);if(mur)vers(o.C[i],s*.4,-.7,-.5);else o.C[i].set(s*.9,-.4,.3).applyQuaternion(o.q);ici(o.P[i],...m.P[i]);if(vol||u<T9.part)o.G[i].set(s*.25,.8,-.5).applyQuaternion(o.q);else vers(o.G[i],s*(mur?.9:.35),mur?.1:1,mur?-.6:-.25)
   if(u<T9.part)tourne(o.F[i],-.2*pris,-s*.2,0);else if(vol)tourne(o.F[i],.95+.2*sin(u*10+i),-s*.25,0);else if(mur)tourne(o.F[i],.35,-s*.9,0);else tourne(o.F[i],assis?1.0:.6,-s*.42,0)}}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'mur33',i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9,sens35:S.sens};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const suite=ecu=>[[1+T9.part+1.30,{b:[.10,-.14,-.62],a:[-.30,-.02,-.50],l:[.30,-1.05],c:{rx:.42,ry:.08,rz:0,bas:.27,tx:-.06,ty:0},s:[-.10,-.10,.08,.12],v:1}],
  [1+3.0,{b:[.20,.06,-.50],a:[-.42,.10,-.24],l:[.05,-1.22],c:{rx:.10,bas:.05},s:[-.04,-.04,.04,.06]}],...(ecu?[[1+T9.foule+.04,{c:{rx:.10,tx:-.04}}],[1+T9.foule+.36,{c:{rx:.24,rz:-.10,ty:.42,tx:-.16}}],[1+T9.foule+.62,{}],[1+T9.foule+.88,{c:{rz:.10,ty:-.30,tx:-.16}}],[1+T9.foule+1.14,{}],[1+T9.foule+1.50,{c:{rx:0,rz:0,tx:.04,ty:0}}]]:[[1+T9.foule+.04,{}],[1+T9.foule+.42,{a:[-.10,.90,-.40],c:{rx:.05,tx:-.12,rz:-.05}}],[1+T9.foule+1.18,{}],[1+T9.foule+1.50,{a:[-.50,.10,-.16],c:{rx:0,rz:0,tx:.04}}]]),[1+T9.foule+1.95,{b:[.50,.42,-.24],l:[.95,2.15],c:{rx:-.05,bas:0,tx:.08},v:1}],[1+T9.fin+.3,{}]]
 const tourner=ecu=>({droit:A.outils.film([0,{w:0,b:[.60,.26,.14],a:[-.36,.11,-.40],l:[-2.05,.34],c:{rx:.04,ry:-.92,rz:-.05,bas:.14,tx:.10,ty:.40},s:[-.06,.20,.08,-.28]}],[1,{w:1,b:[.80,.30,-.33],a:[-.46,.28,-.16],l:[-.10,.07],c:{rx:.14,ry:.20,rz:.03,bas:.13,tx:-.02,ty:0},s:[-.12,-.10,.10,.10]}],[1+T9.part-.04,{b:[.74,.28,-.44],l:[.12,.04],c:{rx:.18,ry:.36,rz:.04,bas:.15,tx:-.08,ty:-.10}}],
   [1+T9.part+.26,{b:[-.44,.26,-.52],a:[-.62,.24,.14],l:[1.70,.10],c:{rx:.12,ry:.92,rz:.10,bas:.10,tx:-.16,ty:-.40},v:1}],[1+T9.part+.95,{b:[-.40,.18,-.56],l:[1.62,-.04],c:{ry:.78,rz:.08}}],...suite(ecu)),
  revers:A.outils.film([0,{w:0,b:[-.28,.38,-.36],a:[-.54,.12,.10],l:[2.15,.34],c:{rx:.04,ry:1.02,rz:.05,bas:.14,tx:-.10,ty:-.44},s:[-.08,-.28,.06,.20]}],[1,{w:1,b:[.25,.30,-.60],a:[-.56,.20,.06],l:[.49,.07],c:{rx:.14,ry:.90,rz:-.03,bas:.13,tx:.04,ty:-.30},s:[-.10,.10,.12,-.10]}],[1+T9.part-.04,{b:[.32,.28,-.60],l:[.26,.04],c:{rx:.18,ry:.68,rz:-.04,bas:.15,tx:.08,ty:-.10}}],
   [1+T9.part+.26,{b:[.72,.30,-.14],a:[-.50,.24,-.10],l:[-1.55,.10],c:{rx:.12,ry:-.78,rz:-.10,bas:.10,tx:.16,ty:.38},v:1}],[1+T9.part+.95,{b:[.70,.22,-.18],l:[-1.48,-.04],c:{ry:-.62,rz:-.08}}],...suite(ecu))}),FILM=[tourner(false),tourner(true)]
 const calme=p=>{const e=p.elan9;if(e){e.lx=p.x;e.lz=p.z;e.vx=e.vz=0}}
 style.geste=S=>{const p=S.p,u=S.u,film=S.film35||=FILM[+!!hasShield(p)][(S.sens>0)===!p.gaucher?'droit':'revers'];if(p.elan9)p.elan9.t=9;calme(p);calme(S.q);const m=S.geste=A.outils.poser(p,film,u<0?0:1+u)
  if(u<0){const w=etape(.25,1.15,S.t),x=.8*etape(F.T.lache+.16,F.T.lache+F.T.arrive+.20,S.t)**2,o=film[0],n=film[1];m.b=o.b.map((v,i)=>mix(v,n.b[i],x));m.a=o.a.map((v,i)=>mix(v,n.a[i],x));for(const k of ['rx','ry','rz','bas','tx','ty'])m[k]=mix(o.c[k]||0,n.c[k]||0,x)*w;m.w=w;p.point=o.l.map((v,i)=>mix(i?.44:-.337,mix(v,n.l[i],x),w));m.s=w>.4?o.s:null}
  if(p.gaucher){const a9=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-a9[0],a9[1],a9[2]];for(const k of ['ry','rz','ty'])m[k]*=-1;if(p.point)p.point[0]*=-1}
  p.pose=(A9,B9)=>{A9.lerp(v2.set(...m.a),m.w);B9.lerp(v3.set(...m.b),m.w)}}
 {const c0=fight.corps,K9=['px','py','pz','rx','ry','rz','tx','ty','tz'];fight.corps=(p,d)=>{const o=c0?.(p,d),S=F.S,m=p.mise9;if(!o||!m||p!==S?.p||S.style!==style)return o;const w=etape(.25,1.0,S.t);for(const k of K9)o[k]=mix(o[k]||0,m[k]||0,w);return o}}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),S=F.S;if(!o||p!==S?.p||S.style!==style)return o;const w=1-etape(.25,1.0,S.t);o.pos.multiplyScalar(w);o.rot.set(o.rot.x*w,o.rot.y*w,o.rot.z*w);o.tour*=w;o.sweep*=w;return o}}
 {const an=animate;animate=function(p,d){an(p,d);const S=F.S;if(S&&S.style===style&&p===S.p)p.rig.position.z*=1-etape(.25,1.0,S.t)}}
 const libre=(p,oui)=>{if(oui&&!p.vus35){p.vus35=[];p.root.traverse(o=>{if(o.isMesh&&o.frustumCulled){o.frustumCulled=false;p.vus35.push(o)}})}else if(!oui&&p.vus35){for(const o of p.vus35)o.frustumCulled=true;p.vus35=null}}
 listeners.push(name=>{if(name==='round'||name==='town')for(const p of fighters)libre(p,false)})
 style.contact=S=>{const q=S.q,p=S.p;libre(q,true);q.h=S.h+PI;q.dir=S.h;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);S.Qx=[q.x,q.z];S.Px=[p.x,p.z];S.y0=q.floor;S.yb0=.86;{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2]]}
  S.but=W9.choisir(q.x,q.z,S.h,S.sens*.35)||S.but;const H=S.but.h,dx=PLANTE*sin(H)-q.x,dz=PLANTE*cos(H)-q.z,l=hypot(dx,dz)||1;S.hv=atan2(dx,dz);S.f=[dx/l,dz/l];S.capP=atan2(-(PLANTE*sin(H)-p.x),-(PLANTE*cos(H)-p.z));S.cam=angleDiff(atan2(PLANTE*sin(H)-S.f[0]*3,PLANTE*cos(H)-S.f[1]*3),H)>0?-1:1;S.dos=(q.x-p.x)*-S.f[1]+(q.z-p.z)*S.f[0]>=0?1:-1
  for(const s of [S.cam,-S.cam])if([[1.7,3.0],[2.7,3.9],[3.1,4.5]].every(([a,r])=>level((W9.rayon-r)*sin(H+s*a/W9.rayon),(W9.rayon-r)*cos(H+s*a/W9.rayon))<.1)){S.cam=s;break}
  S.C=[q.x,q.floor+1,q.z];coupCote.mines?.(q);const c=T9.choc,e=-S.sens
  S.mimes29=[[0,'serre31',0,0,.10*S.sens,.30,.9],[T9.part-.06,'peur31',0,-.10,0,.22,1],[1.05,'peur31',.10,-.16,.05,.24,1],[1.7,'quoi31',-.05,-.10,0,.22,.4],[c,'serre31',0,.05,0,.34,1],[c+.62,'sonne31',.05,.05,.12,.40,.3],[c+1.35,'sonne31',-.08,-.05,-.06,.36,0],[T9.bras+.10,'quoi31',e*-.18,-.20,0,.26,0],[T9.glisse,'ouf31',0,-.05,0,.34,0],[T9.assis,'serre31',0,0,0,.34,.6],[T9.assis+.30,'sonne31',0,.05,.08,.38,0],[T9.main-.30,'quoi31',0,.10,0,.24,.2],[T9.main+.02,'ouf31',.02,.08,0,.22,.4],[T9.pierre,'serre31',0,-.05,0,.34,1],[T9.pierre+.22,'sonne31',.06,.12,.16,.46,.2],[T9.verse+.5,'sonne31',-.05,.0,.10,.42,0],[T9.foule+1.6,'mort31',0,.05,.03,.55,0]];S.cils29=[[c+.02,.16],[c+1.0,.10],[T9.bras+.30,.08],[T9.assis+.55,.09],[T9.main-.10,.08]]}
 style.avant=(S,ds)=>{const q=S.q,p=S.p,u=S.u;if(u<0)return;const L=S.L35=lieu(S,u),R9=hypot(L.x,L.z),k=R9>BORD?BORD/R9:1;q.x=L.x*k;q.z=L.z*k;q.h=L.h;q.dir=L.h+PI;q.floor=level(q.x,q.z)
  const tour=S.sens*tau*ease(clamp((u-T9.part)/1.02)),w=ease(clamp((u-T9.part-1.15)/.8));p.x=S.Px[0]+S.av[0]*.16*ease(clamp(u/.5));p.z=S.Px[1]+S.av[2]*.16*ease(clamp(u/.5));p.h=S.h+tour+angleDiff(S.capP,S.h)*w;p.dir=p.h}
 const jeter9=(x,y,z,vx,vy,vz,s,l,c,o)=>F.poudre?.jette(4,x,y,z,vx,vy,vz,s,l,c,o)
 const auMur=(S,t9,y,r)=>{const h=S.but.h+t9/W9.rayon,R9=W9.rayon-r;return [R9*sin(h),y,R9*cos(h)]}
 Z.choc=S=>{const H=S.but.h,n=[-sin(H),-cos(H)],l=[cos(H),-sin(H)],q=S.q;W9.poser(S.but.i,1,S.cam);fatal.onde29?.(S,19.7*sin(H),19.7*cos(H),1.05,{fentes:0,balaie:3.2,foule:false,nu:true});secousse?.(1.25);cohue.saut={t,f:1.6,h:H,k:1,pres:1}
  for(let i=0;i<78;i++){const a=Math.random()*tau,e=Math.sqrt(Math.random()),x=1.05*e*sin(a),y=1.25+.95*e*cos(a),[X,Y,Z9]=auMur(S,x,max(.2,y),.10),v=1.2+5.4*Math.random()*(1.2-.6*e),w=x*1.9+(Math.random()-.5)*1.6,up=(y-1.1)*1.5+.3+1.3*Math.random();jeter9(X,Y,Z9,n[0]*v+l[0]*w,up,n[1]*v+l[1]*w,.34+.52*Math.random(),(1.3+1.7*Math.random())*(abs(x)<.72&&y>.75?.52:1),i%3?0xcfb795:i%2?0xe9dcc6:0xa8896a,{w:.55,p:.30})}
  for(let i=0;i<46;i++){const x=(Math.random()-.5)*2.4,[X,,Z9]=auMur(S,x,.1,.75+.5*Math.random()),v=2.6+4.2*Math.random(),w=x*2.6+(Math.random()-.5)*3.4;jeter9(X,level(X,Z9)+.07,Z9,n[0]*v+l[0]*w,.35+.9*Math.random(),n[1]*v+l[1]*w,.30+.34*Math.random(),.6+.7*Math.random(),i%3?0xe3e8f1:0xd3bc97,{w:.6,p:.36})}
  if(typeof saisons12==='object'&&saisons12.air.neige>.25)for(let i=0;i<54;i++){const x=(i%2?1:-1)*(1.3+4.2*Math.random()),[X,,Z9]=auMur(S,x,2.5,-.05+.4*Math.random()),r=abs(x)*.05;jeter9(X,2.50-r*Math.random(),Z9,n[0]*(.2+.5*Math.random()),-.2-1.3*Math.random()-r,n[1]*(.2+.5*Math.random()),.20+.34*Math.random(),1.1+.9*Math.random(),0xf4f7ff,{w:.5,p:.9})}
  const o=F.envoler?.(S,{vers:[0,0],haut:3.0});if(o){o.v.set(n[0]*2.6-l[0]*S.cam*1.7,3.4,n[1]*2.6-l[1]*S.cam*1.7);o.w?.set(l[0]*6,1.4,l[1]*6)}
  signal('fatal',{acte:'sol',p:S.p,q})}
 const gravier=(S,n,y,r=.15)=>{for(let i=0;i<n;i++){const [X,Y,Z9]=auMur(S,(Math.random()-.5)*1.5,y+.2*(Math.random()-.5),r),v=.2+.5*Math.random();jeter9(X,Y,Z9,-sin(S.but.h)*v,-.1-.5*Math.random(),-cos(S.but.h)*v,.12+.16*Math.random(),.7+.6*Math.random(),0xc7ae8c,{w:.4,p:.2})}}
 const pierre=(S,u)=>{const x=u-(T9.pierre-CHU),b=u<5.95?.16:.16+.34*(.5-.5*cos((u-5.95)*6.2))*clamp((u-5.95)/.35);if(x<0)return W9.pierreA(b,0,0,0,0);if(x<CHU){const k=x/CHU;return W9.pierreA(mix(b,1,ease(k*1.6)),4.9*x*x,.44*ease(clamp(k*1.3)),x*1.5,0)}
  const z=x-CHU,s=S.cam,y0=4.9*CHU*CHU,sol=2.33-.215,y=y0-(1.55*z-4.9*z*z),tz=.70,k=min(z,tz);if(y<sol)W9.pierreA(1,y,.44+.55*k,CHU*1.5+3.4*k,s*1.25*k);else{const r=min(1,(z-tz)*5);W9.pierreA(1,sol,.44+.55*tz,mix(CHU*1.5+3.4*tz,PI-.62,r),s*1.25*tz)}}
 Z.creuser=S=>{if(typeof cabosser!=='function')return;const q=S.q,g=S.sens,ou=(a,b,y)=>v1.set(q.x-S.av[0]*a+S.dr[0]*g*b,q.floor+y,q.z-S.av[2]*a+S.dr[2]*g*b).clone(),o={h:S.h,geste:'revers',cote:g};for(const [a,b,y,f] of [[.30,.22,.98,1.7],[.36,.06,1.03,1.15],[.20,.34,1.05,1.1],[.31,.20,.84,1.0]])cabosser(q,'torse',ou(a,b,y),'hammer',{...o,force:f})}
 Z.labourer=S=>{const n=[-S.f[1],S.f[0]];for(const s of [-1,1])for(const [d,l] of [[.75,1.25],[1.75,.95]]){const a=d+(s>0?.16:0);mark(S.Qx[0]+S.f[0]*a+n[0]*s*.17,S.Qx[1]+S.f[1]*a+n[1]*s*.17,S.hv,.20,l)}
  fatal.onde29?.(S,S.Qx[0],S.Qx[1],.85,{fentes:0,balaie:2.8,gerbe:false})}
 Z.sillage=(S,d)=>{const L=S.L35,y=level(L.x,L.z),bas=clamp(1.15-(L.y-y-.5)/2.2);if(bas<=0||hypot(L.x,L.z)>BORD+.6)return;const n=[-S.f[1],S.f[0]],neige=typeof saisons12==='object'&&saisons12.air.neige>.25;S.sol35=(S.sol35||0)+d*150*bas
  while(S.sol35>1){S.sol35-=1;const s=Math.random()<.5?-1:1,e=.10+.34*Math.random(),a=(Math.random()-.5)*.9,v=(1.5+2.3*Math.random())*bas,k=Math.random();jeter9(L.x+n[0]*s*e-S.f[0]*a,y+.05,L.z+n[1]*s*e-S.f[1]*a,n[0]*s*v+S.f[0]*(1.6+1.2*k),(.5+1.5*Math.random())*bas,n[1]*s*v+S.f[1]*(1.6+1.2*k),.18+.30*Math.random(),.8+.8*Math.random(),neige?[0xe6ebf4,0xd9e0ec,0xf0f3f8][floor(k*3)]:[0xcdb18a,0xbfa27c,0xd8c19c][floor(k*3)],{w:.5,p:.42})}}
 const vif=typeof sangvif==='object'?sangvif:null
 const YEUX=[[0,.4,.0,.6,0],[T9.part,0,-.2,3,-.2],[T9.choc,0,.1,3,.2],[T9.bras+.05,.5,-.3,.8,-.5],[T9.assis+.4,0,0,3,.2],[T9.main-.3,0,.05,2.2,.4],[T9.pierre,0,.3,.6,.9],[T9.verse+.6,0,0,2,0]]
 style.pas=(S,d,ds)=>{const u=S.u,q=S.q;coucher(S)
  if(u>=0){let i=0;while(i<YEUX.length-2&&u>YEUX[i+1][0])i++;const a=YEUX[i],b=YEUX[i+1],k=ease(clamp((u-a[0])/(b[0]-a[0])*1.6));q.regard18=[1,2,3,4].map(j=>mix(a[j],b[j],k)).concat(0)}
  if(u>=.02)S.uneFois('fer',()=>{Z.creuser(S)
   if(hasShield(q)){q.ecu=false;signal('shield',{p:q,h:q.h+PI});const o=heap.findLast(x=>x.owner===q&&x.quoi==='ecu');if(o){S.ecu35=o;o.v.set(-S.av[0]*1.2-S.dr[0]*S.sens*2.6,3.6,-S.av[2]*1.2-S.dr[2]*S.sens*2.6);o.w?.set(S.dr[0]*7,2,S.dr[2]*7)}}
   const h=S.p.sword;h.updateWorldMatrix(true,false);v1.setFromMatrixPosition(h.matrixWorld);for(let i=0;i<14;i++){const a=i/14*tau;jeter9(q.x+S.dr[0]*S.sens*.3,q.floor+1.0,q.z+S.dr[2]*S.sens*.3,cos(a)*.8,sin(a)*.8,sin(a+1)*.5,.10+.10*Math.random(),.6,0xe6e2da,{w:.4,p:.2})}
   if(vif?.on&&gore){q.face?.getWorldPosition(v1);for(let i=0;i<14;i++){const e=(Math.random()-.8)*1.3*S.sens,f=(Math.random()-.3)*.9;vif.jeter([v1.x,v1.y-.12,v1.z],[-S.dr[0]*e+S.av[0]*f,1.2+1.6*Math.random(),-S.dr[2]*e+S.av[2]*f],.006+.011*Math.random()**2)}}})
  if(S.ecu35&&u>=.02&&u<T9.part){const g9=S.ecu35.g,k=d*Math.exp(-(u-.02)*2.2);g9.position.x+=S.ecu35.v.x*k;g9.position.y+=k*.7;g9.position.z+=S.ecu35.v.z*k;g9.quaternion.premultiply(q1.setFromAxisAngle(v1.set(S.dr[0]*.8,.5,S.dr[2]*.8).normalize(),k*9))}
  if(u>=T9.part)S.uneFois('part',()=>{secousse?.(.6);Z.labourer(S);if(S.ecu35){const n9=[-S.f[1]*S.dos,S.f[0]*S.dos];S.ecu35.v.set(-S.f[0]*1.4+n9[0]*2.6,-.6,-S.f[1]*1.4+n9[1]*2.6)}if(q.armed&&q.weapon!=='hands'){const o=fight.unhand(q,S.h+PI*.5*S.sens,1.0)?.flying;if(o)o.v.set(S.dr[0]*S.sens*1.6+S.av[0]*1.2,3.0,S.dr[2]*S.sens*1.6+S.av[2]*1.2)}for(let i=0;i<26;i++){const h=i/26*tau,v=1.4+1.6*Math.random();jeter9(S.Qx[0]+sin(h)*.3,S.y0+.08,S.Qx[1]+cos(h)*.3,sin(h)*v+S.f[0]*1.4,.3+.9*Math.random(),cos(h)*v+S.f[1]*1.4,.26+.26*Math.random(),.9+.7*Math.random(),0xdfe4ee,{w:.42,p:.25})}clameur?.(.7)})
  if(u>T9.part+.05&&u<T9.choc-.05){Z.sillage(S,d);S.sil=(S.sil||0)+d*46;while(S.sil>1){S.sil-=1;const L=S.L35;jeter9(L.x+(Math.random()-.5)*.6,L.y+.2+(Math.random()-.3)*.8,L.z+(Math.random()-.5)*.6,S.f[0]*2.2,.1+.3*Math.random(),S.f[1]*2.2,.12+.20*Math.random(),.5+.4*Math.random(),0xe6eaf2,{w:.35,p:.18})}}
  if(u>=T9.choc){S.uneFois('choc',()=>Z.choc(S));W9.avancer(ds);if(u>=T9.part)pierre(S,u);const n=Math.floor((u-T9.choc)/.34);if(S.gra!==n&&u<T9.assis+.8){S.gra=n;gravier(S,3,u<T9.glisse?2.05:1.2)}
   if(u>T9.assis-.04)S.uneFois('assis',()=>{secousse?.(.30);for(let i=0;i<20;i++){const h=i/20*tau,v=.7+.9*Math.random(),L=S.L35;jeter9(L.x+sin(h)*.4,.07,L.z+cos(h)*.4,sin(h)*v,.2+.5*Math.random(),cos(h)*v,.22+.18*Math.random(),.9+.6*Math.random(),0xd8c6a8,{w:.42,p:.25})}})
   if(u>T9.pierre-CHU-.02)S.uneFois('lache',()=>gravier(S,8,2.2,.35))
   if(u>=T9.pierre)S.uneFois('tete',()=>{secousse?.(.42);const [X,Y,Z9]=auMur(S,0,1.42,W9.rayon-ASSIS+.02);for(let i=0;i<26;i++){const h=i/26*tau,v=.8+1.5*Math.random();jeter9(X,Y,Z9,sin(h)*v,.3+1.1*Math.random(),cos(h)*v,.12+.16*Math.random(),.6+.6*Math.random(),0xd9c7a6,{w:.4,p:.25})}})}
  else W9.actif&&W9.cacher()
  if(u>T9.choc+.35&&u<T9.foule-.1)tribunes.chutBut=max(tribunes.chutBut||0,.8);if(vif?.on)vif.avancer(ds);if(u>T9.foule)S.uneFois('foule',()=>{tribunes.chutBut=0;cheer(2);clameur?.(1.8)})}
 const debout=()=>clamp((1.05-camera.aspect)/.4)
 style.vue=(S,O)=>{const {la,courbe,autour,sortir}=O,t9=S.t,u=S.u,P9=F.T,g=S.sens||1,B=S.sol,P1=debout()
  if(u<0){const [l,c0,y]=la(S,S.p,1),[m,e,h]=la(S,S.q,1),K=[[.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[P9.moi-.42,...autour(1.90,2.8,.40,.12),.42,.05,1.30,52,.05,0],
    [P9.moi-.40,l+1.34,c0+g*1.50,y+.02,l+.24,c0+g*.24,y-.10,43,.08*g,1],[P9.moi+.50,l+1.14,c0+g*1.20,y+.10,l+.02,c0+g*.02,y-.08,34,.03*g,1],[P9.moi+.52,m-1.26,e+g*1.50,h-.06,m-.02,e,h-.02,31,.03*g,1],[P9.lui+.44,m-1.10,e+g*1.32,h+.02,m-.02,e,h-.02,28.5,.02*g,1],
    [P9.lui+.46,m-.30,e+g*1.96,B+.50,l+.20,c0+g*.34,B+1.24,54,-.03*g,0],[P9.lache+.62,m-.42,e+g*1.80,B+.52,l+.34,c0+g*.36,B+1.20,51,-.02*g,0],[P9.lache+1.10,m-.44,e+g*1.78,B+.53,l+.40,c0+g*.36,B+1.18,50,-.02*g,0]]
   S.vue0=courbe(K,t9);return sortir(S.vue0,{serre:1,k:etape(0,.62,t9),de:t9<.7,net:t9>P9.moi-.41&&t9<P9.lui+.40?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.6}))(t9<P9.moi+.51?S.p:S.q):null},1)}
  const [L1,G]=S.Q,en=(x,z)=>{const X=x-S.x,Z9=z-S.z;return [X*S.av[0]+Z9*S.av[2],X*S.dr[0]+Z9*S.dr[2]]},w=(t,y,r)=>{const [X,,Z9]=auMur(S,t*S.cam,y,r);return [...en(X,Z9),y-0]},vers9=(t,a,b,f,r=0)=>[t,...a,...b,f,r,0],f=[S.f[0]*S.av[0]+S.f[1]*S.av[2],S.f[0]*S.dr[0]+S.f[1]*S.dr[2]],n=[-f[1],f[0]],L=S.L35||lieu(S,u),[ql,qc]=en(L.x,L.z),qy=L.y
  if(u<T9.part+.02){const k=u/(T9.part+.02),w9=mix(-.10,-.80,ease(k*.5+.5*k*k)),r=mix(2.30,2.16,k)*(1+.42*P1);return sortir([L1-.05+sin(w9)*r,G+g*(.12+cos(w9)*r),B+mix(1.46,1.16,k),L1-mix(.22,.10,k),G+g*mix(.18,.02,k),B+mix(1.24,1.30,k),mix(47,45,k)+8*P1,mix(.02,-.05,k)*g,0],{serre:.7,dessus:1,biais:0},1,true)}
  const [pl,pc]=en(S.p.x,S.p.z);if(u<1.24){const k=ease(clamp((u-T9.part)/.8)),r=mix(2.5,2.9,k),d9=mix(2.05,1.35,k)*S.dos;return sortir([pl-f[0]*r+n[0]*d9,pc-f[1]*r+n[1]*d9,B+mix(2.25,2.15,k),ql,qc,qy+.15,mix(58,36,k)+10*P1,.02*g,0],{serre:0,dessus:1,biais:0},1,true)}
  if(u<1.92){const k=(u-1.24)/.68,s=S.cote35??=[1,-1].map(s=>{let h=0;for(let i=0;i<=6;i++){const M=lieu(S,1.24+.68*i/6);for(const d of [1.2,2.5])h=max(h,level(M.x-S.f[1]*s*d,M.z+S.f[0]*s*d))}return [h+(hypot(L.x-S.f[1]*s*2.5,L.z+S.f[0]*s*2.5)>18.6?2:0),s]}).sort((x,y)=>x[0]-y[0])[0][1],N=[-S.f[1]*s,S.f[0]*s],[nl,nc]=[N[0]*S.av[0]+N[1]*S.av[2],N[0]*S.dr[0]+N[1]*S.dr[2]];const r9=2.45+.75*P1;return sortir([ql+nl*r9+f[0]*mix(-.95,.30,k)*(1-.5*P1),qc+nc*r9+f[1]*mix(-.95,.30,k)*(1-.5*P1),qy+mix(-.16,.12,k),ql-f[0]*.10,qc-f[1]*.10,qy+.40,51+17*P1,mix(.05,-.03,k)*s,0],{serre:0,dessus:1,biais:0},1,true)}
  if(u<T9.foule){const F1=v=>v+v*.22*P1,K=[vers9(1.92,w(3.05,.74,4.5),w(.35,1.45,.9),F1(58),.03),vers9(T9.choc,w(2.66,.78,3.9),w(.20,1.40,.7),F1(56),.02),vers9(3.30,w(1.70,.95,3.0),w(.02,1.44,.1),F1(48),0),
    vers9(3.32,w(.46,1.62,2.65),w(.0,1.84,.1),F1(40),0),vers9(T9.bras-.05,w(.16,1.80,1.95),w(.0,1.92,.1),F1(38),0),vers9(4.62,w(.14,1.78,2.05),w(.0,1.86,.1),F1(39),0),
    vers9(4.64,w(-.80,1.10,3.2),w(.0,1.44,.2),F1(45),-.01),vers9(T9.assis,w(-.70,.92,3.0),w(.0,1.00,.4),F1(44),0),vers9(5.94,w(-.66,.90,2.9),w(.0,1.00,.4),F1(43),0),
    vers9(5.96,w(.62,1.42,1.95),w(.0,2.26,.05),F1(42),.03),vers9(6.58,w(.52,1.46,1.80),w(.0,2.30,.05),F1(38),.02),
    vers9(6.60,w(.40,1.10,2.95),w(.0,1.30,.4),F1(48),0),vers9(T9.pierre,w(.32,1.10,2.80),w(.0,1.28,.4),F1(47),0),vers9(T9.verse+.12,w(.26,1.04,2.55),w(.0,1.04,.4),F1(43),0),vers9(T9.foule,w(.24,1.02,2.50),w(-.04,.98,.4),F1(42),0)];return sortir(courbe(K,u),{serre:.4,dessus:1,biais:0},1,true)}
  const E=w(0,1.10,.4),k=clamp((u-T9.foule)/1.15);if(u<T9.foule+1.16)return sortir([pl+f[0]*mix(2.05,1.80,k)+n[0]*mix(.95,.70,k)*S.cam,pc+f[1]*mix(2.05,1.80,k)+n[1]*mix(.95,.70,k)*S.cam,B+1.18,pl,pc,B+1.34,44+12*P1,0,0],{serre:0,dessus:1,biais:0},1,true)
  if(u<T9.foule+2.06){const z=clamp((u-T9.foule-1.16)/.9),e9=1.30-.30*min(1,P1*1.8);return sortir([pl-f[0]*3.3+n[0]*e9*S.cam,pc-f[1]*3.3+n[1]*e9*S.cam,B+1.42,E[0],E[1],1.30,mix(23,19,z)+8*P1,0,0],{serre:0,dessus:1,biais:0},1,true)}
  return sortir(courbe([vers9(T9.foule+2.08,w(.95,1.12,3.9+1.6*P1),w(.0,1.24,.2),50,0),vers9(T9.fin,w(.80,1.20,4.4+1.8*P1),w(.0,1.24,.2),49,0)],u),{serre:.3,dessus:1,biais:0},1,true)}
 F.styles.unshift(style)
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.marteau=[style.coup,15.9,1.24];const v0=B.aVenir,porte9=p=>p?.armed&&p.weapon==='hammer';B.aVenir=()=>{const L=v0();if(Z.on&&F.on&&bot&&fatal.libre()&&!roam?.active&&(porte9(a)||porte9(b))&&!L.includes('marteau'))L.push('marteau');return L}}}
 style.fin=S=>{S.q.regard18=null;tribunes.chutBut=0;if(cohue.saut)cohue.saut.pres=0;if(S.u>=0&&S.but&&S.hv!==undefined&&S.u<T9.fin-.2){const q=S.q,H=S.but.h;if(!W9.actif)W9.poser(S.but.i,1);S.L35={x:ASSIS*sin(H),z:ASSIS*cos(H),y:.245,h:H,r:.13};const m=q.agonie?.mou35;if(m){m.L=S.L35;m.choc=m.pose=m.tape=1;m.u=T9.verse+1}q.x=BORD*sin(H);q.z=BORD*cos(H);q.h=H;q.floor=level(q.x,q.z);pierre({...S,cam:S.cam||1},T9.fin)}}
 {const c0=contacts;contacts=(...r)=>{if(F.S?.style!==style)return c0(...r);for(const p of fighters)terrain(p)}}
}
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
 const varies=()=>[typeof coupToupie==='object'&&coupToupie,typeof coupFontaine==='object'&&coupFontaine,typeof coupDemi==='object'&&coupDemi].filter(Boolean)
 F.dire29=S=>(S.p.cote<0?1:0)|(S.p.second?2:0)|(varies().some(U=>U.style===S.style)?4:0)
 F.suivre29=(p,k)=>{if(!Number.isInteger(k)||k<0||k>7)return p.second?-1:1;p.second=!!(k&2);for(const U of varies())U.tour=k>>2&1;return k&1?-1:1}
 listeners.push(n=>{if(n!=='round')return;const g=typeof equipe33==='object'&&equipe33.on?equipe33.g?.n:wire?.n;if(g==null)return;let h=7;for(const c of String(g))h=Math.imul(h^c.charCodeAt(0),0x01000193);h=Math.imul(h^h>>>15,0x2c1b3c6d);h^=h>>>12;varies().forEach((U,i)=>{U.tour=h>>>3*i+2&1})})
 tells.push(o=>{const S=F.S;if(!wire||wire.equipe||!S||S.q!==a)return;o.p=0;o.Z9=S.p.geste||'';o.K9=F.dire29(S)})
 const lancer=d=>{
  const w=wire,g=typeof d.Z9==='string'&&d.Z9.length<14?d.Z9:null;if(g===null||g&&!Object.hasOwn(gestes,g)||F.S||!F.on||!F.moi||stage||closing>0||ended||roam?.active||!a.hp||a.air||b.air||/^(fall|lutte|held|hold|agonie)$/.test(a.k)||/^(lutte|held|hold|agonie)$/.test(b.k)||a.light||b.light)return false
  const avant={k:a.k,u:a.u,d:a.d,geste:a.geste,done:a.done,next:a.next,second:a.second,cote:a.cote},side=F.suivre29(a,d.K9),second=a.second;a.k='';a.next=g?{k:g,side}:null;act(a,'hit');a.geste=g||null;a.cote=g?side:0;a.second=second;a.u=.38;a.done=true
  if(!(F.coupera?.(a,b)||F.styles.some(x=>x.convient(a,b)))){Object.assign(a,avant);return false}
  if(w.attente){w.hold=t;w.attente=null;dire15()}b.guarding=false;F.lancer(a,b,{reste:.10,depuis:F.entree});return !!F.S}
 {const h0=hear;hear=function(peer,d,k){const w=wire
  if(w&&!ended&&peer===w.peer&&d&&typeof d==='object'&&d.to===myPeer&&d.n===w.n&&d.s==='go'&&d.q>w.seq){
   if(!F.S&&d.p===0&&w.hp>0&&typeof d.Z9==='string')lancer(d)
   const S=F.S;if(S||w.joue29){const c0=closing;d={...d,c:w.c};if(S){d.F=d.T=undefined;if(S.q===b&&S.u<0)d.p=max(1,w.hp)}const r=h0(peer,d,k);if(S&&F.S===S&&!c0)closing=0;return r}}
  return h0(peer,d,k)}}
 listeners.push((n,e)=>{if(n!=='fatal'||e.acte!=='debut'||!wire||wire.equipe)return;wire.joue29=true;if(F.S?.q===a)wire.frappe=wire.c})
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
  for(const o of G.children)o.receiveShadow=true;G.userData.scene9=true;return G}
 const caches=()=>[...world.children.filter(o=>!o.visible&&/\d$/.test(o.name||'')),typeof crew==='object'&&crew[0]?.root].filter(Boolean);Object.assign(caches,{toujours:true,scene:true});figurer.scene=true
 const preparer=async()=>{
  Z.etat='en route';for(const [quoi,pret] of [[fendu,()=>fendu.pret],[typeof entrailles==='object'?entrailles:null,()=>entrailles.pret],[typeof coupePlate==='object'?coupePlate:null,()=>coupePlate.pret]]){if(!quoi?.charger)continue;await calme();if(!pret())await quoi.charger();await dormir(250)}
  await calme();if(typeof aisance==='object'){aisance.figurants.splice(1,0,figurer,caches);aisance.recense?.();if(!roam?.active)aisance.etaler?.((function*(){for(const p of fighters)yield* repit15.apprets(p)})(),'apprets')}Z.etat='prêt'}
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
 const Z9=S.arene={dort:false,en:'',fois:0,formes:0,images:0,octets:0,L:[],I:[]},vueDe=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true}
 function* coucherArene(){
  const G=new Set(),X=new Set(),V=new Set([...racines(),...fighters.map(p=>p.root)]),garder=o=>{const g=o.geometry;if(g){G.add(g);for(const k in g.attributes)G.add(g.attributes[k]);if(g.index)G.add(g.index)}matieres(o,m=>images(m,t=>X.add(t)))};let n=0
  {const L=[...V];while(L.length){const o=L.pop();for(const c of o.children)if(!V.has(c))L.push(c);garder(o);if(++n%300===0)yield}}
  for(const f of S.aussi)for(const g of f())if(g){G.add(g);for(const k in g.attributes)G.add(g.attributes[k])}yield
  const K=[],L=[...world.children];while(L.length){const o=L.pop();if(V.has(o))continue;for(const c of o.children)L.push(c);if(o.geometry||o.material)vueDe(o)?garder(o):K.push(o);if(++n%300===0)yield}
  const parties=new Set(),vues=new Set(),Y=new Set();Z9.formes=Z9.images=Z9.octets=0;n=0
  for(const o of K){const g=o.geometry;if(g&&!vues.has(g)){vues.add(g);if(surCarte(g)&&!gardee(g,G)&&entiere(g)){Z9.octets+=poids(g);Z9.formes++;parties.add(g);g.dispose();n+=6}}if(g&&parties.has(g)){A.lacher(o);Z9.L.push(o)}matieres(o,m=>images(m,t=>{if(!X.has(t))Y.add(t)}));if(++n>70){n=0;yield}}
  const sources=new Map(),partagees=new Set();for(const t of [...X,...Y]){const I=t.image;if(!I)continue;if(sources.has(I)&&sources.get(I)!==t)partagees.add(I);sources.set(I,t)}yield
  for(const t of Y)if(rendable(t,partagees)&&props.get(t).__webglTexture){const I=t.image;Z9.octets+=(I.width||0)*(I.height||0)*(t.type===T.HalfFloatType?8:4)*(t.generateMipmaps?1.33:1);t.dispose();Z9.I.push(t);Z9.images++;yield}
  Z9.dort=true;Z9.en='';Z9.fois++}
 function* leverArene(){for(const t of Z9.I.splice(0)){try{R.initTexture?.(t)}catch(e){noterFaute15('arène',e)}yield}const L=Z9.L.splice(0);if(!paused&&!veiled&&roam.active)for(let i=0;i<L.length;i++){if(L[i].parent)A.envoyer(L[i]);if(i%40===39)yield}Z9.en='';if(veiled||paused)A.recense()}
 Z9.coucher=coucherArene
 Z9.lever=()=>{if(Z9.en==='reveil'||!Z9.dort&&Z9.en!=='coucher')return false;const i=A.travaux.findIndex(o=>o.nom==='sommeil de l\u2019arène');if(i>=0)A.travaux.splice(i,1)[0].suite.return();Z9.dort=false;Z9.en='reveil';A.etaler(leverArene(),'reveil de l\u2019arène');return true}
 Z9.loin=()=>possible()&&roam.active&&!veiled&&!paused&&!stage&&coulisses.pret&&!pastime&&(!!roomNow||here.z>58)
 listeners.push((n9,e)=>{if(n9==='round'||n9==='town'&&!e.open)Z9.lever()})
 let calme9=0;const garde9=()=>{later(garde9,320);if(!possible()||relance13.perdue)return
  if(Z9.en==='coucher'&&!taches('sommeil de l\u2019arène')){Z9.en='';Z9.dort=true}
  if(Z9.loin()){if(++calme9>14&&!Z9.dort&&!Z9.en&&!S.en&&!S.dort&&!taches('tas')&&!taches('reveil')){Z9.en='coucher';A.etaler(coucherArene(),'sommeil de l\u2019arène')}}
  else{calme9=0;if((Z9.dort||Z9.en==='coucher')&&(!roam.active||!roomNow&&here.z<52||!!pastime&&!roomNow&&here.z<60))Z9.lever()}}
 if(typeof setTimeout==='function'&&!R.software)later(garde9,2600)
 R.domElement?.addEventListener?.('webglcontextrestored',()=>{if(S.en==='coucher'){S.en='';S.dort=true}if(Z9.en==='coucher'){Z9.en='';Z9.dort=true}})
}
//@@ equipe.js
'use strict'
const equipe33={on:false,lance:false,salon:null,g:null,moi:-1,corps:[],mien:null,verdict:null,pret:false,vue:null,plusGros:0,dit:''}
const ici33=()=>myPeer||'moi'
const delais33={perdu:9000,parti:2800,depart:1600,attente:9000,verdict:900,muet:1600,adieu:7000}
{
 const E=equipe33,M=melee,titres=E.titres={1:'Chacun pour soi',2:'Deux contre deux',3:'Trois contre trois'},GESTES=new Set(['hit','kick','evade','rush','leap','hurt','fall'])
 let pages=new Map(),seq=0,adieu=false,freins=null,debut=0,veille=0,fin=0,dernier=null
 E.pages=()=>pages
 const la=peer=>peer===ici33()||!!pages.get(peer)&&!pages.get(peer).parti
 E.hote=()=>{const g=E.g;return !g?'':la(g.h)?g.h:g.pl.find(s=>s.p&&la(s.p))?.p||ici33()}
 E.tenu=i=>{const s=E.g?.pl[i];return s?s.p&&la(s.p)?s.p:E.hote():''}
 const neuf=()=>({equipe:true,heard:roomClock(),q:0,seq:-1,guard:false,x:0,z:0,h:0,f:0,vx:0,vz:0,hp:maxHP,te:1,c:0,y:0,j:0,H:null,base:0,held:false,charge:-1,mou:0,par:null,parA:-9,echo})
 E.fil=(p,q)=>p.fil33||(p===a?q?.fil33||E.mien:null)
 const repartir=()=>{for(const [i,p] of E.corps.entries()){if(!p||p===a)continue;const de=E.tenu(i)
  if(de===ici33()){if(p.fil33){p.fil33=undefined;p.wait=.8;p.cible=null;p.assaut=0}}
  else if(p.fil33?.de!==de)p.fil33=Object.assign(neuf(),{de,x:p.x,z:p.z,h:p.h,f:p.floor,hp:p.hp,te:p.tenue,j:p.souffles||0,sol:!!p.sol})}}
 const fiche=(s,i)=>{const g=E.g
  if(s.p){const k=s.p===ici33()?myKnight():decodeKnight(s.k)||{name:[i,i],look:starter};return {nom:nameOf(k),look:k.look,visage:k.visage||{},arme:s.a||'sword',souffles:g.so,force:.7,joueur:true}}
  const r=passants[s.r]?.look?passants[s.r]:passants.find(q=>q.look);return {nom:r.nom,look:r.look,arme:r.arme||'sword',maniere:{...r.manner,learns:false},force:niveaux[g.v]??niveaux.chevalier,souffles:g.so}}
 E.former=()=>{
  const g=E.g,C=g.pl[E.moi].c,solo=g.f===1,L=g.pl.map((s,i)=>({s,i})).filter(o=>o.i!==E.moi),amis9=solo?[]:L.filter(o=>o.s.c===C),riv=solo?L:L.filter(o=>o.s.c!==C)
  M.former({allies:amis9.map(o=>fiche(o.s,o.i)),rivaux:riv.map(o=>fiche(o.s,o.i)),solo,quota:2,delai:.45,souffle:g.so,cran:1,placer,reseau:true,titre:()=>titres[g.f]})
  E.corps=[];E.corps[E.moi]=a;riv.forEach((o,k)=>E.corps[o.i]=fighters[1+k]);amis9.forEach((o,k)=>E.corps[o.i]=fighters[1+riv.length+k])
  E.corps.forEach((p,i)=>{p.place33=i;p.env33={k:'',act:0,n:0,vx:0,vz:0,y:0,a:-1};p.fil33=undefined});repartir()
 }
 const placer=()=>{
  const g=E.g,pont=layout==='pont',vers=(p,x,z)=>M.poser(p,x,z,atan2(x,z)),N=g.pl.length
  if(g.f===1)E.corps.forEach((p,i)=>{const w=-.96+i*tau/N,r=N>4?4.7:3.9;pont?vers(p,[-4.6,4.6,-1.6,1.6,-3.1,3.1][i],i<2?0:i*1.1-2.7):vers(p,r*sin(w),r*cos(w))})
  else for(const c of [0,1]){const L=E.corps.filter((p,i)=>g.pl[i].c===c),s=c?-1:1,n=L.length
   L.forEach((p,k)=>{if(pont){vers(p,-s*(2.4+1.7*k),[.3,-.9,.9][k]*s);return}
    const cote=n===2?(k?-1.35:1.35):n===3?[0,2.15,-2.15][k]:0,r=3.1+(n===3&&k?.55:0);vers(p,-.888*s*r+.46*cote,.46*s*r+.888*cote)})}
  for(const p of fighters)if(p.fil33)Object.assign(p.fil33,{x:p.x,z:p.z,h:p.h,f:p.floor})
 }
 const freiner=on=>{if(on&&!freins){freins=[croise,lutte,acharne,poigne,agonie].map(o=>[o,o.on]);for(const [o] of freins)o.on=false}else if(!on&&freins){for(const [o,v] of freins)o.on=v;freins=null}}
 {const agit=act;act=(p,k,...r)=>{if(E.on&&p!==a&&!p.fil33&&!GESTES.has(k))return;agit(p,k,...r)}}
 E.commencer=g=>{
  const moi=g.pl.findIndex(s=>s.p===ici33());if(E.on||wire||moi<0)return false
  call=null;rematch=null
  if(typeof visite==='object'&&visite.active)visite.finir();if(typeof recit==='object'&&recit.on)recit.sortir?.();if(sheet)closeSheet();hush()
  if(typeof accueil==='object'&&accueil.ouvert){oldPause=false;$('#menu').close()}
  settings??={limit:limitSeconds,slow,bot,skill};limitSeconds=g.du;slow=1;bot=true;skill=1;manner=null;tour=null;contract=null
  Object.assign(E,{g,moi,on:true,verdict:null,pret:false,vue:null,plusGros:0});pages=new Map(g.pl.filter(s=>s.p&&s.p!==ici33()).map(s=>[s.p,{seq:-1,vu:roomClock(),parti:false,pret:false}]));seq=0;adieu=false;fin=0;dernier=null;debut=veille=roomClock()
  wire=E.mien=Object.assign(neuf(),{arene:g.ar||'all',hold:1e9});const f=fiche(g.pl.find((s,i)=>i!==moi&&(g.f===1||s.c!==g.pl[moi].c)),0);foeLook={name:f.nom+(g.f===1?' et les autres':' et les siens'),look:f.look,visage:f.visage,melee:true}
  for(const p of [a,b])if(p.outfit!=='armure'||!p.gear)wear(p,'armure',true)
  freiner(true);duelNote=rapport;E.lance=true;try{reset()}finally{E.lance=false}
  for(const o of barrels)o.state='away';for(const pad of plinths)pad.ready=1e9
  yaw=atan2(a.x,a.z);wire=E.mien;E.mien.hold=1e9;document.body?.classList.add('live','equipe33');say(titres[g.f],2.2);sendLive();dire15();return true
 }
 const dire=p=>{
  const e=p.env33,q=p===a&&p.k&&M.touche||p.cible||(p===a?M.vrai:null),o={S:p.place33,C:q?.place33??-1,x:+p.x.toFixed(2),z:+p.z.toFixed(2),h:+p.h.toFixed(2),f:+p.floor.toFixed(2),k:p.k,c:e.n,g:p.guarding?1:0,p:p.hp,e:+p.tenue.toFixed(2),w:p.weapon,r:+(p.dir||0).toFixed(2),o:+(p.force||0).toFixed(1),V:[+e.vx.toFixed(2),+e.vz.toFixed(2)]}
  if(p.hors)return {S:o.S,X:1,k:'fall',c:o.c,p:0,x:o.x,z:o.z,h:o.h,f:o.f,V:[0,0],C:-1}
  if(e.y)o.Y=[e.y,e.a];for(const f of tells)f(o,p);return o}
 function rapport(){
  const g=E.g;if(!g)return null;if(adieu)return {s:'eq',n:g.n,q:++seq,bye:1}
  const hote=E.hote()===ici33(),o={s:'eq',n:g.n,q:++seq,H:Math.round(roomClock()%1e7),m:E.corps.filter(p=>p&&(p===a||hote&&!p.fil33)).map(dire)}
  if(hote){o.E=+elapsed.toFixed(1);if(!E.pret)o.G=g;if(E.verdict!==null)o.R=E.verdict}if(document.hidden)o.A=2
  if(R.software)E.plusGros=max(E.plusGros,JSON.stringify(o).length);return dernier=o}
 E.entendre=(peer,d,k)=>{
  if(!d||typeof d!=='object')return false
  if(d.s==='eq'){if(E.on&&d.n===E.g.n)lire(peer,d);else if(typeof salon33==='object'&&!(d.G&&salon33.depart(peer,d.G))&&d.bye!==1)salon33.ailleurs(peer,E.g?.n===d.n);return true}
  return typeof salon33==='object'?!!salon33.entendre(peer,d,k):false}
 function lire(peer,d){
  const P=pages.get(peer),q=roomClock();if(!P)return;if(d.bye===1){if(!P.parti)partir(peer,' a quitté la lice');return}
  if(!finite(d.q,1e9)||d.q<=P.seq||ended)return;P.seq=d.q;P.vu=q;P.pret=true;if(P.parti){P.parti=false;repartir()}
  const hote=E.hote()===peer
  if(hote){if(finite(d.E,1e4)&&d.E>=0&&!closing&&E.pret&&abs(elapsed-d.E)>.5)elapsed=d.E;if(Number.isInteger(d.R)&&d.R>=0&&d.R<=9){E.verdict=d.R;if(!closing)closing=.3}}
  if(!Array.isArray(d.m)||d.m.length>6)return
  for(const m of d.m){const p=Number.isInteger(m?.S)?E.corps[m.S]:null;if(!p)continue
   if(p===a){if(hote)rendre(m)}else if(p.fil33&&E.tenu(m.S)===peer){const B=b,W=wire;b=p;wire=p.fil33;try{suivre(p,m,d,q)}finally{b=B;wire=W}}}
 }
 function rendre(m){
  if(!finite(m.x,30)||!finite(m.z,30)||!finite(m.p,maxHP)||a.hors||roomClock()-debut<3000)return
  if(m.X===1){tomber(a);return}if(m.p<a.hp&&a.k!=='fall'){a.hp=max(1,Math.round(m.p));a.lastMeter=-1}if(hypot(m.x-a.x,m.z-a.z)>2.5&&!a.k){a.x=m.x;a.z=m.z;for(const l of a.legs)l.px=null}}
 function suivre(p,m,d,q){
  const w=p.fil33;if(!finite(m.x,30)||!finite(m.z,30)||!finite(m.h,1e4)||!finite(m.f,6)||!finite(m.p,maxHP))return
  if(E.scene?.(p,m,q))return
  w.heard=q;if(finite(d.H,1e7)&&Array.isArray(m.V)&&finite(m.V[0],20)&&finite(m.V[1],20)){w.H=d.H;w.vx=m.V[0];w.vz=m.V[1];horloge26(w,q)}
  Object.assign(w,{x:m.x,z:m.z,h:m.h,f:m.f});if(m.X===1){if(!p.hors)M.avec(p,other(p),()=>tomber(p));return}if(p.hors)return
  Object.assign(w,{guard:m.g===1,te:finite(m.e,2)?m.e:1});w.bled=0
  const but=E.corps[m.C];if(but&&but!==p&&!but.hors&&M.ennemis(p).includes(but))p.cible=but
  M.avec(p,other(p),()=>{
   for(const f of hears)f(m,w)
   if(typeof m.w==='string'&&Object.hasOwn(weaponStats,m.w)&&m.w!==p.weapon)equip(p,m.w)
   const lost=w.hp-max(0,min(w.hp,Math.round(m.p)));w.hp-=lost;p.hp=w.hp
   if(lost>w.bled){const par=t-w.parA<1.4&&w.par||other(p);p.flash=.27;signal('hit',{p,q:par,h:finite(m.r,99)?m.r:0,kind:w.kind||'hit',points:lost-w.bled,power:4,spot:w.spot});if(par===a&&!M.tiers)say(w.hp?'Touché !':w.sol?'Il est au tapis !':'K.-O.',.8)}
   if(m.c!==w.c&&finite(m.c,1e9)){w.c=m.c;if(moves.includes(m.k)){mimic(m);if(p.cible===a&&(m.k==='hit'||m.k==='rush'||m.k==='kick')&&M.dehors(p)&&t-(p.alerte??-9)>2.2){p.alerte=t;M.alerter(p)}}}
   if(Array.isArray(m.Y)&&finite(m.Y[0],1e6)&&m.Y[0]>w.y){w.y=m.Y[0];const o=E.corps[m.Y[1]];if(o&&!o.fil33&&!o.hors&&o.k!=='fall'&&!o.air&&!closing){if(!fight.paree?.(p,o,angle(p,o))){o.k='';act(o,'hurt');Object.assign(o,{force:6,dir:angle(o,p)+PI,spin:1})}if(o===a)say('Il a paré !');signal('parry',{p,q:o})}}
  })
 }
 const tomber=p=>{p.hp=0;if(p.fil33)p.fil33.hp=0;if(p.k!=='fall')fallState(p,p.h+PI,5);if(!fight.hors(p)&&!closing)closing=typeof souffle==='object'&&souffle.on?final9.duree:1.35}
 {const e0=echo;echo=function(p,h,kind){const r=e0(p,h,kind);if(r&&p.fil33){p.fil33.par=other(p);p.fil33.parA=t}return r}}
 const balais=new Map()
 const balayer=()=>{for(const p of fighters){if(!p.fil33||p.hors||!p.done||p.k!=='hit'||!p.geste||balais.get(p)===p.act||!(p.geste==='fauche'||p.geste==='revers'||p.geste==='appuye'&&p.weapon==='axe'))continue
  balais.set(p,p.act);const arc=p.geste==='appuye'?-1.1:gestes[p.geste].arc-.1
  for(const q of M.ennemis(p))if(!q.fil33&&q!==p.cible&&q.k!=='fall'&&!evading(q)&&abs(q.floor-p.floor)<.85&&dist(p,q)<fight.reach(p)+.12&&cos(angle(p,q)-p.dir)>arc)M.avec(p,q,()=>impact(q,angle(p,q),weaponStats[p.weapon].force*.8,false,'hit'))}}
 function partir(peer,mot=' n\u2019est plus là'){
  const P=pages.get(peer);if(!P||P.parti)return;P.parti=true;const i=E.g.pl.findIndex(s=>s.p===peer),p=E.corps[i];if(!E.on||ended)return
  say((p?.nom9||'Quelqu\u2019un')+mot+(p&&!p.hors?'. Un chevalier du royaume prend sa place.':'.'),2.8);repartir();sendLive()}
 E.seul=()=>{for(const peer of pages.keys())partir(peer)}
 E.veiller=()=>{
  const q=roomClock();if(!E.on||ended||q-veille<120&&q>=veille)return;if(q-veille>1500)for(const P of pages.values())P.vu=q;veille=q
  for(const [peer,P] of pages)if(!P.parti){const o=online.get(peer),m=q-P.vu;if(m>(P.pret?delais33.perdu:delais33.attente+2500)||P.pret&&(!o||o.absent)&&m>delais33.parti)partir(peer)
   else if(P.pret&&m>delais33.muet&&E.pret){const p=E.corps[E.g.pl.findIndex(s=>s.p===peer)];if(p&&!p.hors)M.bulle?.(p,'Liaison\u2026',.5)}}
  if(!E.pret){const tous=[...pages.values()].every(P=>P.pret||P.parti);if(tous||q-debut>delais33.attente){E.pret=true;elapsed=0;E.mien.hold=t+delais33.depart/1000;for(const p of fighters)if(p!==a&&!p.fil33)p.wait=delais33.depart/1000+.2+Math.random()*.8;say('En garde !',1.5);tone(523,784,.3,'triangle',.12)}else if(q-debut>1500&&msg<.2)say('On attend les autres\u2026',.6)}
 }
 {const pas0=fight.pas;fight.pas=(p,q,L,h,d)=>{if(E.on&&!E.pret&&!p.fil33){(p.pas??={v:0,h:0}).v=0;p.pas.h=h;p.wait=1;return true}return pas0(p,q,L,h,d)}}
 const suivables=()=>{const L=fighters.filter(p=>p!==a&&!p.hors),A=E.g.f===1?L:L.filter(p=>p.camp===0);return A.length?A:L}
 E.suivant=()=>{const L=suivables(),v=E.vue;if(!v||!L.length)return false;v.p=L[(L.indexOf(v.p)+1)%L.length];say('Tu regardes '+v.p.nom9,1.6);return true}
 {const l0=fight.lock;fight.lock=()=>{if(E.on&&E.vue){E.suivant();return}l0()}}
 function regarder(d){
  if(!a.hors||a.pose9<1.1||ended||final9.p)return
  let v=E.vue;if(!v){v=E.vue={p:null,x:a.x,z:a.z,f:a.floor,de:t};E.mire??=fight.locked;fight.locked=false;clearInput();document.body?.classList.add('regarde33')}
  if(!v.p||v.p.hors){v.p=suivables()[0]||null;if(!v.p)return;say('Tu es hors de combat. Tu regardes '+v.p.nom9+'.',2.6)}
  const p=v.p,k=1-Math.exp(-3.2*d);v.x=mix(v.x,p.x,k);v.z=mix(v.z,p.z,k);v.f=mix(v.f,p.floor,k)
  const q=p.cible&&!p.cible.hors?p.cible:M.ennemis(p)[0];if(q&&q!==b)M.cibler(q);if(q&&!fingers.size)yaw+=angleDiff(angle(p,q),yaw)*(1-Math.exp(-1.6*d))}
 {const d0=draw;draw=()=>{const v=E.vue;if(!v||!E.on||!a.hors||roam.active||stage||ended){d0();return}const s=[a.x,a.z,a.floor,a.k];a.x=v.x;a.z=v.z;a.floor=v.f;a.k='';try{d0()}finally{[a.x,a.z,a.floor,a.k]=s}}}
 listeners.push((name,e)=>{
  if(name==='round'||name==='town')E.dit=''
  if(!E.on)return
  if(name==='parry'&&e.p.env33&&!e.p.fil33&&e.q){e.p.env33.y++;e.p.env33.a=e.q.place33??-1}
  else if(name==='tick'){
   for(const p of fighters){
    if(p.fil33){if(!p.hors){suivre26(p,p.fil33,e.d);p.hp=p.fil33.hp;p.tenue=p.fil33.te}continue}
    const w=p.env33;if(!w)continue;if(e.d>0){const m=v=>clamp(v/e.d,-13,13);w.vx=mix(w.vx,m(p.x-(p.prevX??p.x)),.6);w.vz=mix(w.vz,m(p.z-(p.prevZ??p.z)),.6)}
    if(p.k!==w.k||(p.act||0)!==w.act){w.k=p.k;w.act=p.act||0;w.n++}}
   balayer();regarder(e.d);sendLive();E.veiller()
   if(closing>0&&closing<=e.d+1e-4&&E.hote()!==ici33()&&E.verdict===null){fin||=roomClock();if(roomClock()-fin<delais33.verdict)closing=e.d+.004}
  }
  else if(name==='end')finir()
 })
 E.heros=()=>{const L=fighters.filter(p=>!p.hors&&p.k!=='fall'),C=new Set(L.map(p=>E.g.f===1?p.place33:E.g.pl[p.place33].c));return C.size!==1?null:L.includes(a)?a:L.includes(E.vue?.p)?E.vue.p:L.sort((x,y)=>dist(x,a)-dist(y,a))[0]}
 const gagnant=()=>{const g=E.g,S=c=>E.corps.reduce((s,p,i)=>s+((g.f===1?i:g.pl[i].c)===c&&!p.hors?1e4+(p.souffles||0)*1000+p.hp:0),0),L=(g.f===1?g.pl.map((_,i)=>i):[0,1]).map(c=>[c,S(c)]).sort((x,y)=>y[1]-x[1]);return L[0][1]===L[1][1]?9:L[0][0]}
 {const j0=juger;juger=()=>{
  if(!E.on){j0();return}E.verdict??=gagnant();const v=E.verdict,mien=E.g.f===1?E.moi:E.g.pl[E.moi].c,compte=fight.tally;fight.tally=p=>v===9?1:(p===a)===(v===mien)?1:0
  try{j0()}finally{fight.tally=compte}}}
 {const s0=fight.score;fight.score=()=>{if(!E.on)return E.dit||s0?.();const g=E.g,n=c=>E.corps.filter((p,i)=>g.pl[i].c===c&&!p.hors).length,C=g.pl[E.moi].c;if(g.f!==1)return 'Encore debout : '+n(C)+' dans ton camp, '+n(1-C)+' en face';const q=E.corps[E.verdict];return q===a?'Dernier debout !':q?q.nom9+' reste debout':'Personne ne l\u2019emporte'}}
 function finir(){
  const g=E.g,o=rapport(),note=()=>({...o,q:++seq});E.bilan={n:g.n,v:E.verdict??9,at:roomClock()};E.dit=fight.score();E.dernierHote=E.hote();duelNote=note;sendLive(true);later(()=>{if(duelNote===note){duelNote=null;sendLive(true);if(typeof salon33==='object')salon33.reprendre?.()}},delais33.adieu)
  el('#again',o=>o.textContent=E.salon?'Retour au salon':'Rejouer');ranger();if(typeof salon33==='object')salon33.fini?.(g)}
 function ranger(){
  E.on=false;E.vue=null;wire=null;freiner(false);for(const p of E.corps)if(p)p.fil33=undefined;if(E.mire!==undefined){fight.locked=E.mire;E.mire=undefined}
  if(settings){limitSeconds=settings.limit;slow=settings.slow;skill=settings.skill;bot=settings.bot;settings=null}document.body?.classList.remove('live','equipe33','regarde33')}
 E.conclure=(peer,v)=>{if(!E.on||ended||peer!==E.g.h&&peer!==E.hote()||!Number.isInteger(v)||v<0||v>9)return;E.verdict=v;if(!closing)closing=.3}
 E.quitter=()=>{
  if(!E.on)return;adieu=true;const g=E.g,note=()=>({s:'eq',n:g.n,q:++seq,bye:1});duelNote=note;sendLive(true);for(const ms of [300,700,1200])later(()=>{if(duelNote===note)sendLive()},ms);later(()=>{if(duelNote===note){duelNote=null;sendLive(true);if(typeof salon33==='object')salon33.reprendre?.()}},1800)
  E.dernierHote=g.h;ranger();if(typeof salon33==='object')salon33.fini?.(g)}
 E.arreter=()=>{if(!E.on||ended)return;ended=paused=true;closing=0;if($('#menu')?.open)oldPause=true;clearInput();track?.pause();setText('#verdict','Tu as quitté le combat');setText('#result','Un chevalier du royaume tient ta place.');setText('#gain','Tu ne perds rien.');$('#finish').hidden=false;el('#again',o=>o.textContent=E.salon?'Retour au salon':'Rejouer');E.quitter()}
}
//@@ salon.js
'use strict'
const salon33={en:null,ouverts:new Map(),combats:new Map(),plustard:new Set(),mot:'',lien:/[?&]salon=/.test(globalThis.location?.search||'')}
{
 const X=salon33,E=equipe33,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',maintenant=()=>roomClock()
 const FORMES={2:'2 contre 2',3:'3 contre 3',1:'Chacun pour soi'},ARENES={all:'Quatre terrasses',marche:'Cour du marché',pont:'La Passerelle',x:'Rampes latérales',z:'Belvédères'},DUREES={180:'3 minutes',300:'5 minutes',0:'Sans limite'},FORCES={ecuyer:'Des écuyers',chevalier:'Des chevaliers',duel:'Des champions'},RELEVES={0:'Jamais',1:'Une fois',2:'Deux fois'}
 const ORDRE=[[2,3,1],Object.keys(ARENES),[180,300,0],Object.keys(FORCES),[0,1,2]],places=f=>f===1?4:2*f,camp=(f,i)=>f===1?i:i<f?0:1,texte=(s,n)=>typeof s==='string'&&s.length<=n
 X.formes=FORMES;X.places=places
 const nomDe=peer=>peer===ici33()?nameOf(myKnight()):online.get(peer)?nameOf(online.get(peer).k):'Un chevalier'
 const dire=o=>[o.f,ORDRE[1].indexOf(o.ar),o.du,ORDRE[3].indexOf(o.v),o.so]
 const lire=L=>Array.isArray(L)&&L.length===5&&ORDRE[0].includes(L[0])&&ORDRE[1][L[1]]&&ORDRE[2].includes(L[2])&&ORDRE[3][L[3]]&&ORDRE[4].includes(L[4])?{f:L[0],ar:ORDRE[1][L[1]],du:L[2],v:ORDRE[3][L[3]],so:L[4]}:null
 const battement=()=>floor(maintenant()/700)
 const note=()=>{const S=X.en;if(!S)return null;if(!S.hote)return {s:'join',to:S.peer,n:S.n,w:purse.worn.arme||'sword',c:S.veut,v:S.v,i:battement()};const B=E.bilan;return {s:'sal',n:S.n,o:dire(S.o),g:S.g,i:battement(),...B&&maintenant()-B.at<15000?{r:[B.n,B.v]}:{}}}
 X.reprendre=()=>{if(X.en&&!E.on){duelNote=note;sendLive(true)}}
 const taire=mot=>{const f=()=>({...mot,i:floor(maintenant()/300)});duelNote=f;sendLive(true);for(const ms of [350,700,1100,1500])later(()=>{if(duelNote===f)sendLive()},ms);later(()=>{if(duelNote===f){duelNote=null;sendLive(true)}},2000)}
 const change=()=>{const S=X.en,c=S?JSON.stringify([S.hote,S.n,S.o,S.g,S.g.map(p=>p&&nomDe(p))]):'';if(c===X.cle)return;X.cle=c;X.vuA=maintenant();signal('salon',{});if(accueil.ouvert&&accueil.vue==='salon')accueil.redire();bandeau15.peindre()}
 X.ouvrir=(o={})=>{
  if(X.en)return X.en;if(wire||call)return null
  const S=X.en=E.salon={hote:true,peer:ici33(),n:token(),o:{f:2,ar:'all',du:300,v:FORCES[niveau]?niveau:'chevalier',so:1,...keep.get('salon33',{}),...o},g:[],gens:new Map(),vu:maintenant()}
  if(!lire(dire(S.o)))S.o={f:2,ar:'all',du:300,v:'chevalier',so:1};S.g=Array(places(S.o.f)).fill('');S.g[0]=ici33();X.mot='';X.reprendre();change();return S}
 X.rejoindre=peer=>{
  const L=X.ouverts.get(peer);if(!L||wire||call)return false;if(X.en)X.quitter()
  X.en=E.salon={hote:false,peer,n:L.n,o:L.o,g:L.g,veut:-1,v:0,vu:maintenant()};X.mot='';X.reprendre();change();return true}
 const sortir=mot=>{if(duelNote===note){duelNote=null;sendLive(true)}X.en=E.salon=null;X.mot=mot||'';if(mot)dire15(mot,'non');change()}
 X.quitter=()=>{const S=X.en;if(!S)return;taire(S.hote?{s:'sal',n:S.n,fin:1}:{s:'join',to:S.peer,n:S.n,non:1});sortir('')}
 const reprendreSalon=()=>{
  const S=X.en,q=maintenant(),vieux=S.peer,L=S.g.filter(p=>p&&p!==vieux&&(p===ici33()||online.has(p)&&!online.get(p).absent)),h=L[0];if(!h)return false
  S.g=S.g.map(p=>p===vieux?'':p);S.peer=h;S.vu=q+3000;if(h===ici33()){S.hote=true;S.gens=new Map(L.slice(1).map(p=>[p,{v:0,vu:q+3000,arme:'sword'}]));dire15('L\u2019hôte est parti : c\u2019est toi qui tiens le salon.')}
  S.v=0;S.veut=-1;change();if(!E.on)sendLive(true);return true}
 X.asseoir=i=>{const S=X.en;if(!S||S.g[i]&&S.g[i]!==ici33()||S.g[i]===ici33())return false;if(S.hote){placer(ici33(),i);change();sendLive(true)}else{S.veut=i;S.v++;sendLive(true)}return true}
 function placer(peer,i){const S=X.en,j=S.g.indexOf(peer);if(S.g[i])return false;if(j>=0)S.g[j]='';S.g[i]=peer;return true}
 function accueillir(peer){const S=X.en;if(S.g.includes(peer))return true;const n=c=>S.g.filter((p,i)=>p&&camp(S.o.f,i)===c).length,libres=S.g.map((p,i)=>i).filter(i=>!S.g[i]).sort((i,j)=>n(camp(S.o.f,i))-n(camp(S.o.f,j))||i-j);if(!libres.length)return false;S.g[libres[0]]=peer;return true}
 X.regler=o=>{const S=X.en;if(!S?.hote)return;const f=S.o.f;Object.assign(S.o,o);keep.set('salon33',{...S.o})
  if(S.o.f!==f){const L=S.g.map((p,i)=>[p,camp(f,i)]).filter(x=>x[0]);S.g=Array(places(S.o.f)).fill('');for(const [p,c] of L){const i=S.o.f===1?S.g.indexOf(''):S.g.findIndex((q,k)=>!q&&camp(S.o.f,k)===min(1,c));if(i>=0)S.g[i]=p;else accueillir(p)}}
  change();sendLive(true)}
 X.entendre=(peer,d)=>{
  const S=X.en,q=maintenant()
  if(d.s==='sal'){
   if(d.fin===1){X.ouverts.delete(peer);if(S&&!S.hote&&S.peer===peer&&!E.on)sortir(nomDe(peer)+' a fermé le salon.');else bandeau15.peindre();return true}
   const o=lire(d.o),g=o&&Array.isArray(d.g)&&d.g.length===places(o.f)&&d.g.every(p=>texte(p,80))?[...d.g]:null;if(!g||!finite(d.n,1e12))return true
   const neuf=!X.ouverts.has(peer);X.ouverts.set(peer,{n:d.n,o,g,vu:q});if(Array.isArray(d.r)&&E.on&&d.r[0]===E.g.n)E.conclure(peer,d.r[1])
   if(S&&!S.hote&&S.peer===peer){Object.assign(S,{n:d.n,o,g,vu:q});change()}else if(neuf){signal('salon',{peer});bandeau15.peindre();if(accueil.ouvert&&['amis','salon'].includes(accueil.vue))accueil.redire()}
   return true}
  if(d.s==='join'){
   if(d.to!==ici33()||!S?.hote||d.n!==S.n)return true
   if(d.non===1){S.gens.delete(peer);const i=S.g.indexOf(peer);if(i>=0){S.g[i]='';change()}return true}
   let G=S.gens.get(peer);const neuf=!G;if(!G)S.gens.set(peer,G={v:0});G.vu=q;G.arme=typeof d.w==='string'&&Object.hasOwn(weaponStats,d.w)?d.w:'sword'
   if(accueillir(peer)&&Number.isInteger(d.c)&&d.c>=0&&d.c<S.g.length&&finite(d.v,1e6)&&d.v!==G.v){G.v=d.v;placer(peer,d.c)}
   if(neuf&&!E.on){tone(523,784,.2,'triangle',.08);if(!accueil.ouvert||accueil.vue!=='salon')dire15(nomDe(peer)+' est entré dans ton salon.')}change();return true}
  return false}
 X.veiller=()=>{
  const S=X.en,q=maintenant();if(S?.hote&&myPeer&&S.peer!==myPeer){S.g=S.g.map(p=>p===S.peer?myPeer:p);S.peer=myPeer;change()}
  for(const [p,L] of X.ouverts)if(q-L.vu>9000&&!(E.on||p===S?.peer&&!S?.hote)){X.ouverts.delete(p);if(accueil.ouvert&&['amis','salon'].includes(accueil.vue))accueil.redire()}
  if(!S||E.on)return
  if(S.hote){let b=false;for(const [p,G] of S.gens)if(q-G.vu>9000){S.gens.delete(p);const i=S.g.indexOf(p);if(i>=0){S.g[i]='';b=true}}for(const [p,G] of S.gens)if(!S.g.includes(p))b=accueillir(p)||b;if(b)change()}
  else if(q-S.vu>9000&&!(online.has(S.peer)&&!online.get(S.peer).absent&&q-S.vu<14000)&&!reprendreSalon())sortir('Plus de nouvelles de '+nomDe(S.peer)+'.')
  if(duelNote===note)sendLive();else if(!duelNote)X.reprendre()
 }
 X.ailleurs=(peer,meme)=>{const S=X.en,q=maintenant(),neuf=!(q-(X.combats.get(peer)||0)<4000);if(S&&!S.hote&&S.peer===peer)S.vu=q;if(meme)return;X.combats.set(peer,q);if(neuf&&accueil.ouvert&&['amis','salon'].includes(accueil.vue))accueil.redire()}
 X.enCombat=p=>maintenant()-(X.combats.get(p)||0)<4000||online.get(p)?.etat==='duel'
 const valider=G=>{
  if(!G||typeof G!=='object'||!finite(G.n,1e12)||!FORMES[G.f]||!Object.hasOwn(ARENES,G.ar)||!finite(G.du,900)||G.du<0||![0,1,2].includes(G.so)||typeof G.v!=='string'||!Object.hasOwn(niveaux,G.v)||!texte(G.h,80)||!Array.isArray(G.pl)||G.pl.length!==places(G.f))return null
  return {n:G.n,h:G.h,f:G.f,ar:G.ar,du:G.du,so:G.so,v:G.v,pl:G.pl.map((s,i)=>({c:camp(G.f,i),p:texte(s?.p,80)?s.p:'',k:texte(s?.k,240)?s.k:'',r:Number.isInteger(s?.r)&&s.r>=0?s.r:0,a:typeof s?.a==='string'&&Object.hasOwn(weaponStats,s.a)?s.a:'sword'}))}}
 const prete=()=>{if(bati15())return true;if(typeof aisance==='object')aisance.presse=true;return false}
 X.depart=(peer,G)=>{const S=X.en;if(!S||S.hote||S.peer!==peer||E.on||S.fait===G?.n)return false;const g=valider(G);if(!g||g.h!==peer||!g.pl.some(s=>s.p===ici33())||!prete())return false;S.fait=g.n;return E.commencer(g)}
 X.composer=()=>{
  const S=X.en,{f,ar,du,so,v}=S.o,la=S.g.map(p=>p&&(p===ici33()||online.has(p)&&!X.enCombat(p))?p:''),R9=tirerRivaux(la.filter(p=>!p).length,Math.random,true).map(r=>passants.indexOf(r));let i=0
  return {n:token(),h:ici33(),f,ar,du,so,v,pl:la.map((p,k)=>p?{c:camp(f,k),p,k:p===ici33()?encodeKnight(myKnight()):online.get(p).code,a:p===ici33()?purse.worn.arme||'sword':S.gens.get(p)?.arme||'sword'}:{c:camp(f,k),p:'',r:R9[i++]??0})}}
 X.lancer=()=>{const S=X.en;if(!S?.hote||E.on)return false;if(!prete()){S.presse=true;return false}S.presse=false;const g=X.composer();S.fait=g.n;return E.commencer(g)}
 X.fini=()=>{const S=X.en,q=maintenant();if(!S)return;if(!S.hote&&E.dernierHote&&E.dernierHote!==S.peer)reprendreSalon();S.vu=q+6000;if(S.gens)for(const G of S.gens.values())G.vu=q+6000}
 if(typeof setInterval==='function')setInterval(()=>{X.veiller();if(X.en?.presse)X.lancer();arriver()},400)
 function arriver(){if(!X.lien||X.en||!accueil.ouvert||accueil.vue!=='jeu'||!accueil.pose33&&accueil.neuf&&performance.now()<(accueil.vole||0))return;const L=[...X.ouverts].filter(([p,o])=>online.has(p)&&maintenant()-o.vu<3000&&o.g.includes(''));if(L.length!==1)return;X.lien=false;if(X.rejoindre(L[0][0]))X.montrer()}
 X.montrer=()=>{if(!dom)return;if(!accueil.ouvert)$('#newMode').onclick({});accueil.vue='salon';accueil.pose9=true;accueil.redire()}
 if(dom){
  const icone=look=>{const c=document.createElement('canvas');c.width=c.height=160;c.className='heaume33';let n=0;const prendre=()=>{if(typeof vignettes19!=='object'||!c.getContext)return;vignettes19.charger();if(!vignettes19.poser(c,'heaume',look?.heaume||'droit')&&n++<20)later(prendre,250)};prendre();return c}
  const combien=S=>S.g.filter(Boolean).length+' sur '+S.g.length,resume=o=>[FORMES[o.f],ARENES[o.ar],DUREES[o.du]].join(' · ')
  accueil.vues.salon={titre:'Le salon',
   corps(o){
    const {el2,bouton,bruit}=o,S=X.en
    if(!S){const L=[...X.ouverts].filter(([p])=>online.has(p)),C=[...X.combats].filter(([p,q])=>online.has(p)&&maintenant()-q<4000&&!X.ouverts.has(p)).slice(0,1)
     return el2('div','salon33 dehors33',el2('section','affiche33',make('i','image33'),el2('div','',make('h3','','Tous ensemble, chacun sur son écran'),make('p','','Deux contre deux, trois contre trois, ou chacun pour soi. Ouvre un salon, envoie le lien : tes amis arrivent dedans. Les places vides sont tenues par des chevaliers du royaume.'),X.mot?make('p','note11',X.mot):null)),
      ...C.map(([p])=>el2('section','ouvert33',icone(online.get(p).k.look),el2('div','',make('strong','',nomDe(p)+' est en plein combat'),make('small','','Son salon rouvre dès que c\u2019est fini.')))),
      ...L.map(([p,q])=>el2('section','ouvert33',icone(online.get(p).k.look),el2('div','',make('strong','','Le salon de '+nomDe(p)),make('small','',resume(q.o)+' · '+q.g.filter(Boolean).length+' sur '+q.g.length)),q.g.includes('')?bouton('gold11',()=>{bruit('choix');X.rejoindre(p);accueil.redire()},'Rejoindre'):make('small','','Complet'))))}
    const f=S.o.f,moi=S.g.indexOf(ici33()),mien=moi<0?0:camp(f,moi)
    const siege=i=>{const p=S.g[i],k=p===ici33()?myKnight():online.get(p)?.k,ici=p===ici33(),b=bouton('siege33'+(p?ici?' moi33':' pris33':' libre33'),()=>{if(p||S.o.f===undefined)return;bruit('choix');X.asseoir(i)},p?icone(k?.look):make('i','vide33'),el2('span','',make('strong','',p?nomDe(p):'Place libre'),make('small','',p?ici?'Toi':X.enCombat(p)?'En plein combat':p===S.peer?'L\u2019hôte':'Prêt':'Touche pour venir ici')));b.disabled=!!p;b.setAttribute('aria-label',p?nomDe(p):'Place libre, s\u2019asseoir ici');return b}
    const rangs=c=>S.g.map((p,i)=>i).filter(i=>camp(f,i)===c),tente=(c,titre,cls)=>el2('section','camp33 '+cls,make('h3','',titre),...rangs(c).map(siege))
    const camps=f===1?el2('div','camps33 seuls33',el2('section','camp33 seul33',...S.g.map((p,i)=>siege(i)))):el2('div','camps33',tente(mien,'Ton camp','azur33'),make('b','contre33','contre'),tente(1-mien,'En face','gueules33'))
    const choix=(titre,cle,L,ordre)=>{const b=bouton('regle33',()=>{if(!S.hote)return;bruit('reglage');X.regler({[cle]:ordre[(ordre.indexOf(S.o[cle])+1)%ordre.length]})},make('small','',titre),make('strong','',L[S.o[cle]]));b.disabled=!S.hote;return b}
    const regles=el2('div','regles33',choix('Le combat','f',FORMES,ORDRE[0]),choix('L\u2019arène','ar',ARENES,ORDRE[1]),choix('La durée','du',DUREES,ORDRE[2]),choix('On se relève','so',RELEVES,ORDRE[4]),choix('Places libres','v',FORCES,ORDRE[3]))
    return el2('div','salon33'+(S.hote?' hote33':''),camps,regles)},
   pied(o){
    const {bouton,bruit}=o,S=X.en,lien=(cls,mot)=>amis.peutInviter?.()?bouton(cls,()=>{bruit('ouvre');if(!X.en)X.ouvrir();amis.partage.set({open:true});for(const ms of [300,1500,4000])later(()=>accueil.redire(),ms)},Date.now()-(amis.copie19||0)<25000?'Lien copié !':mot):null
    if(!S)return [bouton('gold large',()=>{bruit('choix');X.ouvrir();accueil.redire()},'Ouvrir un salon')]
    const partir=bouton('puce quitter33',()=>{bruit('retour');X.quitter();accueil.redire()},S.hote?'Fermer':'Quitter')
    if(!S.hote){const a=bouton('gold large',()=>{},X.enCombat(S.peer)?'Un combat est en cours\u2026':'On attend '+nomDe(S.peer)+'\u2026');a.disabled=true;return [partir,a]}
    return [partir,lien('puce envoi33','Envoyer le lien'),bouton('gold large',()=>{bruit('combattre');if(!X.lancer())X.en&&o.mot('L\u2019arène se prépare, encore un instant.')},'Commencer · '+combien(S))].filter(Boolean)}}
  accueil.avis.unshift(()=>{const S=X.en;return S&&!wire?{petit:'Salon à plusieurs',grand:S.hote?'Ton salon':'Le salon de '+nomDe(S.peer),texte:FORMES[S.o.f]+', '+combien(S)+'.',bouton:'Y aller',fn:()=>X.montrer()}:null})
  bandeau15.plus.push(()=>{
   const S=X.en,q=maintenant();if(E.on)return null
   if(S)return accueil.ouvert&&['salon','jeu'].includes(accueil.vue)||q-(X.vuA||0)>9000?null:{cle:'salon'+X.cle,titre:S.hote?'Ton salon : '+combien(S):'Le salon de '+nomDe(S.peer),texte:S.hote?'Lance le combat quand tu veux.':'Le combat part quand '+nomDe(S.peer)+' le lance.',boutons:[['Y aller',()=>X.montrer(),'oui15']]}
   if(!recevable15()||accueil.ouvert&&['salon','amis'].includes(accueil.vue))return null
   for(const [p,L] of X.ouverts)if(online.has(p)&&!X.plustard.has(p+L.n)&&L.g.includes(''))return {cle:'ouvert'+p+L.n,titre:nomDe(p)+' ouvre un salon',texte:FORMES[L.o.f]+', '+ARENES[L.o.ar]+'.',boutons:[['Plus tard',()=>{X.plustard.add(p+L.n);bandeau15.peindre()}],['Rejoindre',()=>{if(X.rejoindre(p))X.montrer()},'oui15']]}
   return null})
  bandeau15.plus.unshift(()=>E.on&&!ended&&$('#menu')?.open?{cle:'menu33',titre:'Le combat continue',texte:'Ton chevalier attend, immobile.',boutons:[['Quitter le combat',()=>{$('#menu').close();E.arreter()}],['Reprendre',()=>$('#menu').close(),'oui15']]}:null)
  el('#again',o=>{const avant=o.onclick;o.onclick=(...x)=>{if(X.en&&ended&&o.textContent==='Retour au salon'){X.reprendre();X.montrer();return}return avant?.(...x)}})
  if(typeof modes9==='object')modes9.push({cle:'salon',nom:'Avec tes amis',phrase:'Tous ensemble, chacun sur son écran.',regles:'Ouvre un salon, envoie le lien. Deux contre deux, trois contre trois, ou chacun pour soi.',image:'mode-trois.webp',niveaux:[],camps:[3,3],etat:'En ligne',lance:()=>{accueil.vue='salon';accueil.pose9=true;accueil.redire()}})
 }
}
//@@ coup-melee.js
'use strict'
if(typeof fatal==='object'&&fatal.styles&&typeof melee==='object'){
 const F=fatal,M=melee,E=typeof equipe33==='object'?equipe33:null,direct=()=>!!E?.on
 const Z=F.melee={on:true,caches:[],joue:false,large:6.2}
 F.derniere=q=>{
  if(!M.actif||!Z.on||q.hors||q.absent||q.souffles>0)return false
  if(!M.cfg.reseau){
   if(q===a)return !(M.secours>0&&M.debout(0)>1)
   if(M.cfg.suite||a.hors)return false
   return M.cfg.solo?M.ennemis(a).every(p=>p===q):q.camp===1&&!fighters.some(p=>p!==q&&p.camp===1&&!p.hors)}
  const C=new Set();for(const p of fighters)if(p!==q&&!p.hors)C.add(M.cfg.solo?p:p.camp);return C.size<2}
 const scene=(p,q)=>{const l=p.light,m=q.light;p.light=q.light=0;try{return !!(F.ancien||F.coupera?.(p,q)||F.styles.some(x=>x.convient(p,q)))}finally{p.light=l;q.light=m}},libre=p=>!p.air&&!p.sous&&!p.monte&&!M.enPrise(p)&&!/^(fall|agonie)$/.test(p.k)
 const joue=(p,q,h)=>{
  if(!F.on||!F.moi||F.S||stage||closing>0||ended||paused||roam?.active||p===q||p.k!=='hit'||p.hors||p.fil33&&!direct()||q.fil33||!q.hp||!libre(p)||!libre(q)||evading(q)||q.guarding&&cos(q.h-h)<-.22||abs(p.floor-q.floor)>.4||!F.derniere(q))return false
  const ou=fight.spot?.(q,p,'hit',h),plein=Math.round(weaponStats[p.weapon].damage*(fight.power?.(p)??1));return q.hp<=(fight.soak?.(q,p,'hit',ou,plein)??plein)&&scene(p,q)}
 const ouvrir=(p,q)=>{p.done=true;q.guarding=false;p.cible=q;q.cible=p;if(q===a)M.cibler(p);else if(p===a)M.cibler(q);M.affiner(p,0);M.affiner(q,0);return M.avec(p,q,()=>{M.tiers=false;return F.lancer(p,q,{reste:.10,depuis:F.entree})})}
 {const i0=impact;impact=(q,h,power,object=false,kind=object?'barrel':'hit')=>{
  if(M.actif&&!M.vol&&!object&&kind==='hit'&&!F.S){const p=M.p2?(q===M.p2?M.p1:M.p2):q===b?a:other(q);if(p&&M.avec(p,q,()=>joue(p,q,h))){ouvrir(p,q);return false}}
  return i0(q,h,power,object,kind)}}
 {const o0=other;other=p=>{const S=F.S;return S&&M.actif?p===S.p?S.q:p===S.q?S.p:o0(p):o0(p)}}
 F.porter33=S=>{
  if(!M.actif)return false;const {p,q}=S,force=weaponStats[p.weapon].force
  M.avec(p,q,()=>{M.tiers=false;if(!q.fil33){q.souffles=0;impact(q,p.dir,force,false,'hit');return}
   const spot=fight.spot?.(q,p,'hit',S.h)||null;q.hp=q.fil33.hp=0;q.flash=.27;q.k='';signal('hit',{p:q,q:p,h:S.h,kind:'hit',points:1,full:1,power:force,spot});fallState(q,S.h,max(3,min(14,force)));if(!fight.hors(q))if(F.S===S)S.clos=true;else if(!closing)closing=final9.duree})
  return true}
 const montrer=(p,oui)=>{p.root.visible=p.shadow.visible=oui}
 const ecarter=S=>{Z.caches=fighters.filter(w=>w!==S.p&&w!==S.q&&!w.absent&&w.root.visible&&hypot(w.x-S.q.x,w.z-S.q.z)<Z.large);for(const w of Z.caches)montrer(w,false)}
 listeners.push((name,e)=>{
  if(name==='fatal'&&e.acte==='debut'&&M.actif&&F.S){Z.joue=true;ecarter(F.S)}
  else if(name==='fatal'&&e.acte==='fin'&&Z.joue){Z.joue=false;for(const w of Z.caches)if(!w.absent)montrer(w,true);Z.caches=[];F.apres=null}
  else if(name==='round')soignes.clear()
  else if(name==='vaincu'||name==='hit'&&M.actif&&!e.p.souffles)veiller()
 })
 {const d0=draw;draw=()=>{const S=F.S;if(S&&Z.joue){if(S.q.hors)S.q.pose9=min(S.q.pose9||0,1);for(const w of Z.caches)montrer(w,false)}d0()}}
 {const p0=fight.pas;fight.pas=(p,q,L,h,d)=>{const S=F.S;if(S&&Z.joue&&p!==a&&p!==S.p&&p!==S.q){(p.pas??={v:0,h:0}).v=0;p.pas.h=p.h;p.wait=max(p.wait||0,.4);return true}return p0(p,q,L,h,d)}}
 {const pas=step;step=d=>{const S=F.S;if(S&&Z.joue){if(S.q.hors)S.q.pose9=0;for(const w of [S.p,S.q])if(w.fil33)Object.assign(w.fil33,{x:w.x,z:w.z,h:w.h,vx:0,vz:0})}pas(d)}}
 const B=typeof bande18==='object'?bande18:null,soignes=Z.soignes=new Set()
 function veiller(){
  if(!M.actif||F.S)return;const L=fighters.filter(q=>F.derniere(q));if(!L.length)return;B?.veiller?.()
  for(const q of L)if(!soignes.has(q)){soignes.add(q);if(R.software||!q.extra)continue;M.affiner(q,0);if(typeof repit15==='object'&&repit15.apprets&&typeof aisance==='object')aisance.etaler?.(repit15.apprets(q),'apprets'+fighters.indexOf(q))}}
 if(B?.aVenir){const v0=B.aVenir;B.aVenir=()=>{const L=v0();if(!M.actif||F.S)return L;const B0=b
  try{for(const q of fighters)if(F.derniere(q))for(const p of M.ennemis(q)){b=p;for(const n of v0())if(!L.includes(n))L.push(n);b=q===a?p:q;for(const n of v0())if(!L.includes(n))L.push(n)}}finally{b=B0}return L}}
 if(E){
  tells.push((o,p)=>{const S=F.S;if(!direct()||!S||S.q!==p||p.fil33)return;o.p=0;o.Z9=S.p.geste||'';o.K9=F.dire29?.(S);o.C=S.p.place33})
  E.scene=(p,m,q)=>{
   const w=p.fil33;if(F.S){w.heard=q;return true}if(m.p!==0||m.X===1||typeof m.Z9!=='string'||p.hors)return false
   w.heard=q;const c=Number.isInteger(m.C)?E.corps[m.C]:null,g=m.Z9
   if(c&&c!==p&&!c.hors&&g.length<14&&(!g||Object.hasOwn(gestes,g))&&F.on&&F.moi&&!stage&&!(closing>0)&&!ended&&!roam?.active&&libre(c)&&libre(p)&&F.derniere(p)){
    const avant={k:c.k,u:c.u,d:c.d,geste:c.geste,done:c.done,next:c.next,second:c.second,cote:c.cote},side=F.suivre29?.(c,m.K9)??(c.second?-1:1),second=c.second
    c.assaut=max(c.assaut||0,t+2);M.avec(c,p,()=>{c.k='';c.next=g?{k:g,side}:null;act(c,'hit');c.geste=g||null;c.cote=g?side:0;c.second=second;c.u=.38;c.done=true})
    if(c.k==='hit'&&scene(c,p)){ouvrir(c,p);if(F.S)return true}
    Object.assign(c,avant)}
   M.avec(p,c||other(p),()=>{p.hp=w.hp=0;if(p.k!=='fall')fallState(p,p.h+PI,5);if(!fight.hors(p)&&!closing)closing=final9.duree});return true}
 }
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
//@@
