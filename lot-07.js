// Les Heaumes : 27 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ ebeniste.js
'use strict'
const noyer13=0x5e3824,chene13=0x8a5832,loupe13=0xb47c44,poirier13=0xcf9f62,ebene13=0x2b2020,or13b=0xf0b445,orvif13=0xffd76a,vieilor13=0xc98a30,ivoire13=0xf4ead2
const smooth13=(a,b,x)=>ease(clamp((x-a)/(b-a)))
const facette13=(M,a,b,c)=>Orfevre.prototype.tri.call(M,a,b,c)
const v13={plus:(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],moins:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],croix:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],un:a=>{const l=hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)]}
const face13=(M,P,N,UV,c,l,{mes=null,o=0,k=1}={})=>{M.color(c);if(mes)M.mesure(mes[0],mes[1]);if(o)M.ornement=o;facette9(M,P,N,UV,l,k);M.demi=0;if(o)M.ornement=0}
const nappe13=(M,nu,nv,f,c,l,{vers=[0,1,0],centre=null,k=null,uv=null,mes=null,boucle=false,e=.002,dos=0,cdos=null,o=0,dedans=false}={})=>{
 const P=[],N=[],id=j=>j*(nu+1),pole=[];let S=0
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=f(u,v),a=boucle?f(u+e,v):f(min(1,u+e),v),b=boucle?f(u-e,v):f(max(0,u-e),v),n=v13.un(v13.croix(v13.moins(a,b),v13.moins(f(u,min(1,v+e)),f(u,max(0,v-e))))),d=centre?v13.moins(p,centre):vers;if(v13.dot(n,n)<.5)pole.push([P.length,d]);P.push(p);N.push(n);S+=v13.dot(n,d)}
 if(S<0!==dedans)for(const n of N){n[0]=-n[0];n[1]=-n[1];n[2]=-n[2]}for(const [i,d] of pole)N[i]=v13.un(d.map(v=>dedans?-v:v))
 let LU=0,LV=0;if(!uv){const m=nv>>1,h=nu>>1;for(let i=0;i<nu;i++)LU+=hypot(...v13.moins(P[id(m)+i+1],P[id(m)+i]));for(let j=0;j<nv;j++)LV+=hypot(...v13.moins(P[id(j+1)+h],P[id(j)+h]))}
 const T=typeof uv==='function'?uv:(u,v)=>[(u-.5)*(uv?uv[0]:LU),(v-.5)*(uv?uv[1]:LV)],pose=(s,t9,q)=>{M.color(q);if(mes)M.mesure(mes[0],mes[1]);if(o)M.ornement=o;const m=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const n=id(j)+i,p=P[n],w=N[n],u=i/nu,v=j/nv,[U,V9]=T(u,v,p);M.vert(p[0]-w[0]*t9,p[1]-w[1]*t9,p[2]-w[2]*t9,w[0]*s,w[1]*s,w[2]*s,U,V9,l,0,0,k?k(u,v,p,w)*(s<0?.82:1):s<0?.82:1)}M.demi=0;if(o)M.ornement=0
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=m+id(j)+i,b=a+nu+1,A=P[id(j)+i],B=P[id(j)+i+1],C=P[id(j+1)+i],D=P[id(j+1)+i+1];if(hypot(...v13.moins(A,D))<hypot(...v13.moins(B,C))){facette13(M,a,a+1,b+1);facette13(M,a,b+1,b)}else{facette13(M,a,a+1,b);facette13(M,a+1,b+1,b)}}}
 pose(1,0,c);if(dos)pose(-1,dos,cdos??c);return {P,N}}
const rect13=(w,d,r=0,n=3)=>{const X=w/2,Z=d/2;if(!r)return [[-X,-Z],[X,-Z],[X,Z],[-X,Z]];const L=[];for(const [x,z,a] of [[X-r,-Z+r,0],[X-r,Z-r,1],[-X+r,Z-r,2],[-X+r,-Z+r,3]])for(let i=0;i<=n;i++){const h=(a+i/n)*PI/2-PI/2;L.push([x+cos(h)*r,z+sin(h)*r])}return L}
const oval13=(a,b,n=24,p=2)=>Array.from({length:n},(_,i)=>{const h=i*tau/n,s=sin(h),k=cos(h);return [Math.sign(s)*abs(s)**(2/p)*a,-Math.sign(k)*abs(k)**(2/p)*b]})
const moule13=(M,C,P,{ferme=true,doux=.80,sens=0}={})=>{
 const n=C.length,m=ferme?n:n-1;let A=0;for(let i=0;i<n;i++){const [x,z]=C[i],[X,Z]=C[(i+1)%n];A+=x*Z-X*z}const s=sens||(A>0?1:-1),E=[];for(let i=0;i<m;i++){const [x,z]=C[i],[X,Z]=C[(i+1)%n],L=hypot(X-x,Z-z)||1e-6;E.push([(Z-z)/L*s,-(X-x)/L*s,L])}
 const suit=i=>ferme||i>0&&i<m,avant=i=>E[(i-1+m)%m],vif=i=>!suit(i)||avant(i)[0]*E[i%m][0]+avant(i)[1]*E[i%m][1]<doux,onglet=i=>{const a=suit(i)?avant(i):E[min(i,m-1)],b=suit(i)?E[i%m]:a,k=1/max(.25,1+a[0]*b[0]+a[1]*b[1]);return [(a[0]+b[0])*k,(a[1]+b[1])*k]}
 const O=Array.from({length:ferme?n:n},(_,i)=>onglet(i)),passes=[];let t0=0;while(t0<m&&!vif(t0))t0++;const rond=t0===m;if(rond)passes.push([0,m]);else for(let i=0,a=t0;i<m;){let b=1;while(i+b<m&&!vif(a+b))b++;passes.push([a,b]);a+=b;i+=b}
 const B=[];let q={c:noyer13,l:g9.bois},p0=null;for(const e of P){if(!Array.isArray(e)){q={...e,l:e.l??q.l,c:e.c??q.c};continue}if(p0){const d=[e[0]-p0[0],e[1]-p0[1]],L=hypot(...d);if(L>1e-5)B.push({a:p0,b:e,N:[d[1]/L,-d[0]/L],L,...q})}p0=e}
 B.forEach((b,i)=>{const lie=(u,v)=>u&&v&&u.b===v.a&&u.N[0]*v.N[0]+u.N[1]*v.N[1]>.55?[(u.N[0]+v.N[0])/2,(u.N[1]+v.N[1])/2]:null;b.Na=lie(B[i-1],b)||b.N;b.Nb=lie(b,B[i+1])||b.N})
 for(const b of B)for(const [i0,k] of passes){let L=0;for(let i=0;i<k;i++)L+=E[(i0+i)%m][2];M.color(b.c);M.mesure(rond?30:L/2,b.L/2);if(b.o)M.ornement=b.o;const f=M.n;let u=-L/2
   for(let i=0;i<=k;i++){const j=(i0+i)%n,a=i?E[(i0+i-1)%m]:rond?avant(i0):E[i0%m],c=i<k?E[(i0+i)%m]:rond?E[i0%m]:a,N=v13.un([a[0]+c[0],0,a[1]+c[1]]),[x,z]=C[j],[ox,oz]=O[j];for(const [p,w,v] of [[b.a,b.Na,-b.L/2],[b.b,b.Nb,b.L/2]])M.vert(x+ox*p[0],p[1],z+oz*p[0],N[0]*w[0],w[1],N[2]*w[0],u,v,b.l,0,0,b.k??1);if(i<k)u+=E[(i0+i)%m][2]}
   M.demi=0;if(b.o)M.ornement=0;for(let i=0;i<k;i++){const a=f+i*2;facette13(M,a,a+1,a+3);facette13(M,a,a+3,a+2)}}
 return M}
const cadre13=(M,x,y,z,C,P,o={})=>M.at(x,y,z,o.ry||0,()=>moule13(M,C,P,o),{rx:-PI/2})
const fond13=(M,C,h,c,l=g9.bois,{ny=1,k=1,centre=null,plat=true,e=0}={})=>{const n=C.length,X=C.map(p=>p[0]),Z=C.map(p=>p[1]),[x0,x1,z0,z1]=[min(...X),max(...X),min(...Z),max(...Z)],[cx,cz]=centre||[(x0+x1)/2,(z0+z1)/2],w=x1-x0,d=z1-z0,lon=w>=d,U=(x,z)=>lon?[x-(x0+x1)/2,z-(z0+z1)/2]:[z-(z0+z1)/2,x-(x0+x1)/2];M.color(c);if(plat)M.mesure(max(w,d)/2,min(w,d)/2);const m=M.vert(cx,h+e,cz,0,ny,0,...U(cx,cz),l,0,0,k);for(const [x,z] of C)M.vert(x,h,z,0,ny,0,...U(x,z),l,0,0,k);M.demi=0;for(let i=0;i<n;i++)facette13(M,m,m+1+i,m+1+(i+1)%n)}
const plateau13=(M,C,y,e,c,{l=g9.bois,P=null,dessous=true,ct=null,lt=null,k=1}={})=>M.at(0,y,0,0,()=>{const r=min(.014,e*.38),p=P||[[-r*.8,0],{c,l},[0,r*.7],{c,l},[0,e-r],{c,l,k:1.10},[-r*.35,e-r*.3],{c,l,k:1.10},[-r,e]];moule13(M,C,p);const pts=p.filter(Array.isArray),b=pts.at(-1),a=pts[0],retrait=(q)=>decale13(C,q);fond13(M,retrait(b[0]),b[1],ct??c,lt??l,{k});if(dessous)fond13(M,retrait(a[0]),a[1],c,l,{ny:-1,k:.7})})
const decale13=(C,e)=>{if(!e)return C;const n=C.length;let A=0;for(let i=0;i<n;i++){const [x,z]=C[i],[X,Z]=C[(i+1)%n];A+=x*Z-X*z}const s=A>0?1:-1,N=i=>{const [x,z]=C[(i+n)%n],[X,Z]=C[(i+1)%n],L=hypot(X-x,Z-z)||1e-6;return [(Z-z)/L*s,-(X-x)/L*s]};return C.map(([x,z],i)=>{const a=N(i-1+n),b=N(i),k=e/max(.25,1+a[0]*b[0]+a[1]*b[1]);return [x+(a[0]+b[0])*k,z+(a[1]+b[1])*k]})}
const plein13=(M,C,h,c,l=g9.bois,{ny=1,k=1,pose=null,N=null,mes=null,trous=[]}={})=>{const V2=L=>L.map(p=>new T.Vector2(p[0],p[1])),X=C.map(p=>p[0]),Z=C.map(p=>p[1]),mx=(min(...X)+max(...X))/2,mz=(min(...Z)+max(...Z))/2,w=max(...X)-min(...X),d=max(...Z)-min(...Z),F=T.ShapeUtils.triangulateShape(V2(C),trous.map(V2)),L=[...C,...trous.flat()],n9=N||[0,ny,0];M.color(c);if(mes!==0)M.mesure(...(mes||[max(w,d)/2,min(w,d)/2]));const m=M.n;for(const [x,z] of L)M.vert(...(pose?pose(x,z):[x,h,z]),...n9,w>=d?x-mx:z-mz,w>=d?z-mz:x-mx,l,0,0,typeof k==='function'?k(x,z):k);M.demi=0;for(const [p,q,r] of F)facette13(M,m+p,m+q,m+r)}
const decoupe13=(M,P,e,c,{l=g9.bois,b=.005,dos=true,k=1,cf=null,lf=null}={})=>M.at(0,0,0,0,()=>{moule13(M,P,[...(dos?[[-b,-e],{c,l,k:1.08*k},[0,-e+b]]:[[0,-e]]),{c,l,k:.94*k},[0,-b],{c,l,k:1.14*k},[-b,0]],{doux:.86});const Q=decale13(P,-b);plein13(M,Q,0,cf??c,lf??l,{k});if(dos)plein13(M,Q,-e,c,l,{ny:-1,k:.9*k})},{rx:-PI/2})
const pave13=(M,x,y,z,w,h,d,c,l=g9.bois,o={})=>{const {rx=0,ry=0,rz=0,skip='',clair=1.12,k=1}=o;if(rx||ry||rz)return M.at(x,y,z,ry,()=>pave13(M,0,0,0,w,h,d,c,l,{...o,rx:0,ry:0,rz:0}),{rx,rz})
 const b=o.b??min(.011,min(w,h,d)*.24),H=[w/2,h/2,d/2],C=[x,y,z],L=H.indexOf(max(...H)),T9=['lr','ut','fb'];M.color(c);const pose=(P,n,U,V9,u,v,q)=>{M.mesure(u,v);facette9(M,P.map(p=>[p[0]+C[0],p[1]+C[1],p[2]+C[2]]),n,P.map(p=>[p[U],p[V9]]),l,q);M.demi=0}
 for(let a=0;a<3;a++){const i=(a+1)%3,j=(a+2)%3,U=i===L?i:j===L?j:H[i]>=H[j]?i:j,V9=U===i?j:i;for(const s of [-1,1]){if(skip.includes(T9[a][s<0?0:1]))continue;const p=(u,v)=>{const q=[0,0,0];q[a]=s*H[a];q[U]=u*(H[U]-b);q[V9]=v*(H[V9]-b);return q},n=[0,0,0];n[a]=s;pose([p(-1,-1),p(1,-1),p(1,1),p(-1,1)],n,U,V9,H[U]-b,H[V9]-b,k)}
  for(const s of [-1,1])for(const t9 of [-1,1]){if(skip.includes(T9[i][s<0?0:1])||skip.includes(T9[j][t9<0?0:1]))continue;const p=(u,q)=>{const r=[0,0,0];r[a]=u*(H[a]-b);r[i]=s*(H[i]-(q?b:0));r[j]=t9*(H[j]-(q?0:b));return r},n=[0,0,0];n[i]=s;n[j]=t9;pose([p(-1,0),p(1,0),p(1,1),p(-1,1)],n,a,i,H[a],b,clair*k)}}
 if(!skip)for(const s of [-1,1])for(const t9 of [-1,1])for(const r of [-1,1])facette9(M,[[s*H[0],t9*(H[1]-b),r*(H[2]-b)],[s*(H[0]-b),t9*H[1],r*(H[2]-b)],[s*(H[0]-b),t9*(H[1]-b),r*H[2]]].map(p=>v13.plus(p,C)),[s,t9,r],[[0,0],[b,0],[0,b]],l,clair*k)
 return M}
const panneau13=(M,x,y,z,w,h,{c=noyer13,c2=chene13,b=.055,e=.013,g=.010,ch=.030,or=null,chevilles=true,l=g9.bois,k=1,milieu=null}={})=>{const X=w/2,Y=h/2,xi=X-b,yi=Y-b,q=(P,N,f,m,col,o=0,kk=1)=>face13(M,P.map(p=>[x+p[0],y+p[1],z+p[2]]),N,P.map(f),col,l===g9.bois||l===3?l:l,{mes:m,o,k:kk*k}),V9=p=>[p[1],p[0]],R9=(x0,y0,x1,y1,zz)=>[[x0,y0,zz],[x1,y0,zz],[x1,y1,zz],[x0,y1,zz]]
 for(const s of [-1,1]){q(R9(s*(X+xi)/2-b/2,-Y,s*(X+xi)/2+b/2,Y,0),[0,0,-1],p=>[p[1],p[0]-s*(X+xi)/2],[Y,b/2],c);q(R9(-xi,s*(Y+yi)/2-b/2,xi,s*(Y+yi)/2+b/2,0),[0,0,-1],p=>[p[0],p[1]-s*(Y+yi)/2],[xi,b/2],c)}
 const bande=(X0,Y0,z0,X1,Y1,z1,col,lay,o,kk)=>{for(let s=0;s<4;s++){const v=s%2,sg=s<2?1:-1,A=v?[[sg*X0,-Y0],[sg*X0,Y0],[sg*X1,Y1],[sg*X1,-Y1]]:[[-X0,sg*Y0],[X0,sg*Y0],[X1,sg*Y1],[-X1,sg*Y1]],L=v?Y0:X0,D=hypot(v?X0-X1:Y0-Y1,z1-z0),n=v?[-sg*(z1-z0),0,-abs(X0-X1)]:[0,-sg*(z1-z0),-abs(Y0-Y1)],P=A.map(([a,d],i)=>[x+a,y+d,z+(i<2?z0:z1)]);face13(M,P,n,A.map(([a,d],i)=>[v?d:a,i<2?-D/2:D/2]),col,lay,{mes:[L,D/2],o,k:kk*k})}}
 bande(xi,yi,0,xi-g,yi-g,e,or??c,or!==null?g9.metal:l,or!==null?orn9.perles:0,or!==null?1:.86);bande(xi-g,yi-g,e,xi-g-ch,yi-g-ch,e*.12,c2,l,0,1.02);const a=xi-g-ch,d=yi-g-ch;if(a>.004&&d>.004)q(R9(-a,-d,a,d,e*.12),[0,0,-1],a>=d?p=>[p[0],p[1]]:V9,[max(a,d),min(a,d)],milieu??c2)
 if(chevilles)for(const s of [-1,1])for(const t9 of [-1,1])for(const u of [-1,1])cheville13(M,x+s*(X-b*.5+u*b*.2),y+t9*(Y-b*.5-u*b*.16),z,.0058,c)}
const cheville13=(M,x,y,z,r,c,n=5)=>{M.color(mixColor(c,0xffe2b0,.30));const m=M.vert(x,y,z-.0032,0,0,-1,0,0,g9.bois,0,0,1);for(let i=0;i<n;i++){const a=i*tau/n;M.vert(x+sin(a)*r,y+cos(a)*r,z-.0012,sin(a)*.8,cos(a)*.8,-.6,sin(a)*r,cos(a)*r,g9.bois,0,0,.72)}for(let i=0;i<n;i++)facette13(M,m,m+1+i,m+1+(i+1)%n)}
const clou13=(M,p,N,r=.008,c=orvif13,l=g9.metal,n=6,h=.62)=>{const a=v13.un(v13.croix(abs(N[1])>.9?[1,0,0]:[0,1,0],N)),b=v13.croix(N,a);M.color(c);const m=M.vert(...v13.plus(p,N,r*h),...N,0,0,l,0,0,1.1);for(let i=0;i<n;i++){const h9=i*tau/n,d=v13.plus(a.map(v=>v*sin(h9)),b,cos(h9));M.vert(...v13.plus(v13.plus(p,d,r),N,-r*.10),...v13.plus(d,N,.35),d[0]*r,d[1]*r,l,0,0,.74)}for(let i=0;i<n;i++)facette13(M,m,m+1+i,m+1+(i+1)%n)}
const pas13=(P,pas,{bouts=false}={})=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+hypot(...v13.moins(P[i],P[i-1])));const T9=L.at(-1),n=max(1,Math.round(T9/pas)),out=[];for(let i=0,j=1;i<(bouts?n+1:n);i++){const s=bouts?T9*i/n:T9*(i+.5)/n;while(j<L.length-1&&L[j]<s)j++;out.push(v13.mix(P[j-1],P[j],(s-L[j-1])/((L[j]-L[j-1])||1)))}return out}
const clous13=(M,P,N,{r=.0075,pas=.032,c=orvif13,n=5}={})=>{for(const p of pas13(P,pas))clou13(M,p,N,r,c,g9.metal,n)}
const galon13=(M,P,w,N,c,l=g9.metal,{o=0,k=1,dz=0,ferme=false}={})=>{const n=P.length,at=i=>N[0].length?N[i]:N,L=[0];for(let i=1;i<n;i++)L.push(L[i-1]+hypot(...v13.moins(P[i],P[i-1])));M.color(c);M.mesure(ferme?30:L.at(-1)/2,w/2);if(o)M.ornement=o;const f=M.n;for(let i=0;i<n;i++){const a=P[i?i-1:ferme?n-2:0],b=P[i<n-1?i+1:ferme?1:n-1],N9=v13.un(at(i)),S=v13.un(v13.croix(v13.moins(b,a),N9));for(const s of [-1,1])M.vert(...v13.plus(v13.plus(P[i],S,s*w/2),N9,dz),...v13.plus(N9,S,o?0:s*.35),L[i]-L.at(-1)/2,s*w/2,l,0,0,typeof k==='function'?k(i/(n-1)):k)}M.demi=0;if(o)M.ornement=0;for(let i=0;i<n-1;i++){const a=f+i*2;facette13(M,a,a+1,a+3);facette13(M,a,a+3,a+2)}}
const frange13=(M,P,h,{c=orvif13,c2=null,pas=.016,N=[0,0,-1],dos=true,b=.004,tete=.014,bas=[0,-1,0],l=g9.etoffe}={})=>{const Q=pas13(P,pas,{bouts:true}),C2=c2??mixColor(c,0x3a2010,.30),at=i=>N[0].length?v13.un(v13.mix(N[0],N.at(-1),i/(Q.length-1))):N;for(let i=0;i<Q.length-1;i++){const n=at(i),H=h*(1-.10*((i*7)%3)/2),A=Q[i],B=Q[i+1],m=v13.plus(v13.plus(v13.mix(A,B,.5),bas,H),n,b),e=v13.moins(B,A),q=[A,B,v13.plus(m,e,.34),v13.plus(m,e,-.34)];M.color(i%2?c:C2);for(const s of dos?[1,-1]:[1])facette9(M,s>0?q:q.map(p=>v13.plus(p,n,-.002)),n.map(v=>v*s),[[0,0],[pas,0],[pas*.8,h],[pas*.2,h]],l,[.82,.82,1.08,1.08])}if(tete)galon13(M,Q.filter((_,i)=>i%3===0||i===Q.length-1),tete,N[0].length?N[0]:N,c,l,{o:orn9.corde,dz:.003})}
const gland13=(M,x,y,z,c,s=1,n=6)=>{M.lathe(x,y,z,[[.0165*s,-.076*s],[.0190*s,-.058*s],[.0110*s,-.016*s],[.0100*s,-.008*s]],c,g9.etoffe,n);M.lathe(x,y,z,[[.0125*s,-.014*s],[.0165*s,-.008*s],[.0125*s,-.001*s]],or13b,g9.metal,n);M.lathe(x,y,z,[[.0120*s,-.002*s],[.0150*s,.011*s],[.0060*s,.024*s],[0,.026*s]],c,g9.etoffe,n)}
const membre13=(M,P,A,B,c,l=g9.bois,n=8,{p=2,S=[1,0,0],k=null,bouts=''}={})=>{const K=P.length,at=(q,u,i)=>typeof q==='function'?q(u):Array.isArray(q)?q[i]:q,f=M.n;let s=S,run=0;M.color(c);const F=[]
 for(let i=0;i<K;i++){const T9=v13.un(v13.moins(P[min(K-1,i+1)],P[max(0,i-1)]));s=v13.un(v13.plus(s,T9,-v13.dot(s,T9)));const w=v13.croix(T9,s),u=i/(K-1),a=at(A,u,i),b=at(B,u,i);if(i)run+=hypot(...v13.moins(P[i],P[i-1]));F.push([T9,s,w,a,b]);for(let j=0;j<=n;j++){const h=j/n*tau+PI/n,x=cos(h),y=sin(h),X=Math.sign(x)*abs(x)**(2/p),Y=Math.sign(y)*abs(y)**(2/p),nx=Math.sign(x)*abs(x)**(2-2/p)/max(a,1e-4),ny=Math.sign(y)*abs(y)**(2-2/p)/max(b,1e-4);M.vert(...[0,1,2].map(q=>P[i][q]+s[q]*X*a+w[q]*Y*b),...[0,1,2].map(q=>s[q]*nx+w[q]*ny),run,h*(a+b)/2,l,0,0,k?k(u,h):1)}}
 for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=f+i*(n+1)+j,b=a+n+1;facette13(M,a,a+1,b+1);facette13(M,a,b+1,b)}
 for(const e of bouts){const i=e==='a'?0:K-1,g=e==='a'?-1:1,[T9,s9,w,a,b]=F[i],m=M.vert(...v13.plus(P[i],T9,g*min(a,b)*.35),...T9.map(v=>v*g),0,0,l);for(let j=0;j<=n;j++){const h=j/n*tau+PI/n,x=cos(h),y=sin(h),X=Math.sign(x)*abs(x)**(2/p)*a,Y=Math.sign(y)*abs(y)**(2/p)*b;M.vert(...[0,1,2].map(q=>P[i][q]+s9[q]*X+w[q]*Y),...[0,1,2].map(q=>T9[q]*g+s9[q]*x*.7+w[q]*y*.7),X,Y,l)}for(let j=0;j<n;j++)facette13(M,m,m+1+j,m+2+j)}}
const galbe13=(M,x,z,h,c,{r=.040,l=g9.bois,n=7,a=atan2(x,-z),or=null,pli=1,genou=null}={})=>{const s=sin(a),k=-cos(a),p=(e,y)=>[x+s*e,y,z+k*e],P=courbe29([p(-.012,h),p(.026*pli,h*.86),p(.020*pli,h*.62),p(-.010*pli,h*.34),p(-.012*pli,h*.14),p(.020*pli,h*.045),p(.036*pli,h*.030)],2),W=u=>u<.10?mix(1.25,1.32,u*10):u<.55?mix(1.32,.60,((u-.10)/.45)**.8):u<.80?mix(.60,.56,(u-.55)/.25):mix(.56,.92,(u-.80)/.20);membre13(M,P,u=>r*W(u),u=>r*W(u)*.96,c,l,n,{p:2.6,S:[k,0,-s]});const q=p(.036*pli,h*.034);M.at(q[0],q[1],q[2],a,()=>M.lathe(0,0,0,[[r*.30,-r*.62],[r*.62,-r*.52],[r*.70,0],[r*.62,r*.52],[r*.30,r*.62]],or??c,or===null?l:g9.metal,7,{rz:PI/2}));if(genou!==null){const peau=y=>{for(let i=1;i<P.length;i++){const m=P[i-1],q=P[i];if(y<=m[1]&&y>=q[1]){const w=(m[1]-y)/((m[1]-q[1])||1);return mix((m[0]-x)*s+(m[2]-z)*k,(q[0]-x)*s+(q[2]-z)*k,w)+r*W((i-1+w)/(P.length-1))*.97}}return 0},y0=h*.93,L=min(h*.42,.170),e0=peau(y0);M.at(...p(e0+.0012,y0),a,()=>acanthe13(M,0,0,0,r*1.02,L,{c:genou,nu:4,nv:6,lobes:3,bec:.42,courbe:v=>e0-peau(y0-L*v)}))}}
const acanthe13=(M,x,y,z,w,h,{c=or13b,l=g9.metal,nu=6,nv=9,courbe=null,lobes=4,rz=0,s=1,bec=.95}={})=>M.at(x,y,z,0,()=>{const env=v=>sin(PI*min(1,.16+v*.84)**.82)**.75;nappe13(M,nu,nv,(u,v)=>{const q=u*2-1,f9=v*lobes%1,L=1-.26*(1-sin(PI*f9)**.6)*(v<.94?1:0),W=w*env(v)*L,b=v>.80?(v-.80)/.20:0;return [q*W,-h*v+h*.10*b*b-abs(q)*h*.055,(courbe?courbe(v):0)-w*.34*(1-q*q)*env(v)-w*.10*(1-cos(q*PI*2))*.5+w*.16*abs(q)*sin(PI*f9)-w*bec*b*b]},c,l,{vers:[0,0,-1],k:(u,v)=>.70+.42*(1-abs(u*2-1))**.5-.16*(1-sin(PI*(v*lobes%1)))})},{rz,s})
const coquille13=(M,x,y,z,r,{c=or13b,l=g9.metal,n=7,ouv=2.7,rz=0,bombe=.36,nv=4}={})=>M.at(x,y,z,0,()=>{nappe13(M,n*2,nv,(u,v)=>{const a=(u-.5)*ouv,cote=abs(sin((u*n)*PI)),R9=r*(.14+.86*v)*(1-.10*(1-cote)*v);return [sin(a)*R9,cos(a)*R9,-r*bombe*sin(PI*(.12+.80*v))-r*.10*cote*v]},c,l,{vers:[0,0,-1],k:(u,v)=>.66+.44*abs(sin(u*n*PI))*(.4+.6*v)});M.ball(0,r*.04,-r*.16,r*.17,r*.15,r*.14,c,l,7)},{rz})
const volute13=(M,x,y,z,r,{c=or13b,l=g9.metal,e=.014,tours=1.35,sens=1,a0=0,n=13,q=5,p=3}={})=>{const P=[];for(let i=0;i<=n;i++){const u=i/n,h=a0+u*tours*tau*sens,R9=r*(1-u)**.80+e*.9;P.push([x+sin(h)*R9,y+cos(h)*R9,z-.006*u])}membre13(M,P,u=>e*(1-.45*u),u=>e*(.85-.30*u),c,l,q,{p,S:[0,0,1]});M.ball(x,y,z-.010,e*1.05,e*1.05,e*.9,c,l,6);return P[0]}
const rinceau13=(M,pose,L,H,c,{n=4,l=g9.metal,w=.0085,feuilles=true,k=1}={})=>{const T9=courbe29([[-1,-.40,0],[-.48,-.44,0],[.06,-.26,0],[.32,.12,0],[.10,.42,0],[-.24,.32,0],[-.26,.02,0],[-.03,.00,0]],2);for(let i=0;i<n;i++){const s=i%2?-1:1,x0=-L/2+L*(i+.5)/n,e=L/n/2,q=(a,b)=>pose(x0+a*e*1.02,s*b*H),R9=T9.map(p=>q(p[0],p[1]));galon13(M,R9.map(r=>r.p),w,R9.map(r=>r.n),c,l,{dz:.0012,k:u=>k*(1.08-.2*u)});if(feuilles)for(const [a,b,h,m] of [[.44,-.24,.9,.44],[-.60,-.06,-.5,.40],[.62,.22,.35,.36]]){const f=(u,v)=>{const x=u*cos(h)-v*sin(h),y=u*sin(h)+v*cos(h);return q(a+x*m*H/e*.9,b+y*m*.9)},A=[f(-.5,0),f(0,.22),f(.62,0),f(0,-.22)];face13(M,A.map(r=>v13.plus(r.p,r.n,.0011)),A.map(r=>r.n),[[0,0],[.01,.005],[.02,0],[.01,-.005]],c,l,{k:k*.92})}}}
const gonfle13=(a,b)=>{const x=abs(sin((a+b)*PI/2)),y=abs(sin((a-b)*PI/2)),w=(x*y)**.42;return .52*sqrt(max(x,y))*(1-w)+w}
const capiton13=(M,forme,na,nb,prof,c,{f=2,bouton=orvif13,rb=.0095,k=1,l=g9.velours,bord=.35}={})=>{const nu=na*f,nv=nb*f,P=[],W=(u,v)=>{const {p,n}=forme(u,v),a=u*na,b=v*nb,m=min(1,min(u*na,(1-u)*na,v*nb,(1-v)*nb)/bord),h=prof*((gonfle13(a,b)-.5)*sqrt(m)+.35*sqrt(m));return v13.plus(p,n,h)}
 const G=nappe13(M,nu,nv,W,c,l,{vers:forme(.5,.5).n,k:(u,v)=>k*(.46+.70*gonfle13(u*na,v*nb)),e:.008});for(let i=0;i<=na;i++)for(let j=0;j<=nb;j++){if((i+j)%2||i===0||j===0||i===na||j===nb)continue;const {p,n}=forme(i/na,j/nb);clou13(M,v13.plus(p,n,-prof*.10),n,rb,bouton,bouton===c?l:g9.metal,6,.7)}return G}
const coussin13=(M,x,y,z,w,d,e,c,{ry=0,rx=0,rz=0,l=g9.velours,passe=orvif13,gland=null,creux=.16,n=9,dessous=false,carre=5,coins=.05,pli=1,coins4=false}={})=>M.at(x,y,z,ry,()=>{const S=s=>Math.sign(s)*(1-(1-abs(s))**1.9),bord=(a,b)=>[a*w/2*(1-coins*(1-b*b)),b*d/2*(1-coins*(1-a*a))],H=(a,b)=>(max(0,1-abs(a)**carre)*max(0,1-abs(b)**carre))**.42,f=g=>(u,v)=>{const a=S(u*2-1),b=S(v*2-1),[X,Z]=bord(a,b),q=hypot(a,b),r=.020*pli*sin(atan2(b,a)*4)**2*q*q*(1-q*.5);return [X,e*.42+g*(e*.58*H(a,b)*(1-creux*Math.exp(-(a*a+b*b)*3.2))+r*e),Z]};nappe13(M,n,n,f(1),c,l,{k:(u,v)=>{const a=S(u*2-1),b=S(v*2-1);return .66+.38*H(a,b)-.10*Math.exp(-(a*a+b*b)*3.2)*(creux>.05?1:0)+.10*max(0,1-abs(hypot(a,b)-.80)/.22)}});if(dessous)nappe13(M,n,n,f(-.8),c,l,{vers:[0,-1,0],k:()=>.78})
 const T9=[];for(let i=0;i<=24;i++){const h=i*tau/24,s=sin(h),k=cos(h),m=max(abs(s),abs(k)),[X,Z]=bord(s/m,k/m);T9.push([X,e*.42,Z])}if(!dessous){M.color(c);M.box(0,e*.21,0,w*.95,e*.42,d*.95,c,l,{skip:'tu',soft:.2})}if(passe!==null)membre13(M,T9,()=>.0088,()=>.0088,passe,g9.etoffe,4,{S:[0,1,0]});if(gland!==null)for(const s of [-1,1])for(const q of coins4?[-1,1]:[-1])gland13(M,s*w*.505,e*.40,q*d*.505,gland,.85)},{rx,rz})
const traversin13=(M,x,y,z,r,L,c,{axe='x',passe=orvif13,ry=0,gland=null,n=12}={})=>M.at(x,y,z,ry+(axe==='z'?PI/2:0),()=>{nappe13(M,n,6,(u,v)=>{const h=u*tau,q=v*2-1,R9=r*(1-.10*q*q+.03*sin(h*3+v*4)*(1-q*q));return [q*L/2,cos(h)*R9*.94,sin(h)*R9]},c,g9.velours,{centre:[0,0,0],boucle:true,k:(u,v)=>.70+.34*max(0,cos(u*tau-.35))+.16*max(0,cos(u*tau-.6))**8});for(const s of [-1,1]){nappe13(M,n*2,1,(u,v)=>{const h=u*tau,R9=r*.90*(1-v*.92);return [s*(L/2+.020*v),cos(h)*R9*.94,sin(h)*R9]},c,g9.velours,{vers:[s,0,0],boucle:true,k:(u,v)=>(cos(u*n*tau)>0?1.08:.70)*(1-.2*v)});clou13(M,[s*(L/2+.018),0,0],[s,0,0],.017,passe,g9.metal,8);const T9=[];for(let i=0;i<=14;i++)T9.push([s*L/2,cos(i*tau/14)*r*.855,sin(i*tau/14)*r*.91]);membre13(M,T9,()=>.0080,()=>.0080,passe,g9.etoffe,4,{S:[1,0,0]});if(gland!==null)gland13(M,s*(L/2+.030),-.006,0,gland,1.05)}})
const armes13=(M,x,y,z,s,o,finesse=26)=>{if(R.software||!armorial12.tailler(M,o.art.art,(u,v,h)=>[x-u*s*.5,y-v*s*.5,z-h*.6],{finesse,...(M.genreDe?{couche:c=>c===null?g9.mat:brodeur12.metaux.has(c)?g9.metal:g9.email}:{})}))M.genreDe?embleme9(M,x,y,z,s,o):emblem(M,x,y,z,s,o)}
const cierge13=(M,x,y,z,h=.09,r=.012,{feu=!layered}={})=>{M.lathe(x,y,z,[[r*1.04,0],[r,h*.55],[r*1.05,h*.93],[r*.72,h],[r*.30,h*.955]],0xf8ecd0,M.genreDe?g9.corne:0,7);M.strand([[x,y+h*.95,z],[x+.001,y+h+.010,z]],()=>.0013,0x2a1a14,M.genreDe?g9.mat:0,3);if(feu)M.lathe(x,y+h+.004,z,[[.003,0],[.0085,.012],[.0055,.028],[0,.042]],0xffc04a,0,5,{glow:-1.5})}
const couronne13=(M,x,y,z,r,{c=orvif13,v=0x9c1f33,rx=0,n=8}={})=>M.at(x,y,z,0,()=>{const g=M.genreDe?g9.metal:0;M.lathe(0,0,0,[[r*.98,0],[r*1.05,r*.06],[r*1.02,r*.14],[r*1.02,r*.40],[r*1.08,r*.46],[r*1.02,r*.52]],c,g,n*2);if(v!==null)M.lathe(0,r*.30,0,[[r*.96,0],[r*.98,r*.30],[r*.70,r*.62],[0,r*.74]],v,M.genreDe?g9.velours:9,n);for(let i=0;i<n;i++){const a=i*tau/n,s=sin(a),k=-cos(a),h=i%2?.62:.92,w=.24,q=(d,y9,e)=>[s*r*e+k*-d*r,y9*r,k*r*e+s*d*r];M.color(c);for(const f of [1,-1])facette9(M,[q(0,.46,1.03),q(w,.46+h*.52,1.08),q(0,.46+h,1.12),q(-w,.46+h*.52,1.08)].map(p=>[p[0]+s*f*.002,p[1],p[2]+k*f*.002]),[s*f,.15,k*f],[[0,0],[.01,.01],[0,.02],[-.01,.01]],g,[.8,1,1.2,1]);clou13(M,[s*r*1.03,r*.27,k*r*1.03],[s,0,k],r*.10,[0xc8203a,0x2f6fe0][i%2],M.genreDe?g9.email:0,5);clou13(M,q(0,.50+h,1.10),v13.un([s*.3,1,k*.3]),r*.10,0xf6eee2,M.genreDe?g9.email:0,5,1.2)}},{rx})
const incruste13=(M,L,pose,N,l=g9.bois)=>{for(const [P,c,q=l,k=1] of L){M.color(c);facette9(M,P.map(p=>pose(...p)),N,P.map(p=>[p[0],p[1]]),q,k)}}
const etoile13=(r,c,c2,{n=8,r2=.42,a0=0,x=0,y=0,l}={})=>{const L=[];for(let i=0;i<n;i++){const a=a0+i*tau/n,p=(h,q)=>[x+sin(h)*q,y+cos(h)*q];for(const s of [-1,1])L.push([[[x,y],p(a,r),p(a+s*PI/n,r*r2)],s>0?c:c2,l])}return L}
const deplier13=()=>{const S=sculptures13;if(S.pieces)return S.pieces;const T9=new Uint8Array(128),s=S.texte;for(let i=0;i<64;i++)T9['ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'.charCodeAt(i)]=i
 const Z=new Uint8Array(floor(s.replace(/=+$/,'').length*3/4));for(let i=0,o=0;o<Z.length;i+=4){const v=T9[s.charCodeAt(i)]<<18|T9[s.charCodeAt(i+1)]<<12|(s[i+2]==='='?0:T9[s.charCodeAt(i+2)]<<6)|(s[i+3]==='='?0:T9[s.charCodeAt(i+3)]||0);Z[o++]=v>>16;if(o<Z.length)Z[o++]=v>>8&255;if(o<Z.length)Z[o++]=v&255}
 const B=degonfler(Z,S.taille),R9=S.pieces={};let at=0;for(const [nom,n,f,u,...lo] of S.tete){const P=new Float32Array(n*3),N=new Float32Array(n*3),K=new Float32Array(n),I=new Uint16Array(f*3);for(let c=0;c<3;c++){let x=0;for(let i=0;i<n;i++){const z=B[at+i]|B[at+n+i]<<8;x+=z&1?-(z+1)/2:z/2;P[i*3+c]=lo[c]+x*u}at+=2*n}
  for(let i=0;i<n;i++){let x=B[at+i]/127.5-1,y=B[at+n+i]/127.5-1;const z=1-abs(x)-abs(y);if(z<0){const q=x;x=(1-abs(y))*(x<0?-1:1);y=(1-abs(q))*(y<0?-1:1)}const L=1/hypot(x,y,z);N[i*3]=x*L;N[i*3+1]=y*L;N[i*3+2]=z*L;K[i]=B[at+2*n+i]/255}at+=3*n
  let h=0;for(let i=0;i<f*3;i++){const v=h-(B[at+i]|B[at+f*3+i]<<8);I[i]=v;if(v===h)h++}at+=6*f;R9[nom]={P,N,K,I,n}}return R9}
const sculpte13=(M,nom,x,y,z,{ry=0,rx=0,rz=0,s=1,c=or13b,l=g9.metal,m=false,patine=1,teinte=null,k=1}={})=>{const q=deplier13()[nom];if(!q)return;M.at(x,y,z,ry,()=>{const {P,N,K,I,n}=q,f=M.n,g=m?-1:1;let cc=c;M.color(c);for(let i=0;i<n;i++){const X=P[i*3]*g,Y=P[i*3+1],Z=P[i*3+2];if(teinte){const t9=teinte(X,Y,Z,K[i]);if(t9!==cc){cc=t9;const e=M.num,w=M.sceau;M.color(cc);M.num=e;M.sceau=w}}M.vert(X,Y,Z,N[i*3]*g,N[i*3+1],N[i*3+2],X+Z*.6,Y,l,0,0,k*mix(1,.30+.80*K[i],patine))}for(let i=0;i<I.length;i+=3)facette13(M,f+I[i],f+I[i+1],f+I[i+2])},{rx,rz,s})}
//@@ mobilier.js
'use strict'
const souris13=(M,x,y,z,ry=0,{s=1,rx=0,rz=0,c=0x8d7f78,queue=1}={})=>M.at(x,y,z,ry,()=>{const l=M.genreDe?g9.velours:0,e=M.genreDe?g9.email:0,p=0xe0a09a,d=mixColor(c,0xffffff,.42);sculpte13(M,'souris',0,0,0,{c,l,patine:.8,teinte:(X,Y,Z)=>Y>.072&&Z<-.004&&abs(X)>.010?p:Z<-.043?0xd8808a:Z<-.010&&Y<.046&&abs(X)<.013?d:c});for(const g of [-1,1])M.ball(g*.0100,.0665,-.0305,.0030,.0034,.0024,0x120c10,e,5);if(queue)M.strand(courbe29([[0,.006,.034],[.018*queue,.0035,.052],[.044*queue,.0035,.046],[.052*queue,.0040,.026]],2),u=>.0026-.0017*u,p,l,4)},{s,rx,rz})
const ligne13=P=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+hypot(...P[i].map((v,j)=>v-P[i-1][j])));return u=>{const s=clamp(u)*L.at(-1);let i=1;while(i<L.length-1&&L[i]<s)i++;const k=(s-L[i-1])/((L[i]-L[i-1])||1);return P[i-1].map((v,j)=>mix(v,P[i][j],k))}}
const lionor13=(M,x,y,z,s,{m=false,clin=false}={})=>{const g=M.genreDe?g9.metal:4,e9=M.genreDe?g9.email:0;sculpte13(M,'lion',x,y,z,{s,m,l:g,patine:.55,teinte:(X,Y,Z,K)=>hypot(X/.037,(Y-.738)/.025,(Z+.306)/.022)<1.2?0x4a2412:mixColor(mixColor(0x5e3210,0xc98526,ease(clamp((K-.10)/.42))),0xffcf5e,ease(clamp((K-.50)/.42)))})
 M.at(x,y,z,0,()=>{const k=m?-1:1;for(const e of [-1,1]){if(clin&&e*k<0){M.ball(e*.0592,.7745,-.2292,.0312,.0300,.0282,0xd89a34,g,11);membre13(M,courbe29([[e*.0330,.7730,-.2535],[e*.0470,.7640,-.2588],[e*.0640,.7630,-.2580],[e*.0820,.7730,-.2475]],2),()=>.0040,()=>.0040,0x3a1c0a,e9,4,{S:[0,1,0],bouts:'ab'});continue}M.ball(e*.0592,.7745,-.2290,.0306,.0302,.0280,0xf2b632,e9,12);M.ball(e*.0575,.7735,-.2488,.0150,.0190,.0098,0x160c08,e9,9);M.ball(e*.0575+.0062,.7815,-.2574,.0046,.0050,.0024,0xffffff,e9,6)}for(const e of [-1,1])M.lathe(e*.0335,.6560,-.3035,[[0,0],[.0052,.010],[.0068,.0195]],0xfff4dc,e9,6)},{s})}
const arche13=(X,y0,y1,h,n=10,p=1)=>{const L=[[-X,y0],[X,y0]];for(let i=0;i<=n;i++){const a=PI*i/n;L.push([X*cos(a),y1+h*sin(a)**p])}return L}
const trefle13=(r,d,n=9)=>{const q=(d+sqrt(2*r*r-d*d))/2,A=atan2(q,q-d),L=[];for(let k=0;k<4;k++)for(let i=0;i<n;i++){const a=mix(-A,A,i/n),x=d+cos(a)*r,z=sin(a)*r,h=k*PI/2;L.push([x*cos(h)-z*sin(h),x*sin(h)+z*cos(h)])}return L}
const dragon13=(poly,{sombre,o1,o2,rouge,feu,creme,vert,garance})=>{const L2=(P,k=4)=>courbe29(P.map(p=>[p[0],p[1],0]),k).map(p=>[p[0],p[1]]),T=.0065
 const trait=(P,c,e,ep=T,k=1)=>{poly(decale13(P,ep),sombre,e);poly(P,c,e+1,k)}
 const larg=(W,u)=>{const q=clamp(u)*(W.length-1),i=min(W.length-2,floor(q));return mix(W[i],W[i+1],ease(q-i))},repere=P=>P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(P.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/l,(b[1]-a[1])/l]})
 const ruban=(P,W,c,e,{de=-1,a=1,plus=0,k=1}={})=>{const t9=repere(P),n=P.length,at=(i,f)=>{const w=larg(W,i/(n-1))*f+Math.sign(f)*plus;return [P[i][0]-t9[i][1]*w,P[i][1]+t9[i][0]*w]};for(let i=0;i<n-1;i++)poly([at(i,de),at(i+1,de),at(i+1,a),at(i,a)],c,e,k)}
 const membre=(P,W,c,e,k=1)=>{const Q=L2(P,6);ruban(Q,W,sombre,e,{plus:T});ruban(Q,W,c,e+1,{k});return Q}
 const griffes=(x,y,h,r,c,e,s=1)=>{for(const q of [-.62,0,.62]){const a=h+q*.9,X=x+cos(a)*r,Y=y+sin(a)*r,p=(u,v)=>[X+cos(a)*u-sin(a)*v,Y+sin(a)*u+cos(a)*v];ruban([[x,y],[mix(x,X,.6),mix(y,Y,.6)],[X,Y]],[.017*s,.016*s,.012*s],sombre,e,{plus:T*.8});ruban([[x,y],[mix(x,X,.6),mix(y,Y,.6)],[X,Y]],[.017*s,.016*s,.012*s],c,e+1);trait([p(-.004,-.011*s),p(.022*s,-.010*s),p(.042*s,-.002*s),p(.020*s,.010*s),p(-.004,.011*s)],creme,e+2,T*.6)}}
 for(const [x,y,s,m] of [[-.735,.420,1,1],[.735,.505,.72,-1],[-.02,-.505,.70,-1],[.850,-.075,.52,1]]){const q=(a,b)=>[x+a*s*m,y+b*s],arc=(cx,cy,r,a0,a1,n=6)=>Array.from({length:n+1},(_,i)=>{const h=mix(a0,a1,i/n);return q(cx+cos(h)*r,cy+sin(h)*r)}),P=[...arc(.120,-.010,.050,-1.5,1.7),...arc(.045,.040,.062,.5,2.5),...arc(-.055,.020,.055,1.2,3.3),...arc(-.125,-.030,.036,1.6,4.6)];trait(P,vert,1);ruban(L2([q(-.10,-.030),q(-.02,-.036),q(.060,-.022),q(.085,.018),q(.050,.046),q(.018,.026),q(.030,.004)],2),[.004,.009,.010,.009,.007,.005,.003],creme,3);ruban(L2([q(-.155,-.052),q(0,-.066),q(.15,-.050)],2),[.002,.008,.002],creme,2)}
 for(const [x,y,s] of [[-.905,.20,.9],[-.42,.485,.6],[.915,.150,.8],[-.905,-.36,.7],[-.62,-.44,1],[.42,-.47,.8],[.865,-.50,.9],[-.30,.10,0],[.56,.12,.7],[-.52,-.09,.55]])if(s)poly(Array.from({length:8},(_,i)=>{const h=i*PI/4,r=(i%2?.010:.034)*s;return [x+sin(h)*r,y+cos(h)*r]}),i9(x)?creme:o1,1)
 function i9(x){return floor(abs(x)*37)%2}
 const aile=(S,E,Q,F,A,e,c1,c2,co,k=1)=>{const creux=(p,q,f)=>[1,2,3].map(i=>{const u=i/4,m=[mix(p[0],q[0],u),mix(p[1],q[1],u)],g=f*4*u*(1-u);return [mix(m[0],Q[0],g),mix(m[1],Q[1],g)]}),P=[Q,F[0]];for(let i=0;i<F.length;i++){const q=F[i+1]||A;P.push(...creux(F[i],q,i<F.length-1?.24:.20),q)}P.push(S,E);poly(decale13(P,T),sombre,e);for(let i=0;i<F.length;i++){const q=F[i+1]||A;poly([Q,F[i],...creux(F[i],q,i<F.length-1?.24:.20),q,...(i<F.length-1?[]:[S,E])],i%2?c2:c1,e+1,k)}
  for(const f of F){const m=[mix(Q[0],f[0],.5)+(f[1]-Q[1])*.05,mix(Q[1],f[1],.5)+(Q[0]-f[0])*.05],R9=L2([Q,m,f],3);ruban(R9,[.017,.011,.004],sombre,e+2,{plus:T*.6});ruban(R9,[.017,.011,.004],co,e+3)}const B=L2([S,E,Q],4);ruban(B,[.044,.030,.024],sombre,e+2,{plus:T});ruban(B,[.044,.030,.024],co,e+3);trait([[Q[0]-.016,Q[1]+.006],[Q[0]+.012,Q[1]+.050],[Q[0]+.052,Q[1]+.066],[Q[0]+.034,Q[1]+.030],[Q[0]+.016,Q[1]-.008]],creme,e+3,T*.7)}
 aile([.200,.040],[.120,.215],[.185,.425],[[.075,.580],[-.040,.560],[-.100,.420]],[.02,.05],1,0x8f2a22,0x7c211c,o2)
 const loin=(P,W,x,y,h)=>{membre(P,W,o2,3);griffes(x,y,h,.052,o2,3)};loin([[.140,-.120],[.205,-.255],[.150,-.372],[.205,-.425]],[.058,.042,.030,.026],.205,-.428,.02);loin([[-.140,-.160],[-.070,-.285],[-.130,-.385],[-.070,-.432]],[.062,.044,.030,.026],-.070,-.434,.02)
 const C=L2([[-.600,.020],[-.535,.075],[-.585,.150],[-.690,.150],[-.775,.060],[-.790,-.080],[-.720,-.215],[-.585,-.270],[-.430,-.235],[-.290,-.145],[-.120,-.085],[.060,-.075],[.215,-.055],[.325,.020],[.368,.120],[.360,.220],[.405,.305],[.480,.335]],4),W=[.003,.014,.021,.028,.036,.045,.055,.068,.088,.120,.127,.131,.136,.112,.088,.077,.072,.066],n=C.length,t9=repere(C),de=(u,f,h=0)=>{const q=u*(n-1),i=min(n-2,floor(q)),k=q-i,p=[mix(C[i][0],C[i+1][0],k),mix(C[i][1],C[i+1][1],k)],a=[mix(t9[i][0],t9[i+1][0],k),mix(t9[i][1],t9[i+1][1],k)],w=larg(W,u)*f+h;return {p:[p[0]-a[1]*w,p[1]+a[0]*w],a}}
 for(let i=0;i<30;i++){const u=.075+i*.0303;if(u>.965)break;const h=.018+.030*sqrt(larg(W,u)/.13),b=de(u,.92),s=de(u,1,h),q=(p,a,k)=>[p[0]+a[0]*k,p[1]+a[1]*k],P=[q(b.p,b.a,-.020),q(s.p,s.a,-.026),q(b.p,b.a,.020)];trait(P,rouge,4,T*.9)}
 ruban(C,W,sombre,5,{plus:T});ruban(C,W,o1,6);ruban(C,W,creme,7,{de:-.97,a:-.40});ruban(C,W,o2,7,{de:-.42,a:-.33});for(let i=0;i<34;i++){const u=.10+i*.0262,a=de(u,-.97).p,b=de(u+.003,-.42).p,c=de(u+.006,-.42).p,d=de(u+.0045,-.97).p;poly([a,d,c,b],0xc79a52,8)}
 for(let r=0;r<3;r++)for(let i=0;i<27;i++){const u=.20+(i+(r%2)*.5)*.0275;if(u>.95)break;const {p,a}=de(u,.70-.36*r),s=larg(W,u)/.13,q=(x,y)=>[p[0]+a[0]*x*s-a[1]*y*s,p[1]+a[1]*x*s+a[0]*y*s];poly([q(-.024,0),q(-.006,.0165),q(.013,0),q(-.006,-.0165)],o2,7)}
 {const X=.690,Y=-.330;for(let i=0;i<16;i++){const a=i*tau/16,l=i%2?.165:.140,w=i%2?.15:.11,p=(h,r)=>[X+sin(a+h)*r,Y+cos(a+h)*r];poly(i%2?[p(-w,.098),p(-.03,l*.80),p(.10,l),p(w,.098)]:[p(-w,.098),p(0,l),p(w,.098)],i%2?feu:o1,2)}const R9=r=>Array.from({length:18},(_,i)=>[X+sin(i*tau/18)*r,Y+cos(i*tau/18)*r]);poly(R9(.104),sombre,3);poly(R9(.097),0xf6cf55,4);poly(R9(.078),0xfbe08a,5);for(const s of [-1,1]){poly([[X+s*.030-.011,Y+.012],[X+s*.030,Y+.028],[X+s*.030+.011,Y+.012],[X+s*.030,Y+.004]],sombre,6);poly([[X+s*.052-.012,Y-.020],[X+s*.052,Y-.010],[X+s*.052+.012,Y-.020],[X+s*.052,Y-.030]],feu,6)}ruban(L2([[X-.032,Y-.020],[X-.014,Y-.038],[X+.014,Y-.038],[X+.032,Y-.020]],3),[.002,.0045,.0045,.002],sombre,6)}
 const ov=(x,y,a,b,h=0)=>Array.from({length:14},(_,i)=>{const q=i*tau/14,u=cos(q)*a,v=sin(q)*b;return [x+u*cos(h)-v*sin(h),y+u*sin(h)+v*cos(h)]})
 membre([[-.265,-.205],[-.350,-.330],[-.285,-.432]],[.066,.042,.030],o1,8);griffes(-.285,-.436,.02,.062,o1,9,1.12);trait(ov(-.262,-.172,.128,.106,.35),o1,9);for(const [x,y] of [[-.31,-.13],[-.25,-.115],[-.19,-.12],[-.28,-.175],[-.22,-.17],[-.25,-.225]])poly([[x-.022,y],[x-.005,y+.015],[x+.012,y],[x-.005,y-.015]],o2,11)
 membre([[.235,-.100],[.345,-.212],[.455,-.188],[.580,-.222]],[.072,.050,.036,.030],o1,9);griffes(.580,-.222,-.25,.066,o1,10,1.12);trait(ov(.222,-.085,.098,.084,-.5),o1,10);for(const [x,y] of [[.19,-.05],[.245,-.06],[.21,-.10],[.265,-.11]])poly([[x-.020,y],[x-.004,y+.014],[x+.012,y],[x-.004,y-.014]],o2,12)
 aile([.150,.030],[.015,.195],[.080,.430],[[-.130,.565],[-.345,.500],[-.445,.325],[-.385,.150]],[-.150,.015],9,rouge,0x9a2c23,o1)
 {const X=.500,Y=.340,q=(a,b)=>[X+a,Y+b],P=L9=>L9.map(p=>q(...p));membre(P([[.030,.080],[-.005,.150],[-.070,.198],[-.150,.205]]),[.020,.017,.011,.002],0xd9c08a,9);trait(P([[-.040,.035],[-.165,.075],[-.112,.012],[-.200,-.012],[-.118,-.036],[-.172,-.105],[-.052,-.072]]),rouge,10);membre(P([[-.012,.082],[-.066,.138],[-.150,.158],[-.228,.128]]),[.024,.020,.012,.002],creme,12)
  const F=(k,c,e)=>{const f=L2([[.222,-.026],[.262,.020],[.318,.032],[.352,.062],[.408,.078],[.384,.040],[.402,.016],[.450,.010],[.404,-.018],[.394,-.048],[.424,-.082],[.360,-.070],[.312,-.056],[.262,-.054],[.222,-.026]],2).slice(0,-1);poly(f.map(([a,b])=>q(.222+(a-.222)*k,-.026+(b+.026)*k)),c,e)};F(1.06,sombre,10);F(1,rouge,11);F(.74,feu,12);F(.46,0xfbd860,13)
  poly(P([[.020,-.058],[.105,-.022],[.235,-.004],[.205,-.055],[.095,-.074],[.030,-.070]]),0x7a1a20,11);trait(P([[-.040,-.050],[.030,-.070],[.095,-.074],[.155,-.068],[.205,-.054],[.224,-.070],[.198,-.096],[.130,-.112],[.050,-.114],[-.020,-.100],[-.060,-.075]]),o1,12);poly(P([[.050,-.110],[.040,-.165],[.078,-.136],[.096,-.176],[.112,-.108]]),o2,11);for(const [a,s] of [[.186,1],[.140,1]])poly(P([[a-.011,-.066],[a,-.036],[a+.011,-.062]]),creme,14)
  trait(P([[-.085,-.045],[-.095,.020],[-.060,.072],[0,.092],[.060,.084],[.105,.060],[.165,.052],[.214,.068],[.250,.052],[.260,.016],[.235,-.004],[.170,-.012],[.105,-.022],[.050,-.040],[.020,-.060]]),o1,13);for(const a of [.218,.176,.134])poly(P([[a-.012,-.008-(.218-a)*.12],[a+.012,-.004-(.218-a)*.12],[a+.002,-.038-(.218-a)*.10]]),creme,15);poly(P([[.020,.026],[.046,.052],[.092,.044],[.074,.024]]),0xfff8e6,15);poly(P([[.056,.026],[.062,.048],[.074,.046],[.070,.025]]),sombre,16);trait(P([[.004,.044],[.040,.072],[.104,.058],[.112,.046],[.050,.054]]),o2,16,T*.6);poly(P([[.214,.030],[.224,.042],[.236,.034],[.224,.026]]),sombre,15);poly(P([[-.060,.010],[-.040,.040],[-.018,.012],[-.040,-.012]]),o2,15);poly(P([[-.030,-.026],[-.010,.002],[.012,-.024],[-.010,-.044]]),o2,15)}}
const touches13=()=>{const L=[];let q=0;for(let i=0;i<22;i++)L.push([-.4275+i*.0407,0,i]);for(let i=0;i<21;i++)if(![2,6].includes(i%7))L.push([-.4275+(i+.5)*.0407,1,i]);return L},touche13=(M,[x,noire],y=0,a=0)=>{if(noire)M.box(x,.7125+y,-.622,.0165,.017,.092,0xf2ead6,g9.corne,{skip:'ub',soft:.12});else{M.box(x,.6990+y,-.654,.0385,.012,.150,0x2b2020,g9.bois,{skip:'ub',soft:.06});M.box(x,.6985+y,-.7300,.0360,.0105,.0030,0xd9a441,g9.metal,{skip:'ubt'})}}
const mobilier13={
 trone_lions:M=>{const o=livery(),v=0xa3203a,g=g9.metal,b=g9.bois,n=noyer13,c=chene13,d=or13b,E=rect13(1.22,1.04,.05,2)
  moule13(M,E,[[0,0],{c:ebene13},[0,.032],{c:n},[-.012,.042],{},[-.012,.050],{c:d,l:g,o:orn9.entrelacs},[-.012,.086],{c:n,l:b},[-.002,.092],{k:1.05},[-.002,.104],{k:1.14},[-.012,.112]]);fond13(M,decale13(E,-.012),.112,n)
  {const T9=ligne13([[-.06,.1165],[-.30,.1165],[-.505,.1165],[-.533,.106],[-.545,.070],[-.548,.024],[-.562,.008],[-.600,.005]]),q=[.0,.22,.42,.70,.78,.84,.92,1];nappe13(M,4,7,(u,w)=>{const [z,y]=T9(w),x=(u*2-1);return [x*.255,y+.0035*sin(u*9+w*14)*(w>.3?1:.4),z]},v,g9.velours,{vers:[0,.6,-.8],k:(u,w)=>w<.15?.62:1});for(const s of [-1,1])galon13(M,q.map(w=>{const [z,y]=T9(w);return [s*.236,y+.001,z]}),.026,q.map((w,i)=>i<3?[0,1,0]:i<4?[0,.7,-.7]:i<6?[0,0,-1]:[0,.8,-.5]),o.hem,g9.etoffe,{o:orn9.losanges,dz:.004})}
  const S=rect13(.72,.62);M.at(0,0,.13,0,()=>{moule13(M,S,[[.030,.112],{c:n},[.030,.148],{c:d,l:g,o:orn9.perles},[.014,.162],{c:n,l:b},[0,.170],{c},[0,.440],{c:n},[.014,.452],{c:d,l:g,o:orn9.oves},[.030,.476],{c:n,l:b},[.038,.482],{k:1.08},[.038,.500],{k:1.14},[.026,.508]]);fond13(M,decale13(S,.026),.508,n);panneau13(M,0,.306,-.312,.60,.250,{c:n,c2:c,or:d});incruste13(M,etoile13(.074,poirier13,ebene13,{r2:.40}),(x,y)=>[x,.306+y,-.3125],[0,0,-1])
   for(const s of [-1,1])M.at(s*.362,.306,.02,-s*PI/2,()=>panneau13(M,0,0,0,.52,.250,{c:n,c2:c,chevilles:false}));M.at(0,.306,.312,PI,()=>panneau13(M,0,0,0,.60,.250,{c:n,c2:c}))})
  coussin13(M,0,.498,.118,.75,.695,.130,v,{passe:o.hem,gland:o.hem,creux:.22,n:10})
  for(const s of [-1,1]){
   lionor13(M,s*.440,.112,-.255,.74,{m:s<0,clin:s<0})
   const x=s*.408,A=courbe29([[x,.752,-.13],[x,.796,-.07],[x,.808,.08],[x,.806,.26],[x,.830,.43]],2);membre13(M,A,()=>.052,()=>.026,n,b,8,{p:3.2,k:u=>u<.4?1.24:1});membre13(M,A.slice(2,-1).map(p=>[p[0],p[1]+.030,p[2]]),u=>.045*min(1,.55+sin(PI*u)*1.4),u=>.027*min(1,.45+sin(PI*u)*1.6),v,g9.velours,8,{p:2.4,k:(u,h)=>.86+.22*sin(h),bouts:'ab'});for(const e of [-1,1])galon13(M,A.slice(1).map(p=>[p[0]+e*.0525,p[1]+.004,p[2]]),.017,[e,0,0],d,g,{o:orn9.perles,dz:.001})
   for(const z of [.08,.28])M.lathe(s*.368,.508,z,[[.020,0],[.020,.024],[.010,.040],[.024,.110],[.011,.190],[.019,.216],[.019,.292]],c,b,7)}
  const C=arche13(.315,.50,1.40,.25);cadre13(M,0,0,.505,C,[[0,.012],{c:n},[0,0],{c:n},[.088,0],{c:n},[.088,.044],{c:d,l:g,o:orn9.perles},[.080,.060],{c:n,l:b},[.072,.068],{c,o:orn9.feuilles},[.024,.080],{c:d,l:g},[.012,.074],{c:d,l:g,k:.8},[0,.046]])
  const haut=x=>1.40+.270*sqrt(max(0,1-(x/.338)**2));capiton13(M,(u,w)=>{const x=mix(-.338,.338,u);return {p:[x,mix(.500,haut(x),w),.476-.030*sin(PI*u)**.6],n:[0,0,-1]}},4,8,.052,v,{f:2,bouton:d,rb:.013});M.at(0,0,.490,0,()=>fond13(M,C,0,0x4a0c18,g9.velours,{centre:[0,1.0]}),{rx:-PI/2});M.at(0,0,.496,0,()=>fond13(M,C,0,c,g9.planche,{ny:-1,centre:[0,1.0]}),{rx:-PI/2});incruste13(M,[...etoile13(.19,poirier13,noyer13,{n:12,r2:.46}),...etoile13(.085,d,vieilor13,{n:8,r2:.42,a0:.2,l:g})],(x,y)=>[-x,1.12+y,.4985+(hypot(x,y)<.086?.0015:0)],[0,0,1]);for(let i=0;i<9;i++){const a=PI*(i+.5)/9;clou13(M,[.358*cos(a),1.40+.293*sin(a),.505],[0,0,1],.011,d)}
  for(const s of [-1,1]){M.at(s*.376,0,.468,0,()=>{const Q=rect13(.078,.074);moule13(M,Q,[[-.012,1.372],{c:n},[.004,1.392],{c:d,l:g,o:orn9.perles},[.010,1.406],{c:n,l:b},[.014,1.412],{k:1.1},[.014,1.430],{k:1.14},[.004,1.438]]);fond13(M,decale13(Q,.004),1.438,n)});M.lathe(s*.376,1.438,.468,[[.030,0],[.036,.012],[.018,.026],[.040,.070],[.025,.106],[.029,.130],[.016,.164],[0,.200]],d,g,9)}
  M.at(0,1.755,.452,0,()=>{for(const e of [-1,1]){volute13(M,e*.150,-.052,0,.062,{c:d,e:.017,sens:e,a0:-e*1.9,tours:1.25,n:13});acanthe13(M,e*.205,-.100,.004,.040,.20,{c:d,rz:e*.98,nv:7})}M.ball(0,0,.008,.112,.128,.040,o.main,g9.email,14);M.lathe(0,0,.004,[[.116,-.018],[.128,0],[.112,.020],[.100,.022]],d,g,20,{rx:-PI/2,sz:1.14});armes13(M,0,.004,-.036,.150,o);M.ball(0,0,.040,.104,.120,.014,n,b,10)});couronne13(M,0,1.868,.452,.098,{v})
  souris13(M,.440,.114,-.425,.5,{queue:-1,s:1.05})},
 meridienne:M=>{const o=livery(),v=o.main,g=g9.metal,b=g9.bois,n=noyer13,d=or13b,C=rect13(1.72,.62,.06,2)
  moule13(M,C,[[-.05,.232],{c:n},[0,.232],{c:n},[0,.246],{c:d,l:g,o:orn9.perles},[.004,.258],{c:n,l:b},[.004,.314],{c:n,k:1.06},[.014,.321],{k:1.1},[.014,.338],{k:1.14},[0,.348]]);fond13(M,C,.347,n)
  for(const s of [-1,1])for(const q of [-1,1])galbe13(M,s*.80,q*.262,.262,n,{r:.046,a:atan2(s*.9,-q*1),genou:d,or:d,pli:1.25})
  coquille13(M,0,.262,-.3165,.082,{c:d,n:7,nv:4,ouv:2.9,bombe:.30});acanthe13(M,0,.266,-.3165,.030,.074,{c:d,nu:4,nv:6,lobes:3,bec:.5});for(const s of [-1,1]){volute13(M,s*.074,.284,-.3165,.019,{c:d,e:.0070,sens:s,a0:-s*2.4,tours:1.15,n:9,q:4});rinceau13(M,(a,q)=>({p:[s*(.432+a),.287+q,-.3142],n:[0,0,-1]}),.62,.050,d,{n:4,w:.0066})}
  coussin13(M,.03,.340,-.02,1.72,.62,.175,v,{passe:o.hem,n:12,creux:.10,coins:.02,pli:.6})
  const T9=courbe29([[-.90,.985],[-.76,1.030],[-.56,.985],[-.28,.850],[.02,.716],[.32,.640],[.58,.606],[.74,.592]].map(p=>[...p,0]),3),L=ligne13(T9),fil=u=>{const [x,y]=L(u);return [x,y]};capiton13(M,(u,w)=>{const [x,y]=fil(mix(0,.985,u));return {p:[x,mix(.455,y-.014,w),.232+.050*w],n:v13.un([0,.18,-1])}},14,4,.052,v,{f:2,bouton:o.hem,rb:.011})
  nappe13(M,12,3,(u,w)=>{const [x,y]=fil(mix(0,.985,u));return [x,mix(.340,y-.010,w),.362+.014*sin(PI*w)]},v,g9.velours,{vers:[0,0,1],k:()=>.92});membre13(M,T9.map(([x,y])=>[x,y,.312]),()=>.050,u=>.024+.004*sin(u*40),n,b,6,{p:3,S:[0,0,1],k:u=>u<.35?1.18:1});for(const [z,N] of [[.2615,-1],[.3625,1]])galon13(M,T9.map(([x,y])=>[x,y-.004,z]),.020,[0,0,N],d,g,{o:orn9.corde,dz:.001})
  nappe13(M,3,4,(u,w)=>[-.902-.012*sin(PI*w),mix(.336,.970,w),mix(.225+.06*w,.362,u)],v,g9.velours,{vers:[-1,0,0]});volute13(M,.752,.528,.312,.066,{c:n,l:b,e:.030,sens:-1,a0:0,tours:1.2,n:13,q:7});for(let i=0;i<6;i++){const [x,y]=fil(.13+i*.15);clou13(M,[x,y*.5+.23,.377],[0,0,1],.010,d,g,5)}
  traversin13(M,-.905,.742,.005,.128,.665,v,{axe:'z',passe:d,n:16});nappe13(M,8,5,(u,w)=>{const p=ligne13([[-.80,.36],[-.812,.46],[-.838,.56],[-.872,.622],[-.890,.700]])(w);return [p[0],p[1],mix(-.318,.318,u)]},v,g9.velours,{vers:[1,.2,0]});nappe13(M,6,4,(u,w)=>{const p=ligne13([[-.862,.345],[-.872,.46],[-.905,.55],[-.958,.622],[-.945,.705]])(w);return [p[0],p[1],mix(-.318,.318,u)]},v,g9.velours,{vers:[-1,0,0],k:()=>.86})
  for(const q of [-1,1])membre13(M,courbe29([[-.835,.338,q*.322],[-.838,.46,q*.324],[-.870,.585,q*.326],[-.950,.690,q*.326]],2),()=>.013,u=>.036-.010*u,n,b,7,{p:3,S:[0,0,1]})
  coussin13(M,-.640,.560,.02,.40,.40,.12,o.two,{rz:-.98,passe:o.hem,gland:o.hem,dessous:true,n:7,creux:0});const pl=mixColor(o.hem,0xf6ead0,.45),Z=ligne13([[.236,.585],[.10,.532],[-.10,.520],[-.290,.518],[-.338,.500],[-.352,.42],[-.356,.30],[-.360,.185]]);nappe13(M,14,14,(u,w)=>{const [z,y]=Z(w),pli=sin(u*21+w*2.2)*.009*(.35+w)+.006*sin(u*9-w*5);return [.60+(u-.5)*(.40+.05*w)+.05*w*w+.012*sin(w*7),y+(w<.58?abs(pli)*.8+.006:.003),z-(w>.55?.006+pli*1.3+.008:0)]},pl,g9.etoffe,{vers:[0,.8,-.7],k:(u,w)=>.84+.22*sin(u*21+w*2.2)});for(const [w0,cc] of [[.06,o.main],[.93,o.main],[.87,o.two]])galon13(M,Array.from({length:13},(_,i)=>{const u=i/12,[z,y]=Z(w0),pli=sin(u*21+w0*2.2)*.009*(.35+w0)+.006*sin(u*9-w0*5);return [.60+(u-.5)*(.40+.05*w0)+.05*w0*w0+.012*sin(w0*7),y+(w0<.58?abs(pli)*.8+.008:.004),z-(w0>.55?.010+pli*1.3+.008:0)]}),.022,w0<.5?[0,1,0]:[0,0,-1],cc,g9.etoffe,{dz:.002})
  frange13(M,Array.from({length:9},(_,i)=>[.455+i*.049,.190,-.374-.006*sin(i*2.4)]),.060,{c:pl,c2:o.main,tete:0,pas:.014});M.at(.18,.518,-.10,.5,()=>{for(const s of [-1,1])M.at(0,.030,0,0,()=>{pave13(M,s*.060,0,0,.122,.007,.165,0x7a2420,g9.cuir,{b:.002});M.box(s*.057,-.009,0,.108,.011,.152,0xf2e6c8,g9.mat,{skip:'t'})},{rz:-s*.34});M.box(0,.034,0,.016,.006,.166,0x5a1814,g9.cuir);M.box(-.055,.0205,0,.05,.002,.05,d,g,{rz:.34})});souris13(M,.36,.522,-.02,2.3,{s:.95})},
 pouf:M=>{const o=livery(),b=g9.bois,d=or13b,L=ligne13([[.225,.070],[.262,.100],[.286,.165],[.288,.235],[.270,.305],[.222,.360],[.150,.390],[.075,.398],[.020,.386]]);for(let i=0;i<5;i++){const a=(i+.5)*tau/5;M.lathe(sin(a)*.190,0,-cos(a)*.190,[[.018,0],[.034,.012],[.040,.030],[.030,.050],[.036,.062],[.036,.078]],noyer13,b,9)}M.lathe(0,.058,0,[[.235,0],[.242,.010],[.242,.026],[.225,.030]],noyer13,b,24)
  nappe13(M,48,10,(u,w)=>{const [r,y]=L(w),c=abs(sin(u*4*tau))**.55,k=sin(PI*min(1,w*1.12+.04))**.6,R9=r*(1-.075*(1-c)*k),q=.030*sin(PI*w);return [sin(u*tau)*R9,y+.012*(c-1)*(w>.55?1:0)-.010*Math.exp(-((w-1)**2)*60),-cos(u*tau)*R9]},o.main,g9.velours,{centre:[0,.18,0],boucle:true,e:.004,k:(u,w)=>.50+.50*abs(sin(u*4*tau))**.7+.26*Math.exp(-(((w-.60)/.17)**2))*abs(sin(u*4*tau))})
  {const peau=(u,w)=>{const [r,y]=L(w),c=abs(sin(u*4*tau))**.55,k=sin(PI*min(1,w*1.12+.04))**.6,R9=r*(1-.075*(1-c)*k);return [sin(u*tau)*R9,y+.012*(c-1)*(w>.55?1:0),-cos(u*tau)*R9]},pose=u0=>(a,q)=>{const u=u0+q/1.72,w=.46+a/.42,p=peau(u,w),e=v13.un(v13.croix(v13.moins(peau(u+.004,w),peau(u-.004,w)),v13.moins(peau(u,w+.01),peau(u,w-.01)))),n=v13.dot(e,[p[0],.12,p[2]])<0?e.map(v=>-v):e;return {p:v13.plus(p,n,.0016),n}};for(let i=0;i<8;i++){const f=pose((i+.5)/8);rinceau13(M,f,.205,.074,i%2?o.hem:mixColor(o.hem,0xffffff,.35),{n:2,l:g9.etoffe,w:.0058});for(let j=0;j<5;j++){const h=j*tau/5,q=(e,r)=>f(-.004+cos(h+e)*r,sin(h+e)*r),A=[f(-.004,0),q(-.55,.0105),q(0,.0170),q(.55,.0105)];face13(M,A.map(r=>v13.plus(r.p,r.n,.0012)),A.map(r=>r.n),[[0,0],[.01,0],[.01,.01],[0,.01]],i%2?0xfff0d0:o.two,g9.etoffe,{})}}}
  for(let i=0;i<8;i++){const a=i*tau/8,P=[];for(let j=0;j<=9;j++){const w=.02+j*.105,[r,y]=L(w),k=sin(PI*min(1,w*1.12+.04))**.6;P.push([sin(a)*(r*(1-.075*k)+.004),y+.003,-cos(a)*(r*(1-.075*k)+.004)])}membre13(M,P,()=>.0068,()=>.0068,o.hem,g9.etoffe,5)}
  M.lathe(0,.384,0,[[.036,0],[.040,.010],[.026,.020],[.010,.017],[0,.015]],o.two,g9.velours,14);M.lathe(0,.383,0,[[.043,0],[.047,.004],[.043,.009]],d,g9.metal,14);const R0=Array.from({length:29},(_,i)=>{const a=i*tau/28;return [sin(a)*.264,.098,-cos(a)*.264]}),N=R0.map(p=>v13.un([p[0],0,p[2]]));galon13(M,R0,.030,N,o.hem,g9.etoffe,{o:orn9.entrelacs,dz:.006,ferme:true});for(let i=0;i<72;i++){const a=i*tau/72,e=a+tau/72,q=(h,r,y)=>[sin(h)*r,y,-cos(h)*r],m=(a+e)/2,H=.066*(1-.08*(i%3));M.color(i%2?o.hem:mixColor(o.hem,0x3a2010,.28));facette9(M,[q(a,.268,.086),q(e,.268,.086),q(m+.022,.274,.086-H),q(m-.022,.274,.086-H)],[sin(m),0,-cos(m)],[[0,0],[.02,0],[.02,.06],[0,.06]],g9.etoffe,[.8,.8,1.08,1.08])}for(let i=0;i<8;i++){const a=i*tau/8;gland13(M,sin(a)*.292,.092,-cos(a)*.292,o.two,.92)}souris13(M,.150,.001,-.215,.7,{s:.9})},
 banc_lions:M=>{const c=0xdccbac,c2=0xc4b190,c3=0xebdec3,o=livery(),f0=M.n
  for(const s of [-1,1])M.at(s*.795,0,0,0,()=>{const C=rect13(.33,.60);moule13(M,C,[[.008,0],{c:c2,l:10},[.008,.052],{c:c3,l:10},[-.004,.066],{c,l:10},[-.010,.074],{c,l:10},[-.010,.104],{c:c3,l:10},[0,.112],{c:c3,l:10},[-.008,.122]]);fond13(M,decale13(C,-.008),.122,c,10);sculpte13(M,'lionpierre',0,.120,-.030,{s:.60,m:s<0,c:c3,l:17,patine:1,teinte:(X,Y,Z,K)=>hypot(X/.037,(Y-.738)/.025,(Z+.306)/.022)<1.2?0x9a8a70:K<.42?0xb9a684:c3});M.at(0,.120,-.030,0,()=>{for(const e of [-1,1]){M.ball(e*.0592,.7745,-.2290,.0310,.0306,.0284,0xf2e8d2,17,6);M.ball(e*.0575,.7735,-.2510,.0130,.0165,.0085,0x5a4a36,0,5)}},{s:.60})})
  {const C=rect13(1.32,.50);M.at(0,.418,-.02,0,()=>{moule13(M,C,[[-.05,0],{c:c2,l:10},[-.012,.002],{c:c2,l:10},[0,.016],{c,l:10},[0,.044],{c:c3,l:10},[.014,.054],{c:c3,l:10},[.014,.070],{c:c3,l:10},[.002,.082]]);fond13(M,decale13(C,.002),.082,c3,10);fond13(M,decale13(C,-.05),0,c2,10,{ny:-1})});for(const s of [-1,1])M.at(s*.40,0,-.02,0,()=>moule13(M,rect13(.17,.40),[[.030,0],{c:c2,l:10},[.030,.045],{c:c3,l:10},[.012,.060],{c,l:10},[-.018,.095],{c,l:10},[-.038,.170],{c,l:10},[-.034,.255],{c,l:10},[-.006,.345],{c:c3,l:10},[.022,.372],{c:c3,l:10},[.022,.420]]))}
  const C=arche13(.555,.485,.800,.150,12);M.at(0,0,.295,0,()=>{moule13(M,C,[[0,.012],{c:c2,l:10},[0,0],{c:c2,l:10},[.070,0],{c,l:10},[.070,.062],{c:c3,l:10},[.058,.080],{c:c3,l:10},[.028,.084],{c,l:10},[.012,.070],{c:c2,l:10},[0,.044]]);fond13(M,C,.044,c,10,{centre:[0,.72]});fond13(M,C,.012,c2,10,{ny:-1,centre:[0,.72]})},{rx:-PI/2})
  M.at(0,.742,.2310,0,()=>{const E=[[-.112,.128],[-.056,.116],[0,.132],[.056,.116],[.112,.128],[.108,.020],[.084,-.062],[.044,-.112],[0,-.140],[-.044,-.112],[-.084,-.062],[-.108,.020]];decoupe13(M,E.slice().reverse(),.020,c3,{l:17,b:.008,dos:false});plein13(M,decale13(E,-.018),0,o.main,0,{pose:(x,y)=>[x,y,-.0024],N:[0,0,-1],mes:0});armes13(M,0,.004,-.004,.150,o,22)});for(const s of [-1,1])for(let i=0;i<7;i++){const a=2.78-i*.322,x=s*sin(a)*.232,y=.735+cos(a)*.186,h=-atan2(-s*cos(a),sin(a)),k=.86+.03*i;for(const e of [-1,1])M.at(x,y,.2505,0,()=>{for(const q of [-1,1])face13(M,[[0,-.016*k,0],[q*.0300*k,.020*k,.001],[0,.082*k,.001],[0,.022*k,-.0180]],[q*.66,.05,-.75],[[0,0],[.02,.03],[0,.08],[0,.03]],e>0?c3:0xcdb98e,17,{k:q>0?1.10:.80})},{rz:h-e*.62})}M.ball(0,.550,.243,.030,.022,.014,c3,17,7)
  for(const s of [-1,1]){coquille13(M,s*.400,.600,.250,.105,{c:c3,l:17,n:5,nv:2,bombe:.20});M.lathe(s*.590,.885,.262,[[.050,0],[.056,.012],[.030,.030],[.056,.074],[.036,.112],[0,.134]],c3,10,8)}
  M.at(.795,.676,-.045,.55,()=>{sculpte13(M,'oiseau',0,0,0,{c:0xf6f2ea,l:0,patine:.8,teinte:(x,y,z)=>z<-.088?0xe8a43c:z>.075?0xd9d6d6:0xf6f2ea});for(const e of [-1,1]){M.ball(e*.0245,.141,-.069,.0052,.0056,.0046,0x1a1010,0,5);M.strand([[e*.016,.030,0],[e*.017,.004,-.004],[e*.019,.002,-.022]],()=>.0032,0xe07a52,0,4)}})
  M.glaze(f0,(x,y,z,nx,ny)=>mix(.70,1,clamp(y/.16))*(ny>.6?1.05:1));futaie.touffe(M,-.62,.07,.22,.11,{graine:71,n:6,nf:0});futaie.touffe(M,.60,.07,.23,.12,{graine:73,fleurs:[0xf59ab8],n:6,nf:4});souris13(M,-.565,.001,-.235,.6,{s:1.1})},
 armillaire:M=>{const n=noyer13,d=or13b,g=g9.metal,b=g9.bois
  for(let i=0;i<3;i++){const a=i*tau/3+PI,s=sin(a),k=-cos(a),p=(r,y)=>[s*r,y,k*r];membre13(M,courbe29([p(.040,.352),p(.110,.392),p(.190,.350),p(.212,.245),p(.226,.140),p(.262,.092)],2),u=>.030-.010*u+.008*sin(PI*min(1,u*2.4)),u=>.036-.012*u+.010*sin(PI*min(1,u*2.4)),n,b,8,{p:2.6,S:[k,0,-s]});M.at(...p(.218,.352),a,()=>acanthe13(M,0,0,0,.034,.125,{c:d,nu:4,nv:6,lobes:3,courbe:v=>-.012+.045*v}));sculpte13(M,'patte',...p(.262,0),{ry:-a,s:.62,c:d});clou13(M,p(.036,.420),[s,0,k],.013,d)}
  M.lathe(0,.300,0,[[0,-.060],[.016,-.054],[.024,-.034],[.012,-.016],[.044,.010],[.060,.036],[.060,.072],[.044,.098],[.034,.106],[.036,.118],[.058,.140],[.062,.162],[.046,.186],[.026,.206],[.022,.250],[.030,.280],[.046,.292]],n,b,14);for(const [y,r] of [[.402,.0375],[.592,.047]])M.lathe(0,y,0,[[r,-.010],[r+.007,0],[r,.010]],d,g,16);M.lathe(0,.600,0,[[.040,0],[.030,.016],[.015,.030],[.012,.060],[.020,.076],[.026,.088]],d,g,12)
  {const C=oval13(.196,.196,20);moule13(M,C,[[-.018,.150],{c:n},[0,.156],{c:d,l:g,o:orn9.perles},[.004,.170],{c:n,l:b},[-.004,.178]]);fond13(M,decale13(C,-.004),.178,chene13);fond13(M,decale13(C,-.018),.150,n,b,{ny:-1});incruste13(M,etoile13(.150,poirier13,ebene13,{n:12,r2:.52}),(x,z)=>[x,.1792,z],[0,1,0])}M.lathe(0,.178,0,[[.026,0],[.018,.016],[.014,.070],[.020,.082]],n,b,10)
  for(const [y,ry,c,w] of [[.195,.35,0x7a2420,.115],[.224,-.10,0x1f3f6c,.104]])M.at(-.092,y,-.075,ry,()=>{pave13(M,0,0,0,w,.028,.086,c,g9.cuir,{b:.003});M.box(.004,0,-.002,w-.004,.020,.086,0xf0e4c4,g9.mat,{skip:'tul'});for(const q of [-.3,.3])M.box(-w*.02,.0002,q*.086,w*.98,.0285,.004,d,g,{skip:'b'})});souris13(M,-.090,.238,-.075,.4,{rx:.20,s:.95})
  for(let i=0;i<4;i++){const a=(i+.5)*tau/4,s=sin(a),k=-cos(a),p=(r,y)=>[s*r,y,k*r];membre13(M,courbe29([p(.018,.640),p(.110,.622),p(.225,.668),p(.312,.792),p(.348,.925),p(.350,1.004)],2),u=>.0125-.003*u,u=>.0105-.002*u,d,g,6,{S:[k,0,-s]});clou13(M,p(.110,.634),[0,1,0],.012,d)}
  M.lathe(0,1.020,0,[[.334,-.016],[.366,-.018],[.378,-.010],[.382,0],[.378,.010],[.366,.016],[.334,.014],[.334,-.016]],d,g,64);M.lathe(0,1.020,0,[[.370,.0168],[.340,.0158]],0x23508f,g9.email,64);for(let i=0;i<36;i++){const a=i*tau/36,q=i%3?.350:.343,e=i%3?.0024:.0044,p=(r,u)=>[sin(a)*r+cos(a)*u,1.0375,-cos(a)*r+sin(a)*u];face13(M,[p(q,-e),p(.368,-e),p(.368,e),p(q,e)],[0,1,0],[[0,0],[.02,0],[.02,.01],[0,.01]],orvif13,g)}
  M.lathe(0,1.020,0,[[.312,-.0075],[.327,-.0075],[.330,0],[.327,.0075],[.312,.0075],[.312,-.0075]],d,g,64,{rx:PI/2});M.lathe(0,1.350,0,[[.020,-.010],[.024,0],[.012,.010],[.017,.022],[.010,.036],[0,.044]],d,g,10)
  if(!layered)M.ball(0,1.02,0,.085,.085,.085,orvif13,g,12)},
 fontaine:M=>{const c=0xe4d6bc,c2=0xc9b797,c3=0xf0e6d0,l=g9.pierre,C=trefle13(.288,.182,9),P=ligne13([...C.map(p=>[...p]),C[0]])
  moule13(M,C,[[.026,0],{c:c2,l},[.026,.040],{c:c3,l},[.014,.056],{c:c2,l},[-.022,.074],{c,l},[-.034,.130],{c,l},[-.022,.205],{c,l},[.004,.262],{c:0xdcb45c,l:g9.metal,o:orn9.oves},[.018,.290],{c:c3,l},[.032,.302],{c:c3,l},[.036,.322],{c:c3,l},[.028,.340],{c:c3,l},[.006,.346],{c:c3,l},[-.032,.344],{c:c3,l},[-.044,.332],{c:c2,l,k:.8},[-.052,.250]],{doux:.70});fond13(M,decale13(C,-.052),.250,0x2f6a72,g9.email,{centre:[0,0],k:.8})
  for(let i=0;i<4;i++)M.at(0,0,0,i*PI/2,()=>{coquille13(M,0,.108,-.444,.094,{c:c3,l,n:7,nv:3,bombe:.24});for(const s of [-1,1])acanthe13(M,s*.115,.196,-.420,.026,.115,{c,l,rz:s*.55,nu:4,nv:6,lobes:3,courbe:v=>.02*v})})
  M.lathe(0,.250,0,[[.128,0],[.122,.034],[.088,.056],[.058,.104],[.052,.146],[.074,.186],[.094,.226],[.090,.262],[.062,.296],[.048,.330],[.056,.354],[.090,.376]],c,l,16);for(let i=0;i<6;i++)M.at(0,0,0,i*tau/6,()=>acanthe13(M,0,.528,-.088,.034,.150,{c:c3,l,nu:4,nv:6,lobes:3,courbe:v=>.055*sin(PI*v*.9)-.006}))
  {const D=Array.from({length:32},(_,i)=>{const h=i*tau/32,r=.244*(1+.045*cos(h*8));return [sin(h)*r,-cos(h)*r]});M.at(0,.610,0,0,()=>moule13(M,D,[[-.170,0],{c:c2,l},[-.090,.014],{c,l},[-.026,.046],{c,l},[.002,.086],{c:c3,l},[.012,.100],{c:c3,l},[.006,.112],{c:c3,l},[-.018,.110],{c:c2,l},[-.040,.080]],{doux:.6}))}
  for(const [x,z,q,h] of [[0,.01,.120,.060],[.075,-.055,.055,.040],[-.080,-.040,.050,.036],[.050,.085,.050,.040]])M.ball(x,.694+h*.2,z,q,h,q*.9,c2,l,9,{bump:.10,shade:.3});sculpte13(M,'braisou',0,.738,.010,{s:.76,c:c3,l,patine:1,teinte:(x,y,z,k)=>y<.05?0xb9c3a0:y<.10&&k<.7?0xc6c8a8:c3});M.at(0,.738,.010,0,()=>{for(const s of [-1,1])M.ball(s*.0630,.3735,-.1335,.0120,.0135,.0070,0x4a4034,g9.email,6)},{s:.76})
  for(const [x,z,q,a] of [[-.290,.110,.052,0],[.110,.300,.046,1]]){M.color(0x4f8f45);const m=M.vert(x,.324,z,0,1,0,0,0,g9.feuille),k=10;for(let i=0;i<=k;i++){const h=a+.3+i*(tau-.6)/k;M.vert(x+sin(h)*q,.3265+.004*sin(h*3),z+cos(h)*q,.2*sin(h),1,.2*cos(h),sin(h)*q,cos(h)*q,g9.feuille,0,0,1.15)}for(let i=0;i<k;i++)facette13(M,m,m+1+i,m+2+i);for(let j=0;j<2;j++)for(let i=0;i<7;i++){const h=i*tau/7+j*.4,r=.021-.009*j;M.ball(x+sin(h)*r,.337+.009*j,z-cos(h)*r,.0085,.018-.003*j,.0050,j?0xfff0c0:0xf6b8d0,g9.velours,5,{ry:-h,rx:-.75+.4*j})}}
  for(const [x,z,h,q] of [[.392,-.055,.3565,.2],[.405,-.020,.3530,-.1],[.386,.020,.3535,.15]])M.at(x,h,z,x*7,()=>{M.lathe(0,0,0,[[.0165,-.0024],[.0175,0],[.0165,.0024],[.0120,.0026],[.0110,.0012],[0,.0012]],orvif13,g9.metal,12)},{rz:q});if(!layered)fond13(M,decale13(C,-.05),.318,0x5fb6cf,g9.email,{centre:[0,0]})},
 clavecin:M=>{const n=noyer13,d=or13b,g=g9.metal,b=g9.bois,v=0x2f6a58,r=0x96302c,B=courbe29([[.50,0,-.12],[.455,0,.06],[.335,0,.22],[.175,0,.375],[.030,0,.545],[-.110,0,.700],[-.235,0,.775]],3).map(p=>[p[0],p[2]]),S=[[-.50,-.40],[.50,-.40],...B,[-.50,.785]],y1=.850,I=decale13(S,-.022)
  moule13(M,S,[[-.05,.600],{c:n},[.002,.600],{c:d,l:g,o:orn9.perles},[.010,.613],{c:n,l:b},[.010,.626],{k:1.1},[0,.634],{c:v,l:b},[0,.818],{c:d,l:g},[.006,.825],{c:n,l:b},[.011,.836],{k:1.14},[.006,.850],{c:n},[-.022,.850],{c:r},[-.022,.798]]);fond13(M,decale13(S,-.04),.602,0x4a2e1c,g9.planche,{ny:-1,k:.7,centre:[-.1,.1]});fond13(M,I,.798,0xdba966,g9.planche,{centre:[-.12,.05]})
  const K=[[-.50,-.745],[.50,-.745],[.50,-.40],[-.50,-.40]];moule13(M,K,[[-.03,.600],{c:n},[.002,.600],{c:d,l:g,o:orn9.perles},[.010,.613],{c:n,l:b},[.010,.626],{k:1.1},[0,.634],{c:v,l:b},[0,.668],{c:d,l:g},[.004,.673],{c:n,l:b,k:1.1},[0,.684]]);fond13(M,K,.684,n);fond13(M,decale13(K,-.02),.602,0x4a2e1c,g9.planche,{ny:-1,k:.7})
  for(const s of [-1,1])M.at(s>0?.474:-.500,0,0,PI/2,()=>decoupe13(M,[[.40,.684],[.738,.684],[.745,.712],[.735,.742],[.706,.756],[.672,.752],[.655,.768],[.628,.796],[.588,.806],[.560,.822],[.540,.850],[.40,.850]],.026,v,{b:.004}));for(const s of [-1,1])volute13(M,s*.487,.724,-.742,.017,{c:d,e:.0055,sens:1,tours:1,n:8,q:4})
  M.box(0,.752,-.452,.948,.136,.022,r,b,{skip:'b'});galon13(M,[[-.462,.812,-.4635],[.462,.812,-.4635]],.012,[0,0,-1],d,g,{o:orn9.perles,dz:.001});galon13(M,[[-.462,.706,-.4635],[.462,.706,-.4635]],.007,[0,0,-1],d,g,{dz:.001});rinceau13(M,(a,q)=>({p:[-a,.760+q,-.4635],n:[0,0,-1]}),.88,.066,d,{n:8,w:.0060});pave13(M,0,.826,-.448,.948,.012,.050,n,b,{b:.004});M.box(0,.692,-.735,.948,.018,.018,n,b,{skip:'u'})
  if(!layered)touches13().forEach(q=>touche13(M,q))
  M.lathe(.115,.7985,-.055,[[.074,0],[.072,.006],[.062,.008],[.058,.002]],d,g,20);M.disc(.115,.7995,-.055,.058,0x2a1812,g9.mat,18);incruste13(M,[...etoile13(.056,d,vieilor13,{n:8,r2:.40,l:g}),...etoile13(.026,orvif13,d,{n:8,r2:.5,a0:.39,l:g})],(a,q)=>[.115+a,.8012+(hypot(a,q)<.03?.0012:0),-.055+q],[0,1,0])
  for(const [x,z,s,c] of [[-.32,.12,1,0xd84a5a],[-.06,.26,.8,0xe8a63a],[-.34,.52,.9,0x4a7ac8],[.27,.10,.7,0xd84a5a]]){for(let i=0;i<5;i++){const a=i*tau/5,q=(h,e)=>[x+sin(a+h)*e*s,.7995,z+cos(a+h)*e*s];face13(M,[[x,.7995,z],q(-.5,.022),q(0,.032),q(.5,.022)],[0,1,0],[[0,0],[.01,0],[.02,.01],[0,.01]],c,g9.mat)}face13(M,[[x-.006*s,.8005,z],[x,.8005,z-.006*s],[x+.006*s,.8005,z],[x,.8005,z+.006*s]],[0,1,0],[[0,0],[.01,0],[.01,.01],[0,.01]],0xf6d860,g9.mat);for(const e of [-1,1])face13(M,[[x+.020*s,.7993,z+e*.012*s],[x+.045*s,.7993,z+e*.034*s],[x+.072*s,.7993,z+e*.040*s],[x+.050*s,.7993,z+e*.016*s]],[0,1,0],[[0,0],[.02,0],[.03,.01],[.01,.01]],0x4f8a4a,g9.mat)}
  const zc=x=>{for(let i=1;i<B.length;i++)if(x>=B[i][0]&&x<=B[i-1][0])return mix(B[i-1][1],B[i][1],(B[i-1][0]-x)/(B[i-1][0]-B[i][0]));return x>.3?-.1:.76};membre13(M,Array.from({length:9},(_,i)=>{const x=mix(.40,-.36,i/8);return [x,.807,zc(x)-.115]}),()=>.008,()=>.010,n,b,4,{S:[0,0,1]});for(let i=0;i<21;i++){const x=-.440+i*.0425,z1=min(.70,zc(x)-.07);M.color(i%2?0xe8c060:0xd3dbe8);facette9(M,[[x-.0013,.823,-.32],[x+.0013,.823,-.32],[x+.0013,.819,z1],[x-.0013,.819,z1]],[0,1,0],[[0,0],[.002,0],[.002,1],[0,1]],g)}
  pave13(M,0,.808,-.350,.948,.024,.088,n,b,{b:.003,skip:'ub'});for(let i=0;i<21;i++)M.lathe(-.440+i*.0425,.820,-.352+.020*(i%2?1:-1),[[.0040,0],[.0046,.015],[0,.021]],i%2?d:0xd3dbe8,g,4);pave13(M,0,.838,-.235,.950,.018,.038,n,b,{b:.005,skip:'u'})
  M.at(0,.852,-.372,0,()=>{decoupe13(M,[[-.235,0],[.235,0],[.240,.060],[.222,.110],[.236,.150],[.205,.176],[.150,.180],[.095,.200],[.050,.232],[0,.244],[-.050,.232],[-.095,.200],[-.150,.180],[-.205,.176],[-.236,.150],[-.222,.110],[-.240,.060]],.014,n);for(const s of [-1,1])volute13(M,s*.192,.144,-.003,.026,{c:d,e:.0065,sens:s,tours:1.1,n:9,q:4});coquille13(M,0,.205,-.004,.030,{c:d,n:5,nv:3});pave13(M,0,.006,-.016,.48,.014,.034,n,b,{b:.004})
   for(const s of [-1,1]){nappe13(M,5,2,(u,w)=>{const x=u*.168;return [s*(.003+x),.016+w*.170,-.010-.016*sin(PI*min(1,u*1.25))*(1-.3*u)-.002]},0xf8efd8,g9.mat,{vers:[0,0,-1],dos:.0016});for(let j=0;j<4;j++){const y=.158-j*.038,at=u=>[s*(.003+u*.168),y,-.0135-.016*sin(PI*min(1,u*1.25))*(1-.3*u)-.0022];for(const q of [-.0045,0,.0045])galon13(M,[.10,.35,.60,.90].map(u=>{const p=at(u);p[1]+=q;return p}),.0009,[0,0,-1],0x6a5648,g9.mat);for(let i=0;i<5;i++){const [x,yy,z]=at(.17+i*.165),h=yy+[.004,-.003,.002,.007,-.005,.001,.005][(i*3+j*2+(s>0?1:0))%7];face13(M,[[x-.0034,h-.0012,z-.0006],[x,h+.0024,z-.0006],[x+.0034,h+.0012,z-.0006],[x,h-.0024,z-.0006]],[0,0,-1],[[0,0],[.002,.002],[.004,0],[.002,-.002]],0x1c1418,g9.mat);face13(M,[[x+.0026,h,z-.0006],[x+.0034,h,z-.0006],[x+.0034,h+.014,z-.0006],[x+.0026,h+.014,z-.0006]],[0,0,-1],[[0,0],[.001,0],[.001,.01],[0,.01]],0x1c1418,g9.mat)}}}},{rx:-.30})
  const th=.80;M.at(-.505,.858,0,0,()=>{const L=S.map(p=>[p[0]+.505,p[1]]),Q=decale13(L,-.030);moule13(M,L,[[-.028,-.001],{c:d,l:g,o:orn9.corde},[0,-.001],{c:n,l:b},[.008,.004],{c:n,k:1.1},[.008,.012],{c:n,k:1.1},[0,.017],{c:v,l:b},[-.030,.0175]]);fond13(M,Q,.0175,v,b,{centre:[.36,-.05],k:1.05});fond13(M,decale13(L,-.028),-.001,0x21396f,g9.ciel,{ny:-1,centre:[.36,-.05]});galon13(M,[...Q,Q[0]].map(p=>[p[0],.0178,p[1]]),.007,[0,1,0],d,g,{dz:.0008,ferme:true});rinceau13(M,(a,q)=>({p:[.44-q*1.0+a*.42,.0175,.17-a*.86-q*.45],n:[0,1,0]}),.62,.21,d,{n:3,w:.013})
    pave13(M,.505,.0250,-.232,.985,.014,.315,r,b,{b:.004,skip:'u'});galon13(M,[[.035,-.372],[.975,-.372],[.975,-.092],[.035,-.092],[.035,-.372]].map(p=>[p[0],.0322,p[1]]),.007,[0,1,0],d,g,{dz:.0006});rinceau13(M,(a,q)=>({p:[.505+a,.0320,-.232+q],n:[0,1,0]}),.86,.19,d,{n:6,w:.0095});for(const z of [-.30,-.17,.20,.60])M.cyl(0,.008,z,.0085,.0085,.050,d,g,7,{rx:PI/2})},{rz:th})
  M.strand([[.455,.850,-.330],[-.505+.93*cos(th),.858+.93*sin(th)-.004,-.330]],()=>.0085,n,b,6);clou13(M,[.455,.852,-.330],[0,1,0],.016,d)
  {const chemin=(L,sens)=>{const D=[0];for(let i=1;i<L.length;i++)D.push(D[i-1]+hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));const tot=D.at(-1);return [tot,(a,q)=>{const s=clamp(a+tot/2,0,tot);let i=1;while(i<D.length-1&&D[i]<s)i++;const u=(s-D[i-1])/(D[i]-D[i-1]),A=L[i-1],C=L[i],dx=C[0]-A[0],dz=C[1]-A[1],l=hypot(dx,dz)||1;return {p:[mix(A[0],C[0],u)+dz/l*.0004*sens,.727+q,mix(A[1],C[1],u)-dx/l*.0004*sens],n:[dz/l*sens,0,-dx/l*sens]}}]};for(const [L,s,k] of [[[[.50,-.385],...B],1,9],[[[-.50,.77],[-.50,-.72]],1,9]]){const [tot,pose]=chemin(L,s);rinceau13(M,pose,tot-.03,.128,d,{n:k,w:.0090})}rinceau13(M,(a,q)=>({p:[.5002,.727+q,-.56+a],n:[1,0,0]}),.30,.075,d,{n:2,w:.0075})}
  for(const [x,z] of [[-.415,-.655],[.415,-.655],[.375,-.050],[-.415,.660],[-.020,.415]])M.lathe(x,0,z,[[.018,0],[.034,.014],[.034,.036],[.018,.054],[.037,.180],[.036,.260],[.018,.322],[.034,.352],[.034,.376],[.020,.396],[.046,.545],[.046,.604]],n,b,7);const P4=[[-.415,-.655],[.415,-.655],[.375,-.050],[-.020,.415],[-.415,.660]],cc=[-.03,-.10];for(const [x,z] of P4)membre13(M,courbe29([[x,.095,z],[mix(x,cc[0],.35)+.03*(z>0?1:-1),.108,mix(z,cc[1],.35)],[mix(x,cc[0],.7),.128,mix(z,cc[1],.7)],[cc[0],.132,cc[1]]],2),()=>.020,()=>.014,n,b,5,{p:3,S:[z,0,-x]});M.lathe(cc[0],.118,cc[1],[[.030,0],[.040,.016],[.030,.032],[.014,.044],[.026,.064],[.030,.084],[.016,.104],[0,.118]],d,g,10)
  souris13(M,-.345,.799,.345,2.5,{s:.95})},
 tapis_dragon:M=>{const W=2.46,D=1.74,X=W/2,Z=D/2,l=g9.etoffe,nuit=0x1d3560,garance=0x7c1d27,creme=0xf2e2ba,sombre=0x2a1712,o1=0xe9b34c,o2=0xc58531,rouge=0xb8372b,feu=0xe8762c,vert=0x3f8f86,y0=.0235,pose=e=>(a,b)=>[-a,y0+e*.00115,b],poly=(P,c,e,k=1)=>plein13(M,P,0,c,l,{pose:pose(e),N:[0,1,0],mes:0,k})
  M.box(0,.008,0,W,.016,D,garance,l,{skip:'u'});bande19(M,-X+.030,X-.030,-Z+.030,Z-.030,.0172,o1,0);bande19(M,-X+.044,X-.044,-Z+.044,Z-.044,.0184,garance,0);bande19(M,-X+.215,X-.215,-Z+.215,Z-.215,.0196,o1,0);bande19(M,-X+.229,X-.229,-Z+.229,Z-.229,.0208,creme,0);bande19(M,-X+.249,X-.249,-Z+.249,Z-.249,.0220,nuit,0)
  const motif=(a,b,k,e=0)=>{const q=(P,c,h)=>poly(P.map(p=>[a+p[0],b+p[1]]),c,h);if(k){q([[-.050,0],[0,-.050],[.050,0],[0,.050]],o1,-3);q([[-.034,0],[0,-.034],[.034,0],[0,.034]],vert,-2);q([[-.016,0],[0,-.016],[.016,0],[0,.016]],creme,-1)}else for(let i=0;i<4;i++){const h=i*PI/2+e,r=(x,y)=>[x*cos(h)-y*sin(h),x*sin(h)+y*cos(h)];q([r(0,.006),r(-.016,.028),r(0,.052),r(.016,.028)],i%2?creme:o1,-3)}};for(let i=0;i<17;i++)for(const s of [-1,1])motif((i-8)*.130,s*(Z-.130),i%2===0,0);for(let i=0;i<10;i++)for(const s of [-1,1])motif(s*(X-.130),(i-4.5)*.130,i%2===0)
  for(const s of [-1,1])for(const q of [-1,1]){const a=s*(X-.130),b=q*(Z-.130),S8=(r,r2,h,c,e)=>{const P=[];for(let i=0;i<16;i++){const g8=i*PI/8+h,m=i%2?r2:r;P.push([a+sin(g8)*m,b+cos(g8)*m])}poly(P,c,e)};S8(.066,.034,0,o1,-3);S8(.040,.020,PI/8,vert,-2)}
  for(const s of [-1,1])for(let i=0;i<64;i++){const z=-Z+D*(i+.5)/64,e=.060+.010*(i%3),w=.0105;M.color(i%2?creme:0xd8c090);facette9(M,[[s*X,.010,z-w],[s*X,.010,z+w],[s*(X+e*.85),.006,z+w*.7+.004*sin(i*2)],[s*(X+e*.85),.006,z-w*.7+.004*sin(i*2)]],[0,1,0],[[0,0],[.02,0],[.02,.07],[0,.07]],l,[.8,.8,1.1,1.1])}
  dragon13(poly,{sombre,o1,o2,rouge,feu,creme,vert,garance})
  if(M.genreDe){const e=.36;for(let i=0;i<M.n;i++){M.U[i*3]*=e;M.U[i*3+1]*=e}}},
}
for(const [k,f] of Object.entries(mobilier13))furnishings[k].make=f
for(const k of ['clavecin'])furnishings[k].vivant=nidGoods[k].vivant=k
{const piece13=(g,x,y,z,fn)=>{const h=group(g,x,y,z),M=metier9();fn(M);M.build(h,{cast:false});return h}
 const jet13=(A,B,r0,r1,creux,n)=>{const L=[],at=u=>[mix(A[0],B[0],u),A[1]+(B[1]-A[1])*u*u+creux*2*u*(1-u),mix(A[2],B[2],u)],R9=u=>mix(r0,r1,u**.6)*(1+.12*sin(u*17));for(let i=0;i<n;i++){const a=at(i/n),b=at((i+1)/n),p=R9(i/n),q=R9((i+1)/n);for(let j=0;j<5;j++){const h=j*tau/5,e=h+tau/5;L.push({p:[[a[0]+sin(h)*p,a[1],a[2]+cos(h)*p],[a[0]+sin(e)*p,a[1],a[2]+cos(e)*p],[b[0]+sin(e)*q,b[1],b[2]+cos(e)*q],[b[0]+sin(h)*q,b[1],b[2]+cos(h)*q]],u:[[j/5,i/n],[(j+1)/5,i/n],[(j+1)/5,(i+1)/n],[j/5,(i+1)/n]],t9:1})}}return L}
 const ronds13=(g,C,y,R9,n=3,k=14)=>{const M=metier9();M.color(0xe6f8fc);for(const [x,z] of C)for(let j=0;j<n;j++){const a=M.n;for(let i=0;i<=k;i++)for(const q of [.020,.026])M.vert(x+sin(i*tau/k)*q,y,z+cos(i*tau/k)*q,0,1,0,0,0,g9.mat,0,0,1);for(let i=0;i<k;i++){const b=a+i*2;facette13(M,b,b+1,b+3);facette13(M,b,b+3,b+2)}}const h=group(g),m=M.build(h,{cast:false}),P=m.geometry.attributes.position,A=P.array,S=Array.from({length:k+1},(_,i)=>sin(i*tau/k)),K=Array.from({length:k+1},(_,i)=>cos(i*tau/k)),va=T9=>{let o=0;for(let c=0;c<C.length;c++){const [x,z,s]=C[c];for(let j=0;j<n;j++){const f=(T9*.62+j/n+c*.37)%1,r=.006+(R9*s-.006)*f**.75,e=r+.0042*(1-f)**1.4*min(1,f*8);for(let i=0;i<=k;i++){A[o]=x+S[i]*r;A[o+2]=z+K[i]*r;A[o+3]=x+S[i]*e;A[o+5]=z+K[i]*e;o+=6}}}P.needsUpdate=true};va(.4);return va}
 Object.assign(vivants29,{
  fontaine(g){const C=trefle13(.288,.182,9),B=decale13(C,-.050),R9=Array.from({length:17},(_,i)=>{const h=i*tau/16;return [sin(h)*.206,.712,-cos(h)*.206]}),L=[{p:[[0,.318,0],...[...B,B[0]].map(p=>[p[0],.318,p[1]])],u:[[0,0],...[...B,B[0]].map(p=>[p[0],p[1]])]},{p:[[0,.712,0],...R9],u:[[0,0],...R9.map(p=>[p[0],p[2]])]},...jet13([0,.982,-.148],[0,.319,-.335],.0150,.0052,.16,9)]
   for(let i=1;i<8;i++){const a=i*tau/8,s=sin(a),k=-cos(a);L.push(...jet13([s*.258,.716,k*.258],[s*.294,.319,k*.294],i%2?.0100:.0150,i%2?.0030:.0046,.05,6))}eau12(g,L);const chute=[[0,-.335,1.5]];for(let i=1;i<8;i++)chute.push([sin(i*tau/8)*.294,-cos(i*tau/8)*.294,i%2?.75:1]);const ronds=ronds13(g,chute,.3195,.062)
   const b=piece13(g,0,.316,0,M=>{const c=0xf4ecd8,e=0xd8cdb4,l=g9.mat,h=.034,w=.030,W=.074,q=(P,N,cc,k)=>{for(const f of [1,-1])face13(M,P.map(p=>v13.plus(p,N,f*.0006)),N.map(v=>v*f),[[0,0],[.1,0],[.1,.05],[0,.05]],cc,l,{k})};for(const s of [-1,1]){q([[-W,h,0],[-W*.52,0,s*w*.42],[W*.52,0,s*w*.42],[W,h,0]],[0,-.3,s],c,1);q([[-W,h,0],[-W*.30,h*.86,s*w],[W*.30,h*.86,s*w],[W,h,0]],[0,-.2,s],e,1.06);q([[-W*.52,h*.60,0],[0,h*2.7,0],[W*.52,h*.60,0],[0,h*.55,s*w*.35]],[0,.2,s],s>0?c:e,s>0?1.05:.95)}M.strand([[0,h*2.6,0],[0,h*3.5,0]],()=>.0012,0x8a5832,g9.bois,4);q([[0,h*3.5,0],[.026,h*3.28,.003],[0,h*3.0,0]],[0,0,-1],livery().main,1);souris13(M,-.043,.010,0,-PI/2,{s:.56,queue:0})})
   let a9=.6;return (r,d,q)=>{const p=r?hypot(here.x-r.x-q.x,here.z-r.z-q.z):9;if(p<7)ronds(t);a9+=(d||0)*(p<1.4?.30:.17);const R0=.262+.014*sin(a9*4);b.position.set(sin(a9)*R0,.3165+.0028*sin(t*2.1),-cos(a9)*R0);b.rotation.set(.05*sin(t*1.7),-a9+.16*sin(t*.8),.06*sin(t*2.1+1))}},
  armilles(g){const mt=g9.metal,d=or13b,Y=1.020,axe=group(g,0,Y,0);axe.rotation.z=.41
   const cage=piece13(axe,0,0,0,M=>{const an=(R9,y,e,c=d,n=56,o={})=>M.lathe(0,y,0,[[R9-.0035,-e],[R9+.0035,-e],[R9+.0035,e],[R9-.0035,e],[R9-.0035,-e]],c,mt,n,o);an(.288,0,.0085);an(.264,.114,.0050);an(.264,-.114,.0050);for(const a of [0,PI/2])M.at(0,0,0,a,()=>an(.288,0,.0060,d,56,{rx:PI/2}));M.at(0,0,0,0,()=>{M.lathe(0,0,0,[[.2955,-.024],[.2955,.024]],0x23508f,g9.email,56);M.lathe(0,0,0,[[.2915,.024],[.2915,-.024]],0x1a3a6c,g9.email,56);for(const e of [-1,1])M.lathe(0,e*.024,0,[[.290,-.0035],[.2985,-.0035],[.2985,.0035],[.290,.0035],[.290,-.0035]],orvif13,mt,56);for(let i=0;i<12;i++){const a=i*tau/12,s=sin(a),k=-cos(a);M.at(s*.2965,0,k*.2965,-a,()=>{for(let j=0;j<4;j++){const h=j*PI/2+PI/4*(i%2),p=(q,r)=>[sin(h+q)*r,cos(h+q)*r,0];face13(M,[[0,0,-.0012],p(-.42,.006),p(0,.0165),p(.42,.006)],[0,0,-1],[[0,0],[.005,.005],[0,.015],[-.005,.005]],orvif13,mt)}})}},{rz:.41});M.cyl(0,0,0,.0040,.0040,.66,d,mt,6);for(const s of [-1,1])M.lathe(0,s*.330,0,s>0?[[.012,-.008],[.016,0],[.008,.012],[0,.026]]:[[0,-.026],[.008,-.012],[.016,0],[.012,.008]],orvif13,mt,8)})
   const S9=piece13(g,0,Y,0,M=>{M.ball(0,0,0,.060,.060,.056,0xffc83c,mt,16);for(let i=0;i<16;i++){const a=i*tau/16,l=i%2?.108:.090,w=i%2?.40:.30,p=(q,r,z)=>[sin(a+q)*r,cos(a+q)*r,z];M.color(i%2?0xffdc6a:0xe8a02c);for(const f of [-1,1])for(const e of [-1,1])facette9(M,[p(0,.054,f*.010),p(e*w*.55,.057,f*.004),p(e*w*.16,l*.80,f*.002),p(i%2?.06:0,l,0)],[sin(a+e*.9)*.5,cos(a+e*.9)*.5,f],[[0,0],[.01,.01],[.01,.03],[0,.05]],mt,[.9,.85,1.1,1.25])}
    const z=-.0535;for(const s of [-1,1]){M.ball(s*.0205,.012,z+.0035,.0072,.0088,.0040,0x3a1c08,g9.email,7);M.ball(s*.0185,.0145,z-.0002,.0021,.0021,.0016,0xffffff,g9.email,4);M.strand([[s*.011,.0265,z+.002],[s*.0205,.0300,z+.0045],[s*.030,.0255,z+.0095]],()=>.0022,0xc8761c,mt,4);M.ball(s*.0310,-.008,z+.0115,.0095,.0070,.0050,0xf0904a,g9.email,6)}M.ball(0,.0015,z-.0030,.0060,.0068,.0070,0xffb52e,mt,7);M.strand(courbe29([[-.0195,-.0125,z+.0055],[-.0095,-.0205,z+.0020],[.0095,-.0205,z+.0020],[.0195,-.0125,z+.0055]],2),()=>.0024,0x6a2c10,g9.email,4)})
   const A=[[.148,.10,.62],[.222,-.22,.36]].map(([R9,e,v],i)=>{const h=group(g,0,Y,0);h.rotation.set(e,0,e*1.4);const q=piece13(h,0,0,0,M=>{M.lathe(0,0,0,[[R9-.0022,0],[R9,-.0022],[R9+.0022,0],[R9,.0022],[R9-.0022,0]],i?0xd8dde6:0xe08a4a,mt,48);if(!i){M.ball(R9,0,0,.0215,.0215,.0215,0x2f7fb8,g9.email,11);for(let j=0;j<5;j++){const a=j*2.4,u=sin(j*1.9)*.7,k=sqrt(1-u*u);M.ball(R9+sin(a)*k*.0165,u*.0165,cos(a)*k*.0165,.0085,.0080,.0085,0x7fb85a,g9.email,5)}M.strand([[R9+.018,.010,0],[R9+.034,.020,0]],()=>.0014,d,mt,4);M.ball(R9+.038,.022,0,.0068,.0068,.0068,0xeae6da,g9.email,7)}else{M.ball(R9,0,0,.0260,.0250,.0260,0xe0a860,g9.email,12);for(const [r,c]of [[.0375,0xf6dca0],[.0450,0xc98a4a]])M.lathe(R9,0,0,[[r-.0030,-.0008],[r+.0030,-.0008],[r+.0030,.0008],[r-.0030,.0008],[r-.0030,-.0008]],c,g9.email,16,{rx:.42})}});return {q,v}})
   eclats11(g,[[0,Y,-.06,.055,0xfff0c0,.3]]);let v=.6,a9=0,cap=0;return (r,d,q)=>{const x=r?here.x-r.x-q.x:9,z=r?here.z-r.z-q.z:9,la=hypot(x,z)<2.4;d=d||0;v+=((la?1.7:.65)-v)*min(1,d*.9);a9+=v*d;cage.rotation.y=a9*.16;A.forEach(({q:h,v:w},i)=>{h.rotation.y=a9*w+i*2.3});cap+=angleDiff(la?atan2(-x,-z)-q.h:.25*sin(t*.23),cap)*min(1,d*1.6);S9.rotation.set(.05*sin(t*.9),cap,.06*sin(t*.61))}},
  clavecin(g){const T9=touches13(),M=metier9(),debut=[];for(const q of T9){debut.push(M.n);touche13(M,q)}debut.push(M.n);const h=group(g),m=M.build(h,{cast:false}),A=m.geometry.attributes.position,Y=A.array.slice(),bas=new Float32Array(T9.length),but=new Float32Array(T9.length),
    gamme=[131,147,165,175,196,220,247],freq=q=>gamme[q[2]%7]*2**floor(q[2]/7)*(q[1]?1.0595:1),air=[[14,0],[16,1],[18,2],[16,3],[17,4],[15,5],[13,6],[15,7],[16,8],[14,9],[12,10],[11,11],[12,12],[9,13],[11,14],[7,16],[14,18],[18,19],[21,20],[20,21],[19,22],[18,23],[17,24],[16,25],[15,26],[13,27],[14,28]],basse=[[0,0],[4,3],[3,6],[4,9],[5,12],[3,14],[0,16],[2,18],[4,21],[3,24],[4,26],[0,28]];let joue=-1,depuis=0,fin=-99,ia=0,ib=0;
   const appuie=(i,forte)=>{but[i]=1;later(()=>{but[i]=0},170);const f=freq(T9[i]);tone(f,f*.9985,.62,'triangle',forte);tone(f*2,f*1.997,.30,'sawtooth',forte*.16)};return (r,d,q)=>{const p=r?hypot(here.x-r.x-q.x,here.z-r.z-q.z):9;if(r&&joue<0&&p<1.75&&t-fin>26&&pastime?.kind!=='nid'){joue=t;ia=ib=0}if(joue>=0){const u=(t-joue)/.215;while(ia<air.length&&air[ia][1]<=u)appuie(air[ia++][0],.020);while(ib<basse.length&&basse[ib][1]<=u)appuie(basse[ib++][0],.013);if(ia>=air.length||p>3.2){joue=-1;fin=t}}
    let change9=false;for(let i=0;i<T9.length;i++){const v=bas[i]+(but[i]-bas[i])*min(1,(d||0)*(but[i]>bas[i]?38:11));if(abs(v-bas[i])>.002||v!==bas[i]&&but[i]===bas[i]){bas[i]=v;change9=true;for(let j=debut[i];j<debut[i+1];j++)A.array[j*3+1]=Y[j*3+1]-v*.0085}}if(change9)A.needsUpdate=true}},
 })}
//@@ mobiliercabinet.js
'use strict'
const tome13=(M,x,y,z,e,h,d,c,{rz=0,flancs='',or=true,etiquette=null}={})=>M.at(x,y,z,0,()=>{const Z=-d/2,l=g9.cuir,a=e/2,P=[[-a,Z+e*.22],[-a*.55,Z-e*.02],[a*.55,Z-e*.02],[a,Z+e*.22]],N=[[-.85,0,-.5],[-.35,0,-.94],[.35,0,-.94],[.85,0,-.5]];M.color(c);const m=M.n;for(let i=0;i<4;i++)for(const [y9,k] of [[0,.74],[h,1.05]])M.vert(P[i][0],y9,P[i][1],...N[i],y9,P[i][0],l,0,0,k);for(let i=0;i<3;i++){facette13(M,m+i*2,m+i*2+1,m+i*2+3);facette13(M,m+i*2,m+i*2+3,m+i*2+2)}
 facette9(M,[[-a,h,Z+e*.22],[a,h,Z+e*.22],[a,h,d/2],[-a,h,d/2]],[0,1,0],[[0,0],[e,0],[e,d],[0,d]],l);facette9(M,[[-a*.74,h+.0008,Z+e*.34],[a*.74,h+.0008,Z+e*.34],[a*.74,h+.0008,d/2],[-a*.74,h+.0008,d/2]],[0,1,0],[[0,0],[e,0],[e,d],[0,d]],l,.9)
 for(const s of flancs)facette9(M,s==='l'?[[-a,0,Z+e*.22],[-a,h,Z+e*.22],[-a,h,d/2],[-a,0,d/2]]:[[a,0,Z+e*.22],[a,h,Z+e*.22],[a,h,d/2],[a,0,d/2]],[s==='l'?-1:1,0,0],[[0,0],[h,0],[h,d],[0,d]],l,.95);if(or)for(const q of h>.235?[.13,.84]:[.84])facette9(M,[[-a*.62,h*q-.0035,Z-e*.02-.0009],[a*.62,h*q-.0035,Z-e*.02-.0009],[a*.62,h*q+.0035,Z-e*.02-.0009],[-a*.62,h*q+.0035,Z-e*.02-.0009]],[0,0,-1],[[0,0],[e,0],[e,.01],[0,.01]],(M.color(0xf0b445),g9.metal));if(etiquette!==null){M.color(etiquette);facette9(M,[[-a*.56,h*.60,Z-e*.02-.0008],[a*.56,h*.60,Z-e*.02-.0008],[a*.56,h*.74,Z-e*.02-.0008],[-a*.56,h*.74,Z-e*.02-.0008]],[0,0,-1],[[0,0],[e,0],[e,.03],[0,.03]],g9.cuir)}},{rz})
const rang13=(M,x0,x1,y,z,r,haut=.285)=>{let x=x0;while(x<x1-.026){const e=r(.026,.048),h=min(haut,r(.185,.290)),c=reliures9[floor(r(8))],p=r()<.09&&x>x0+.12&&x+e+.05<x1;if(x+e+(p?.045:0)>x1)break;const bout=x===x0||x+e*2.2>x1;tome13(M,x+e/2+(p?.040:0),y,z,e*.96,h,.165,c,{rz:p?.20:0,flancs:bout?'lr':p?'lr':'',or:r()<.8,etiquette:r()<.45?[0x2a1a14,0x8a1f26,0x1f3a5c][floor(r(3))]:null});x+=e+(p?.052:.0008)}return x}
Object.assign(mobilier13,{
 grande_biblio:M=>{const n=noyer13,c=chene13,d=or13b,g=g9.metal,b=g9.bois,r=dice(411),X=1.045,zf=-.040,zd=.330
  M.at(0,0,.145,0,()=>{const C=rect13(2.14,.375);moule13(M,C,[[.018,0],{c:ebene13},[.018,.050],{c:n},[.004,.064],{k:1.1},[0,.074],{c:n},[0,.590],{c:n,k:1.05},[.012,.602],{c:d,l:g,o:orn9.oves},[.022,.622],{c:n,l:b},[.034,.630],{k:1.05},[.034,.646],{k:1.14},[.024,.656]]);fond13(M,decale13(C,.024),.656,n)})
  for(let i=-1;i<=1;i++){panneau13(M,i*.690,.332,-.0445,.635,.490,{c:n,c2:c,or:d,b:.062});incruste13(M,[...etoile13(.088,poirier13,ebene13,{n:8,r2:.40}),...etoile13(.050,d,vieilor13,{n:8,r2:.42,a0:PI/8,l:g})],(x,y)=>[i*.690+x,.332+y,-.0450-(hypot(x,y)<.051?.0010:0)],[0,0,-1]);const kx=i*.690+(i<1?.285:-.285);M.lathe(kx,.332,-.0445,[[.010,0],[.009,.010],[.0170,.021],[0,.035]],d,g,7,{rx:-PI/2})}
  M.box(0,1.520,zd-.006,2.06,1.76,.014,mixColor(n,0,.18),g9.planche);for(const y of [.80,2.20])pave13(M,0,y,zd+.008,2.06,.075,.018,n,b,{skip:'f',b:.004});for(const x of [-X,-.350,.350,X])M.box(x,1.520,.145,.046,1.74,.365,abs(x)>1?mixColor(n,0xd09258,.42):n,b,{skip:'ut'})
  for(let j=1;j<4;j++){const y=.656+j*.435;M.box(0,y-.014,.150,2.05,.026,.355,c,b);galon13(M,[[X-.02,y-.014,-.0285],[-X+.02,y-.014,-.0285]],.020,[0,0,-1],d,g,{o:orn9.perles,dz:.0008})}
  for(const x of [-X,-.350,.350,X]){M.lathe(x,.656,-.052,[[.040,0],[.040,.030],[.027,.046],[.0245,.84],[.0225,1.600],[.030,1.628]],c,b,7);M.lathe(x,.730,-.052,[[.0290,-.008],[.035,0],[.0290,.008]],d,g,7);acanthe13(M,x,2.392,-.074,.036,.118,{c:d,nu:4,nv:5,lobes:2,courbe:v=>.020*v})}
  M.at(0,2.390,.145,0,()=>{const C=rect13(2.14,.375);moule13(M,C,[[0,0],{c:n},[.006,.004],{c:n},[.006,.030],{c:c,o:orn9.feuilles},[.012,.072],{c:d,l:g,o:orn9.oves},[.030,.094],{c:n,l:b},[.044,.104],{k:1.05},[.052,.128],{k:1.14},[.036,.142]]);fond13(M,decale13(C,.036),.142,n);fond13(M,C,0,n,b,{ny:-1,k:.6})})
  M.at(0,2.530,-.020,0,()=>{decoupe13(M,[[-.46,0],[.46,0],[.470,.030],[.400,.052],[.300,.060],[.235,.090],[.205,.140],[.150,.180],[.075,.200],[0,.206],[-.075,.200],[-.150,.180],[-.205,.140],[-.235,.090],[-.300,.060],[-.400,.052],[-.470,.030]],.034,n,{b:.006});for(const s of [-1,1]){volute13(M,s*.258,.052,-.004,.034,{c:d,e:.0095,sens:-s,a0:s*1.2,tours:1.15,n:9,q:4});acanthe13(M,s*.292,.034,-.002,.022,.135,{c:d,rz:s*1.52,nu:4,nv:5,lobes:2})}M.lathe(0,.098,-.002,[[.088,0],[.090,.010],[.078,.018],[.072,.012]],d,g,16,{rx:-PI/2});M.lathe(0,.098,-.004,[[.073,.004],[.050,.013],[0,.018]],livery().main,g9.email,12,{rx:-PI/2});armes13(M,0,.098,-.024,.098,livery(),22)})
  for(const s of [-1,1])M.lathe(s*1.010,2.532,.005,[[.044,0],[.020,.024],[.052,.074],[.034,.132],[.030,.150],[0,.204]],d,g,7)
  const pile=(x,y,z,L)=>{let h=y;for(const [w,e,p,c,ry] of L){M.at(x,h+e/2,z,ry,()=>{M.box(0,0,0,w,e,p,c,g9.cuir,{skip:'u',soft:.16});M.box(w*.02,0,-.0005,w*.97,e*.68,p*1.003,0xf0e4c4,g9.mat,{skip:'utl'});for(const q of [-.32,.32])M.box(-w*.5+.0002,0,q*p,.002,e*.9,.006,d,g,{skip:'r'})});h+=e}return h}
  for(let j=0;j<4;j++)for(let i=0;i<3;i++){const y=.657+j*.435,x0=(i-1)*.695-.305,x1=x0+.610,z=.090,q=i+j*3;if(q===1){rang13(M,x0,x0+.30,y,z,r);M.ball(x1-.145,y+.152,z-.010,.092,.092,.092,0x3f7fa8,g9.email,10);for(let k=0;k<4;k++){const a=k*2.4,u=sin(k*1.7)*.7,w=sqrt(1-u*u);M.ball(x1-.145+sin(a)*w*.084,y+.152+u*.084,z-.010-abs(cos(a))*w*.084,.030,.024,.014,0xb7c878,g9.email,5,{ry:-a*0})}M.lathe(x1-.145,y,z-.010,[[.062,0],[.056,.012],[.018,.022],[.013,.050]],d,g,9);ring3(M,x1-.145,y+.152,z-.010,.104,.0052,d,g,13,{rz:.42,rx:PI/2})}
   else if(q===3){rang13(M,x0+.29,x1,y,z,r);for(const [a,e] of [[0,0],[.060,0],[.030,.052],[.150,0]]){const X9=x0+.075+a;M.lathe(X9,y+.030+e,z,[[.012,-.105],[.0275,-.106],[.0275,.100],[0,.100]],0xf0e0b8,g9.mat,6,{rx:PI/2});M.lathe(X9,y+.030+e,z-.045,[[.0290,-.007],[.0290,.007]],[0xb01f2e,0x1f4f8a][(a*100|0)%2],g9.etoffe,6,{rx:PI/2})}}
   else if(q===5){pile(x1-.150,y,z,[[.230,.040,.165,0x7a2420,.08],[.205,.032,.150,0x1f3f6c,-.12],[.190,.036,.140,0x2f5a40,.20],[.150,.026,.110,0x8a5a24,-.30]]);rang13(M,x0,x1-.290,y,z,r);}
   else if(q===8){rang13(M,x0,x0+.245,y,z,r);for(const y9 of [.007,.205])M.lathe(x0+.330,y+y9,z-.02,[[.050,-.007],[.054,0],[.050,.007],[0,.008]],c,b,10);for(let k=0;k<3;k++){const a=k*tau/3;M.cyl(x0+.330+sin(a)*.041,y+.106,z-.02+cos(a)*.041,.0042,.0042,.19,d,g,5)}M.lathe(x0+.330,y+.014,z-.02,[[.024,0],[.032,.030],[.025,.068],[.0045,.092],[.025,.116],[.032,.156],[.024,.184]],0xcfe4ea,g9.verre,10);M.lathe(x0+.330,y+.016,z-.02,[[.022,0],[.015,.028],[0,.042]],0xe8c078,g9.mat,8);rang13(M,x0+.405,x1,y,z,r)}
   else if(q===11){rang13(M,x0,x0+.300,y,z,r);const h=pile(x1-.185,y,z-.01,[[.215,.034,.150,0x4a2c58,-.05],[.170,.030,.130,0x8a5a24,.12]]);souris13(M,x1-.185,h,z+.005,.15,{s:1.15,queue:-1});M.at(x1-.180,h+.034,z-.046,.15,()=>{for(const s of [-1,1])M.at(0,0,0,0,()=>{M.box(s*.021,0,0,.042,.0030,.052,0x9a3a2c,g9.cuir);M.box(s*.0205,.0030,0,.038,.0036,.047,0xf6ecd2,g9.mat,{skip:'u'})},{rz:s*.34})},{rx:-.55})}
   else rang13(M,x0,x1,y,z,r)}
  M.cyl(0,2.300,-.118,.0105,.0105,2.10,d,g,8,{rz:PI/2});for(const x of [-X,-.35,.35,X]){M.strand([[x,2.300,-.118],[x,2.300,-.070]],()=>.0085,d,g,5);M.ball(x,2.300,-.118,.0165,.0165,.0165,d,g,5)}
  M.at(.700,1.165,-.225,0,()=>{for(const s of [-1,1]){pave13(M,s*.176,0,0,.034,2.30,.052,c,b,{b:.007});M.lathe(s*.176,-1.142,0,[[.004,-.014],[.029,-.011],[.029,.011],[.004,.014]],d,g,10,{rz:PI/2})}for(let i=0;i<7;i++){const y=-.94+i*.300;M.box(0,y,0,.322,.024,.062,mixColor(c,0xffe2b0,.10),b,{skip:'lr'})}},{rx:.0750});for(const s of [-1,1])M.strand(courbe29([[.700+s*.176,2.262,-.1360],[.700+s*.176,2.302,-.1385],[.700+s*.176,2.3205,-.118],[.700+s*.176,2.300,-.0995],[.700+s*.176,2.284,-.1010]],2),()=>.0080,d,g,4)},
 curieux:M=>{const n=0x4a2c20,c=chene13,d=or13b,g=g9.metal,b=g9.bois,e=g9.email,z=.045
  for(const s of [-1,1])for(const q of [-1,1])M.lathe(s*.470,0,z+q*.145,[[.026,0],[.046,.016],[.050,.040],[.030,.066],[.024,.078],[.040,.098]],d,g,8)
  M.at(0,0,z,0,()=>{const C=rect13(1.06,.385);moule13(M,C,[[-.03,.098],{c:n},[.006,.098],{c:n},[.006,.112],{c:d,l:g,o:orn9.perles},[.002,.128],{c:n,l:b},[0,.134],{c:n},[0,.560],{c:n},[.010,.570],{c:d,l:g,o:orn9.oves},[.020,.590],{c:n,l:b},[.032,.598],{k:1.05},[.032,.612],{k:1.14},[.022,.622]]);fond13(M,decale13(C,.022),.622,c)})
  for(const s of [-1,1])for(const t9 of [0,1]){const x=s*.262,y=.246+t9*.208,o9=s>0&&t9?.045:0,Z=z-.1935-o9;if(o9)M.box(x,y,Z+.030,.460,.165,.058,c,b,{skip:'b'});face13(M,[[x-.240,y-.094,Z],[x+.240,y-.094,Z],[x+.240,y+.094,Z],[x-.240,y+.094,Z]],[0,0,-1],[[-.24,-.094],[.24,-.094],[.24,.094],[-.24,.094]],loupe13,b,{mes:[.24,.094]});for(const q of [-1,1]){galon13(M,[[x-.240,y+q*.088,Z],[x+.240,y+q*.088,Z]],.013,[0,0,-1],ebene13,b,{dz:.0012});galon13(M,[[x+q*.234,y-.094,Z],[x+q*.234,y+.094,Z]],.013,[0,0,-1],ebene13,b,{dz:.0014})}incruste13(M,etoile13(.070,poirier13,n,{n:8,r2:.42,x,y}),(a,q)=>[a,q,Z-.0012],[0,0,-1]);for(const q of [-1,1])incruste13(M,[[[[x+q*.150,y-.040],[x+q*.180,y],[x+q*.150,y+.040],[x+q*.120,y]],ebene13],[[[x+q*.150,y-.026],[x+q*.170,y],[x+q*.150,y+.026],[x+q*.130,y]],poirier13]],(a,h)=>[a,h,Z-.0012-(abs(h-y)<.027?.0004:0)],[0,0,-1]);M.lathe(x,y,Z,[[.009,0],[.008,.008],[.0155,.019],[0,.030]],d,g,7,{rx:-PI/2})}
  M.at(.318,.452,z-.226,0,()=>nappe13(M,2,5,(u,w)=>[(u-.5)*.020+.010*sin(w*5),.052-w*.135,-.016-.010*sin(PI*w)],0xc0304a,g9.etoffe,{vers:[0,0,-1],dos:.0015}))
  M.box(0,1.245,z+.168,1.02,1.250,.012,0x1f4238,g9.velours,{skip:'b'});M.box(0,1.245,z+.183,1.03,1.250,.016,n,g9.planche,{skip:'f'});for(const y of [.76,1.72])pave13(M,0,y,z+.196,1.03,.060,.014,n,b,{skip:'f',b:.004});for(const s of [-1,1]){M.box(s*.505,1.245,z,.040,1.250,.370,n,b,{skip:'ut'});M.at(s*.5255,1.245,z,-s*PI/2,()=>{for(const y of [-.31,.31])panneau13(M,0,y,0,.350,.590,{c:mixColor(n,0xc98a50,.40),c2:0xb87c48,chevilles:false,b:.045})})}
  for(const y of [1.030,1.435]){M.box(0,y,z+.005,.972,.020,.330,c,b);galon13(M,[[.485,y,z-.160],[-.485,y,z-.160]],.016,[0,0,-1],d,g,{o:orn9.perles,dz:.001})}
  for(const s of [-1,1]){M.lathe(s*.500,.622,z-.186,[[.034,0],[.034,.024],[.020,.040],[.0215,.074],[.0190,1.140],[.028,1.166],[.024,1.180]],d,g,8);acanthe13(M,s*.500,1.860,z-.206,.026,.085,{c:d,nu:4,nv:5,lobes:2,courbe:v=>.018*v})}
  M.at(0,1.868,z,0,()=>{const C=rect13(1.06,.385);moule13(M,C,[[0,0],{c:n},[.004,.006],{c:n},[.004,.026],{c:d,l:g,o:orn9.feuilles},[.012,.060],{c:n,l:b},[.030,.076],{k:1.05},[.036,.096],{k:1.14},[.022,.108]]);fond13(M,decale13(C,.022),.108,n);fond13(M,C,0,n,b,{ny:-1,k:.6})})
  M.at(0,1.976,z-.150,0,()=>{coquille13(M,0,.004,0,.115,{c:d,n:9,ouv:2.9,nv:3});for(const s of [-1,1]){acanthe13(M,s*.085,.018,.004,.030,.230,{c:d,rz:s*1.46,nv:7,nu:4});volute13(M,s*.330,.030,.004,.030,{c:d,e:.009,sens:-s,a0:s*1.5,tours:1.15,n:9,q:4})}});for(const s of [-1,1])M.lathe(s*.490,1.976,z-.150,[[.030,0],[.014,.018],[.032,.052],[.022,.088],[0,.112]],d,g,7)
  M.at(-.240,.623,z+.020,.34,()=>{plateau13(M,oval13(.120,.095,14),0,.018,ebene13,{dessous:false});sculpte13(M,'crane',0,.012,.010,{s:.80,c:0xe9dcbc,l:g9.corne,teinte:(x,y,q,k)=>k<.42?0x8a6c48:y>.24?0xb89a6a:0xe9dcbc})});M.at(.235,.623,z,-.45,()=>{M.lathe(0,0,0,[[.066,0],[.058,.012],[.020,.022],[.014,.060]],d,g,12);const N=28,P=[],R8=i=>.0610*Math.exp((i/N-1)*9.0*.205),W9=u=>.0405*Math.exp((u-1)*9.0*.205);for(let i=0;i<=N;i++){const a=6.05+i/N*9.0,r=R8(i);P.push([sin(a)*r,.146+cos(a)*r,0])}membre13(M,P,W9,u=>W9(u)*.94,0xf6e2c8,e,8,{S:[0,0,1],k:u=>.92+.14*sin(u*46)});const pt=j=>v13.mix(P[floor(j)],P[min(N,floor(j)+1)],j%1);for(let i=0;i<7;i++){const j=16.5+i*1.5,u=j/N,p=pt(j),w=W9(u)*1.02,t9=v13.un(v13.moins(pt(min(N,j+.6)),pt(j-.6))),n9=[t9[1],-t9[0],0],s0=v13.dot(n9,[p[0],p[1]-.146,0])<0?-1:1,A=Array.from({length:7},(_,k)=>(k/6-.5)*3.0);galon13(M,A.map(h=>v13.plus(v13.plus(p,n9,s0*cos(h)*w*.94),[0,0,1],sin(h)*w)),.0060+.0013*i,A.map(h=>v13.plus(n9.map(v=>v*s0*cos(h)),[0,0,1],sin(h))),0xb8562e,e,{dz:.0010})}const p=P.at(-1),d9=v13.un(v13.moins(p,P.at(-3))),L9=Array.from({length:10},(_,k)=>{const h=k*tau/10,q=[d9[1],-d9[0],0];return v13.plus(v13.plus(v13.plus(p,d9,.0012),q,cos(h)*W9(1)*.72),[0,0,1],sin(h)*W9(1)*.86)});face13(M,L9,d9,L9.map(q=>[q[2],q[1]]),0x5a2a1c,g9.mat)})
  M.at(-.325,1.041,z,0,()=>{const r=dice(17);M.ball(0,.010,0,.086,.028,.068,0x6a5f58,g9.pierre,9,{bump:.12});for(const [a,q,h,R9,i] of [[.3,.010,.185,.0195,0],[1.45,.040,.150,.0175,1],[2.6,.046,.118,.0160,2],[4.0,.044,.158,.0180,1],[5.1,.048,.128,.0160,0],[5.9,.060,.078,.0125,2],[.75,.060,.070,.0120,2]])M.at(sin(a)*q,.014,-cos(a)*q,-a,()=>{M.lathe(0,0,0,[[R9*.82,0],[R9,h*.70]],[0x7a48c8,0x9a68e0,0x5f34aa][i],e,6);M.lathe(0,0,0,[[R9,h*.70],[0,h]],0xd9b8ff,e,6)},{rx:-q*10})})
  M.lathe(0,1.040,z,[[.058,0],[.052,.010],[.022,.020],[.026,.034],[.044,.050],[.040,.052]],d,g,12);M.ball(0,1.178,z,.080,.106,.080,0x2f8f7a,e,13);for(let i=0;i<26;i++){const v=(i+.5)/26*PI,a=i*2.4;if(cos(a)*sin(v)>.72&&abs(v-1.45)<.42||cos(a)*sin(v)<-.35)continue;M.ball(sin(v)*.0805*sin(a),1.178+cos(v)*.1065,z-sin(v)*.0805*cos(a),.0150,.0130,.0055,i%4?0x5fc0a0:0xe8c060,e,5,{ry:-a})}
  {const f=[[-.026,1.196],[-.012,1.214],[.004,1.206],[.022,1.220],[.034,1.200],[.030,1.178],[.012,1.166],[-.004,1.174],[-.022,1.164],[-.034,1.180]],p=(x,y,k)=>[x,y,z-.0795*sqrt(max(0,1-(x/.080)**2-((y-1.178)/.106)**2))-k];plein13(M,f,0,0x0e1a16,g9.mat,{pose:(x,y)=>p(x,y,.0022),N:[0,.1,-1],mes:0});for(let i=0;i<f.length;i++){const a=f[i],q=f[(i+1)%f.length];galon13(M,[p(...a,.0030),p(...q,.0030)],.0042,[0,.1,-1],0xd8f0dc,g9.mat)}M.ball(.001,1.192,z-.0785,.0140,.0140,.0050,0xf6c23c,e,9);M.ball(.001,1.192,z-.0832,.0038,.0105,.0020,0x140c08,e,6);M.ball(-.0035,1.1975,z-.0850,.0024,.0024,.0010,0xffffff,e,4)}
  M.at(.325,1.041,z,0,()=>{M.ball(0,.008,0,.060,.020,.050,0xe8dcc8,g9.pierre,8);const br=(p,a,l,k,t9)=>{const m=[p[0]+sin(a)*l*.5+.006*sin(k*7),p[1]+cos(a)*l*.5,p[2]+t9*l*.3],q=[p[0]+sin(a)*l,p[1]+cos(a)*l,p[2]+t9*l*.6],w=.0125*(l/.105);M.strand([p,m,q],u=>w*(1-.42*u),k%2?0xe0523c:0xe8644a,e,5);if(k<3)for(const s of [-1,1])br(q,a+s*(.50+.08*k),l*(.70+.04*s),k+1,-t9+s*.25);else M.ball(...q,w*.72,w*.72,w*.72,0xf4a08a,e,4)};br([0,.008,0],-.05,.098,0,.2)})
  M.at(-.325,1.446,z,0,()=>{M.lathe(0,0,0,[[.058,0],[.052,.012],[.026,.022],[.034,.040],[.046,.050]],n,b,12);M.ball(0,.128,0,.080,.080,.080,0x24307c,g9.verre,14);const R9=(x,y,k=1.012)=>{const X=x/.080,Y=y/.080,Z=-sqrt(max(0,1-X*X-Y*Y));return {p:[X*.080*k,.128+Y*.080*k,Z*.080*k],n:[X,Y,Z]}},T9=(L,q,k)=>{const Q=L.map(([x,y])=>R9(x,y,k));face13(M,Q.map(o=>o.p),Q[0].n,L,q,g9.mat)};{const A=[],B=[];for(let i=0;i<=8;i++){const h=.5+i*.40;A.push([-.012+sin(h)*.034,.006+cos(h)*.034]);B.push([-.012+.013+sin(h)*.026,.006+.004+cos(h)*.026])}for(let i=0;i<8;i++)T9([A[i],A[i+1],B[i+1],B[i]],0xffe08a)}for(const [x,y,q] of [[.034,.030,.011],[.044,-.012,.008],[.018,-.040,.010],[-.052,.034,.007],[-.050,-.030,.008]])for(const h of [0,PI/2])T9([[x+sin(h)*q,y+cos(h)*q],[x+cos(h)*q*.22,y-sin(h)*q*.22],[x-sin(h)*q,y-cos(h)*q],[x-cos(h)*q*.22,y+sin(h)*q*.22]],0xffffff,1.013);T9([[.030,.056],[.046,.046],[.054,.034],[.046,.040],[.034,.050]],0xd8ecff,1.016)})
  M.at(-.015,1.446,z,0,()=>{for(const y of [.008,.236])M.lathe(0,y,0,[[.056,-.008],[.062,0],[.056,.008],[0,.009]],c,b,12);for(let i=0;i<3;i++){const a=i*tau/3+.5;M.lathe(sin(a)*.047,.014,cos(a)*.047,[[.006,0],[.0042,.05],[.0070,.108],[.0042,.165],[.006,.216]],d,g,5)}M.lathe(0,.016,0,[[.028,0],[.036,.032],[.029,.076],[.0050,.104],[.029,.132],[.036,.178],[.028,.210]],0xcfe4ea,g9.verre,11);M.lathe(0,.018,0,[[.026,0],[.020,.030],[0,.048]],0xe8c078,g9.mat,9)})
  M.at(.300,1.446,z+.060,-.12,()=>{M.at(0,.128,0,0,()=>{M.box(0,0,.004,.250,.215,.006,0xf2e8d2,g9.mat,{skip:'b'});cadre13(M,0,0,.010,rect13(.250,.215),[[0,.004],{c:n},[0,0],{c:n},[.020,0],{c:n},[.020,.012],{c:d,l:g,o:orn9.corde},[.008,.022],{c:d,l:g},[0,.012]]);const A=[[.004,.004],[.052,.074],[.092,.080],[.098,.044],[.060,.006]],B=[[.004,-.002],[.058,-.004],[.074,-.040],[.050,-.072],[.022,-.050]];for(const s of [-1,1])for(const [P,q] of [[A,0],[B,1]])for(const [k,cc,h] of [[1,0x173a70,0],[.80,0x2f86e0,.0012],[.42,0x8fd0ff,.0020]]){const m=P.reduce((a,p)=>[a[0]+p[0]/5,a[1]+p[1]/5],[0,0]),Q=P.map(p=>[s*(m[0]+(p[0]-m[0])*k),m[1]+(p[1]-m[1])*k]);plein13(M,Q,0,cc,g9.velours,{pose:(x,y)=>[x,y,-.004-h-abs(x)*.16],N:[-s*.16,0,-1],mes:0})}M.ball(0,.004,-.008,.0055,.034,.0055,0x1a1418,g9.velours,6);for(const s of [-1,1])M.strand(courbe29([[0,.036,-.008],[s*.012,.062,-.012],[s*.028,.078,-.012]],2),()=>.0013,0x1a1418,g9.mat,3)},{rx:-.10});pave13(M,0,.008,.010,.150,.016,.060,n,b)})
  souris13(M,.105,.624,z-.115,-.35,{s:.95})},
})
for(const k of ['grande_biblio','curieux'])furnishings[k].make=mobilier13[k]
const rosier13=(M,x,y,z,r,c,{rx=0,ry=0,rz=0,tours=2}={})=>M.at(x,y,z,ry,()=>{const l=M.genreDe?g9.velours:0;M.lathe(0,0,0,[[r*.10,-r*.20],[r*.34,r*.10],[r*.26,r*.44],[r*.08,r*.52]],mixColor(c,0x5a0a1a,.25),l,6);for(let j=0;j<tours;j++)for(let i=0;i<5;i++){const a=(i+j*.5)*tau/5,q=j?1:.70,h=j?.30:.50,k=j?1.08:.88;nappe13(M,2,2,(u,v)=>{const b=a+(u-.5)*1.34,e=sin(PI*(.18+.82*v)*.55),R9=r*q*(.22+.78*e)*(1+.10*v*v);return [sin(b)*R9,r*(h*v*1.25-.16+(j?-.10*v*v:0)-.10*abs(u-.5)*v),-cos(b)*R9]},c,l,{vers:[0,1,0],dos:.0010,k:(u,v)=>k*(.66+.46*v)})}},{rx,rz})
Object.assign(mobilier13,{
 coiffeuse:M=>{const o=livery(),c=0xf2e8d4,c2=0xb9cfd2,n=0xe4d6ba,d=or13b,g=g9.metal,b=g9.bois,zf=x=>-.166-.078*cos(clamp(x/.50,-1,1)*PI/2)**2,F=(x0,x1,k,e=0)=>Array.from({length:k+1},(_,i)=>{const x=mix(x0,x1,i/k);return [x,zf(x)-e]}),C=[[.50,.225],[-.50,.225],...F(-.50,.50,14)]
  for(const s of [-1,1]){galbe13(M,s*.462,-.140,.600,c,{r:.038,a:atan2(s*.85,.62),genou:d,or:d,pli:1.15});galbe13(M,s*.462,.190,.600,c,{r:.036,a:atan2(s*.9,-.55),or:d,pli:.9})}
  moule13(M,C,[[-.045,.592],{c:n},[0,.592],{c:d,l:g,o:orn9.perles},[.004,.604],{c,l:b},[0,.610],{c},[0,.706],{c:n},[.008,.713],{c:d,l:g,o:orn9.oves},[.014,.728],{c,l:b},[.020,.733]],{doux:.70});fond13(M,decale13(C,-.045),.592,n,b,{ny:-1,k:.7,centre:[0,0]})
  plateau13(M,decale13(C,.030),.732,.026,c,{P:[[-.012,0],{c:n},[-.002,.004],{c,k:1.08},[0,.012],{c,k:1.12},[-.004,.021],{c,k:1.14},[-.012,.026]],ct:loupe13,dessous:false});{const Q=[...decale13(C,-.004),decale13(C,-.004)[0]];galon13(M,Q.map(p=>[p[0],.7583,p[1]]),.012,[0,1,0],d,g,{dz:.0008,ferme:true})}
  for(const [x0,x1] of [[-.455,-.170],[-.150,.150],[.170,.455]]){const L=F(x0,x1,5,.0020),N=L.map(([x],i)=>{const e=.01;return v13.un([(zf(x+e)-zf(x-e))/(2*e),0,-1])}),xm=(x0+x1)/2;nappe13(M,5,1,(u,v)=>{const x=mix(x0,x1,u);return [x,mix(.617,.700,v),zf(x)-.0016]},c2,b,{vers:[0,0,-1],mes:[.14,.042]});for(const y of [.617,.700])galon13(M,L.map(p=>[p[0],y,p[1]]).reverse(),.0095,N.slice().reverse(),d,g,{o:orn9.corde,dz:.0016});for(const i of [0,5])galon13(M,[[L[i][0],.614,L[i][1]],[L[i][0],.703,L[i][1]]],.0095,N[i],d,g,{dz:.0017});M.at(xm,.655,zf(xm)-.002,atan2(-(zf(xm+.01)-zf(xm-.01))/.02,1),()=>{coquille13(M,0,-.012,0,.026,{c:d,n:5,nv:2});M.ball(0,-.012,-.012,.0085,.0085,.0085,orvif13,g,6)})}
  coquille13(M,0,.590,zf(0)-.002,.066,{c:d,n:7,nv:3,rz:PI,bombe:.30});for(const s of [-1,1])acanthe13(M,s*.036,.585,zf(.05)-.004,.026,.200,{c:d,rz:s*1.66,nu:4,nv:6,lobes:3,courbe:v=>.026*v*v});M.at(0,.660,.2255,PI,()=>panneau13(M,0,0,0,.92,.085,{c,c2:c,b:.022,ch:.012,g:.006,chevilles:false}))
  const X=.225,Y=.290,ov=oval13(X,Y,26);M.at(0,1.150,.150,0,()=>{M.color(0xffffff);if(M.genreDe){M.mesure(X,Y);const Q=oval13(X+.006,Y+.006,26);for(let i=0;i<26;i++){const a=Q[i],q=Q[(i+1)%26];facette9(M,[[0,0,-.010],[a[0],a[1],-.010],[q[0],q[1],-.010]],[0,0,-1],[[0,0],a,q],g9.glace)}M.demi=0}else M.at(0,0,-.010,0,()=>fond13(M,ov,0,0xbfd4e4,0),{rx:-PI/2})
   cadre13(M,0,0,.014,ov,[[0,.002],{c},[0,0],{c},[.034,0],{c},[.040,.010],{c,k:1.08},[.040,.020],{c:d,l:g,o:orn9.perles},[.031,.034],{c,l:b},[.016,.030],{c:d,l:g,o:orn9.feuilles},[.002,.038],{c:d,l:g,k:.85},[-.003,.024]]);M.at(0,0,.012,0,()=>fond13(M,ov,0,n,g9.planche,{ny:-1}),{rx:-PI/2})
   coquille13(M,0,Y+.022,-.014,.062,{c:d,n:7,nv:3});for(const s of [-1,1]){acanthe13(M,s*.046,Y+.030,-.012,.023,.135,{c:d,rz:s*1.95,nu:4,nv:6,lobes:3,courbe:v=>.010*v});acanthe13(M,s*.030,-Y-.018,-.014,.018,.090,{c:d,rz:s*1.25,nu:4,nv:5,lobes:2})}M.ball(0,-Y-.030,-.016,.013,.013,.011,d,g,6)},{rx:.075})
  for(const s of [-1,1]){const P=courbe29([[s*.150,.768,.150],[s*.232,.778,.150],[s*.300,.850,.150],[s*.292,.960,.150],[s*.262,1.030,.150],[s*.276,1.108,.150],[s*.292,1.150,.146]],2);membre13(M,P,u=>.0155-.006*u,u=>.0145-.005*u,d,g,6,{S:[0,0,1]});volute13(M,s*.156,.786,.150,.021,{c:d,e:.0085,sens:s,a0:PI,tours:1.0,n:8,q:4});M.lathe(s*.268,1.150,.146,[[.006,0],[.011,.010],[.011,.020],[.016,.030],[.012,.040],[0,.046]],orvif13,g,7,{rz:-s*PI/2})}
  for(const [x,z,L,q,h] of [[-.415,.045,[[.020,0],[.034,.012],[.037,.038],[.022,.066],[.011,.076],[.011,.092]],0xe0508a,.092],[-.345,.130,[[.024,0],[.027,.010],[.022,.080],[.026,.098],[.010,.114],[.010,.128]],0x3f8fc8,.128],[-.300,.020,[[.026,0],[.030,.008],[.015,.034],[.010,.058],[.009,.066]],0xe0a03a,.066]]){M.lathe(x,.758,z,L,q,g9.verre,9);M.lathe(x,.758+h,z,[[.013,-.004],[.014,.004],[.007,.008],[.013,.020],[.009,.030],[0,.034]],orvif13,g,7)}
  M.at(.345,.758,.085,-.42,()=>{pave13(M,0,.030,0,.150,.060,.100,0x8a2436,g9.velours,{b:.005,skip:'u'});for(const y of [.006,.058])moule13(M,rect13(.152,.102),[[0,y-.004],{c:d,l:g},[.003,y],{c:d,l:g},[0,y+.004]]);M.box(0,.050,0,.138,.004,.088,0x4a1020,g9.velours,{skip:'b'});M.at(0,.062,.051,0,()=>{pave13(M,0,.045,.010,.150,.090,.020,0x8a2436,g9.velours,{b:.005});M.box(0,.045,-.001,.126,.068,.003,0xf0d8c0,g9.velours);for(const s of [-1,1])galon13(M,[[s*.071,.004,-.0012],[s*.071,.087,-.0012]],.007,[0,0,-1],d,g)},{rx:.42});for(const [x,z,r9,q] of [[-.030,.012,.013,0x3fae8a],[.022,-.010,.012,0xd8304a],[.044,.018,.010,0x4a6ae0]])M.ball(x,.058,z,r9,r9*.8,r9,q,g9.email,6)})
  {const P=courbe29([[.318,.818,.060],[.290,.822,.020],[.262,.776,-.030],[.300,.764,-.085],[.372,.764,-.110],[.420,.764,-.060],[.452,.764,-.118],[.452,.752,-.196],[.448,.690,-.206],[.436,.650,-.200]],4);for(const p of pas13(P,.0150))M.ball(p[0],p[1],p[2],.0074,.0074,.0074,0xfaf4ea,g9.email,4)}
  M.at(-.085,.764,-.135,.62,()=>{M.box(0,.004,0,.074,.016,.040,0xe8dcc0,g9.mat,{skip:'u'});nappe13(M,7,4,(u,v)=>{const a=u*2-1,q=v*2-1,e=sqrt(max(0,1-a*a*.96));return [a*.046,.012+.017*sqrt(max(0,1-(a*a+q*q)*.5))-.007,q*.027*e]},0xd8dde6,g);membre13(M,[[.040,.018,0],[.066,.013,0],[.110,.012,0],[.138,.014,0]],[.007,.0055,.0085,.004],[.005,.0045,.0055,.003],0xd8dde6,g,6,{S:[0,0,1],bouts:'b'})})
  M.lathe(.165,.758,.075,[[.022,0],[.026,.008],[.016,.052],[.019,.072],[.024,.078]],0xbfe0d8,g9.verre,9);M.strand([[.165,.766,.075],[.166,.840,.074],[.158,.905,.066]],()=>.0034,0x4f8a45,g9.feuille,4);rosier13(M,.156,.912,.063,.030,o.main,{rx:-.38});for(const [y,a] of [[.850,1.1],[.872,-1.2]])foliole9(M,.163,y,.072,a,.040,.013,0x5a9a4a)
  souris13(M,.030,.7585,-.010,2.62,{queue:-1});M.at(.030,.7585,-.010,2.62,()=>{M.ball(0,.034,-.050,.0085,.0085,.0085,0xfaf4ea,g9.email,6);for(const s of [-1,1])M.lathe(s*.0035,.100,-.006,[[.0025,0],[.0100,.014],[.0070,.018],[0,.015]],0xe0508a,g9.velours,5,{rz:-s*PI/2});M.ball(0,.100,-.007,.0044,.0044,.0044,0xc03a70,g9.velours,5)})},
})
furnishings.coiffeuse.make=mobilier13.coiffeuse
const tiroir13=(M,x,y,z,w,h,{c=loupe13,filet=ebene13,etoile=true,anneau=true,profond=0,cote=null}={})=>{const b=g9.bois,g=g9.metal,X=w/2,Y=h/2,e=min(.010,h*.09);if(profond)M.box(x,y,z+profond/2+.001,w,h,profond,cote??chene13,b,{skip:'fb'});face13(M,[[x-X,y-Y,z],[x+X,y-Y,z],[x+X,y+Y,z],[x-X,y+Y,z]],[0,0,-1],[[-X,-Y],[X,-Y],[X,Y],[-X,Y]],c,b,{mes:[X,Y]});for(const s of [-1,1]){galon13(M,[[x-X,y+s*(Y-e*.6),z],[x+X,y+s*(Y-e*.6),z]],e,[0,0,-1],filet,b,{dz:.0011});galon13(M,[[x+s*(X-e*.6),y-Y,z],[x+s*(X-e*.6),y+Y,z]],e,[0,0,-1],filet,b,{dz:.0013})}
 if(etoile)for(const s of w>h*2.4?[-1,1]:[0])incruste13(M,etoile13(h*.30,poirier13,filet,{n:8,r2:.40,x:x+s*w*.31,y}),(a,q)=>[a,q,z-.0011],[0,0,-1]);if(anneau){M.lathe(x,y+h*.10,z,[[.013,0],[.012,.004],[.005,.009],[.006,.014],[0,.017]],orvif13,g,7,{rx:-PI/2});const L=Array.from({length:9},(_,i)=>{const a=-2.2+i*.55;return [x+sin(a)*.019,y+h*.10-.017-cos(a)*.017+.004,z-.0125]});membre13(M,L,()=>.0030,()=>.0030,or13b,g,4,{S:[0,0,1]})}else M.lathe(x,y,z,[[.006,0],[.006,.006],[.0105,.014],[0,.021]],orvif13,g,6,{rx:-PI/2})}
const plume13=(M,P,w,c,{c2=null}={})=>{const L=courbe29(P,3),n=L.length-1,T9=ligne13(L);nappe13(M,2,n,(u,v)=>{const p=T9(v),q=T9(min(1,v+.03)),r=T9(max(0,v-.03)),d=v13.un(v13.moins(q,r)),s=v13.un(v13.croix(d,[.35,.1,-1])),e=v<.20?.0016:.0016+w*sin(PI*min(1,(v-.20)/.80)**.72)**.8*(1-.16*(v*9%1)),a=u*2-1;return v13.plus(v13.plus(p,s,a*e*(a>0?1:.62)),v13.croix(s,d),-abs(a)*e*.28)},c,M.genreDe?g9.etoffe:0,{vers:[0,.2,-1],dos:.0010,cdos:c2??mixColor(c,0x8a7a68,.16),k:(u,v)=>(u===.5?.80:1.05)*(.92+.12*sin(v*70))});M.strand(L.slice(0,n-1),u=>.0026*(1-.7*u),0xf6ecd4,M.genreDe?g9.corne:0,4)}
Object.assign(mobilier13,{
 secretaire:M=>{const o=livery(),n=noyer13,c=chene13,d=or13b,g=g9.metal,b=g9.bois
  for(const s of [-1,1])for(const q of [-1,1]){const x=s*.492,z=q*.248;M.lathe(x,0,z,[[.018,0],[.035,.014],[.036,.036],[.022,.054],[.026,.072]],n,b,9);pave13(M,x,.108,z,.062,.076,.062,n,b,{b:.006});M.lathe(x,.146,z,[[.029,0],[.030,.012],[.018,.026],[.036,.080],[.035,.130],[.018,.250],[.017,.300],[.031,.330],[.031,.350],[.019,.372],[.034,.416],[.034,.440]],n,b,9);M.lathe(x,.146,z,[[.0325,.326],[.0355,.340],[.0325,.354]],d,g,9)}
  for(const s of [-1,1])pave13(M,s*.492,.108,0,.030,.040,.44,n,b,{b:.006,skip:'fb'});decoupe13(M,[[-.480,.088],[-.30,.088],[-.21,.098],[-.10,.090],[0,.082],[.10,.090],[.21,.098],[.30,.088],[.480,.088],[.480,.126],[.24,.130],[.09,.150],[0,.156],[-.09,.150],[-.24,.130],[-.480,.126]],.028,n,{b:.005});M.lathe(0,.154,.014,[[.022,0],[.026,.008],[.012,.020],[.028,.046],[.030,.062],[.014,.088],[.018,.098],[0,.122]],d,g,9)
  {const C=rect13(1.050,.560,.010,1);moule13(M,C,[[-.030,.586],{c:n},[0,.586],{c:d,l:g,o:orn9.perles},[.005,.598],{c:n,l:b},[0,.605],{c:n},[0,.730],{c:n,k:1.05},[.010,.745]]);fond13(M,decale13(C,-.03),.586,n,b,{ny:-1,k:.7});for(const x of [-.245,.245])tiroir13(M,x,.667,-.2815,.455,.108);M.lathe(0,.667,-.281,[[.017,0],[.013,.006],[.004,.007]],d,g,9,{rx:-PI/2,sz:1.5});for(const s of [-1,1])M.at(s*.5265,.667,0,-s*PI/2,()=>panneau13(M,0,0,0,.42,.112,{c:n,c2:c,b:.022,ch:.014,g:.006,chevilles:false}));M.at(0,.667,.2815,PI,()=>panneau13(M,0,0,0,.92,.112,{c:n,c2:c,b:.022,ch:.014,g:.006}))}
  plateau13(M,rect13(1.140,.655,.028,2),.745,.028,c,{P:[[-.012,0],{c:n},[-.003,.004],{c:n,k:1.05},[0,.012],{c:n,k:1.12},[-.004,.022],{c:n,k:1.16},[-.013,.028]],ct:c,dessous:false});M.at(0,.7736,-.128,0,()=>{const C=rect13(.88,.345,.020,2);fond13(M,C,0,0x2c5f4a,g9.cuir);galon13(M,[...decale13(C,-.004),decale13(C,-.004)[0]].map(p=>[p[0],0,p[1]]),.012,[0,1,0],d,g,{o:orn9.corde,dz:.0008,ferme:true});galon13(M,[...decale13(C,-.030),decale13(C,-.030)[0]].map(p=>[p[0],0,p[1]]),.0045,[0,1,0],d,g,{dz:.0007,ferme:true});for(const s of [-1,1])for(const q of [-1,1])incruste13(M,etoile13(.017,d,vieilor13,{n:6,r2:.40,x:s*.385,y:q*.118,l:g}),(a,e)=>[a,.0009,e],[0,1,0])})
  const W=1.030,L9=W/6,z0=.050,z1=.305,y0=.773,y1=1.003,xc=i=>-W/2+L9*(i+.5);for(const s of [-1,1])pave13(M,s*(W/2+.010),(y0+y1)/2,(z0+z1)/2,.022,y1-y0,z1-z0,n,b,{b:.003,skip:'ut'});M.box(0,(y0+y1)/2,z1-.006,W,y1-y0,.012,n,g9.planche);for(let i=1;i<6;i++)M.box(-W/2+i*L9,(y0+y1)/2,(z0+z1)/2,.011,y1-y0,z1-z0-.016,c,b,{skip:'utb'})
  {const A=[[W/2+.018,y1],[-W/2-.018,y1],[-W/2-.018,y0+.150]];for(let i=0;i<6;i++){const x=xc(i),e=L9/2-.009;for(let k=0;k<=6;k++){const a=PI*(1-k/6);A.push([x+cos(a)*e,.945+.038*sin(a)**.8])}}A.push([W/2+.018,y0+.150]);M.at(0,0,z0-.006,0,()=>decoupe13(M,A,.012,n,{b:.003,dos:false}))}
  M.at(0,0,(z0+z1)/2,0,()=>plateau13(M,rect13(1.090,.300,.012,1),y1,.022,c,{P:[[-.010,0],{c:n},[-.002,.004],{c:n,k:1.08},[0,.012],{c:n,k:1.14},[-.010,.022]],ct:c}));for(let i=0;i<9;i++){const x=-.500+i*.125;M.lathe(x,1.025,.300,[[.0085,0],[.0045,.010],[.0095,.026],[.0045,.042],[.0070,.050]],d,g,5)}for(const s of [-1,1])for(const z of [.110,.205])M.lathe(s*.520,1.025,z,[[.0085,0],[.0045,.010],[.0095,.026],[.0045,.042],[.0070,.050]],d,g,5);M.strand([[-.520,1.078,.095],[-.520,1.078,.300],[.520,1.078,.300],[.520,1.078,.095]],()=>.0060,d,g,5);for(const s of [-1,1])M.ball(s*.520,1.078,.090,.0110,.0110,.0110,orvif13,g,6)
  for(const i of [0,5])for(const j of [0,1])tiroir13(M,xc(i),y0+.045+j*.088,z0+.012-(i===5&&j===0?.030:0),L9-.014,.084,{etoile:false,anneau:false,profond:i===5&&j===0?.06:0});for(let k=0;k<5;k++)M.at(xc(1)-.050+k*.024,y0+.062,.160,0,()=>M.box(0,0,0,.0045,.115+.018*(k%2),.150,[0xf8f0dc,0xecdcb4,0xf4e6c8,0xdccba0,0xf8f0dc][k],g9.mat,{skip:'ub'}),{rz:.05*(k-2)});M.at(xc(2),y0+.030,.135,.10,()=>{for(let k=0;k<4;k++)M.box(.002*(k%2),-.021+k*.0135,0,.112,.0115,.150,[0xf4e6c8,0xf8f0dc,0xe6d4aa,0xf8f0dc][k],g9.mat,{ry:.03*(k%2)});for(const s of [0,1])M.box(0,-.0005,0,s?.115:.013,.057,s?.013:.153,0xc0304a,g9.etoffe);for(const s of [-1,1])nappe13(M,3,1,(u,v)=>[s*(.004+.030*u),.030+.016*sin(PI*u),(v-.5)*.013-.010*u],0xc0304a,g9.etoffe,{dos:.001})})
  for(const [a,e] of [[-.030,.021],[.026,.021],[0,.060]])M.at(xc(4)+a,y0+e,.150,0,()=>{M.lathe(0,0,0,[[.008,-.092],[.0200,-.093],[.0200,.080]],0xf4e8c8,g9.mat,8,{rx:PI/2});M.lathe(0,0,-.040,[[.0208,-.005],[.0208,.005]],a?0x1f4f8a:0xb01f2e,g9.etoffe,8,{rx:PI/2})});souris13(M,xc(3),y0+.001,.098,.10,{s:1.1});M.at(xc(3),y0+.036,.048,.10,()=>{M.box(0,0,0,.054,.040,.0016,0xfaf2de,g9.mat);for(let i=0;i<4;i++)M.box(0,.012-i*.008,-.0012,.040-.010*(i%2),.0013,.0005,0x3a3a5a,g9.mat,{skip:'b'})},{rx:.42})
  M.box(.552,.812,.170,.050,.056,.130,loupe13,b,{skip:'l'});M.box(.5495,.8405,.170,.042,.0015,.114,0x3a2418,g9.mat,{skip:'u'});M.lathe(.577,.812,.170,[[.007,0],[.009,.005],[0,.010]],orvif13,g,6,{rz:-PI/2});M.at(.549,.844,.172,.5,()=>{const L=Array.from({length:9},(_,i)=>[sin(i*PI/4)*.0125,0,-.028-cos(i*PI/4)*.0125]);membre13(M,L,()=>.0028,()=>.0028,orvif13,g,4,{S:[0,1,0]});M.cyl(0,0,.008,.0028,.0028,.046,orvif13,g,5,{rx:PI/2});for(const z of [.018,.027])M.box(.007,0,z,.012,.0045,.0055,orvif13,g)})
  M.at(.030,.7755,-.140,.14,()=>{nappe13(M,4,5,(u,v)=>[(u-.5)*.215,.0010+.016*max(0,(u-.72)/.28)**2*max(0,(.4-v)/.4)+.0012*sin(u*7),(v-.5)*.285],0xfaf2de,g9.mat,{dos:.0008});for(let i=0;i<8;i++){const w=[.13,.165,.150,.168,.140,.160,.095,0][i];if(w)M.box(-.082+w/2,.0034,.112-i*.0265,w,.0006,.0038,0x2f3a5a,g9.mat,{skip:'u'})}M.box(-.060,.0034,.128,.05,.0006,.0050,0xa02030,g9.mat,{skip:'u'});plein13(M,Array.from({length:12},(_,i)=>{const h=i*tau/12,s=sin(h)**3,k=(13*cos(h)-5*cos(2*h)-2*cos(3*h)-cos(4*h))/16;return [.052-s*.0125,-.104+k*.0125]}),.0036,0xd0304a,g9.mat,{mes:0})})
  M.at(-.285,.7755,-.165,-.34,()=>{M.box(0,.004,0,.165,.008,.105,0xf4e6c8,g9.mat,{soft:.1});face13(M,[[-.082,.0084,.052],[.082,.0084,.052],[0,.0092,-.010]],[0,1,0],[[-.08,.05],[.08,.05],[0,-.01]],0xe8d6ac,g9.mat);M.lathe(0,.0088,-.006,[[.0195,0],[.0170,.005],[.0130,.0045],[0,.0030]],0xb01f2e,g9.email,11);incruste13(M,etoile13(.0095,0xd84a56,0x8a1420,{n:5,r2:.45,y:-.006,l:g9.email}),(a,e)=>[a,.0128,e],[0,1,0])})
  M.at(.300,.7755,-.060,0,()=>{M.lathe(0,0,0,[[.032,0],[.038,.006],[.040,.026],[.026,.044],[.018,.050]],0x34508a,g9.verre,8);M.lathe(0,.048,0,[[.0195,0],[.0205,.008],[.0150,.012],[.0120,.004]],d,g,9);plume13(M,[[.002,.020,0],[.018,.080,.004],[.046,.150,.010],[.066,.225,.018],[.062,.290,.030]],.024,0xfaf4ea)});M.lathe(.395,.7755,-.165,[[.0185,0],[.0195,.008],[.0100,.014],[.0080,.022]],d,g,9);M.lathe(.395,.7985,-.165,[[.0085,0],[.0140,.018],[.0150,.032],[.0100,.046],[0,.052]],n,b,9);M.cyl(.355,.7835,-.225,.0075,.0075,.085,0xc02434,g9.email,6,{ry:.5,rz:PI/2});M.ball(.318,.7835,-.246,.0085,.0060,.0085,0x8a1420,g9.email,5)
  M.at(-.420,1.025,.170,0,()=>{M.lathe(0,0,0,[[.044,0],[.052,.007],[.049,.012],[.026,.008],[.014,.014],[.011,.034],[.020,.046],[.017,.052]],d,g,12);membre13(M,Array.from({length:8},(_,i)=>{const a=-.5+i*.62;return [.062-cos(a)*.018,.018+sin(a)*.014,0]}),()=>.0035,()=>.0050,d,g,4,{S:[0,0,1]});cierge13(M,0,.050,0,.090,.0125)});let x9=.180;for(const [e,h,q,p] of [[.040,.160,0x7a2420,0],[.034,.182,0x1f3f6c,0],[.046,.150,0x2f5a40,0],[.032,.170,0x8a5a24,.17]]){tome13(M,x9+(p?.024:0),1.025,.185,e*.96,h,.130,q,{rz:p,flancs:'lr',etiquette:p?null:0x2a1a14});x9+=e+(p?.03:.001)}},
})
furnishings.secretaire.make=mobilier13.secretaire
Object.assign(mobilier13,{
 panier_chat:M=>{const o=livery(),b=g9.bois,p=0xcf9a52,A=.318,B=.255,ouvre=u=>{const a=abs(angleDiff(u*tau,0));return ease(clamp((1.02-a)/.62))},H=u=>.212-.100*ouvre(u),S9=30,R9=7,mur=(u,v,e=0,rel=1)=>{const a=u*tau,f9=.860+.140*sin(v*PI/2)**.8+e,w=.024*rel*cos(u*S9*PI)*cos(v*R9*PI)*min(1,v*7,(1-v)*9);return [sin(a)*A*(f9+w),.012+v*(H(u)-.012),-cos(a)*B*(f9+w)]}
  nappe13(M,60,14,(u,v)=>mur(u,v),p,b,{centre:[0,.10,0],boucle:true,e:.004,k:(u,v)=>.60+.52*(.5+.5*cos(u*S9*PI)*cos(v*R9*PI))*(.85+.15*v),uv:(u,v)=>[u*1.8,v*.2]});nappe13(M,30,2,(u,v)=>mur(u,mix(.35,1,v),-.075,0),0xb07f3e,b,{centre:[0,.10,0],boucle:true,dedans:true,k:(u,v)=>.45+.35*v})
  M.lathe(0,.004,0,[[.262,.004],[.276,0],[.283,.010],[.274,.020]],0xb98440,b,30,{sz:B/A});M.lathe(0,0,0,[[0,.003],[.265,.003]],0x8a6a3a,b,16,{sz:B/A})
  for(const f of [0,PI]){const P=Array.from({length:81},(_,i)=>{const u=i/80,h=i*tau/5.7143+f,q=mur(u,1,0,0),s=sin(u*tau),k=-cos(u*tau);return [q[0]+s*cos(h)*.0100,q[1]+.004+sin(h)*.0100,q[2]+k*cos(h)*.0100]});membre13(M,P,()=>.0125,()=>.0125,f?0xdcae66:0xb98440,b,4,{S:[0,1,0],k:(u,h)=>.80+.28*sin(h)})}
  for(const s of [-1,1]){const P=courbe29([[s*.318,.196,-.055],[s*.345,.250,-.042],[s*.352,.268,0],[s*.345,.250,.042],[s*.318,.196,.055]],3);membre13(M,P,()=>.0105,()=>.0105,0xc48e48,b,6,{S:[0,0,1],k:u=>.86+.22*abs(sin(u*40))});for(const z of [-.055,.055])M.lathe(s*.330,.205,z,[[.0145,0],[.0165,.010],[.0145,.022]],0x8a5a2a,b,7)}
  nappe13(M,24,6,(u,v)=>{const a=u*tau,r=v*.925,q=1-v**5;return [sin(a)*A*r*.90,.060+.052*q**.5-.018*Math.exp(-v*v*3.2)+.0035*sin(a*8)*v*v,-cos(a)*B*r*.90]},o.main,g9.velours,{boucle:true,vers:[0,1,0],e:.004,k:(u,v)=>.72+.34*(1-v**4)-.10*Math.exp(-v*v*5)});{const T9=Array.from({length:29},(_,i)=>{const a=i*tau/28;return [sin(a)*A*.815,.092,-cos(a)*B*.815]});membre13(M,T9,()=>.0070,()=>.0070,o.hem,g9.etoffe,4,{S:[0,1,0]})}
  {const a0=.375*tau,pl=mixColor(o.hem,0xf6ead0,.50),D=[[.60,.106],[.79,.114],[.850,.150],[.872,.205],[.930,.244],[1.010,.248],[1.085,.222],[1.092,.130],[1.075,.040]],L=ligne13(D.map(q=>[q[0]*.29,q[1]])),at=(u,w,e=0)=>{const [r,y]=L(w),a=a0+(u-.5)*(.95+.10*w)+.02*sin(w*6),pli=.010*sin(u*17+w*1.6)*(.3+w),f9=r/.29+(w>.45?abs(pli)*1.6+.012:0)+e;return [sin(a)*A*f9,y+(w<.45?abs(pli)*.7+.004:w<.62?.006+abs(pli)*.4:0)+(w>.40&&w<.62?e*.3:0),-cos(a)*B*f9]};nappe13(M,12,14,(u,w)=>at(u,w),pl,g9.etoffe,{vers:[.45,.75,.45],k:(u,w)=>.82+.24*sin(u*17+w*1.6)});for(const [w0,cc,l9] of [[.94,o.main,.020],[.87,o.two,.010],[.10,o.main,.016]])galon13(M,Array.from({length:11},(_,i)=>at(i/10,w0,w0>.5?.010:0)).map(q=>w0>.5?q:[q[0],q[1]+.003,q[2]]),l9,w0>.5?[sin(a0),0,-cos(a0)]:[0,1,0],cc,g9.etoffe,{dz:.0015});const E=Array.from({length:7},(_,i)=>at(i/6,1,.004));frange13(M,E,.030,{c:pl,c2:o.main,tete:0,pas:.015,N:[sin(a0),0,-cos(a0)]})}
  {const X=-.150,Y=.140,Z=-.120,r=.047,c=0xd0425c;M.ball(X,Y,Z,r,r,r,c,g9.etoffe,10);for(let i=0;i<7;i++){const h=i*.9,P=Array.from({length:12},(_,j)=>{const a=j*tau/11,x=cos(a),y=sin(a)*cos(h),z=sin(a)*sin(h),q=.18*(i%3-1),L=1/hypot(x,y,z+q);return [X+x*L*r*1.03,Y+y*L*r*1.03,Z+(z+q)*L*r*1.03]});membre13(M,P,()=>.0036,()=>.0036,i%2?0xe8708a:0xb83450,g9.etoffe,3,{S:[.3,1,.2]})}M.strand(courbe29([[X-.02,Y-.040,Z-.02],[-.120,.112,-.200],[-.105,.130,-.238],[-.100,.080,-.274],[-.080,.006,-.290],[.010,.005,-.310],[.080,.005,-.290],[.110,.005,-.315]],2),()=>.0032,0xd0425c,g9.etoffe,4)}
  M.at(.205,.012,-.285,.75,()=>{decoupe13(M,[[-.058,0],[-.030,-.024],[.006,-.027],[.034,-.012],[.060,-.030],[.052,0],[.060,.030],[.034,.012],[.006,.027],[-.030,.024]],.014,0x3f8fc8,{l:g9.etoffe,b:.004});M.ball(-.036,.006,-.0005,.0045,.0045,.002,0xffffff,g9.email,5);M.strand([[-.012,-.018,-.001],[-.006,0,-.001],[-.012,.018,-.001]],()=>.0016,0xf4ecd8,g9.etoffe,3)},{rx:PI/2-.02});
  {const a=.375*tau;souris13(M,sin(a)*A*.985,.2565,-cos(a)*B*.985,-.78,{s:1.0})}},
})
furnishings.panier_chat.make=mobilier13.panier_chat
{const piece13=(g,x,y,z,fn)=>{const h=group(g,x,y,z),M=metier9();fn(M);return [h,M.build(h,{cast:false})]}
 vivants29.chaton=g=>{if(!purse.owned.compagnon?.includes('chat')||purse.worn.compagnon==='chat')return ()=>{};const c=0x2b2730,c2=0xe0d6c6,Y=.092,hx=-.040,hy=.078,hz=-.108,l=g9.velours,[B,m]=piece13(g,.020,Y,.010,M=>{sculpte13(M,'chat',0,0,0,{s:1.08,c,l,patine:.7,teinte:(x,y,z,k)=>y>.118&&abs(abs(x-hx)-.045)<.012&&z<-.100?0xc98a92:z<-.166&&y>.054&&y<.064?0xd88a92:z<-.150&&abs(x-hx)<.034&&y>.040&&y<.068?c2:z<-.142&&y<.042?c2:hypot(x-.130,y-.036,z+.090)<.034?c2:c});M.at(0,0,0,0,()=>{for(const s of [-1,1]){M.strand([[hx+s*.0135,hy+.0045,hz-.0580],[hx+s*.028,hy-.0040,hz-.0572],[hx+s*.0425,hy+.0045,hz-.0478]],()=>.0015,0xe8dccc,g9.mat,4);for(let i=0;i<3;i++)M.strand([[hx+s*.020,hy-.018+.004*i,hz-.060],[hx+s*.068,hy-.026+.013*i,hz-.064]],()=>.0008,0xf0e8dc,g9.mat,3)}},{s:1.08})})
  const [oeil]=piece13(B,(hx+.0282)*1.08,hy*1.08,(hz-.0560)*1.08,M=>{M.ball(0,0,0,.0135,.0100,.0050,0xd9c840,g9.email,9);M.ball(-.001,0,-.0040,.0030,.0085,.0020,0x141010,g9.email,6);M.ball(.0025,.0035,-.0055,.0018,.0018,.0010,0xffffff,g9.email,4)});oeil.visible=false
  const A=m.geometry.attributes.position,N=m.geometry.attributes.normal,P=A.array.slice(),n=A.count,W=new Float32Array(n),O=new Float32Array(n);for(let i=0;i<n;i++){const [x,y,z]=[P[i*3]/1.08,P[i*3+1]/1.08,P[i*3+2]/1.08];W[i]=clamp(y/.09)*Math.exp(-((x-.055)**2+(z-.035)**2)/.011)*.0058;O[i]=x-hx>.018&&z<-.080&&z>-.128?clamp((y-.108)/.05):0}
  let mouche=4,ron=-9,vu=false,pair=0;return (r,d,q)=>{const loin=r?hypot(here.x-r.x-q.x,here.z-r.z-q.z):0;if(r&&(loin>7||(pair^=1)&&loin>1.6))return;const s=sin(t*1.45),e=t-mouche;if(r&&e>.9)mouche=t+5+6*abs(sin(t*1.7));const f=e>0&&e<.55?sin(e/.55*PI*4)*.5*(1-e/.55):0,X=(hx+.045)*1.08,Y9=.112*1.08;for(let i=0;i<n;i++){const k=i*3,w=W[i]*(s+.35*sin(t*1.45*2+.6)),h=O[i]*f;A.array[k]=P[k]+N.array[k]*w+h*(P[k+1]-Y9);A.array[k+1]=P[k+1]+N.array[k+1]*w*1.3-h*.25*abs(P[k+1]-Y9);A.array[k+2]=P[k+2]+N.array[k+2]*w+abs(h)*.5*(P[k+1]-Y9)}A.needsUpdate=true
   if(!r)return;const p=loin<1.5&&pastime?.kind!=='nid';if(p&&!vu&&t-ron>8){ron=t;foley(95,80,1.1,.022);later(()=>foley(88,76,1.0,.016),1250)}vu=p;const u=t-ron,o9=u<2.6?ease(clamp(u/.5))*(1-ease(clamp((u-2)/.5))):0;oeil.visible=o9>.04;oeil.scale.y=max(.05,o9*.82)}}}
//@@ mobilierfeste.js
'use strict'
Object.assign(mobilier13,{
 festin:M=>{const o=livery(),y=.800,n=noyer13,c=chene13,d=or13b,g=g9.metal,b=g9.bois,e=g9.email,m=g9.mat,ar=0xd8dde6,X=1.045,Z=.480
  const L9=[[.300,0],[.318,.022],[.296,.050],[.215,.066],[.142,.104],[.124,.168],[.165,.250],[.206,.340],[.192,.432],[.132,.505],[.122,.560],[.196,.632],[.262,.690],[.262,.748]],lyre=[...L9,...L9.slice().reverse().map(p=>[-p[0],p[1]])];for(const s of [-1,1])M.at(s*.730-.035,0,0,PI/2,()=>{decoupe13(M,lyre,.070,n,{b:.009});for(const [z,N,f] of [[-.0008,-1,1],[.0708,1,-1]])incruste13(M,etoile13(.078,poirier13,ebene13,{n:8,r2:.42,y:.340}),(a,q)=>[a*f,q,z],[0,0,N])});pave13(M,0,.190,0,1.74,.074,.044,c,b,{b:.007});for(const s of [-1,1])pave13(M,s*.806,.205,0,.026,.150,.030,poirier13,b,{b:.005,rz:s*.07});M.box(0,.768,0,2*X-.09,.044,2*Z-.09,n,b)
  const C=rect13(2*X,2*Z,.050,3),T9=[...C,C[0]].map(p=>[p[0],0,p[1]]),fil=ligne13(T9),coin=(x,z)=>Math.exp(-(((X-abs(x))**2+(Z-abs(z))**2)/.0085)),bord=(u,v)=>{const [x,,z]=fil(u),a=fil((u+.004)%1),q=fil((u+.996)%1),l=hypot(a[0]-q[0],a[2]-q[2])||1,nx=(a[2]-q[2])/l,nz=-(a[0]-q[0])/l,k=coin(x,z),pli=(sin(u*tau*30)+.35*sin(u*tau*11+1.3))*(1-k),H=.240+.076*k+.005*sin(u*tau*30+.8),w=v**.62*(.024+.0185*pli*(.45+.55*v)+.030*k);return [x+nx*w,y-H*v,z+nz*w]},teinte=(u,v)=>.83+.27*sin(u*tau*30)*min(1,v*2.2)*(.6+.4*v)+.10*(1-v);fond13(M,C,y,0xf6f0e2,g9.etoffe)
  for(const [v0,v1,nv,cc] of [[0,.70,2,0xf6f0e2],[.70,.90,1,o.main],[.90,1,1,o.hem]])nappe13(M,120,nv,(u,v)=>bord(u,mix(v0,v1,v)),cc,g9.etoffe,{centre:[0,.5,0],boucle:true,e:.0015,k:(u,v)=>teinte(u,mix(v0,v1,v)),uv:(u,v)=>[u*6.0,-mix(v0,v1,v)*.25]});nappe13(M,45,1,(u,v)=>{const p=bord(u,v);return [p[0]*.994,p[1],p[2]*.992]},0xc9bfa8,g9.etoffe,{centre:[0,.5,0],boucle:true,dedans:true,k:()=>.62})
  {const P=ligne13([[-1.128,.610],[-1.112,.700],[-1.080,.792],[-1.030,.8045],[0,.8045],[1.030,.8045],[1.080,.792],[1.112,.700],[1.128,.610]]),W=.155;nappe13(M,22,2,(u,v)=>{const [x,q]=P(u);return [x,q,(v-.5)*2*W]},o.main,g9.velours,{vers:[0,1,0],k:(u,v)=>.88+.14*(1-abs(v-.5)*2)});for(const s of [-1,1])galon13(M,Array.from({length:23},(_,i)=>{const [x,q]=P(i/22);return [x,q,s*(W-.012)]}),.018,Array.from({length:23},(_,i)=>{const a=P(min(1,i/22+.01)),q=P(max(0,i/22-.01)),l=hypot(a[0]-q[0],a[1]-q[1])||1;return [-(a[1]-q[1])/l,(a[0]-q[0])/l,0]}),o.hem,g9.etoffe,{o:orn9.losanges,dz:.0022});for(const s of [-1,1]){frange13(M,[[s*1.129,.612,-W],[s*1.129,.612,W]],.052,{c:o.hem,pas:.021,N:[s,0,0],dos:false,tete:.012})}}
  M.lathe(0,y+.006,0,[[.15,0],[.205,.010],[.262,.024],[.254,.030],[.195,.016],[0,.012]],ar,g,24,{sx:1.22,sz:.80});M.at(.010,y+.012,0,PI/2,()=>sculpte13(M,'roti',0,0,0,{s:1.16,c:0xb8642a,l:e,patine:.9,teinte:(x,q,z,k)=>q>.135?0x8f4318:q>.09?0xa9551f:q<.045||k<.45?0xd08a3c:0xbd6a28}));for(let i=0;i<9;i++){const a=i*tau/9+.2,r9=.0220+.003*(i%3);M.ball(sin(a)*.255,y+.044,cos(a)*.150,r9,r9*.95,r9,[0xd83a2c,0xa8c04a,0xe89a3a][i%3],e,5)}for(let i=0;i<10;i++){const a=i*tau/10+.05,q=1.08+.12*(i%2);foliole9(M,sin(a)*.205*q,y+.034,cos(a)*.125*q,atan2(sin(a),.35),.055,.017,i%2?0x5f9a45:0x7fb552)}
  for(const s of [-1,1]){const x=s*.505;M.lathe(x,y+.006,0,[[.066,0],[.072,.008],[.056,.016],[.022,.026],[.016,.052],[.028,.076],[.014,.100],[.012,.170],[.022,.186],[.012,.206],[.012,.232]],d,g,9);for(const q of [-1,1]){membre13(M,courbe29([[x+q*.010,y+.150,0],[x+q*.045,y+.112,0],[x+q*.090,y+.140,0],[x+q*.098,y+.196,0]],2),()=>.0072,()=>.0066,d,g,5,{S:[0,0,1]});M.lathe(x+q*.098,y+.190,0,[[.008,0],[.027,.014],[.024,.018],[.012,.014],[.012,.030]],d,g,8);cierge13(M,x+q*.098,y+.212,0,.100,.0118)}M.lathe(x,y+.236,0,[[.008,0],[.029,.014],[.026,.018],[.012,.014],[.012,.030]],d,g,8);cierge13(M,x,y+.258,0,.112,.0118)}
  M.lathe(.830,y+.006,-.015,[[.062,0],[.056,.010],[.022,.024],[.020,.052],[.090,.082],[.134,.118],[.128,.123],[.050,.080]],d,g,16);for(const [a,q,h,r9,cc] of [[-.050,.030,.146,.046,0xc8283a],[.050,.045,.144,.044,0xe8902e],[.006,-.050,.146,.045,0xd8483a],[-.012,.016,.196,.043,0xe8a236],[.070,-.026,.140,.040,0x9ac04a]]){M.ball(.830+a,y+h,-.015+q,r9,r9*.94,r9,cc,e,8);M.strand([[.830+a,y+h+r9*.86,-.015+q],[.834+a,y+h+r9*1.25,-.012+q]],()=>.0024,0x5a3a1c,b,3)}for(let i=0;i<12;i++){const j=floor(i/3),a=i*2.1+j;M.ball(.735-.007*j+.020*cos(a)*(1-j*.11),y+.140-.0235*j,-.070-.006*j+.018*sin(a)*(1-j*.11),.0150,.0162,.0150,i%4?0x5a2a6e:0x7a4290,e,5)}foliole9(M,.750,y+.155,-.085,-1.0,.070,.028,0x6fae4a)
  M.lathe(-.845,y+.006,.050,[[.046,0],[.054,.010],[.050,.018],[.074,.062],[.076,.098],[.054,.142],[.036,.172],[.036,.192],[.047,.222],[.041,.222],[.030,.186]],0x3f6f9a,e,14);for(const [r9,h] of [[.0772,.080],[.0372,.182]])M.lathe(-.845,y+.006,.050,[[r9,h-.006],[r9+.0014,h],[r9,h+.006]],0xf0ead8,e,14);membre13(M,courbe29([[-.884,y+.198,.050],[-.938,y+.202,.050],[-.956,y+.140,.050],[-.930,y+.082,.050],[-.914,y+.070,.050]],2),()=>.0092,()=>.0075,0x3f6f9a,e,6,{S:[0,0,1]});M.lathe(-.795,y+.218,.050,[[.014,0],[.018,.010],[.014,.013]],0x3f6f9a,e,7,{rz:-.5})
  M.at(-.330,y+.006,.262,.35,()=>{const a0=.62,arc=tau-.95;M.lathe(0,0,0,[[.078,0],[.108,.012],[.112,.018],[.098,.020],[.094,.034],[.100,.044]],0xd9d2c0,e,18);M.lathe(0,.034,0,[[.098,0],[.102,.010],[.090,.022],[0,.030]],0xd99a48,m,16,{arc,from:a0});M.lathe(0,.030,0,[[.090,0],[0,.001]],0x9a2438,e,14);for(const h of [a0,a0+arc])face13(M,[[0,.036,0],[sin(h)*.094,.036,-cos(h)*.094],[sin(h)*.090,.055,-cos(h)*.090],[0,.063,0]],[h===a0?-cos(h):cos(h),0,h===a0?-sin(h):sin(h)],[[0,0],[.09,0],[.09,.02],[0,.03]],0xb0303c,e);for(let i=0;i<5;i++)for(const s of [-1,1]){const q=(i-2)*.034,w=sqrt(max(0,.090**2-q*q)),D=[cos(s*PI/4),sin(s*PI/4)],P=[-1,-.33,.33,1].map(u=>[D[0]*u*w-D[1]*q,D[1]*u*w+D[0]*q]).filter(([a,z])=>{const h=(atan2(a,-z)-a0+tau*2)%tau;return h<arc});if(P.length>1)galon13(M,P.map(([a,z])=>[a,.0665-.030*(hypot(a,z)/.098)**2.2+.001*s,z]),.0135,[0,1,0],s>0?0xe8b25c:0xf0c070,m,{dz:.0012})}})
  M.at(.360,y+.006,.268,-.3,()=>{M.lathe(0,0,0,[[.086,0],[.092,.008],[.092,.046],[.084,.056]],0xd8463a,m,16,{arc:tau*.80,from:.5});M.lathe(0,0,0,[[.084,.0562],[0,.0562]],0xf6d060,m,16,{arc:tau*.80,from:.5});for(const h of [.5,.5+tau*.80])face13(M,[[0,.002,0],[sin(h)*.089,.002,-cos(h)*.089],[sin(h)*.086,.056,-cos(h)*.086],[0,.056,0]],[h<1?-cos(h):cos(h),0,h<1?-sin(h):sin(h)],[[0,0],[.09,0],[.09,.05],[0,.05]],0xf2c650,m);const h9=.5;for(const [r9,q,s] of [[.034,.030,.0075],[.062,.018,.0055],[.066,.042,.0060]])M.ball(sin(h9)*r9+cos(h9)*.0005,q,-cos(h9)*r9+sin(h9)*.0005,s,s,s*.4,0xc99a30,m,5,{ry:h9+PI/2});souris13(M,-.006,.0565,.010,2.9,{s:1.0,queue:-1});M.at(-.006,.0565,.010,2.9,()=>{facette9(M,[[-.014,.030,-.052],[.014,.030,-.052],[0,.052,-.048]],[0,0,-1],[[0,0],[.02,0],[.01,.02]],(M.color(0xf6d060),m))});M.at(-.115,.001,-.030,.7,()=>{face13(M,[[0,.034,0],[.052,.034,-.020],[.052,.034,.020]],[0,1,0],[[0,0],[.05,0],[.05,.04]],0xf6d060,m);for(const [P,N] of [[[[0,0,0],[.052,0,-.020],[.052,.034,-.020],[0,.034,0]],[-.36,0,-.93]],[[[0,0,0],[.052,0,.020],[.052,.034,.020],[0,.034,0]],[-.36,0,.93]],[[[.052,0,-.020],[.052,0,.020],[.052,.034,.020],[.052,.034,-.020]],[1,0,0]]])face13(M,P,N,[[0,0],[.05,0],[.05,.03],[0,.03]],N[0]>.5?0xd8463a:0xf2c650,m)})})
  M.at(.640,y+.006,-.300,.35,()=>{M.ball(0,.034,0,.098,.046,.060,0xc07c34,m,11,{shade:.45});for(const q of [-.040,-.004,.034])nappe13(M,3,1,(u,v)=>{const z=(u-.5)*.070,x=q+(v-.5)*.013*(1-abs(u*2-1)**2)+z*.35;return [x,.0350+.0463*sqrt(max(0,1-(x/.098)**2-(z/.060)**2)),z]},0xf2d49a,m)});for(const [x,z,h] of [[-.150,-.330,.3],[-.075,-.365,1.4]]){M.ball(x,y+.030,z,.044,.030,.036,0xcf8a40,m,8,{ry:h,shade:.35});M.strand([[x-.024*cos(h),y+.0585,z+.024*sin(h)],[x+.024*cos(h),y+.0585,z-.024*sin(h)]],()=>.0032,0xf0cf90,m,3)}
  for(const s of [-1,1])for(const [i,x] of [[0,-.700],[1,.020],[2,.700]]){const z=s*.372;if(i===1&&s<0)continue;if(i===2&&s<0)continue;M.lathe(x,y+.003,z,[[.058,0],[.066,.004],[.100,.014],[.097,.018],[.060,.008],[0,.006]],ar,g,13);M.lathe(x+.135,y+.003,z-s*.045,[[.026,0],[.028,.006],[.013,.018],[.013,.030],[.030,.048],[.034,.084],[.030,.084],[.020,.046]],s*i?d:ar,g,8);M.box(x-.128,y+.007,z,.009,.004,.120,ar,g,{skip:'u'});M.box(x-.128,y+.008,z+s*.074,.012,.007,.052,n,b,{skip:'u'});M.at(x,y+.014,z,.5*i,()=>{for(let k=0;k<3;k++){const h=k*tau/3,q=(a,r9,l)=>[sin(h+a)*r9,l,-cos(h+a)*r9];face13(M,[[0,.004,0],q(-.55,.050,.006),q(0,.056,.034),q(.55,.050,.006)],[sin(h)*.4,1,-cos(h)*.4],[[0,0],[.04,.03],[.05,0],[.04,-.03]],k?0xffffff:0xf2ecdc,g9.etoffe,{k:.94+.06*k})}M.ball(0,.010,0,.010,.007,.010,o.main,g9.etoffe,5)})}},
})
furnishings.festin.make=mobilier13.festin
Object.assign(mobilier13,{
 lit_dais:M=>{const o=livery(),n=noyer13,c=chene13,d=or13b,g=g9.metal,b=g9.bois,l=g9.velours,e=g9.etoffe,X=.93,Z=1.07,H=2.220,drap=0xf8f2e6
  for(const s of [-1,1])for(const q of [-1,1]){const x=s*X,z=q*Z;M.lathe(x,0,z,[[.036,0],[.054,.022],[.034,.062]],n,b,7);pave13(M,x,.255,z,.104,.390,.104,n,b,{b:.010});M.lathe(x,.450,z,[[.050,0],[.034,.036],[.057,.120],[.034,.230],[.031,1.36],[.036,1.400],[.070,1.560],[.058,1.584],[.072,1.606],[.072,1.780]],n,b,8);for(const [y,r9] of [[.700,.0350],[2.034,.0600]])M.lathe(x,y,z,[[r9,-.006],[r9+.004,0],[r9,.006]],d,g,8);const P=Array.from({length:21},(_,i)=>{const h=i*.86*s,k=.0358-.0025*i/20;return [x+sin(h)*k,.722+i*.0540,z-cos(h)*k]});galon13(M,P,.019,P.map(p=>v13.un([p[0]-x,0,p[2]-z])),d,g,{o:orn9.feuilles,dz:.0012})}
  const arc=[[.88,1.06],[.79,1.085],[.68,1.13],[.56,1.24],[.40,1.355],[.20,1.425],[0,1.445]],C=[[-.88,.30],[.88,.30],...arc,...arc.slice(0,-1).reverse().map(p=>[-p[0],p[1]])],haut=x=>1.005+.315*cos(clamp(x/.74,-1,1)*PI/2)**1.35;M.at(0,0,1.045,0,()=>decoupe13(M,C,.045,n,{b:.008}));capiton13(M,(u,w)=>{const x=mix(-.74,.74,u);return {p:[x,mix(.600,haut(x),w),1.040-.030*sin(PI*u)**.6],n:[0,0,-1]}},8,4,.050,o.main,{f:2,bouton:d,rb:.012})
  {const Q=[[-.74,.600],[.74,.600],...Array.from({length:13},(_,i)=>{const x=mix(.74,-.74,i/12);return [x,haut(x)]})];cadre13(M,0,0,1.046,Q,[[.034,0],{c:n},[.034,.016],{c:d,l:g,o:orn9.perles},[.022,.032],{c:d,l:g},[.006,.026],{c:d,l:g,k:.8},[-.002,.004]])}
  coquille13(M,0,1.420,1.030,.098,{c:d,n:7,nv:3});for(const s of [-1,1]){volute13(M,s*.235,1.395,1.034,.040,{c:d,e:.0110,sens:-s,a0:s*.9,tours:1.15,n:9,q:4});galon13(M,Array.from({length:5},(_,i)=>{const x=s*mix(.30,.68,i/4);return [x,mix(1.355,1.112,(i/4)**1.15),1.0435]}).sort((p,q)=>q[0]-p[0]),.016,[0,0,-1],d,g,{o:orn9.feuilles,dz:.0010})}for(const i of [-1,0,1])M.at(i*.56,.72,1.0905,PI,()=>panneau13(M,0,0,0,.50,.72,{c:n,c2:c,chevilles:false,b:.06}))
  for(const s of [-1,1]){pave13(M,s*X,.395,0,.058,.175,2*Z-.10,n,b,{b:.008,skip:'fb'});rinceau13(M,(a,q)=>({p:[s*(X+.0295),.395+q,s*a],n:[s,0,0]}),1.80,.092,d,{n:4,w:.0098})}
  {const A=[[.88,.560],[.70,.575],[.48,.630],[.24,.690],[0,.708]],F=[[-.88,.30],[.88,.30],...A,...A.slice(0,-1).reverse().map(p=>[-p[0],p[1]])];M.at(0,0,-1.098,0,()=>decoupe13(M,F,.045,n,{b:.008}));galon13(M,[...A.slice().reverse().map(p=>[-p[0],p[1]-.024,-1.0985]).reverse(),...A.slice(0,-1).reverse().map(p=>[p[0],p[1]-.024,-1.0985])].sort((p,q)=>q[0]-p[0]),.013,[0,0,-1],d,g,{o:orn9.perles,dz:.0012});coquille13(M,0,.462,-1.100,.108,{c:d,n:7,nv:3,bombe:.26});acanthe13(M,0,.470,-1.100,.036,.105,{c:d,nu:4,nv:5,lobes:2,bec:.4});for(const s of [-1,1])rinceau13(M,(a,q)=>({p:[s*(.485+a),.430+q,-1.0985],n:[0,0,-1]}),.66,.120,d,{n:3,w:.0105})}
  M.box(0,.540,0,2*X-.09,.190,2*Z-.09,0xe9dfc8,e,{soft:.2});const S9=u=>{const q=u*2-1,a=abs(q);return Math.sign(q)*(a<.75?a/.75*.80:.80+(a-.75)*.80)},lit=(u,w,h=0)=>{const s=S9(u),a=abs(s),q=max(0,(a-.80)/.20),m=(1-q)*min(1,w*6),r=gonfle13(u*8,w*8);return [Math.sign(s)*(min(a,.80)/.80*.875+.085*sin(q*PI/2)+h*q),.655+.024*r*m+h*(1-q)-.165*(1-cos(q*PI/2))-.05*max(0,1-w*8)+.030*Math.exp(-((s/.16)**2))*smooth13(.62,.95,w),mix(-1.00,.430,w)]};nappe13(M,16,16,(u,w)=>lit(u,w),o.main,l,{vers:[0,1,0],e:.006,k:(u,w)=>.60+.50*gonfle13(u*8,w*8)});for(let i=2;i<7;i++)for(let j=1;j<7;j++){if((i+j)%2===0)continue;const f=(p,q)=>lit(i/8+p/1.86,j/8+q/1.43,.0032);incruste13(M,etoile13(.040,o.hem,mixColor(o.hem,0x5a3a10,.25),{n:4,r2:.34,l:e}),f,[0,1,0])}
  nappe13(M,14,3,(u,v)=>{const p=lit(u,1);return [p[0]*1.004,p[1]+.020+.010*sin(PI*v)-(v<.05||v>.95?.010:0)+(abs(u*2-1)>.8?.004:0),.470-.235*v]},drap,e,{vers:[0,1,0],k:(u,v)=>.90+.12*sin(PI*v)});galon13(M,Array.from({length:15},(_,i)=>{const p=lit(1-i/14,1);return [p[0]*1.006,p[1]+.021,.222]}),.030,[0,1,-.1],0xffffff,e,{o:orn9.oves,dz:.003});for(const w of [.030,.066])galon13(M,Array.from({length:17},(_,i)=>lit(1-i/16,w,.004)),.013,[0,1,0],o.hem,e,{dz:.002})
  for(const s of [-1,1])coussin13(M,s*.43,.625,.800,.76,.46,.185,drap,{rx:-.40,passe:null,creux:.26,n:7,l:e,carre:4});coussin13(M,-.46,.735,.600,.40,.34,.120,o.two,{rx:-.92,ry:.10,passe:o.hem,creux:.05,n:6})
  M.at(.020,.700,.530,.12,()=>{const v=0x74b46a,v2=0x5a9452,cr=0xf6e6b8;M.ball(0,.075,.040,.100,.088,.090,v,e,9);M.ball(0,.050,-.040,.066,.046,.052,cr,e,7);for(const s of [-1,1]){M.lathe(s*.052,.135,.050,[[.020,0],[.016,.026],[0,.062]],cr,e,6,{rz:-s*.42});M.ball(s*.100,.090,.055,.044,.034,.014,v2,e,5,{rz:s*.5});M.ball(s*.043,.100,-.042,.0150,.0160,.0080,0x1a1210,g9.email,6);M.ball(s*.043-.004,.106,-.049,.0045,.0045,.0025,0xffffff,g9.email,4);M.ball(s*.022,.068,-.088,.0060,.0050,.0030,v2,e,4);M.ball(s*.115,-.012,-.060,.034,.026,.044,v,e,5)}for(let i=0;i<3;i++)M.lathe(0,.150-.012*i,.030+.040*i,[[.016,-.004],[0,.030]],0xd86a4a,e,4,{sx:.5});M.strand([[-.030,.036,-.0830],[-.010,.028,-.0905],[.014,.029,-.0900],[.032,.040,-.0810]],()=>.0022,0x6a4a2a,e,3)},{rx:-.10})
  M.at(.470,.808,.700,.30,()=>{souris13(M,0,0,0,0,{s:1.15,queue:-1});M.lathe(0,.098,-.006,[[.030,0],[.033,.008],[.030,.014]],0xffffff,e,8);membre13(M,courbe29([[0,.108,-.006],[.006,.140,-.004],[.030,.160,0],[.056,.146,.004]],2),u=>.028*(1-u)+.004,u=>.028*(1-u)+.004,0xc0303c,l,7,{S:[1,0,0]});M.ball(.060,.140,.004,.0105,.0105,.0105,0xffffff,e,5)})
  M.at(0,H,0,0,()=>{const Q=rect13(2*X+.15,2*Z+.15);moule13(M,Q,[[-.10,0],{c:n},[0,0],{c:n},[.004,.010],{c:d,l:g,o:orn9.perles},[.008,.024],{c:c,l:b,o:orn9.feuilles},[.016,.070],{c:d,l:g},[.024,.080],{c:n,l:b},[.046,.102],{k:1.05},[.054,.126],{k:1.14},[.036,.140]]);fond13(M,decale13(Q,.036),.140,n)});{const Q=rect13(2*X+.02,2*Z+.02),R9=ligne13([...Q,Q[0]].map(p=>[p[0],0,p[1]]));nappe13(M,60,2,(u,v)=>{const [x,,z]=R9(u),k=.06+.94*v;return [x*k,H+.004-.042*(1-v)**1.5-.010*(1+cos(u*30*tau))*(.3+.7*v),z*k]},o.two,l,{boucle:true,e:.0035,vers:[0,-1,0],k:(u,v)=>.76-.24*cos(u*30*tau)});M.lathe(0,H-.075,0,[[.010,0],[.036,.010],[.070,.030],[.074,.042]],d,g,12);gland13(M,0,H-.072,0,o.hem,1.5,6)}
  for(const [A,B,N,m] of [[[X-.02,-Z-.062],[-X+.02,-Z-.062],[0,-1],2],[[-X+.02,Z+.062],[X-.02,Z+.062],[0,1],2],[[-X-.062,-Z+.02],[-X-.062,Z-.02],[-1,0],3],[[X+.062,Z-.02],[X+.062,-Z+.02],[1,0],3]])for(let i=0;i<m;i++){const f=(s,v)=>{const q=(i+s)/m,k=4*s*(1-s),p=sin(PI*s)*(.030*sin(PI*min(1,v*.9+.1))+.012*cos(v*PI*5)*v);return [mix(A[0],B[0],q)+N[0]*p,H+.006-.030*k*(1-v)-v*(.052+.145*k**.85),mix(A[1],B[1],q)+N[1]*p]},cc=i%2?o.two:o.main;nappe13(M,m>2?6:8,4,f,cc,l,{vers:[N[0],.1,N[1]],k:(s,v)=>.80+.24*cos(v*PI*5)});frange13(M,Array.from({length:9},(_,j)=>f(j/8,1)),.040,{c:o.hem,pas:.105*m/m,N:[N[0],0,N[1]],dos:false,tete:.012});if(i)clou13(M,[mix(A[0],B[0],i/m)+N[0]*.016,H-.004,mix(A[1],B[1],i/m)+N[1]*.016],[N[0],0,N[1]],.024,d,g,7)}
  for(const s of [-1,1])for(const q of [-1,1])M.lathe(s*(X+.035),H+.140,q*(Z+.035),[[.036,0],[.018,.020],[.046,.062],[.030,.110],[0,.180]],d,g,8);coquille13(M,0,H+.130,-Z-.105,.115,{c:d,n:7,nv:3,ouv:2.9});for(const s of [-1,1])acanthe13(M,s*.080,H+.150,-Z-.100,.030,.260,{c:d,rz:s*1.44,nu:4,nv:6,lobes:3})
  for(const s of [-1,1])for(const q of [-1,1]){const x0=s*(X-.035),z0=q*(Z-.115),L=ligne13([[H-.01,.118],[1.62,.108],[1.20,.066],[1.09,.050],[.98,.068],[.52,.112],[.235,.124],[.205,.125]]),f=(u,v)=>{const [y,w]=L(v),h=u*tau,k=1+.26*sin(h*4+s);return [x0+sin(h)*w*.52*k,y,z0-cos(h)*w*k]};for(const [v0,v1,nv,cc,m] of [[0,.945,5,o.main,l],[.945,1,1,o.hem,e]])nappe13(M,16,nv,(u,v)=>f(u,mix(v0,v1,v)),cc,m,{centre:[x0,1.1,z0],boucle:true,k:(u,v)=>.80+.26*sin(u*tau*4+s)});M.lathe(x0,1.085,z0,[[.052,-.014],[.060,.014]],o.hem,e,7,{sx:.64});M.strand([[x0,1.09,z0],[s*X,1.12,q*(Z-.030)]],()=>.007,o.hem,e,4);M.lathe(x0-s*.036,.985,z0-q*.030,[[.021,0],[.012,.058],[.004,.084]],o.hem,e,6)}},
})
furnishings.lit_dais.make=mobilier13.lit_dais
Object.assign(mobilier13,{
 poele:M=>{const o=livery(),e=g9.email,g=g9.metal,m=g9.mat,W=.355,D=.325,bl=0xf6f1e2,bu=0x2f5fa8,b2=0x6f9ad0,or9=0xe8a834,fer=0x3a3844,E9=rect13(2*W+.05,2*D+.05,.022,2)
  for(const s of [-1,1]){sculpte13(M,'patte',s*(W-.030),0,-(D-.040),{ry:s*.35,s:1.02,c:vieilor13});M.lathe(s*(W-.030),0,D-.030,[[.040,0],[.060,.034],[.034,.100],[.044,.135]],vieilor13,g,8)}M.box(0,.526,0,2*W-.026,.716,2*D-.026,0x8f8a80,m,{skip:'u'})
  moule13(M,E9,[[-.040,.118],{c:bl,l:e},[0,.118],{c:bl,l:e},[.014,.128],{c:bu,l:e},[.018,.146],{c:bl,l:e},[.008,.160],{c:bl,l:e},[-.012,.176]]);fond13(M,decale13(E9,-.04),.118,0x4a4654,m,{ny:-1})
  const Y0=.176,ht=.700/4,pan=(x,y,z,w,h,ry,k)=>M.at(x,y,z,ry,()=>{const X=w/2-.0035,Y=h/2-.0035,x1=X-.016,y1=Y-.016,f=.010,c=k===1?bu:bl;M.color(mixColor(c,0xffffff,.10));for(const [P,N] of [[[[-X,-Y,0],[X,-Y,0],[x1,-y1,f],[-x1,-y1,f]],[0,.5,-.85]],[[[-X,Y,0],[X,Y,0],[x1,y1,f],[-x1,y1,f]],[0,-.5,-.85]],[[[-X,-Y,0],[-X,Y,0],[-x1,y1,f],[-x1,-y1,f]],[.5,0,-.85]],[[[X,-Y,0],[X,Y,0],[x1,y1,f],[x1,-y1,f]],[-.5,0,-.85]]])facette9(M,P,N,[[0,0],[w,0],[w,.02],[0,.02]],e,[1.12,1.12,.80,.80]);face13(M,[[-x1,-y1,f],[x1,-y1,f],[x1,y1,f],[-x1,y1,f]],[0,0,-1],[[-x1,-y1],[x1,-y1],[x1,y1],[-x1,y1]],c,e)
   const P9=(L,q,r9=0)=>plein13(M,L,0,q,e,{pose:(a,b9)=>[a,b9,f-.0016-r9],N:[0,0,-1],mes:0}),R=(q,r9,a0=0)=>[sin(a0+q)*r9*w*3.4,cos(a0+q)*r9*h*3.4];if(k===0||k===1){const q=k?bl:bu;for(let i=0;i<4;i++){const a=i*PI/2;P9([R(0,.018,a),R(-.50,.062,a),R(0,.098,a),R(.50,.062,a)],q);if(!k)P9([R(PI/4-.16,.052,a),R(PI/4,.088,a),R(PI/4+.16,.052,a)],b2)}P9(Array.from({length:8},(_,i)=>R(i*PI/4,.021)),or9,.0012)}
   else if(k===2){for(let i=0;i<12;i++){const a=i*tau/12;P9([R(-.17,.056,a),R(0,i%2?.108:.092,a),R(.17,.056,a)],i%2?or9:0xf2c65a)}P9(Array.from({length:12},(_,i)=>R(i*tau/12,.060)),0xf6cc52,.0008);for(const s of [-1,1])P9([[s*.017-.005,.008],[s*.017,.016],[s*.017+.005,.008],[s*.017,.002]],0x5a2a10,.0018);P9([[-.018,-.012],[0,-.022],[.018,-.012],[.012,-.024],[0,-.030],[-.012,-.024]],0x9a3a1a,.0018)}
   else if(k===3){P9([[-.052,.002],[-.026,.024],[.010,.026],[.034,.008],[.058,.026],[.052,.002],[.058,-.022],[.034,-.004],[.010,-.022],[-.026,-.020]],bu);P9([[-.030,.004],[-.024,.010],[-.018,.004],[-.024,-.002]],bl,.0010);for(let i=0;i<3;i++)P9([[-.006+i*.013,.014],[0+i*.013,.002],[-.006+i*.013,-.010],[-.002+i*.013,.002]],b2,.0010);for(const [a,q] of [[-.044,-.044],[0,-.048],[.044,-.044]])P9([[a-.018,q],[a,q+.010],[a+.018,q],[a,q+.003]],b2)}
   else if(k===4){P9([[-.034,-.046],[.034,-.046],[.034,.010],[-.034,.010]],bu);for(const a of [-.034,-.011,.012])P9([[a,.010],[a+.022,.010],[a+.022,.026],[a+.011,.018],[a,.026]],bu);P9([[-.010,-.046],[.010,-.046],[.010,-.020],[0,-.010],[-.010,-.020]],bl,.0010);P9([[0,.020],[.004,.020],[.004,.056],[0,.056]],bu);P9([[.004,.056],[.030,.047],[.004,.038]],0xd8443a)}
   else {const L=[];for(let i=0;i<14;i++){const h9=i*tau/14,q=sin(h9)**3;L.push([q*.044,(13*cos(h9)-5*cos(2*h9)-2*cos(3*h9)-cos(4*h9))/16*.042])}P9(L,0xd8443a);P9([[-.028,.016],[-.018,.026],[-.012,.020],[-.022,.010]],0xf49a8a,.0010)}})
  const w=(2*W-.052)/4,d=(2*D-.052)/3;for(let j=0;j<4;j++){const y=Y0+ht*(j+.5);for(let i=0;i<4;i++){const x=(i-1.5)*w,porte=j>0&&j<3&&i>0&&i<3;if(!porte)pan(x,y,-D,w,ht,0,j===3?[3,2,5,4][i]:(i+j)%2);pan(-x,y,D,w,ht,PI,(i+j)%2)}for(let i=0;i<3;i++)for(const s of [-1,1])pan(s*W,y,(i-1)*d,d,ht,-s*PI/2,(i+j+(s>0))%2)}
  for(const s of [-1,1])for(const q of [-1,1]){M.lathe(s*(W-.010),Y0-.006,q*(D-.010),[[.034,0],[.027,.016],[.027,.690],[.034,.706]],bl,e,8);for(const y of [.526])M.lathe(s*(W-.010),y,q*(D-.010),[[.0275,-.010],[.0315,0],[.0275,.010]],bu,e,8)}
  M.at(0,Y0+ht*2,-D+.004,0,()=>{const X=w-.004,Y=ht-.004,P=rect13(2*X,2*Y,.012,2);cadre13(M,0,0,0,P,[[0,.0],{c:fer,l:g},[0,.022],{c:0x55525e,l:g},[-.010,.030],{c:fer,l:g},[-.030,.030],{c:0x55525e,l:g},[-.040,.020],{c:fer,l:g},[-.040,.004]]);M.box(0,0,-.006,2*X-.07,2*Y-.07,.006,0xff6a1e,0,{glow:-1.15,skip:'b'});for(const [x,y,r9,a] of [[0,-.072,.026,.10],[-.030,-.036,.022,-.22],[.045,-.040,.020,.30]]){M.cyl(x,y,-.012,r9,r9*.9,.185,0x3a1c10,m,7,{rz:PI/2+a});M.box(x,y+r9*.55,-.016-r9*.5,.12,.006,.004,0xffb04a,0,{glow:-1.4,rz:a})}
   for(let i=0;i<5;i++){const x=(i-2)*.046;for(const t9 of abs(x)<.05?[-1,1]:[0])M.box(x,t9*.090,-.029,.0105,t9?.095:.262,.010,fer,g,{skip:'b',soft:.2})}ring3(M,0,0,-.029,.050,.0062,0x55525e,g,11,{rx:PI/2});M.lathe(0,0,-.026,[[.020,0],[.021,.008],[.010,.014],[0,.015]],0x55525e,g,9,{rx:-PI/2});for(let i=0;i<4;i++){const a=i*PI/2+PI/4;M.strand([[sin(a)*.016,cos(a)*.016,-.029],[sin(a)*.050,cos(a)*.050,-.029]],()=>.0045,fer,g,3)}for(const y of [-.085,.085]){pave13(M,X-.020,y,-.030,.090,.026,.012,0x55525e,g,{b:.004});for(const x of [.030,-.004])clou13(M,[X-.020+x,y,-.0365],[0,0,-1],.0055,0x7a7684,g,5)}M.lathe(-X+.022,0,-.030,[[.008,0],[.007,.020],[.017,.030],[.020,.044],[.012,.058],[0,.062]],0x7a3a22,g9.bois,8,{rx:-PI/2})})
  M.at(0,Y0+ht*.46,-D-.006,0,()=>{pave13(M,0,0,0,.250,.085,.024,fer,g,{b:.006,skip:'b'});for(let i=0;i<5;i++)M.box(-.080+i*.040,.012,-.0125,.020,.034,.002,0xff7a2a,0,{glow:-.8,skip:'b'});M.lathe(0,-.024,-.012,[[.006,0],[.006,.010],[.012,.018],[0,.026]],vieilor13,g,7,{rx:-PI/2})})
  const Y1=.876;moule13(M,E9,[[-.016,Y1],{c:bl,l:e},[.004,Y1+.008],{c:bu,l:e},[.008,Y1+.028],{c:bl,l:e},[.022,Y1+.040],{c:bl,l:e},[.024,Y1+.056],{c:bl,l:e},[.004,Y1+.068],{c:bu,l:e},[-.030,Y1+.076]]);fond13(M,decale13(E9,-.03),Y1+.076,bl,e)
  M.lathe(0,Y1+.072,0,[[.318,0],[.322,.020],[.288,.042],[.276,.070],[.276,.600],[.286,.622],[.320,.652],[.290,.690]],bl,e,26);for(const y of [.092,.572])M.lathe(0,Y1+.072+y,0,[[.2765,-.020],[.2885,0],[.2765,.020]],bu,e,26);M.lathe(0,Y1+.750,0,[[.292,0],[.262,.040],[.190,.084],[.086,.114],[.086,.140],[0,.156]],bl,e,24)
  for(let i=0;i<6;i++){const a=i*tau/6;M.at(sin(a)*.2745,Y1+.404,-cos(a)*.2745,-a,()=>{const Q=oval13(.078,.142,12);cadre13(M,0,0,0,Q,[[.013,-.012],{c:bu,l:e},[.008,.012],{c:bu,l:e},[-.012,.003]]);const f=(L,q,h=0)=>plein13(M,L,0,q,e,{pose:(x,y)=>[x,y,-.0035-h],N:[0,0,-1],mes:0});f(decale13(Q,-.008),i%2?0xdfeaf6:0xf6e8c0);const T9=(x,y,r9,q,n=6)=>{for(let k=0;k<n;k++){const h=k*tau/n;f([[x,y],[x+sin(h-.42)*r9*.72,y+cos(h-.42)*r9*.72],[x+sin(h)*r9,y+cos(h)*r9],[x+sin(h+.42)*r9*.72,y+cos(h+.42)*r9*.72]],q,.0010)}f(Array.from({length:6},(_,k)=>[x+sin(k*tau/6)*r9*.30,y+cos(k*tau/6)*r9*.30]),or9,.0020)};f([[-.0025,-.105],[.0025,-.105],[.0035,.020],[-.0035,.020]],0x4a8a5a,.0006);T9(0,.052,.046,i%2?bu:0xd8443a);T9(-.030,-.022,.026,i%2?0xd8443a:bu,5);T9(.030,-.036,.026,i%2?0xd8443a:bu,5);for(const s of [-1,1])f([[0,-.090],[s*.030,-.080],[s*.050,-.100],[s*.022,-.106]],0x4a8a5a,.0008)})}
  for(let i=0;i<16;i++){const a=i*tau/16;M.at(sin(a)*.300,Y1+.748,-cos(a)*.300,-a,()=>{for(const f of [-1,1])face13(M,[[-.050,0,f*.008],[.050,0,f*.008],[.052,.044,f*.007+.004],[.026,.080,f*.006+.006],[0,i%2?.118:.098,.006],[-.026,.080,f*.006+.006],[-.052,.044,f*.007+.004]],[0,.1,f],[[-.05,0],[.05,0],[.05,.05],[.03,.08],[0,.11],[-.03,.08],[-.05,.05]],i%2?bu:bl,e,{k:f<0?1:.8});clou13(M,[0,i%2?.062:.050,-.007],[0,0,-1],.010,or9,g,6)})}
  M.lathe(0,Y1+.900,0,[[.030,0],[.044,.014],[.026,.030],[.054,.084],[.034,.116],[.044,.126]],bu,e,11);M.lathe(0,Y1+1.022,0,[[.040,0],[.046,.022],[.026,.064],[.010,.100],[0,.112]],orvif13,g,10)
  M.strand([[W+.050,.800,-.255],[W+.050,.800,.255]],()=>.0075,or13b,g,6);for(const q of [-1,1]){M.strand([[W-.010,.800,q*.235],[W+.050,.800,q*.235]],()=>.0065,or13b,g,5);M.ball(W+.050,.800,q*.258,.0130,.0130,.0130,orvif13,g,6)}
  for(const [z,c,c2,p] of [[-.120,0xc8323c,0xf6ecd8,.05],[.040,0xc8323c,0xf6ecd8,-.07]])M.at(W+.050,.806,z,-PI/2,()=>{const S=[[-.034,0],[.034,0],[.036,-.110],[.040,-.150],[.030,-.190],[-.010,-.205],[-.060,-.200],[-.082,-.182],[-.078,-.158],[-.050,-.148],[-.034,-.128]];decoupe13(M,S.map(q=>[q[0],q[1]+.004]),.024,c,{l:g9.etoffe,b:.008});for(let i=0;i<4;i++)M.box(.001,-.026-i*.030,.012,.071,.012,.0252,c2,g9.etoffe,{skip:'ut'});M.box(0,.002,.012,.074,.018,.030,c2,g9.etoffe,{soft:.2})},{rz:p})
  souris13(M,.150,.040,-.410,PI-.25,{s:1.1});M.lathe(.150,0,-.410,[[.052,0],[.061,.014],[.050,.036],[0,.041]],o.main,g9.velours,11)},
 automate:M=>{const o=livery(),n=noyer13,c=chene13,d=or13b,g=g9.metal,b=g9.bois,e=g9.email,nuit=0x27406e,R=(w,q)=>rect13(w,q,.012,1)
  for(const s of [-1,1])for(const q of [-1,1])M.lathe(s*.330,0,q*.190,[[.034,0],[.046,.014],[.044,.034],[.030,.048]],d,g,9)
  moule13(M,R(.700,.420),[[-.03,.044],{c:n},[.020,.044],{c:n},[.020,.074],{c:n,k:1.1},[.010,.088],{c:d,l:g,o:orn9.oves},[0,.104],{c:n,l:b},[-.030,.120],{c:nuit},[-.030,.700],{c:n},[-.018,.712],{c:d,l:g,o:orn9.perles},[-.008,.726],{c:n,l:b},[.010,.744],{k:1.1},[.010,.764],{k:1.14},[-.004,.776]]);fond13(M,decale13(R(.700,.420),-.004),.776,n);fond13(M,decale13(R(.700,.420),-.03),.044,n,b,{ny:-1})
  M.at(0,.410,-.1815,0,()=>{panneau13(M,0,0,0,.580,.520,{c:nuit,c2:mixColor(nuit,0x6f94d8,.22),or:d,b:.052});for(let i=0;i<16;i++){const a=i*tau/16,l=i%2?.150:.118,p=(q,r)=>[sin(a+q)*r,cos(a+q)*r,-.0008];face13(M,[p(-.15,.070),p(0,l),p(.15,.070)],[0,0,-1],[[0,0],[.02,.06],[.04,0]],i%2?d:orvif13,g)}M.lathe(0,0,.001,[[.074,0],[.070,.008],[.056,.016],[0,.022]],orvif13,g,16,{rx:-PI/2});for(const s of [-1,1]){M.ball(s*.024,.012,-.0175,.0070,.0085,.0040,0x4a2210,e,5);M.strand([[s*.034,.030,-.0140],[s*.024,.034,-.0150],[s*.013,.029,-.0175]],()=>.0022,0x8a4a14,g,3)}M.strand(courbe29([[-.024,-.014,-.0165],[-.010,-.026,-.0165],[.010,-.026,-.0165],[.024,-.014,-.0165]],2),()=>.0026,0x7a3414,e,4)})
  for(const s of [-1,1])M.at(s*.3215,.410,0,-s*PI/2,()=>panneau13(M,0,0,0,.330,.520,{c:nuit,c2:mixColor(nuit,0x6f94d8,.18),or:d,b:.046,chevilles:false}));M.at(0,.410,.1815,PI,()=>panneau13(M,0,0,0,.580,.520,{c:n,c2:c,b:.055}))
  const F0=.776,F1=1.560,xm=.232;for(const s of [-1,1]){M.box(s*xm,(F0+F1)/2,.010,.028,F1-F0,.300,nuit,b,{skip:'ut'});M.at(s*(xm+.0143),(F0+F1)/2,.010,-s*PI/2,()=>{galon13(M,[[-.128,-.36,0],[.128,-.36,0],[.128,.36,0],[-.128,.36,0],[-.128,-.36,0]],.009,[0,0,-1],d,g,{dz:.0009,ferme:true});for(const [x,y,r9] of [[0,.20,.034],[-.06,.04,.020],[.05,-.10,.026],[-.03,-.24,.018]])incruste13(M,etoile13(r9,orvif13,d,{n:4,r2:.30,x,y,l:g}),(a,q)=>[a,q,-.0008],[0,0,-1])})}
  M.box(0,(F0+F1)/2,.140,.440,F1-F0,.010,0x4a1a2c,g9.velours,{skip:'b'});M.box(0,(F0+F1)/2,.153,.490,F1-F0,.014,n,g9.planche,{skip:'f'});M.at(0,(F0+F1)/2,.1605,PI,()=>panneau13(M,0,0,0,.460,.700,{c:n,c2:c,b:.055}));{const Q=[[-.150,.850],[.150,.850],...Array.from({length:9},(_,i)=>{const a=PI*i/8;return [.150*cos(a),1.400+.085*sin(a)]})],A=[[-.246,F0],[.246,F0],[.246,F1],[-.246,F1]];plein13(M,A,0,nuit,b,{pose:(x,y)=>[x,y,-.142],N:[0,0,-1],trous:[Q.slice().reverse()]});cadre13(M,0,0,-.142,Q,[[.004,.0],{c:d,l:g},[.020,.004],{c:d,l:g,o:orn9.perles},[.014,.014],{c:d,l:g},[.002,.010],{c:n,l:b},[0,-.020]]);for(const s of [-1,1])for(const y of [.98,1.30])M.lathe(s*.178,y,-.146,[[.007,-.022],[.007,.022]],d,g,6);M.lathe(-.180,1.14,-.142,[[.012,0],[.010,.006],[.006,.012],[.010,.022],[0,.028]],orvif13,g,7,{rx:-PI/2})}
  for(const s of [-1,1]){M.strand([[s*.172,1.540,.075],[s*.172,1.120+s*.09,.075]],()=>.0032,d,g,4);M.lathe(s*.172,.930+s*.09,.075,[[.010,0],[.030,.016],[.034,.040],[.034,.160],[.030,.180],[.010,.194]],d,g,11);for(const y of [.046,.154])M.lathe(s*.172,.930+s*.09+y,.075,[[.0345,-.006],[.0370,0],[.0345,.006]],orvif13,g,11)}
  moule13(M,R(.560,.350),[[-.030,1.548],{c:n},[0,1.548],{c:n},[.006,1.560],{c:d,l:g,o:orn9.perles},[.014,1.576],{c:n,l:b},[.034,1.592],{k:1.1},[.034,1.606],{k:1.14},[.020,1.618],{c:nuit},[.018,2.062],{c:n},[.028,2.070],{c:d,l:g,o:orn9.feuilles},[.040,2.100],{c:n,l:b},[.066,2.116],{k:1.1},[.066,2.130],{k:1.14},[.050,2.138]]);fond13(M,decale13(R(.560,.350),.05),2.138,0x5f8a48,g9.velours);M.at(0,1.840,.1935,PI,()=>panneau13(M,0,0,0,.540,.400,{c:n,c2:c,b:.05}));for(const s of [-1,1]){M.at(s*.2985,1.840,0,-s*PI/2,()=>panneau13(M,0,0,0,.300,.400,{c:nuit,c2:mixColor(nuit,0x6f94d8,.18),or:d,b:.040,chevilles:false}));M.lathe(s*.272,1.618,-.196,[[.024,0],[.026,.012],[.016,.026],[.0175,.060],[.0150,.360],[.022,.382],[.026,.400],[.024,.440]],d,g,8)}
  face13(M,[[-.236,1.624,-.1945],[.236,1.624,-.1945],[.236,2.056,-.1945],[-.236,2.056,-.1945]],[0,0,-1],[[-.236,-.216],[.236,-.216],[.236,.216],[-.236,.216]],0xd8a43c,g,{mes:[.236,.216]});for(const s of [-1,1])for(const q of [-1,1])coquille13(M,s*.158,1.840+q*.145,-.1950,.074,{c:orvif13,n:5,nv:3,ouv:1.5,bombe:.16,rz:s*(q>0?-.78:-2.36)})
  M.lathe(0,1.840,-.1940,[[.208,0],[.206,.010],[.192,.016],[.180,.008]],d,g,32,{rx:-PI/2});M.lathe(0,1.840,-.1955,[[.182,0],[0,.0015]],0xf2f0e6,e,32,{rx:-PI/2});for(let i=0;i<12;i++){const a=i*tau/12,h=i%3===0,w=h?.0070:.0042,p=(u,r9)=>[sin(a)*r9+cos(a)*u,1.840+cos(a)*r9-sin(a)*u,-.1980];face13(M,h?[p(-w,.126),p(0,.118),p(w,.126),p(w*1.5,.164),p(0,.172),p(-w*1.5,.164)]:[p(-w,.140),p(w,.140),p(w,.166),p(-w,.166)],[0,0,-1],h?[[0,0],[.01,0],[.02,0],[.02,.04],[.01,.05],[0,.04]]:[[0,0],[.01,0],[.01,.03],[0,.03]],h?0x8a1f2c:0x1f3a6c,e)}for(let i=0;i<16;i++){const a=i*tau/16,p=(q,r9)=>[sin(a+q)*r9,1.840+cos(a+q)*r9,-.1978];face13(M,[p(0,.014),p(-.17,.052),p(0,i%2?.100:.078),p(.17,.052)],[0,0,-1],[[0,0],[.01,.04],[0,.09],[-.01,.04]],i%2?d:0x3f6fb0,i%2?g:e)}
  const mur=0xd9c6a0,p9=g9.pierre;for(const s of [-1,1]){for(let i=0;i<6;i++)M.box(-.250+i*.100,2.166,s*.196,.050,.056,.022,mur,p9,{skip:'u',soft:.12});M.box(0,2.146,s*.196,.600,.020,.022,mur,p9,{skip:'u'});for(let i=0;i<3;i++)M.box(s*.312,2.166,-.110+i*.110,.022,.056,.050,mur,p9,{skip:'u',soft:.12});M.box(s*.312,2.146,0,.022,.020,.392,mur,p9,{skip:'u'})}
  for(const s of [-1,1]){M.lathe(s*.300,2.138,.150,[[.050,0],[.044,.014],[.042,.180],[.054,.196],[.054,.226],[.044,.226]],mur,p9,10);M.lathe(s*.300,2.364,.150,[[.058,0],[.050,.010],[.026,.074],[0,.130]],0x3f6fb0,e,10);M.ball(s*.300,2.498,.150,.0090,.0110,.0090,orvif13,g,5);M.box(s*.300,2.250,.1065,.016,.034,.004,0x1c1210,g9.mat,{skip:'b'})}
  for(const s of [-1,1])for(const z of [-.115,.085])M.cyl(s*.236,2.340,z,.0075,.0075,.400,d,g,6);{const Y=2.530,N=16,q=(a,r9,y)=>[sin(a)*r9,y,-.015-cos(a)*r9*.62];for(let i=0;i<N;i++){const a=i*tau/N,z=a+tau/N,m=(a+z)/2,cc=i%2?0xf6ead0:0xb0282e;nappe13(M,1,4,(u,v)=>{const [r9,y]=ligne13([[.300,0],[.205,.052],[.110,.126],[.045,.210],[.006,.275]])(v);return q(mix(a,z,u),r9,Y+y)},cc,g9.velours,{vers:[sin(m),.6,-cos(m)],k:(u,v)=>1-.20*v});for(const f of [1,-1])face13(M,[q(a,.300,Y),q(z,.300,Y),q(z,.302,Y-.030),q(m,.304,Y-.056),q(a,.302,Y-.030)].map(p=>[p[0]*(f>0?1:.985),p[1],p[2]*(f>0?1:.985)]),[f*sin(m),0,-f*cos(m)],[[0,0],[.1,0],[.1,.03],[.05,.06],[0,.03]],cc,g9.velours,{k:f>0?.95:.6})}galon13(M,Array.from({length:N+1},(_,i)=>q(i*tau/N,.303,Y-.004)),.012,Array.from({length:N+1},(_,i)=>[sin(i*tau/N),0,-cos(i*tau/N)]),d,g,{dz:.002,ferme:true});M.lathe(0,Y+.268,-.015,[[.012,0],[.016,.010],[.010,.020],[.014,.030],[0,.044]],orvif13,g,7);M.strand([[0,Y+.30,-.015],[0,Y+.375,-.015]],()=>.0028,d,g,4);for(const f of [1,-1])face13(M,[[0,Y+.374,-.015],[.075,Y+.356,-.015+f*.001],[0,Y+.330,-.015]].map(p=>[p[0],p[1],p[2]+f*.0008]),[0,0,f],[[0,0],[.07,.02],[0,.04]],o.main,g9.etoffe)
   M.lathe(0,Y-.150,-.015,[[.046,0],[.040,.012],[.026,.052],[.014,.070],[0,.076]],orvif13,g,10);M.strand([[0,Y-.074,-.015],[0,Y-.010,-.015]],()=>.0024,d,g,3);M.ball(0,Y-.154,-.015,.0100,.0100,.0100,0x8a5a20,g,5)}
  souris13(M,.200,2.194,-.196,2.7,{s:.95,queue:0})},
})
for(const k of ['poele','automate'])furnishings[k].make=mobilier13[k]
Object.assign(mobilier13,{
 quilles:M=>{const o=livery(),n=noyer13,c=chene13,d=or13b,g=g9.metal,b=g9.bois,e=g9.email,Y=.040,T9=[0xb8322c,0x2a62a8,0xe09a2a,0x3f8a58]
  moule13(M,rect13(1.18,.60,.018,2),[[-.016,0],{c:n},[.004,.006],{c:n},[.008,.020],{c:n,k:1.08},[.004,.040],{c:n,k:1.14},[-.006,.050],{c:n,k:1.10},[-.016,.050],{c:n,k:.9},[-.020,.040]]);M.at(0,Y,0,0,()=>fond13(M,rect13(1.140,.560),0,0xc98f50,g9.planche));{const Q=rect13(1.090,.510);galon13(M,[...Q,Q[0]].map(p=>[p[0],Y,p[1]]),.012,[0,1,0],ebene13,b,{dz:.0008,ferme:true})}
  const P=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)P.push([.150+(i+j)*.092,(i-j)*.096,i===1&&j===1]);incruste13(M,etoile13(.098,poirier13,ebene13,{n:12,r2:.44,x:P[4][0],y:P[4][1]}),(a,q)=>[a,Y+.0011,q],[0,1,0]);for(const [x,z,roi] of P)if(!roi)incruste13(M,etoile13(.036,ebene13,noyer13,{n:6,r2:.50,x,y:z}),(a,q)=>[a,Y+.0010,q],[0,1,0]);galon13(M,[[-.250,Y,.255],[-.250,Y,-.255]],.010,[0,1,0],0x8a2a24,b,{dz:.0010})
  const soldat=(q,roi)=>{const h=roi?1.22:1,v=roi?o.main:T9[q%3],p=0xf2cfa0;M.at(0,0,0,0,()=>{M.lathe(0,0,0,[[.026,0],[.036,.012],[.030,.022]],0x2a2024,b,9);M.lathe(0,.022,0,[[.030,0],[.041,.040],[.041,.050]],0xf2ead6,b,9);M.lathe(0,.072,0,[[.0425,-.004],[.0440,.004],[.0420,.012]],0x3a2418,g9.cuir,9);M.lathe(0,.082,0,[[.041,0],[.039,.034],[.028,.064],[.019,.078]],v,e,9);M.lathe(0,.158,0,[[.025,0],[.019,.011]],roi?0xf6f0e4:0xf2ead6,e,8);M.ball(0,.190,0,.0310,.0305,.0300,p,b,8);face13(M,[[-.008,.070,-.0438],[.008,.070,-.0438],[.008,.084,-.0438],[-.008,.084,-.0438]],[0,0,-1],[[0,0],[.01,0],[.01,.01],[0,.01]],orvif13,g);for(let i=0;i<3;i++)clou13(M,[0,.098+i*.016,-.0405+i*.0052],[0,.2,-1],.0038,orvif13,g,5)
    for(const s of [-1,1]){clou13(M,[s*.0112,.196,-.0275],[s*.28,.1,-1],.0042,0x1a1010,e,5,.5);clou13(M,[s*.0190,.184,-.0235],[s*.6,-.1,-1],.0052,0xe8907a,e,5,.2);M.strand([[s*.001,.1815,-.0305],[s*.012,.1785,-.0305],[s*.0185,.1845,-.0265]],u=>.0040*(1-u*.7),[0x4a2a18,0xc98a3a,0x2a1c18][q%3],g9.mat,4);M.strand([[s*.036,.146,0],[s*.050,.112,-.004],[s*.043,.082,-.012]],()=>.0095,v,e,5);M.ball(s*.042,.076,-.013,.0092,.0092,.0092,p,b,4)}M.ball(0,.1875,-.0312,.0050,.0050,.0045,0xe8a884,b,5)
    if(roi){couronne13(M,0,.204,0,.0285,{v:null,n:6});M.lathe(0,.150,.004,[[.040,-.004],[.034,.012]],0xf6f0e4,g9.velours,9)}else if(q%2){M.lathe(0,.200,0,[[.0350,0],[.0310,.021],[.0160,.035],[0,.040]],0xc9d3e6,g,9);M.lathe(0,.238,0,[[.004,0],[.010,.014],[0,.034]],v,e,5)}else{M.lathe(0,.202,0,[[.0330,0],[.0330,.032],[0,.038]],0x2a2430,e,9);M.lathe(0,.202,0,[[.0340,.002],[.0340,.008]],d,g,9);M.ball(0,.225,-.0325,.0065,.0065,.003,orvif13,g,5);M.ball(0,.246,-.012,.0065,.0110,.0065,v,g9.etoffe,5)}},{s:h})}
  P.forEach(([x,z,roi],i)=>{if(i===2)return;M.at(x,Y+.001,z,.12*sin(i*2.3),()=>soldat(i,roi))});M.at(-.020,Y+.037,-.205,1.15,()=>soldat(2,false),{rz:PI/2});
  M.ball(-.395,Y+.073,.075,.073,.073,.073,0x9a3a28,b,16);for(const [rx,rz,cc] of [[.35,.2,0xf0d6a0],[1.45,.5,0xf0d6a0]])ring3(M,-.395,Y+.073,.075,.0725,.0042,cc,b,18,{rx,rz});for(const [a,h] of [[.55,.95],[.90,.80],[.72,.55]])M.ball(-.395-.0725*sin(a)*sin(h+.4),Y+.073+.0725*cos(h),.075-.0725*cos(a)*sin(h),.0095,.0095,.0095,0x1c0e08,g9.mat,6)
  M.at(-.430,Y+.004,-.165,-.42,()=>{M.box(0,.006,0,.150,.010,.200,0x2c3236,g9.mat,{soft:.05});for(const s of [-1,1]){pave13(M,s*.078,.008,0,.016,.018,.226,c,b,{b:.004,skip:'u'});pave13(M,0,.008,s*.105,.140,.018,.016,c,b,{b:.004,skip:'u'})}for(const [x,k] of [[.042,5],[-.012,3]])for(let i=0;i<k;i++)i===4?galon13(M,[[x+.024,.0115,-.012],[x-.030,.0115,-.052]],.0032,[0,1,0],0xf4f2ea,g9.mat,{dz:.0006}):galon13(M,[[x-.018+i*.011,.0115,-.010],[x-.019+i*.011,.0115,-.054]],.0032,[0,1,0],0xf4f2ea,g9.mat,{dz:.0006});M.at(0,.0122,.050,0,()=>{for(const s of [-1,1])M.strand([[s*.012-.030,0,-.012],[s*.012-.030,0,-.008]],()=>.0022,0xf4f2ea,g9.mat,3);M.strand([[-.050,0,.006],[-.040,0,.016],[-.022,0,.016],[-.012,0,.006]].map(q=>[q[0],q[1],q[2]]),()=>.0016,0xf4f2ea,g9.mat,3);galon13(M,Array.from({length:13},(_,i)=>[-.031+sin(i*tau/12)*.030,0,cos(i*tau/12)*.030]),.0030,[0,1,0],0xf4f2ea,g9.mat,{ferme:true})});M.cyl(.044,.0155,.060,.0050,.0044,.046,0xffffff,g9.mat,6,{ry:.5,rx:PI/2})})
  souris13(M,-.118,Y+.001,-.165,-1.05,{s:1.12})},
})
furnishings.quilles.make=mobilier13.quilles
Object.assign(vivants29,{
 banquet(g){const y=.800,L=[];for(const s of [-1,1]){for(const q of [-1,1])L.push([s*.505+q*.098,y+.316,0]);L.push([s*.505,y+.374,0,1.15])}flammes12(g,L,.046);fumee12(g,.03,y+.21,0,.34,.11);return ()=>{}},
 ecritoire(g){flammes12(g,[[-.420,1.169,.170]],.046);return ()=>{}},
 foyer13(g){flammes12(g,[[-.055,.462,-.336,1.5],[.005,.458,-.338,2.3],[.058,.462,-.336,1.7]],.050);return ()=>{}},
})
for(const [k,v] of [['festin','banquet'],['secretaire','ecritoire'],['poele','foyer13']])furnishings[k].vivant=nidGoods[k].vivant=v
//@@ mobiliercour.js
'use strict'
const pres13=()=>(r,q,d)=>hypot(here.x-r.x-q.x,here.z-r.z-q.z)<d&&pastime?.kind!=='nid',angleVers13=(r,q,h)=>atan2(-(here.x-r.x-q.x),-(here.z-r.z-q.z))-(q.h||0)
const pierre13=0xd9c8a6,creux13=0xb9a684,arete13=0xebdec2,mousse13=0x6f8f4a
const margelle13=(M,a0,a1,A,B,e,y0,y1,c,{l=10,n=2,b=.014}={})=>{const j=.0045/A,P=(h,r,y)=>[sin(h)*(A+e*r),y,-cos(h)*(B+e*r)],R9=h=>v13.un([sin(h)/A,0,-cos(h)/B]),q=b/e,h0=a0+j,h1=a1-j,L=e/2;M.color(c)
 for(const [r0,ya,r1,yb,ny,s,k] of [[q,y1,1-q,y1,1,0,1.06],[1-q,y1,1,y1-b,.7,.7,1.16],[1,y1-b,1,y0,0,1,1],[q,y1,0,y1-b,.7,-.7,1.10],[0,y1-b,0,y0,0,-1,.82]]){M.mesure((h1-h0)*(A+e/2)/2,max(abs(r1-r0)*e,abs(yb-ya))/2);const f=M.n;for(let i=0;i<=n;i++){const h=mix(h0,h1,i/n),d=R9(h),u=(i/n-.5)*(h1-h0)*(A+e/2),w=max(abs(r1-r0)*e,abs(yb-ya))/2;for(const [r,y,v] of [[r0,ya,-w],[r1,yb,w]])M.vert(...P(h,r,y),d[0]*s,ny,d[2]*s,u,v,l,0,0,k)}M.demi=0;for(let i=0;i<n;i++){const m=f+i*2;facette13(M,m,m+1,m+3);facette13(M,m,m+3,m+2)}}
 for(const [h,g] of [[h0,-1],[h1,1]]){const Q=[P(h,0,y0),P(h,0,y1-b),P(h,q,y1),P(h,1-q,y1),P(h,1,y1-b),P(h,1,y0)];face13(M,Q,[g*cos(h),0,g*sin(h)],Q.map((_,i)=>[[-L,0],[-L,.1],[-L*.8,.12],[L*.8,.12],[L,.1],[L,0]][i]),c,l,{k:.70})}}
const nenuphar13=(M,x,y,z,r,a,c=0x4f9445)=>{const n=13,l=6;M.color(c);const m=M.vert(x+sin(a)*r*.10,y,z-cos(a)*r*.10,0,1,0,0,0,l,0,0,.80);for(let i=0;i<=n;i++){const h=a+.24+i*(tau-.48)/n,k=i%2?1.12:.96;M.vert(x+sin(h)*r*.72,y+.0035,z-cos(h)*r*.72,0,1,0,sin(h)*r*.7,cos(h)*r*.7,l,0,0,k)}M.color(mixColor(c,0xb06a3a,.30));const b=M.n;for(let i=0;i<=n;i++){const h=a+.24+i*(tau-.48)/n,q=r*(1+.03*sin(h*5));M.vert(x+sin(h)*q,y+.0095+.004*sin(h*3+a),z-cos(h)*q,-sin(h)*.5,1,cos(h)*.5,sin(h)*r,cos(h)*r,l,0,0,1.15)}for(let i=0;i<n;i++){facette13(M,m,m+1+i,m+2+i);facette13(M,m+1+i,b+i,b+i+1);facette13(M,m+1+i,b+i+1,m+2+i)}}
const lotus13=(M,x,y,z,r,c,o=1)=>{for(const [n,q,lev,d,k] of [[8,1,.34,0,.96],[7,.80,.72,.4,1.06],[5,.52,1.10,.1,1.14]])for(let i=0;i<n;i++){const a=i*tau/n+d,s=sin(a),w=-cos(a),L=r*q,m=lev/(o*1.05);nappe13(M,2,2,(u,v)=>{const e=(u*2-1)*L*.34*sin(PI*(.16+.80*v))**.8,R9=L*(.12+.88*v)*cos(m*v*.9),h=L*(.10+.95*v)*sin(m*(.55+.45*v))+abs(u*2-1)**2*L*.10;return [x+s*R9-w*e,y+h,z+w*R9+s*e]},c,0,{vers:[-s*.4,1,-w*.4],dos:.0014,k:(u,v)=>k*(.80+.32*v)})}M.lathe(x,y+r*.10,z,[[r*.10,0],[r*.20,r*.16],[r*.15,r*.22],[0,r*.22]],0xf6c83c,0,7)}
const folio13=(M,p,d,n,l,w,c,k=1,la=6)=>{const s=v13.un(v13.croix(d,n)),m=v13.plus(v13.plus(p,d,l*.45),n,-w*.35),q=v13.plus(p,d,l);M.color(c);for(const e of [-1,1])facette9(M,[p,v13.plus(m,s,e*w),q],[0,1,2].map(i=>n[i]+s[i]*e*.45),[[0,0],[l*.45,w],[l,0]],la,[k*.86,k*1.04,k*1.10])}
const limbe13=(M,p,d,n,l,w,c,{dehors=n,k0=.5,k1=1.1,ploie=.24,fond=.5,g=g9.feuille}={})=>{const s=v13.croix(d,n);M.color(c);for(const e of [-1,1]){const m=M.n;for(const [u,v] of [[0,0],[.17,.60],[.45,1],[.76,.68],[1,0]]){const h=v*w*.34-ploie*u*u*l,N=v13.un([0,1,2].map(q=>mix(n[q]-e*s[q]*.42*v+d[q]*u*.5,dehors[q],fond)));M.vert(...[0,1,2].map(q=>p[q]+d[q]*u*l+s[q]*v*e*w+n[q]*h),...N,u*l,v*.11,g,0,0,mix(k0,k1,min(1,u*1.25)))}for(let i=1;i<4;i++)facette13(M,m,m+i,m+i+1)}}
const grimpe13=(M,P,N,c=0x4f8a3a,{pas=.05,t=.030,g=dice(7)}={})=>{const L=courbe29(P,3);M.strand(L,u=>.0055*(1-.6*u),0x6a5a3a,3,3);let i=0;for(const p of pas13(L,pas)){const e=i++%2?1:-1,d=v13.un(v13.plus(v13.croix(N,[0,1,0]),[0,1,0],g(-.2,.7)).map((v,j)=>j===1?v:v*e));folio13(M,v13.plus(p,N,.006),d,v13.un(v13.plus(N,[0,.4,0])),t*g(.8,1.3),t*.42,[c,mixColor(c,0xb8e07a,.35),mixColor(c,0x1a3a1a,.25)][i%3])}}
Object.assign(mobilier13,{
 citronnier:M=>{const b=g9.bois,g=g9.metal,cr=0xf2e8d4,v=0x3f8791,ft=g9.feuille,r=dice(733),un=(x,y,z)=>{const l=hypot(x,y,z)||1;return [x/l,y/l,z/l]},Y=1.52,O=(h,a)=>{const k=sqrt(max(0,1-h*h));return [sin(a)*k,h,cos(a)*k]},tour9=o=>{const q=un(o[0]*o[1],o[1]*o[1]-1,o[2]*o[1]);return [q,[o[1]*q[2]-o[2]*q[1],o[2]*q[0]-o[0]*q[2],o[0]*q[1]-o[1]*q[0]]]}
  for(const s of [-1,1])for(const q of [-1,1]){pave13(M,s*.247,.247,q*.247,.066,.494,.066,cr,b,{b:.008,skip:'u'});M.lathe(s*.247,.494,q*.247,[[.024,0],[.014,.010],[.034,.040],[0,.072]],cr,b,7)}for(let i=0;i<4;i++)M.at(0,0,0,i*PI/2,()=>{panneau13(M,0,.255,-.254,.432,.330,{c:cr,c2:v,b:.046,ch:.034,chevilles:false});for(const y of [.128,.382]){galon13(M,[[.282,y,-.2815],[-.282,y,-.2815]],.022,[0,0,-1],0x3a3844,g,{dz:.0006});for(const x of [-.247,.247,0])clou13(M,[x,y,-.2822],[0,0,-1],.0072,0x7a7684,g,5)}})
  moule13(M,rect13(.440,.440),[[-.004,.418],{c:cr},[.022,.420],{c:cr,k:1.1},[.026,.436],{c:cr,k:1.12},[.016,.446],{c:cr,k:1.1},[-.006,.446],{c:cr,k:.8},[-.010,.420]]);nappe13(M,4,4,(x,z)=>[(x-.5)*.44,.422+.034*sin(PI*x)*sin(PI*z)+.004*sin(x*19+z*23),(z-.5)*.44],0x4a3222,g9.mat,{k:(x,z)=>.86+.22*sin(x*31+z*17)});for(const [x,z,c] of [[-.13,.09,0x9a8a78],[.12,-.13,0x6f8f4a]])M.ball(x,.452,z,.024,.013,.021,c,g9.mat,5)
  M.strand(courbe29([[0,.42,0],[.022,.66,.012],[-.018,.90,-.006],[.004,1.14,.0]],3),u=>.036-.011*u,0x8a6a48,3,8);for(const [x,y,z] of [[.17,1.32,.08],[-.18,1.31,-.05],[.03,1.33,-.18],[-.05,1.32,.17]])M.strand([[0,1.06,0],[x*.50,1.17,z*.50],[x,y,z]],u=>.019-.007*u,0x8a6a48,3,6)
  const N9=35,R9=.330,fleuris=[3,7,10,14,17,20,23,27,31],B=Array.from({length:N9},(_,i)=>O(1-2*(i+.5)/N9,i*2.39996+r(-.10,.10))),bosse=o=>{let e=0;for(const q of B)e=max(e,Math.exp((o[0]*q[0]+o[1]*q[1]+o[2]*q[2]-1)/.045));return e},vert9=[0x2a7a4a,0x378f50,0x55ab58,0x7cc466],jour9=o=>mix(.70,1.12,smooth13(-.9,.8,o[1]))
  nappe13(M,13,8,(u,v)=>{const a=u*tau,h=(v-.5)*PI,o=[sin(a)*cos(h),sin(h),cos(a)*cos(h)],R=.298+.030*bosse(o);return [o[0]*R,Y+o[1]*R*.97,o[2]*R]},0x23643c,ft,{centre:[0,Y,0],boucle:true,k:(u,v)=>.62*jour9([0,sin((v-.5)*PI),0])})
  B.forEach((o,i)=>{const [t0,t1]=tour9(o),R=R9+r(-.012,.016),p=[o[0]*R,Y+o[1]*R*.97,o[2]*R],ton=(i*5)%7<3?1:0,l9=r(.94,1.06);for(const [n9,el,l,w,av,k0,k1,c,fond] of [[6,-.20,.128,.0335,0,.46,1.0,0,.62],[5,.34,.106,.0300,.012,.56,1.10,1,.52],[3,.92,.072,.0200,.020,.80,1.22,2,.40]]){if(n9===3&&fleuris.includes(i))continue;for(let j=0;j<n9;j++){const a=(j+n9*.13)*tau/n9+i*1.7+r(-.16,.16),h=v13.un([0,1,2].map(q=>t0[q]*cos(a)+t1[q]*sin(a)-(q===1?.22:0))),e=el+r(-.07,.07),d=v13.un([0,1,2].map(q=>h[q]*cos(e)+o[q]*sin(e))),n=v13.un(v13.plus(o,d,-v13.dot(o,d)));limbe13(M,v13.plus(p,o,av),d,n,l*l9*r(.92,1.08),w*l9,vert9[min(3,c+ton)],{dehors:o,k0:k0*jour9(o),k1:k1*jour9(o)*r(.92,1.08),fond})}}})
  for(const i of fleuris){const o=B[i],[t0,t1]=tour9(o),p=[o[0]*.372,Y+o[1]*.372*.97,o[2]*.372];for(let j=0;j<5;j++){const a=j*tau/5+i,d=v13.un([0,1,2].map(q=>t0[q]*cos(a)+t1[q]*sin(a)+o[q]*.40)),n=v13.un(v13.plus(o,d,-v13.dot(o,d)));feuille12(M,p,d,n,.042,.0130,0xffffff,1.16,0,g9.velours)}M.color(0xffcf4a);const m=M.vert(...v13.plus(p,o,.014),...o,0,0,g9.mat);for(let j=0;j<6;j++){const a=j*tau/5,q=[0,1,2].map(k=>t0[k]*cos(a)+t1[k]*sin(a));M.vert(...v13.plus(v13.plus(p,o,.004),q,.0095),...v13.un(v13.plus(q,o,.5)),0,0,g9.mat,0,0,.86);if(j)facette13(M,m,m+j,m+j+1)}}
  const citron=(x,y,z,ry,e,o={},c=0xf2f04a)=>M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[0,-.137],[.0095,-.130],[.0165,-.119],[.0340,-.100],[.0445,-.078],[.0460,-.054],[.0370,-.030],[.0190,-.012],[0,-.004]].map(q=>[q[0]*e,q[1]*e]),c,g9.mat,9);M.lathe(0,0,0,[[.0150*e,-.0075],[0,.0040]],0x4c8a44,ft,5)},o)
  ;[[.55,.60,.93],[2.95,.20,1.06],[5.30,.44,1],[1.72,-.02,1.02],[4.16,.02,.95],[.02,.08,1.08],[2.30,.62,.90],[3.52,.52,.98],[5.92,-.12,.94]].forEach(([a,h,e],i)=>{const q=sqrt(1-h*h),x=sin(a),z=cos(a),at=(R,y)=>[x*R,Y+y,z*R],S9=at(q*.25,h*.25),A=at(q*.385,h*.385+.030),H=at(min(.418,q*.40+.040),h*.36-.062);M.strand(courbe29([S9,A,[(A[0]+H[0])/2+x*.012,mix(A[1],H[1],.30),(A[2]+H[2])/2+z*.012],H],2),u=>.0066-.0030*u,0x6f8a42,3,3);citron(...H,i*1.3,e,{rx:.05*sin(i*2),rz:.05*cos(i*3)},i%4===3?0xd9ee5a:0xf2f04a)
   for(const [g8,el,l] of [[-.80-.1*(i%3),-.12,.112],[1.30+.15*(i%2),.16,.094],[.25,.62,.082]].slice(0,i<5?3:2)){const d=v13.un([x*cos(g8)*cos(el)+z*sin(g8),sin(el)-.14,z*cos(g8)*cos(el)-x*sin(g8)]),n=v13.un(v13.plus([0,1,0],d,-d[1]));limbe13(M,A,d,n,l,l*.27,vert9[i%2+2],{dehors:[x*.5,.85,z*.5],k0:.72,k1:1.10,fond:.4,ploie:.42})}})
  M.at(.262,.047,-.385,.2,()=>citron(0,0,0,0,1),{rz:-PI/2+.05});souris13(M,.205,.076,-.380,.35,{s:1.05,queue:-1})},
 nympheas:M=>{const A=.790,B=.670,f0=M.n,r=dice(61);M.lathe(0,0,0,[[A+.205,-.02],[A+.205,.040],[A+.180,.058],[A+.158,.075],[A+.150,.310]],creux13,2,36,{sz:(B+.15)/(A+.15)});for(let i=0;i<16;i++){const c=[0xdccbaa,0xcfbd9a,0xe4d6b8,0xd6c6a2][(i*7)%4];margelle13(M,i*tau/16,(i+1)*tau/16,A-.015,B-.015,.205,.302,.388+.004*(i%3),c)}
  M.lathe(0,0,0,[[A+.184,.312],[A+.184,.376],[A-.006,.376],[A-.006,.312]],0x9a8a6c,10,32,{sz:B/A});nappe13(M,36,1,(u,v)=>[sin(u*tau)*A,mix(.12,.312,v),-cos(u*tau)*B],0x6a7a6c,10,{centre:[0,.2,0],boucle:true,dedans:true,k:(u,v)=>.55+.45*v});fond13(M,oval13(A,B,26),.125,0x2a4a54,0,{k:.9});if(!layered)fond13(M,oval13(A,B,26),.286,0x5fb6cf,0)
  for(let i=0;i<9;i++){const a=i*2.4,q=.62*sqrt((i+.5)/9);M.ball(sin(a)*q,.135,-cos(a)*q*.84,.050,.022,.042,[0xc9b896,0x9a9a86,0x8a8f8a][i%3],0,5)}
  for(const [x,z,q,a,c] of [[-.36,-.22,.165,.4,0x4f9445],[.10,-.36,.135,2,0x5fa04a],[.38,.06,.155,4,0x4f9445],[-.12,.28,.145,1,0x5fa04a],[-.52,.14,.115,3,0x4a8a42],[.24,.38,.105,5,0x5fa04a],[.52,-.20,.095,.9,0x4a8a42]])nenuphar13(M,x,.2905,z,q,a,c);lotus13(M,-.32,.296,-.18,.098,0xf6b8d0,1);lotus13(M,.40,.296,.10,.090,0xfff6ee,1.2);lotus13(M,-.10,.296,.31,.066,0xf08ab4,.62)
  for(const [x,z,h] of [[-.60,.36,.98],[-.53,.42,1.12],[-.66,.27,.86]]){M.strand([[x,.18,z],[x-.015,h*.62,z+.015],[x-.03,h-.10,z+.02]],()=>.0085,0x6a9a44,0,5,{sway:.012});M.lathe(x-.032,h-.12,z+.021,[[.008,0],[.024,.014],[.025,.110],[.012,.132],[.004,.150],[0,.190]],0x6a3f24,9,8,{sway:.012})}for(const [x,z,dx,dz,h] of [[-.62,.33,-.10,.02,.72],[-.57,.40,.12,-.05,.80],[-.50,.43,.05,.10,.62],[-.67,.30,-.04,-.12,.66]])nappe13(M,2,5,(u,v)=>{const w=.017*(1-v**2.2)+.001;return [x+dx*v*v*1.6+(u-.5)*2*w*.8,.18+h*(v-.22*v**3),z+dz*v*v*1.6+(u-.5)*2*w*.6+abs(u-.5)*.008]},0x6fa84a,6,{vers:[.3,.2,-1],dos:.0012,k:(u,v)=>.74+.42*v})
  M.at(.540,.394,-.560,-.62,()=>{sculpte13(M,'grenouille',0,0,0,{c:0x6cb048,l:0,patine:.85,teinte:(x,y,z,k)=>z<-.050&&y<.066&&abs(x)<.046?0xe2ecae:y<.018?0x5a9a3c:(sin(x*210)*sin(z*170)>.55&&y>.05?0x4f8f38:0x6cb048)});for(const s of [-1,1]){M.ball(s*.0310,.1165,-.0475,.0115,.0120,.0080,0xf6d84a,0,7);M.ball(s*.0318,.1165,-.0535,.0044,.0078,.0036,0x120c08,0,5)}couronne13(M,0,.118,-.022,.021,{c:0xf0b445,v:0xb02a3a,n:5,rx:-.14})},{s:1.42});
  M.at(-.700,.392,-.470,2.42,()=>{souris13(M,0,0,0,0,{s:1.15});M.strand([[-.012,.040,-.045],[-.006,.110,-.120],[0,.205,-.260]],u=>.0040-.0024*u,0x8a5a34,3,4)});{const a=2.42,q=(x,y,z)=>[-.700+x*cos(a)+z*sin(a),.392+y,-.470-x*sin(a)+z*cos(a)],t9=q(0,.205,-.260);M.strand([t9,[t9[0]*.98,.40,t9[2]*.98+.01],[t9[0]*.96,.300,t9[2]*.96+.02]],()=>.0011,0xf4f0e6,0,3);M.lathe(t9[0]*.96,.284,t9[2]*.96+.02,[[0,0],[.012,.012],[.012,.018],[.004,.030],[.002,.042]],0xd8342a,0,7)}
  M.glaze(f0,(x,y,z,nx,ny)=>y<.30&&ny<.5&&hypot(x/(A+.1),z/(B+.1))>1?mix(.66,1,clamp(y/.22)):1);for(const [x,z,q] of [[.80,-.54,.12],[-.84,-.42,.14],[.72,.62,.13],[-.30,-.86,.10]])futaie.touffe(M,x,.08,z,q,{graine:floor(abs(x)*90),fleurs:[0xffffff,0x9f8ae0],n:6,nf:4})},
})
for(const k of ['citronnier','nympheas'])furnishings[k].make=mobilier13[k]
{const eau0=vivants29.bassin,piece13=(g,x,y,z,fn)=>{const h=group(g,x,y,z),M=metier9();fn(M);M.build(h,{cast:false});return h}
 vivants29.bassin=g=>{const f=eau0(g),P=[[0xf0702a,0xfff2e2],[0xf6efe4,0xd8402a]].map(([c,c2],i)=>{const h=group(g,0,.255,0),corps=piece13(h,0,0,0,M=>{membre13(M,[[0,0,-.092],[0,.002,-.070],[0,.003,-.020],[0,.002,.040],[0,0,.080]],[.006,.019,.027,.017,.005],[.005,.014,.019,.013,.007],c,g9.email,8,{bouts:'ab'});for(const [z,q] of [[-.045,.018],[.020,.015]])M.ball(.004,.012,z,q,.010,q*1.1,c2,g9.email,6);for(const s of [-1,1])face13(M,[[s*.016,0,-.030],[s*.050,-.002,-.006],[s*.020,0,.004]],[0,1,0],[[0,0],[.03,.02],[0,.03]],c2,g9.etoffe)}),q=piece13(h,0,0,.076,M=>{for(const s of [-1,1])face13(M,[[0,.002,0],[s*.030,.002,.052],[s*.006,.002,.034]],[0,1,0],[[0,0],[.03,.05],[0,.03]],c2,g9.etoffe)});return {h,q,i}});let a=.4,v=.22
  return (r,d,q)=>{f?.(r,d,q);const pr=r?hypot(here.x-r.x-q.x,here.z-r.z-q.z)<1.9:false;v+=((pr?.42:.22)-v)*min(1,(d||0));a+=v*(d||0);for(const {h,q:b,i} of P){const s=i?-1:1,x=s*a*(1-.18*i)+i*2.2,R9=(i?.40:.58)+.05*sin(a*1.7+i);h.position.set(sin(x)*R9,.252+.012*sin(a*2+i),-cos(x)*R9*.82);h.rotation.y=atan2(-cos(x)*s,-sin(x)*.82*s)+.10*sin(a*14+i);b.rotation.y=.55*sin(t*(3+v*9)+i*2)}}}}
Object.assign(mobilier13,{
 statue_heros:M=>{const c=0xd6cab2,p=pierre13,f0=M.n,br=0xb08a3e;moule13(M,rect13(1.170,.920),[[.030,-.02],{c:creux13,l:10},[.030,.062],{c:arete13,l:10},[.014,.080],{c:p,l:10},[-.028,.098],{c:creux13,l:10},[-.050,.124],{c:p,l:2},[-.050,.432],{c:arete13,l:10},[-.036,.446],{c:p,l:10},[-.010,.470],{c:arete13,l:10},[.006,.486],{c:arete13,l:10},[.006,.546],{c:arete13,l:10},[-.010,.562]]);fond13(M,decale13(rect13(1.170,.920),-.010),.562,arete13,10)
  for(const [z,ry] of [[-.4115,0],[.4115,PI]])M.at(0,.278,z,ry,()=>{cadre13(M,0,0,0,rect13(.74,.200),[[.020,0],{c:arete13,l:10},[.012,.014],{c:p,l:10},[-.008,.004]]);if(ry)return;for(const s of [-1,1])for(let i=0;i<7;i++){const a=2.86-i*.36,x=s*sin(a)*.104,y=cos(a)*.074;for(const e of [-1,1])M.at(x,y,-.004,0,()=>{for(const q of [-1,1])face13(M,[[0,-.006,0],[q*.0095,.012,0],[0,.040,0],[0,.013,-.0065]],[q*.6,.05,-.8],[[0,0],[.01,.02],[0,.04],[0,.02]],e>0?br:0xc9a04c,0,{k:q>0?1.1:.86})},{rz:-atan2(-s*cos(a),sin(a))-e*.55})}M.ball(0,-.076,-.008,.013,.010,.008,0xc9a04c,0,6);for(const s of [-1,1])incruste13(M,etoile13(.034,br,0x8a6a2c,{n:4,r2:.38,x:s*.235,l:0}),(a,q)=>[a,q,-.004],[0,0,-1])})
  for(const s of [-1,1])M.at(s*.5365,.278,0,-s*PI/2,()=>cadre13(M,0,0,0,rect13(.52,.200),[[.020,0],{c:arete13,l:10},[.012,.014],{c:p,l:10},[-.008,.004]]))
  M.at=()=>M;try{gisant12(M,c)}finally{delete M.at}
  M.at(.532,0,-.272,.10,()=>{M.lathe(0,.562,0,[[.004,0],[.030,.045],[.040,.100],[.044,.645]],mixColor(c,0xffffff,.10),17,4,{sz:.30});membre13(M,courbe29([[-.150,1.196,0],[-.085,1.216,0],[0,1.210,0],[.085,1.216,0],[.150,1.196,0]],2),u=>.017+.006*abs(u*2-1),u=>.017+.006*abs(u*2-1),c,17,6,{p:3,S:[0,0,1],bouts:'ab'});M.lathe(0,1.222,0,[[.021,0],[.019,.030],[.023,.060],[.019,.100],[.022,.140]],c,17,8);M.lathe(0,1.362,0,[[.018,0],[.038,.020],[.040,.040],[.026,.062],[0,.070]],mixColor(c,0xffffff,.10),17,9)})
  M.at(.010,2.146,.020,.65,()=>{sculpte13(M,'oiseau',0,0,0,{s:1.10,c:0xf6f2ea,l:0,patine:.8,teinte:(x,y,z)=>z<-.088?0xe8a43c:z>.075?0xd9d6d6:0xf6f2ea});for(const e of [-1,1]){M.ball(e*.0268,.155,-.0750,.0055,.0060,.0048,0x1a1010,0,5);M.strand([[e*.017,.034,0],[e*.018,.004,-.004],[e*.020,.001,-.024]],()=>.0034,0xe07a52,0,4)}})
  M.at(-.400,.5635,-.355,.10,()=>{souris13(M,0,0,0,0,{s:1.30,queue:-1});M.strand([[.050,.0,-.030],[.050,.092,-.030]],()=>.0034,0xb9c6d6,0,4);M.strand([[.034,.064,-.030],[.066,.064,-.030]],()=>.0034,0xd9a441,0,4);M.lathe(-.040,.048,-.036,[[.030,0],[.030,.004],[.008,.010],[0,.011]],0xb5813f,3,9,{rx:-PI/2,ry:.35});M.lathe(-.040,.048,-.036,[[.0315,-.001],[.0335,.002],[.0310,.005]],0x9fb2cc,0,9,{rx:-PI/2,ry:.35})})
  M.glaze(f0,(x,y,z,nx,ny)=>y<.56?mix(.72,1,clamp(y/.16))*(ny>.6&&y>.1?1.04:1):1);const r=dice(5);for(let i=0;i<5;i++)futaie.touffe(M,r(-.50,.50),.05,-.475+r(-.02,.02),.085,{graine:300+i,fleurs:i%2?[0xffffff]:null,n:5,nf:i%2?3:0,c:0x5f8f45});for(const [x,y,z,q] of [[-.52,.105,.30,.07],[.50,.100,-.36,.06]])M.ball(x,y,z,q,q*.26,q*.8,mousse13,6,6)},
 four_pain:M=>{const p=pierre13,f0=M.n,m=0,r=dice(12);
  for(const s of [-1,1])moule13(M,rect13(.330,1.060).map(q=>[q[0]+s*.525,q[1]+.045]),[[.020,-.02],{c:creux13,l:2},[.020,.070],{c:arete13,l:10},[0,.090],{c:p,l:2},[0,.720]]);M.box(0,.360,.440,.740,.720,.270,creux13,2,{skip:'ut'});M.box(0,.050,-.06,.740,.080,.760,creux13,10,{skip:'ub'});M.box(0,.660,-.330,.740,.130,.310,p,2,{skip:'t'});M.box(0,.330,.300,.740,.600,.010,0x2a1c14,0,{skip:'b'})
  for(let i=0;i<7;i++){const x=(i-3)*.108;M.box(x,.648+.016*(1-(x/.38)**2),-.492,.100,.140,.030,i===3?arete13:i%2?0xdccbaa:0xcfbd9a,10,{skip:'b',rz:-x*.42})}
  for(const [x,y,q,z] of [[-.285,.155,.060,0],[-.160,.150,.055,.03],[-.040,.158,.062,-.02],[.085,.150,.055,.02],[.210,.158,.062,0],[.310,.148,.050,.03],[-.220,.258,.052,.02],[-.100,.262,.058,-.01],[.030,.260,.054,.03],[.155,.264,.056,0],[-.160,.358,.052,0],[-.030,.360,.054,.02],[.095,.358,.050,-.01]])M.at(x,y,-.150+z,0,()=>{M.lathe(0,0,0,[[q,-.24],[q*1.02,.24]],[0x8a5a34,0x7a4a2c,0x9a6a3c][floor(r(3))],3,8,{rx:PI/2,rz:r(tau)});M.at(0,0,-.2405,0,()=>{for(const [e,cc,o] of [[q*.96,0xe0b67a,0],[q*.62,0xc9965a,.0006],[q*.34,0xe8c48c,.0012]])fond13(M,oval13(e,e,8),o,cc,0,{plat:false})},{rx:-PI/2})})
  {const C=rect13(1.480,1.200,.030,2).map(q=>[q[0],q[1]+.030]);moule13(M,C,[[-.030,.712],{c:creux13,l:10},[0,.720],{c:p,l:10},[0,.768],{c:arete13,l:10},[-.018,.786]]);fond13(M,decale13(C,-.018),.786,arete13,10)}
  const D=.615,sz=.88,z0=.100,dome=ligne13([[D,.095],[.610,.180],[.575,.310],[.485,.440],[.350,.535],[.185,.592],[0,.610]]);M.lathe(0,.786,z0,[[D+.028,0],[D+.028,.085],[D+.006,.100]],0xb5603f,7,30,{sz,arc:tau-.84,from:.42});for(const [v0,v1,nv,g0,nu] of [[0,.34,3,.42,30],[.34,1,5,0,34]])nappe13(M,nu,nv,(u,w)=>{const v=mix(v0,v1,w),[q,y]=dome(v),a=mix(g0,tau-g0,u),e=1+.010*sin(a*5+v*7)*sin(v*PI);return [sin(a)*q*e,.786+y,z0-cos(a)*q*sz*e]},0xdca878,1,{centre:[0,.9,z0],boucle:!g0,k:(u,w)=>{const v=mix(v0,v1,w),a=mix(g0,tau-g0,u)/tau;return .88+.10*sin(a*31+v*9)+.10*v},uv:(u,w)=>[mix(g0,tau-g0,u)/tau*3.4,mix(v0,v1,w)*1.1]})
  const paroi=(a,v,h=0)=>{const [q,y]=dome(v),n=v13.un([sin(a),.35+1.3*v,-cos(a)]);return {p:v13.plus([sin(a)*q,.786+y,z0-cos(a)*q*sz],n,h),n}};for(const [a0,v0,L] of [[.95,.30,[[0,0],[1,0],[2,0],[.5,1],[1.5,1],[1,2]]],[-1.35,.22,[[0,0],[1,0],[.5,1],[1.5,1],[1,2]]],[2.7,.38,[[0,0],[1,0],[.5,1],[-.5,1]]]])for(const [i,j] of L){const v=v0+j*.080,q=dome(v)[0],w=.128/max(.2,q),a=a0+(i-1)*w,o=paroi(a,v,.004),t9=paroi(a,v+.05).p,up=v13.un(v13.moins(t9,paroi(a,v-.05).p)),sd=v13.un(v13.croix(up,o.n)),P=[[-.056,-.030],[.056,-.030],[.056,.030],[-.056,.030]].map(([x,y])=>v13.plus(v13.plus(o.p,sd,x),up,y));face13(M,P,o.n,[[-.056,-.03],[.056,-.03],[.056,.03],[-.056,.03]],[0xb5603f,0xa8503a,0xc47a55][(i*5+j*3+7)%3|0],0,{k:.96});P.forEach((p1,k)=>{const p2=P[(k+1)%4],n=v13.un(v13.moins(v13.mix(p1,p2,.5),o.p));face13(M,[p1,p2,v13.plus(p2,o.n,-.014),v13.plus(p1,o.n,-.014)],n,[[0,0],[.1,0],[.1,.01],[0,.01]],0x7a3f2c,0,{k:.8})})}
  for(const s of [-1,1])M.box(s*.300,.866,-.440,.120,.160,.230,p,10,{skip:'u'});for(let i=0;i<9;i++){const a=PI*(i/8)-PI/2,q=.300;M.at(sin(a)*q,.940+cos(a)*q*.92,-.440,0,()=>M.box(0,0,0,.122,.112,.230+(i===4?.030:0),i===4?arete13:i%2?0xdccbaa:0xcbb894,10,{soft:.16}),{rz:-a})}for(const [P,N,k] of [[[[-.32,.79,.02],[.32,.79,.02],[.32,1.20,.02],[-.32,1.20,.02]],[0,0,-1],.8],[[[-.32,.79,-.38],[-.32,.79,.02],[-.32,1.20,.02],[-.32,1.20,-.38]],[1,0,0],1],[[[.32,.79,-.38],[.32,.79,.02],[.32,1.20,.02],[.32,1.20,-.38]],[-1,0,0],1],[[[-.32,1.18,-.38],[.32,1.18,-.38],[.32,1.18,.02],[-.32,1.18,.02]],[0,-1,0],.6]])face13(M,P,N,[[0,0],[.6,0],[.6,.4],[0,.4]],0x4a2a1c,0,{k});M.box(0,.791,-.24,.62,.010,.56,0x3a2a22,0,{skip:'u'});for(const [x,z,w] of [[-.10,-.17,.20],[.09,-.13,.18],[0,-.26,.26]])M.box(x,.806,z,w,.026,.075,0xff6a1e,0,{glow:-1.1,skip:'u',ry:x*3});for(const [x,a] of [[-.09,.5],[.07,-.4],[0,1.4]])M.cyl(x,.826,-.235,.024,.021,.200,0x3a2018,0,6,{rz:PI/2,ry:a})
  moule13(M,rect13(.300,.260).map(q=>[q[0],q[1]-.250]),[[.022,1.215],{c:creux13,l:10},[.022,1.262],{c:arete13,l:10},[0,1.280],{c:p,l:2},[0,1.820],{c:arete13,l:10},[.034,1.846],{c:arete13,l:10},[.034,1.888],{c:p,l:10},[-.010,1.905]]);fond13(M,rect13(.280,.240).map(q=>[q[0],q[1]-.250]),1.905,creux13,10);M.lathe(0,1.900,-.250,[[.088,0],[.100,.020],[.084,.050],[.090,.150],[.102,.162],[.098,.180],[.076,.180],[.072,.060]],0xb5603f,0,12)
  {const P=courbe29([[-.070,1.500,0],[-.030,1.560,-.010],[.052,1.620,0],[.082,1.570,0],[.040,1.530,0],[0,1.545,.006],[-.040,1.530,0],[-.082,1.570,0],[-.052,1.620,0],[.030,1.560,.010],[.070,1.500,0]],2).map(q=>[q[0],q[1],q[2]-.402]);membre13(M,P,u=>.0145+.007*sin(PI*u),u=>.0145+.007*sin(PI*u),0xb8702c,m,6,{S:[0,0,1],k:(u,h)=>.84+.26*sin(h),bouts:'ab'});M.strand([[0,1.700,-.380],[0,1.630,-.402]],()=>.0040,iron,0,3)}
  for(const [x,z,a,s] of [[-.600,-.375,.3,1],[-.560,-.215,-.4,.92]]){M.ball(x,.834,z,.094*s,.054*s,.064*s,0xc27c36,0,11,{ry:a,shade:.35});for(const q of [-.036,0,.036])M.strand([[x+cos(a)*q-sin(a)*.030,.880*1+.0025-(abs(q)*.10),z-sin(a)*q-cos(a)*.030],[x+cos(a)*(q+.010),.8885-abs(q)*.12,z-sin(a)*(q+.010)],[x+cos(a)*(q+.020)+sin(a)*.030,.8825-abs(q)*.10,z-sin(a)*(q+.020)+cos(a)*.030]],()=>.0050,0xf0d09a,0,4)}
  M.at(.690,.020,-.600,0,()=>{M.strand([[0,0,0],[0,1.200,0]],()=>.0165,0xb07a45,3,7);decoupe13(M,[[-.020,1.140],[.020,1.140],[.050,1.200],[.105,1.240],[.110,1.420],[.080,1.480],[0,1.500],[-.080,1.480],[-.110,1.420],[-.105,1.240],[-.050,1.200]].map(q=>[q[0],q[1]]),.018,0xc08a52,{l:3,b:.005})},{rx:.205,rz:.02});M.at(-.655,.788,-.110,.55,()=>{souris13(M,0,0,0,0,{s:1.45});M.lathe(0,.132,-.010,[[.022,0],[.023,.018]],0xfaf6ee,0,9);M.ball(0,.166,-.010,.036,.024,.034,0xffffff,0,8,{bump:.14})})
  M.glaze(f0,(x,y,z,nx,ny)=>y<.72&&ny<.6?mix(.70,1,clamp(y/.24)):1);futaie.touffe(M,-.70,.10,-.56,.13,{graine:81,fleurs:[0xf6c244],n:6,nf:4});M.ball(.66,.03,.50,.09,.04,.07,mousse13,6,6)},
})
for(const k of ['statue_heros','four_pain'])furnishings[k].make=mobilier13[k]
vivants29.fournil=g=>{fumee12(g,0,2.075,-.250,1.15,.34);return ()=>{}}
Object.assign(mobilier13,{
 pigeonnier:M=>{const cr=0xf2e8d2,bo=0x7a4a2c,bf=0x5a3626,f0=M.n,O8=(r,a0=PI/8)=>Array.from({length:8},(_,i)=>{const a=a0+i*tau/8;return [sin(a)*r,-cos(a)*r]})
  moule13(M,O8(.215),[[.030,-.02],{c:creux13,l:10},[.030,.045],{c:arete13,l:10},[.006,.062],{c:pierre13,l:10},[-.010,.230],{c:arete13,l:10},[.008,.244],{c:arete13,l:10},[.008,.272],{c:arete13,l:10},[-.030,.290]]);fond13(M,O8(.185),.290,arete13,10);M.lathe(0,.285,0,[[.082,0],[.082,.050],[.062,.075],[.060,1.420],[.084,1.450],[.084,1.500]],bo,3,8);for(let i=0;i<4;i++){const a=i*PI/2+PI/4,s=sin(a),k=-cos(a),q=(r,y)=>[s*r,y,k*r];membre13(M,courbe29([q(.060,1.180),q(.110,1.340),q(.215,1.545),q(.345,1.712)],2),()=>.026,()=>.021,bf,3,6,{p:3,S:[k,0,-s]});clou13(M,q(.088,1.235),[s,0,k],.012,0xb5813f,3,5)}
  {const z=-.2065;plein13(M,arche13(.044,.066,.135,.046,8),0,0x8a2f2a,11,{pose:(x,y)=>[x,y,z],N:[0,0,-1]});cadre13(M,0,0,z+.004,arche13(.044,.066,.135,.046,8),[[.012,0],{c:bf,l:3},[.010,.014],{c:bf,l:3},[0,.012]]);M.ball(-.024,.120,z-.004,.0048,.0048,.0048,0xd9a441,0,5);M.box(0,.058,z-.020,.120,.014,.050,arete13,10);for(const [x,c] of [[.090,0xd8344a],[-.092,0xf6c244]]){M.lathe(x,.064,z-.020,[[.010,0],[.014,.020]],0xb5603f,0,6);folio13(M,[x,.084,z-.020],[.2,1,-.2],[0,.2,-1],.024,.008,0x5f9a45,1);M.ball(x+.004,.108,z-.024,.009,.009,.009,c,0,5)}M.strand([[.072,.215,z],[.072,.222,z-.024]],()=>.0028,iron,0,3);M.lathe(.072,.186,z-.024,[[.006,0],[.0085,.004],[.0085,.024],[0,.034]],0xffd07a,0,5,{glow:-.6})}
  const T9=O8(.300),Y0=1.785,Y1=2.420;moule13(M,O8(.400),[[-.250,1.640],{c:bf,l:11},[-.030,1.720],{c:bo,l:3},[0,1.730],{c:bo,l:3},[0,1.762],{c:0x9a6a3c,l:3},[-.010,1.772]]);fond13(M,O8(.390),1.772,0x9a6a3c,11);for(let i=0;i<8;i++){const a=i*tau/8,s=sin(a),k=-cos(a),A=T9[(i+7)%8],B=T9[i];face13(M,[[A[0],Y0-.013,A[1]],[B[0],Y0-.013,B[1]],[B[0],Y1,B[1]],[A[0],Y1,A[1]]],[s,0,k],[[-.115,0],[.115,0],[.115,.64],[-.115,.64]],cr,1,{k:.97});M.at(B[0],(Y0+Y1)/2,B[1],-(a+PI/8),()=>{M.box(0,0,0,.046,Y1-Y0,.040,bo,3,{skip:'utb'})})
   const haut=i%2,y=haut?2.215:1.965;M.at(s*.2772,y,k*.2772,-a,()=>{const ar=arche13(.050,-.062,.018,.058,8);plein13(M,ar,0,0x1c1410,0,{pose:(x,w)=>[x,w,-.0022],N:[0,0,-1],mes:0});cadre13(M,0,0,0,ar,[[.020,0],{c:bf,l:3},[.017,.018],{c:bo,l:3},[.002,.018],{c:bf,l:3},[-.003,.002]]);pave13(M,0,-.074,-.044,.165,.018,.088,bo,3,{b:.004,skip:'b'});for(const e of [-1,1])M.strand([[e*.050,-.080,-.070],[e*.050,-.130,-.004]],()=>.0065,bf,3,4);if(i===4){M.lathe(0,-.062,-.030,[[.020,.006],[.044,0],[.052,.014],[.044,.026],[.026,.014]],0xc9a050,9,10);for(const [x,z] of [[-.012,-.032],[.013,-.026]])M.ball(x,-.036,z,.0125,.0165,.0125,0xe6f0ee,0,6)}})}
  moule13(M,O8(.300),[[.004,Y1-.030],{c:bf,l:3},[.026,Y1-.020],{c:bo,l:3},[.026,Y1+.016]]);
  {const R=y=>ligne13([[.500,0],[.455,.040],[.330,.200],[.215,.385],[.115,.560],[.040,.700]].map(p=>[p[0],p[1]]))(y),tu=[0xa8503a,0x9a4632,0xb85e44];fond13(M,O8(.490),Y1+.030,bf,11,{ny:-1,k:.6});for(let j=0;j<6;j++){const [r0,y0]=R(j/6),[r1,y1]=R((j+1.18)/6>1?1:(j+1.18)/6),n=max(10,Math.round(26*(1-j/7.2)));for(let i=0;i<n;i++){const a0=(i+(j%2)*.5)*tau/n,a1=a0+tau/n*.94,m=(a0+a1)/2,c9=a=>{const b=((a+PI/8)%(tau/8)+tau/8)%(tau/8)-PI/8;return cos(PI/8)/cos(b)},q=(a,r,y)=>[sin(a)*r*c9(a),Y1+.030+y,-cos(a)*r*c9(a)],nn=[sin(m),.62,-cos(m)],w=(i*7+j*3)%5===0?.012:0;face13(M,[q(a0,r0+.016,y0-.012-w),q(a1,r0+.016,y0-.012-w),q(a1,r1+.002,y1),q(a0,r1+.002,y1)],nn,[[-.05,-.07],[.05,-.07],[.05,.07],[-.05,.07]],tu[(i*5+j)%3],3,{k:.94+.12*((i*3+j)%3)/2});face13(M,[q(a0,r0+.016,y0-.012-w),q(a1,r0+.016,y0-.012-w),q(a1,r0+.004,y0-.020-w),q(a0,r0+.004,y0-.020-w)],[sin(m),-.5,-cos(m)],[[0,0],[.1,0],[.1,.01],[0,.01]],0x6a2f22,3,{k:.8})}}}
  M.lathe(0,Y1+.690,0,[[.052,0],[.056,.020],[.030,.036],[.036,.070],[.014,.096],[0,.100]],0xb95d26,0,9);if(!layered)M.cyl(0,Y1+.86,0,.005,.005,.17,iron,0,4)
  M.glaze(f0,(x,y,z,nx,ny)=>y<.29&&ny<.5?mix(.72,1,clamp(y/.14)):1);futaie.touffe(M,.24,.04,-.10,.085,{graine:161,fleurs:[0xffffff],n:5,nf:3});futaie.touffe(M,-.22,.04,.14,.10,{graine:163,n:6,nf:0});souris13(M,.035,-.001,-.300,.35,{s:1.05})},
 epouvantail:M=>{const o=livery(),p=0xe0bc6a,bo=0x7a5a3a,tc=o.main,f0=M.n;M.lathe(0,-.02,0,[[.040,0],[.036,.40],[.032,1.40]],bo,3,8);M.at(0,1.170,0,0,()=>M.lathe(0,-.530,0,[[.0215,0],[.0245,.5],[.0205,1.06]],0x8a6a44,3,7,{}),{rz:PI/2+.04});M.strand(Array.from({length:9},(_,i)=>{const a=i*1.5;return [sin(a)*.046,1.140+i*.008,-cos(a)*.046]}),()=>.008,0xc9a56b,9,4)
  const L9=ligne13([[.060,1.330],[.118,1.300],[.165,1.210],[.150,1.080],[.128,.985],[.170,.880],[.215,.760],[.246,.640],[.255,.610]]),robe=(u,v,h=0)=>{const [q,y]=L9(v),a=u*tau,pli=1+.105*sin(a*7+1)*smooth13(.45,1,v)+.04*sin(a*3)*v,dent=v>.94?.032*abs(sin(a*8.5))+.02*sin(a*3+1):0;return [sin(a)*(q*pli+h),y-dent*(v-.94)/.06,-cos(a)*(q*pli*.80+h)]};nappe13(M,30,12,(u,v)=>robe(u,v),tc,9,{centre:[0,.95,0],boucle:true,dos:.004,cdos:mixColor(tc,0,.35),k:(u,v)=>.86+.20*sin(u*tau*7+1)*smooth13(.4,1,v)-.10*v});{const P=Array.from({length:19},(_,i)=>{const q=robe(i/18,.500,.006);return q});membre13(M,P,()=>.0115,()=>.0115,0xc9a56b,9,5,{S:[0,1,0]});for(const [dx,y] of [[.018,.86],[-.014,.83]])M.strand([[.030,.985,-.118],[.030+dx,.92,-.150],[.030+dx*1.4,y,-.158]],()=>.0095,0xc9a56b,9,4)}
  for(const s of [-1,1]){const M9=ligne13([[.110,1.235],[.230,1.205],[.350,1.185],[.435,1.176]]);nappe13(M,12,4,(u,v)=>{const [x,y]=M9(v),a=u*tau,q=.074-.010*v+.024*v*v+.006*sin(a*4+v*5)*v,b9=v>.9?.016*sin(a*5):0;return [s*(x+b9),y+cos(a)*q-.030*v*(cos(a)<0?1:.2),-sin(a)*q]},tc,9,{centre:[s*.28,1.19,0],boucle:true,dos:.004,cdos:mixColor(tc,0,.35),k:(u,v)=>.84+.18*sin(u*tau*4+v*5)});for(let i=0;i<9;i++){const a=i*2.4;M.strand([[s*.415,1.176+.030*cos(a),.034*sin(a)],[s*(.500+.018*(i%3)),1.160+.062*cos(a),.060*sin(a)-.01]],u=>.0062*(1-.5*u),i%3?p:0xc99a48,0,3,{sway:.004})}}
  for(const [u,v,w,h,c,a] of [[.945,.40,.050,.044,o.two,.2],[.055,.73,.058,.050,0xe0b04a,-.18],[.86,.80,.046,.050,0x8fb0c8,.12]]){const q=robe(u,v,.004),n=v13.un([q[0],.05,q[2]]);M.at(q[0],q[1],q[2],-atan2(q[0],-q[2]),()=>{face13(M,[[-w,-h,-.001],[w,-h,-.001],[w,h,-.002],[-w,h,-.002]],[0,0,-1],[[-w,-h],[w,-h],[w,h],[-w,h]],c,9);for(const [x0,y0,x1,y1] of [[-w,-h,w,-h],[-w,h,w,h],[-w,-h,-w,h],[w,-h,w,h]])for(let i=0;i<3;i++){const f=(i+.5)/3,X=mix(x0,x1,f),Y=mix(y0,y1,f),v9=x0===x1;M.box(X,Y,-.0035,v9?.016:.0036,v9?.0036:.016,.0016,0xf4ecd8,0,{skip:'b'})}},{rz:a,rx:-.04})}
  M.lathe(0,1.322,0,[[.040,0],[.066,.012],[.110,.060],[.138,.130],[.136,.200],[.110,.262],[.060,.300],[0,.312]],0xdcc090,9,14,{sz:.95});M.strand(Array.from({length:13},(_,i)=>[sin(i*tau/12)*.060,1.332,-cos(i*tau/12)*.057]),()=>.0095,0xb98a4a,9,4);for(let i=0;i<15;i++){const a=i*tau/15+.1;M.strand([[sin(a)*.050,1.328,-cos(a)*.048],[sin(a)*.115,1.290-.012*(i%3),-cos(a)*.110],[sin(a)*.150,1.246-.020*(i%2),-cos(a)*.142]],u=>.0062*(1-.4*u),i%3?p:0xc99a48,0,3)}
  for(const s of [-1,1]){M.lathe(s*.052,1.492,-.1290,[[.0225,0],[.0235,.004],[.0150,.0065],[0,.0045]],s>0?0x2a2024:0x34508a,0,9,{rx:-PI/2});for(const a of [.8,-.8])M.at(s*.052,1.492,-.1365,0,()=>M.box(0,0,0,.022,.0030,.0016,0xf4ecd8,0,{skip:'b'}),{rz:a});M.strand([[s*.026,1.534,-.128],[s*.052,1.546,-.126],[s*.080,1.532,-.116]],()=>.0046,0x7a4a2c,0,3)}M.strand(courbe29([[-.062,1.420,-.122],[-.030,1.402,-.134],[.030,1.402,-.134],[.062,1.420,-.122]],2),()=>.0040,0x5a2a1c,0,3);for(let i=-2;i<=2;i++)M.box(i*.024,1.404+.0036*i*i,-.136,.0042,.022,.0030,0x5a2a1c,0,{skip:'b'});M.lathe(0,1.462,-.128,[[.0185,0],[.0175,.012],[.0110,.052],[.0040,.084],[0,.090]],0xe8862e,0,8,{rx:-PI/2-.06});for(const s of [-1,1])folio13(M,[0,1.474,-.130],[s*.5,.85,-.1],[0,.2,-1],.040,.009,0x6fa84a)
  M.at(0,1.560,.004,0,()=>{M.lathe(0,0,0,[[.150,-.006],[.158,0],[.156,.010],[.148,.014],[.143,.104],[.134,.122],[.110,.132],[0,.136]],0x9fb2cc,0,18);M.lathe(0,0,0,[[.142,.012],[.146,-.004]],0x4a4652,0,18);M.strand([[.040,.070,.140],[.056,.080,.220],[.078,.090,.330]],u=>.0125-.002*u,0x4a4652,0,6,{flat:1.5});ring3(M,.082,.092,.346,.014,.0045,0x4a4652,0,8,{rx:.3});for(const s of [-1,1])clou13(M,[.030+s*.014,.068,.1455],[.1,0,1],.0075,0xb9c6d6,0,5);M.strand([[0,.130,0],[0,.215,.010]],()=>.0095,0x8a5a34,3,5);for(let i=0;i<15;i++){const a=i*2.4,q=.030+.105*sqrt(i/15),h=.385-.070*(i/15);nappe13(M,1,4,(u,v)=>[sin(a)*q*v**1.3+(u-.5)*.075*sin(PI*(.12+.80*v))*cos(a),.195+(h-.195)*sin(min(1,v*1.02)*1.75)/.984,cos(a)*q*v**1.3+.012-(u-.5)*.075*sin(PI*(.12+.80*v))*sin(a)],i%4?o.hem:mixColor(o.hem,0xffffff,.4),9,{vers:[sin(a)*.6,.2,cos(a)*.6-.3],dos:.0012,k:(u,v)=>.76+.40*v})}},{rx:-.06,rz:.08})
  for(let i=0;i<9;i++){const a=PI*.5+i*PI/8;M.strand([[sin(a)*.130,1.560,-cos(a)*.122],[sin(a)*.168,1.500-.012*(i%2),-cos(a)*.160],[sin(a)*.174,1.440-.024*(i%3),-cos(a)*.166]],u=>.0068*(1-.4*u),i%3?p:0xc99a48,0,3)}
  M.at(-.428,1.095,-.105,.18,()=>{M.lathe(0,0,0,[[.182,0],[.182,.020],[0,.024]],0xa8743f,11,20,{rx:-PI/2});M.at(0,0,0,PI,()=>{M.lathe(0,0,0,[[.184,-.001],[0,0]],0x8a5a34,11,20,{rx:-PI/2});M.box(0,0,-.008,.300,.040,.014,0x6a4027,3,{skip:'b'});M.strand([[-.060,0,-.012],[0,0,-.050],[.060,0,-.012]],()=>.009,0x5a3626,9,4)});M.lathe(0,0,0,[[.178,-.006],[.194,-.002],[.194,.024],[.178,.030]],iron,0,20,{rx:-PI/2});for(const [P,c] of [[[[-.034,-.118],[.034,-.118],[.034,.118],[-.034,.118]],0xf4ecd8],[[[-.118,-.030],[.118,-.030],[.118,.034],[-.118,.034]],0xf4ecd8]])face13(M,P.map(q=>[...q,-.0262]),[0,0,-1],P,c,0);M.ball(0,.002,-.026,.032,.032,.020,0x9fb2cc,0,9);for(let i=0;i<6;i++){const a=i*tau/6+.3;clou13(M,[sin(a)*.186,cos(a)*.186,-.0245],[0,0,-1],.0085,0xb9c6d6,0,5)}},{rx:.08})
  M.at(.505,0,-.075,0,()=>{M.strand([[.055,.020,-.010],[0,1.180,0],[-.026,1.700,.006]],()=>.0145,0xa87a48,3,6);M.lathe(-.027,1.690,.006,[[.030,0],[.034,.020],[.026,.040]],0xb0302a,9,8);for(let i=0;i<16;i++){const a=i*tau/16,b9=i%2?.62:1;M.strand([[-.027+sin(a)*.022,1.715,.006+cos(a)*.020],[-.030+sin(a)*.044*b9,1.800,.008+cos(a)*.034*b9],[-.034+sin(a)*.064*b9,1.905-.014*(i%3),.010+cos(a)*.044*b9]],u=>.0105*(1-.35*u),i%3?p:0xc99a48,0,3)}},{rz:.02})
  M.at(.300,1.262,.002,-.62,()=>{sculpte13(M,'oiseau',0,0,0,{s:1.25,c:0x2a2832,l:0,patine:.6,teinte:(x,y,z)=>z<-.084?0xe0a23c:z>.07||abs(x)>.040?0x1c1a24:0x34323e});for(const e of [-1,1]){M.ball(e*.0300,.1755,-.0850,.0066,.0072,.0055,0xf6e08a,0,5);M.ball(e*.0325,.1755,-.0880,.0030,.0038,.0030,0x0c0a10,0,4);M.strand([[e*.018,.036,0],[e*.018,.006,-.002],[e*.020,-.010,-.022]],()=>.0038,0xd89a3a,0,4)}})
  M.at(-.092,.862,-.182,-.42,()=>{M.box(0,-.026,.004,.074,.062,.012,mixColor(tc,0,.18),9,{soft:.2});M.box(0,.006,-.004,.080,.010,.008,o.hem,9);souris13(M,0,-.046,.012,0,{s:.92,queue:0})},{rx:-.06});futaie.touffe(M,.10,.08,-.14,.12,{graine:91,fleurs:[0xf6c244,0xe8483f],n:6,nf:4});futaie.touffe(M,-.15,.05,.06,.09,{graine:92,fleurs:[0xffffff],n:5,nf:3})},
})
for(const k of ['pigeonnier','epouvantail'])furnishings[k].make=mobilier13[k]
Object.assign(mobilier13,{
 brouette:M=>{const bo=0x8a5a34,bf=0x6a4027,cl=0xb5813f,za=0x9fb2cc,r=dice(44)
  M.at(.500,.212,0,0,()=>{M.lathe(0,0,0,[[.150,-.023],[.194,-.023],[.194,.023],[.150,.023],[.150,-.023]],bo,3,22,{rx:PI/2});M.lathe(0,0,0,[[.190,-.026],[.2085,-.024],[.2085,.024],[.190,.026]],iron,0,24,{rx:PI/2});for(let i=0;i<8;i++){const a=i*tau/8;membre13(M,[[sin(a)*.030,cos(a)*.030,0],[sin(a)*.095,cos(a)*.095,0],[sin(a)*.156,cos(a)*.156,0]],[.017,.012,.015],[.014,.010,.012],cl,3,5,{S:[0,0,1]})}M.lathe(0,0,0,[[.012,-.074],[.026,-.070],[.030,-.046],[.044,-.028],[.044,.028],[.030,.046],[.026,.070],[.012,.074]],bf,3,10,{rx:PI/2});for(const s of [-1,1]){M.lathe(0,0,s*.048,[[.0315,-.007],[.0335,0],[.0315,.007]],iron,0,10,{rx:PI/2});M.cyl(0,0,s*.090,.010,.010,.050,iron,0,6,{rx:PI/2})}})
  for(const s of [-1,1]){const P=courbe29([[.560,.206,s*.098],[.360,.262,s*.158],[.060,.335,s*.222],[-.300,.382,s*.246],[-.500,.410,s*.262]],2);membre13(M,P,()=>.0205,()=>.0265,bf,3,6,{p:4,S:[0,0,1],bouts:'ab'});M.at(-.500,.410,s*.262,0,()=>M.lathe(0,0,0,[[.018,0],[.022,.012],[.017,.030],[.0205,.080],[.0215,.120],[.016,.138],[0,.142]],0xc99a5c,3,8),{rz:PI/2-.13});membre13(M,courbe29([[-.150,.360,s*.238],[-.205,.200,s*.252],[-.235,.020,s*.262]],2),()=>.0190,()=>.0230,bf,3,6,{p:4,S:[0,0,1]});M.lathe(-.236,0,s*.2625,[[.027,0],[.028,.030]],iron,0,6);M.strand([[.040,.330,s*.232],[-.190,.225,s*.250]],()=>.0085,iron,0,4)}M.strand([[-.200,.205,-.250],[-.200,.205,.250]],()=>.0145,bf,3,5)
  M.box(-.020,.374,0,.660,.030,.400,bo,11);for(const s of [-1,1])M.at(-.020,.482,s*.226,0,()=>{for(const [y,c,w] of [[-.052,0xa8743f,.660],[.052,0xb8844a,.720]])pave13(M,0,y,0,w,.098,.028,c,3,{b:.006});for(const x of [-.255,.215]){pave13(M,x,0,s*.0165,.034,.206,.006,iron,0,{b:.002});for(const y of [-.075,-.020,.030,.080])clou13(M,[x,y,s*.0198],[0,0,s],.0070,0x8a93a8,0,5)}},{rx:s*.24});for(const [x,a,w] of [[.332,-.32,.430],[-.372,.24,.430]])M.at(x,.480,0,0,()=>{for(const [y,c] of [[-.052,0xb07a44],[.052,0xa06c3a]])pave13(M,0,y,0,.028,.098,w+(y>0?.050:0),c,3,{b:.006});for(const z of [-.15,.15])for(const y of [-.052,.052])clou13(M,[Math.sign(x)*.0145,y,z],[Math.sign(x),0,0],.0065,0x8a93a8,0,5)},{rz:a})
  nappe13(M,7,5,(u,v)=>[-.020+(u-.5)*.700,.520+.045*sin(PI*u)*sin(PI*v)+.010*sin(u*23+v*31),(v-.5)*.455],0x4e3422,0,{k:(u,v)=>.80+.30*abs(sin(u*37+v*29))})
  const C9=[[0xe8485f],[0xffffff,0xf6c244],[0x9f8ae0],[0xf59ab8,0xffffff],[0xf6a03c]];for(let i=0;i<11;i++){const x=-.29+(i%4)*.180+.030*(i%2),z=(floor(i/4)-1)*.140;futaie.touffe(M,x,.580+.02*(i%3),z,.120,{graine:120+i,fleurs:C9[i%5],n:6,nf:4,c:i%2?0x5f9a45:0x7fb058})}
  const fleur=(x,y,z,q,c,c2,tul)=>{M.strand([[x*.92,.560,z*.80],[x*.97,mix(.56,y,.6),z*.93],[x,y,z]],()=>.0055,0x5a9a40,0,4,{sway:.008});folio13(M,[x*.94,mix(.56,y,.45),z*.86],v13.un([x*3,1,z*3+.3]),[0,.4,-1],.075,.015,0x6fb04e);if(tul){for(let i=0;i<5;i++){const a=i*tau/5;nappe13(M,2,2,(u,v)=>{const b=a+(u-.5)*1.5*(1-.55*v),R9=q*(.30+.62*sin(PI*(.10+.62*v)));return [x+sin(b)*R9,y+q*1.75*v-.01,z-cos(b)*R9]},c,0,{centre:[x,y+q*.8,z],dos:.0012,k:(u,v)=>.76+.40*v})}return}const N=v13.un([x*.8,1,z*1.2-.55]),A=v13.un(v13.croix(N,[1,0,.2])),B=v13.croix(N,A);for(let i=0;i<10;i++){const a=i*tau/10,d=v13.un(v13.plus(v13.plus(A.map(w=>w*cos(a)),B,sin(a)),N,.18));folio13(M,v13.plus([x,y,z],d,q*.22),d,N,q*.95,q*.20,c,i%2?1.08:.98,0)}M.at(x,y,z,0,()=>M.ball(0,0,0,q*.34,q*.30,q*.34,c2,0,7));};fleur(-.20,.830,-.085,.062,0xffffff,0xf6c244);fleur(.045,.875,.020,.066,0xffffff,0xf6b82e);fleur(.215,.800,-.115,.056,0xfff2f6,0xf6c244);fleur(-.300,.790,.105,.036,0xe8384c,0,1);fleur(-.085,.845,.120,.038,0xf6b03a,0,1);fleur(.170,.850,.110,.037,0xd84a9a,0,1);fleur(.300,.765,.020,.034,0xf06a3a,0,1)
  M.at(-.470,0,-.055,-.55,()=>{M.lathe(0,0,0,[[.066,0],[.070,.006],[.072,.090],[.066,.104],[.052,.118]],za,0,14);M.lathe(0,0,0,[[.0715,.030],[.0745,.034],[.0715,.038]],0x8a93a8,0,14);M.lathe(0,0,0,[[.050,.112],[0,.112]],0x2a4048,0,12);M.strand([[-.060,.030,0],[-.105,.080,0],[-.150,.146,0]],u=>.0145-.006*u,za,0,6);M.at(-.154,.152,0,0,()=>M.lathe(0,0,0,[[.009,-.004],[.028,.022],[.026,.026],[0,.030]],0x8a93a8,0,10),{rz:.80});M.strand(courbe29([[.060,.100,0],[.098,.110,0],[.104,.070,0],[.070,.034,0]],2),()=>.0055,0x8a93a8,0,5);M.strand(courbe29([[-.040,.112,0],[-.022,.168,0],[.022,.168,0],[.044,.112,0]],2),()=>.0055,0x8a93a8,0,5)});M.at(.080,.585,-.175,.3,()=>{M.lathe(0,.030,0,[[.010,0],[.0125,.020],[.0110,.052],[.0135,.066],[0,.074]],0xc0402c,0,7);M.strand([[0,-.020,0],[0,.032,0]],()=>.0045,iron,0,4)},{rx:.35,rz:-.2})
  M.at(-.402,.592,.020,PI/2-.35,()=>{souris13(M,0,0,0,0,{s:1.35});M.lathe(0,.118,-.010,[[.060,0],[.058,.005],[.026,.008],[.025,.026],[.016,.034],[0,.036]],0xe8c46a,9,11,{rx:-.10});M.lathe(0,.126,-.010,[[.0262,0],[.0256,.008]],0xc0304a,0,10,{rx:-.10})})},
 lanterne_pierre:M=>{const c=0xcac0aa,c2=0xaaa08a,c3=0xe2d8c0,f0=M.n,O=(r,a0=PI/8,n=8)=>Array.from({length:n},(_,i)=>{const a=a0+i*tau/n;return [sin(a)*r,-cos(a)*r]}),K=(r)=>O(r,PI/4,4),ha=.146
  moule13(M,O(.262),[[.022,-.02],{c:c2,l:10},[.022,.042],{c:c3,l:10},[0,.056],{c,l:10},[-.028,.066],{c:c2,l:10},[-.034,.106],{c:c3,l:10},[-.052,.120],{c,l:10},[-.110,.134],{c:c2,l:10},[-.140,.168],{c:c3,l:10},[-.128,.188],{c,l:10},[-.158,.206]]);
  nappe13(M,24,12,(u,v)=>{const a=u*tau,q=.082*(1+.17*cos(4*a-v*7.5))*(1-.06*sin(PI*v));return [sin(a)*q,.196+v*.392,-cos(a)*q]},c,17,{centre:[0,.4,0],boucle:true,k:(u,v)=>.82+.26*cos(4*u*tau-v*7.5)});M.lathe(0,.580,0,[[.092,0],[.106,.014],[.092,.028]],c3,17,16);M.lathe(0,.604,0,[[.084,0],[.092,.050],[.130,.092],[.160,.104]],c2,17,12);for(let i=0;i<8;i++)M.at(0,0,0,i*tau/8,()=>acanthe13(M,0,.612,-.094,.032,.108,{c:c3,l:17,nu:4,nv:5,lobes:3,bec:.30,courbe:v=>.010*v-.004}),{rx:0});
  moule13(M,K(.265),[[-.060,.700],{c:c2,l:10},[-.006,.712],{c:c3,l:10},[0,.724],{c,l:10},[0,.744],{c:c3,l:10},[-.014,.756]]);fond13(M,K(.250),.756,c,10)
  for(let i=0;i<4;i++){M.at(0,0,0,i*PI/2,()=>{const tr=arche13(.052,.796,.930,.078,8,.85);plein13(M,[[-ha,.756],[ha,.756],[ha,1.050],[-ha,1.050]],0,c,10,{pose:(x,y)=>[x,y,-ha],N:[0,0,-1],trous:[tr.slice().reverse()],mes:[.15,.14]});cadre13(M,0,0,-ha,tr,[[.017,0],{c:c3,l:10},[.012,.012],{c:c3,l:10},[0,.010],{c:c2,l:10},[-.004,-.030]]);plein13(M,tr,0,0xffc25a,0,{pose:(x,y)=>[x,y,-ha+.026],N:[0,0,-1],mes:0});for(const [y,q] of [[.850,0xe8582a],[.932,0x3f8fc8]])M.box(0,y,-ha+.0235,.030,.030,.002,q,0,{rz:PI/4,glow:-.7,skip:'b'});M.box(0,.875,-ha+.030,.110,.190,.004,0xffd07a,0,{glow:-1.05,skip:'b'});M.box(0,.890,-ha+.018,.0065,.200,.006,0x4a4030,0,{skip:'b'});M.box(0,.888,-ha+.018,.104,.0065,.006,0x4a4030,0,{skip:'b'})
    const G=[[-.168,1.050],[.168,1.050],[.020,1.232],[0,1.250],[-.020,1.232]];M.at(0,0,-ha-.022,0,()=>decoupe13(M,G,.034,c,{l:10,b:.007}));M.lathe(0,1.112,-ha-.024,[[.034,0],[.034,.008],[.022,.012],[.018,.004],[0,.004]],c3,17,9,{rx:-PI/2});for(const s of [-1,1])for(let k=0;k<3;k++){const u=.24+k*.26;M.ball(s*mix(.170,.022,u),mix(1.050,1.234,u)+.008,-ha-.006,.0125,.0140,.0145,c3,17,5,{rz:-s*.8})}});
   const s=sin(i*PI/2+PI/4)*.218,w=-cos(i*PI/2+PI/4)*.218;M.at(s,0,w,-(i*PI/2+PI/4),()=>{M.box(0,.902,0,.052,.300,.060,c,10,{skip:'ut'});M.box(0,.830,-.022,.042,.150,.036,c2,10,{skip:'ub'});M.lathe(0,1.050,0,[[.044,0],[.040,.014],[.026,.022],[.010,.110],[.018,.120],[0,.140]],c3,10,4,{from:PI/4})})}
  M.lathe(0,1.050,0,[[.205,0],[.150,.085],[.090,.215],[.045,.330]],c2,10,4,{from:PI/4});for(let i=0;i<4;i++){const a=i*PI/2+PI/4;for(let k=0;k<4;k++){const u=.16+k*.24,L=ligne13([[.205,0],[.150,.085],[.090,.215],[.045,.330]]),[q,y]=L(u);M.ball(sin(a)*(q+.004),1.056+y,-cos(a)*(q+.004),.0165,.0180,.0165,c3,17,5)}}M.lathe(0,1.374,0,[[.052,0],[.056,.012],[.028,.028],[.024,.044],[.050,.066],[.054,.084],[.030,.112],[.012,.130],[0,.156]],c3,17,9)
  M.glaze(f0,(x,y,z,nx,ny)=>y<.60?mix(.74,1,clamp(y/.18))*(ny>.6?1.04:1):1);grimpe13(M,[[-.150,.02,-.180],[-.105,.150,-.120],[-.060,.300,-.082],[.030,.420,-.092],[.080,.520,-.060]],[-.2,.1,-1],0x5f9a45,{pas:.036,t:.034});for(const [x,y,z,q] of [[.12,.058,.20,.055],[-.19,.058,.10,.050]])M.ball(x,y,z,q,q*.26,q*.8,mousse13,6,6)
  M.at(.094,.300,.012,0,()=>{const P=courbe29([[.004,-.040,0],[.010,-.012,0],[.010,.020,0],[.018,.046,0],[.034,.058,0]],2);membre13(M,P,u=>.0125*(.5+.8*sin(PI*min(1,u*.9+.12))),u=>.0085,0xd8c098,0,6,{S:[0,0,1],bouts:'ab'});for(const s of [-1,1]){M.strand([[.032,.056,s*.005],[.046,.080,s*.010]],()=>.0019,0xd8c098,0,3);M.ball(.047,.082,s*.0104,.0036,.0036,.0036,0x2a1c14,0,4)}const Q=[];for(let i=0;i<=16;i++){const u=i/16,a=1.2+u*9.2,q=.0030*Math.exp(a*.205);Q.push([.030+cos(a)*q,.004+sin(a)*q,0])}membre13(M,Q,u=>.0165*u+.0035,u=>.0120*u+.0030,0xb8703a,0,6,{S:[0,0,1],k:u=>.86+.30*abs(sin(u*22))})})
  const champi=(x,z,h,q,a)=>{M.lathe(x,.0,z,[[q*.34,-.01],[q*.26,h*.4],[q*.30,h]],0xf4ead6,0,7);M.lathe(x,h-.010,z,[[q*.30,.006],[q,0],[q*1.02,q*.16],[q*.80,q*.52],[q*.38,q*.76],[0,q*.82]],0xc8342c,0,11);for(let i=0;i<6;i++){const b=a+i*2.4,e=.28+.10*(i%3),w=sqrt(1-(e*1.3)**2);clou13(M,[x+sin(b)*q*e*1.9*.95,h-.010+q*(.80-.62*(e*1.9)**2),z-cos(b)*q*e*1.9*.95],v13.un([sin(b)*e*1.6,w,-cos(b)*e*1.6]),q*.115,0xfaf4ea,0,5,.5)}};champi(.215,-.215,.125,.074,.4);champi(.292,-.130,.060,.036,1.2);champi(.150,-.268,.045,.028,2);souris13(M,.172,-.001,-.226,.35,{s:.92});futaie.touffe(M,-.23,.05,-.15,.085,{graine:151,fleurs:[0xffffff],n:5,nf:3});futaie.touffe(M,.05,.04,.27,.080,{graine:153,n:5,nf:0})},
})
for(const k of ['brouette','lanterne_pierre'])furnishings[k].make=mobilier13[k]
{const piece13=(g,x,y,z,fn)=>{const h=group(g,x,y,z),M=metier9();fn(M);M.build(h,{cast:false});return h},colombe=(g,c,c2)=>{const h=group(g),b=piece13(h,0,0,0,M=>{sculpte13(M,'oiseau',0,0,0,{s:1.12,c,l:g9.velours,patine:.8,teinte:(x,y,z)=>z<-.088?0xe8a43c:z>.075||abs(x)>.043?c2:c});for(const e of [-1,1]){M.ball(e*.0272,.158,-.0765,.0056,.0062,.0048,0x1a1010,g9.email,5)}});piece13(h,0,0,0,M=>{for(const e of [-1,1])M.strand([[e*.018,.040,.004],[e*.019,.005,-.002],[e*.021,.002,-.026]],()=>.0036,0xe07a52,g9.email,4)});return {h,b}}
 vivants29.pigeonnier=g=>{const A=colombe(g,0xf8f4ec,0xdcd8d4),B=colombe(g,0xc2c6d2,0x8a90a4),G9=piece13(g,0,3.205,0,M=>{M.cyl(0,.055,0,.0050,.0050,.200,0x34313f,g9.metal,5);M.strand([[0,.090,.150],[0,.090,-.150]],()=>.0050,0x34313f,g9.metal,5);M.lathe(0,.090,-.145,[[.022,0],[0,.046]],or13b,g9.metal,6,{rx:-PI/2});for(const s of [-1,1])face13(M,[[s*.002,.070,.095],[s*.002,.110,.095],[s*.002,.128,.165],[s*.002,.090,.150],[s*.002,.052,.165]],[s,0,0],[[0,0],[0,.04],[.07,.06],[.05,.02],[.07,-.02]],or13b,g9.metal);M.at(0,.158,0,0,()=>{decoupe13(M,[[-.060,0],[-.040,-.022],[.010,-.026],[.045,-.012],[.095,-.022],[.070,.006],[.040,.020],[0,.024],[-.022,.050],[-.044,.056],[-.058,.044],[-.078,.036],[-.058,.028]],.010,or13b,{l:g9.metal,b:.003})},{ry:PI/2})});A.h.rotation.y=.6;let a=.35,va=a,pose=2,pic=0;B.h.position.set(.232,2.150,-.232);B.h.rotation.set(0,-PI/4,0)
  const la=pres13();return (r,d,q)=>{d=d||0;const p=r?la(r,q,2.2):false;if(r&&t>pose){pose=t+2.4+2.6*abs(sin(t*3.3));va=clamp(a+(sin(t*7.1)>0?.55:-.55),-1.15,1.25);pic=t+.9}const da=va-a,m=Math.sign(da)*min(abs(da),d*.55);a+=m;const mar=abs(m)>1e-4?1:0,ha=abs(sin(t*9))*mar;A.h.position.set(sin(a)*.352,1.774+.004*ha,-cos(a)*.352);const cap=mar?-a-Math.sign(m)*PI/2:p?angleVers13(r,q,A.h):-a+.35*sin(t*.6);A.h.rotation.y+=angleDiff(cap,A.h.rotation.y)*min(1,d*6);const u=t-pic,k=!mar&&u>0&&u<1.1?sin(PI*clamp(u*2.7%1))*(u<.74?1:0):0;A.b.rotation.x=-.62*k+.05*sin(t*9)*mar;A.b.position.z=-.012*k
   const gr=.5+.5*sin(t*.8),ro=r&&sin(t*.8)>.86?sin(t*16)*.02:0;B.b.scale.set(1+.03*gr,1+.02*gr,1+.03*gr);B.b.rotation.x=.05*sin(t*.8)+ro;B.h.rotation.y=-PI/4+.30*sin(t*.31);G9.rotation.y=.9*sin(t*.23)+.35*sin(t*.61+1)+.08*sin(t*2.9)}}}
furnishings.pigeonnier.vivant=nidGoods.pigeonnier.vivant='pigeonnier'
const noter13=()=>{const avant=Orfevre.prototype.teindre;if(avant&&!avant.note13){Orfevre.prototype.teindre=function(b,t9){this.teint13=(b||'')+'/'+(t9||'');return avant.call(this,b,t9)};Orfevre.prototype.teindre.note13=true}};coulisses.file.push(noter13)
const moules13=new Map(),recopier13=(k,f)=>{const armes=k==='trone_lions'||k==='grande_biblio',communs=new Set(Object.keys(blasons));return M=>{noter13();if(!M.genreDe||M.n||M.idx.length||M.m.some((v,i)=>v!==(i%5?0:1))||Object.hasOwn(M,'vert')&&M.teint13===undefined||armes&&book.worn&&!communs.has(book.worn))return f(M);const o=livery(),c=[k,M.teint13||'',o.main,o.two,o.hem,armes?book.worn:'',layered?1:0].join(),q=moules13.get(c)
 if(q){moules13.delete(c);moules13.set(c,q);while(M.cap<q.n)M.grow();for(const [a,v] of q.A)M[a].set(v);M.n=q.n;M.idx=q.idx.slice();return}f(M);if(M.feuillu)return;moules13.set(c,{n:M.n,A:M.sets().map(([a,w])=>[a,M[a].slice(0,M.n*w)]),idx:M.idx.slice()});while(moules13.size>18)moules13.delete(moules13.keys().next().value)}}
for(const [k,f] of Object.entries(mobilier13))if(!nidGoods[k].dehors)furnishings[k].make=recopier13(k,f)
function* tailler13(){if(!layered||R.software)return;let n=0;for(const o of nidTous().flat()){if(!mobilier13[o.k]||nidGoods[o.k].dehors||n++>15)continue;try{tailler9(nidMetier(o.k),o)}catch(e){return}yield}}
listeners.push(name=>{if(name==='ready')etaler(tailler13(),'meubles13')})
//@@ etages.js
'use strict'
const devis9={
 cave:{nom:'La cave',titre:'Le cellier voûté',de:'logis',prix:110,dit:'Une belle voûte dort sous ta maison. Je dégage la descente, et tu as un cellier : au frais, au calme.'},
 chambre:{nom:'L\u2019étage',titre:'La grande chambre',de:'logis',prix:150,dit:'Là-haut, il y a de quoi faire une grande chambre sous les poutres, avec deux lucarnes. L\u2019escalier attend, il ne manque que mes clous.'},
 cour:{nom:'La cour',titre:'La cour close',de:'logis',prix:240,dit:'Derrière cette porte, un carré de ciel rien qu\u2019à toi : des murs, de l\u2019herbe, un arbre. On y met un puits, un potager\u2026'},
 armes:{nom:'La salle d\u2019armes',titre:'La salle d\u2019armes',de:'cour',prix:380,dit:'La vieille grange au fond de la cour a de bons os. J\u2019en fais ta salle d\u2019armes : du sable, de la hauteur, de la lumière.'},
 tourelle:{nom:'La tourelle',titre:'La tourelle du guet',de:'chambre',prix:650,dit:'Le plus haut toit de la rue. Huit fenêtres, toute la ville à tes pieds. C\u2019est mon plus bel ouvrage, et il se mérite.'}}
const lireEtages=s=>{
 if(!s||typeof s!=='object')s={};const liste=(v,ok)=>Array.isArray(v)?[...new Set(v.filter(k=>typeof k==='string'&&ok(k)))]:[],o={ouvert:[],acquis:{},decor:{},route:false,essai:null}
 const voulu=liste(s.ouvert,k=>Object.hasOwn(devis9,k));for(const k of ['cave','chambre','cour','armes','tourelle'])if(voulu.includes(k)&&(devis9[k].de==='logis'||o.ouvert.includes(devis9[k].de)))o.ouvert.push(k)
 for(const g in decors9)o.acquis[g]=liste(s.acquis?.[g],k=>Object.hasOwn(decors9[g],k))
 for(const k of ['logis',...nidLieux]){o.decor[k]={};for(const g in decors9){const v=s.decor?.[k]?.[g];if(typeof v==='string'&&Object.hasOwn(decors9[g],v))o.decor[k][g]=v}}
 return o}
const etages=lireEtages(keep.get('etages',null))
const sauver9=()=>keep.set('etages',{ouvert:etages.ouvert,acquis:etages.acquis,decor:etages.decor})
const cotes9={nord:[0,1,0],sud:[0,-1,PI],ouest:[-1,0,-PI/2],est:[1,0,PI/2]}
const murDe=(r,c)=>{const [nx,nz,ry]=cotes9[c];return {nx,nz,ry,x:r.x+nx*r.w/2,z:r.z+nz*r.d/2,len:r.octo?r.w*Math.tan(PI/8):nx?r.d:r.w}}
const dansVille=(r,q,X,Z)=>{const m=murDe(r,q.cote),c=cos(m.ry),s=sin(m.ry);return {x:m.x+c*(q.u+X)+s*Z,z:m.z-s*(q.u+X)+c*Z}},dansMur=(r,q,x,z)=>{const m=murDe(r,q.cote),c=cos(m.ry),s=sin(m.ry),dx=x-m.x,dz=z-m.z;return [c*dx-s*dz-q.u,s*dx+c*dz]}
const pente9=.60,ouvert9=q=>!q.clef||etages.ouvert.includes(q.clef)
marches9=(x,z)=>{const r=roomNow,L=r?.issues;if(!L)return 0;for(let i=0;i<L.length;i++){const q=L[i];if(q.genre==='porte')continue;const C9=cotes9[q.cote],c=cos(C9[2]),s=sin(C9[2]),dx=x-r.x-C9[0]*r.w/2,dz=z-r.z-C9[1]*r.d/2,Z=s*dx+c*dz;if(Z>.12&&Z<4&&abs(c*dx-s*dz-q.u)<q.w/2+.05)return (q.genre==='monte'?1:-1)*min(2.7,Z-.12)*pente9}return 0}
function piece9(k,o){
 const r=rooms[k]={k,annexe:true,walls:[],issues:[],fixes:[],libres:[],name:devis9[k].titre,h:3.3,...o};Object.assign(r,{x0:r.x-r.w/2,x1:r.x+r.w/2,z0:r.z-r.d/2,z1:r.z+r.d/2})
 zones.push(...(r.sols9?.(r)||[{x0:r.x0+.55,x1:r.x1-.55,z0:r.z0+.55,z1:r.z1-.55}]).map(z=>({k,m:9,room:true,name:r.name,...z})));r.decor={...r.origine,...etages.decor[k]}
 r.enter=()=>{nidR=r;nidBuild()};quarter=k;works.push(()=>{if(etages.ouvert.includes(k))batir9(r)})
 doors.push({id:'amenager-'+k,name:'Aménager',...inRoom(k,...(r.milieu||[0,-.4])),facing:0,inside:true,open(){ouvrirAtelier9()}})
 return r
}
const ouvrirAtelier9=()=>openSheet({id:'amenager',name:'Aménager',who:'Pernelle, charpentière',tabs:['amenager'],say:'Meubles, sols, murs, boiseries : choisis, je livre dans l\u2019heure.',facing:0})
function passage9(a9,cote,u,w,h,genre,b9,cote2,u2,w2,h2,o={}){
 const clef=devis9[b9].de===a9?b9:a9,retour={monte:'descend',descend:'monte',porte:'porte'}[genre],A={vers:b9,cote,u,w,h,genre,clef,...o},B={vers:a9,cote:cote2,u:u2,w:w2,h:h2,genre:retour,clef,...(o.retour||{})}
 rooms[a9].issues.push(A);rooms[b9].issues.push(B)
 for(const [k,q] of [[a9,A],[b9,B]]){const L=q.genre==='porte'?1.9:3.0,p=dansVille(rooms[k],q,0,(L-1.05)/2),ry=cotes9[q.cote][2];q.long=L;q.zone={k,room:true,issue:true,m:rooms[k].jardin?3.2:9,x:p.x,z:p.z,w:q.w/2-.40,d:(L+1.05)/2,c:cos(ry),s:sin(ry),name:rooms[k].name};if(ouvert9(q))zones.push(q.zone)
  const v=dansVille(rooms[k],q,0,-.72);if(k===a9&&!ouvert9(q)){const P=devis9[clef];q.achat={id:'achat-'+clef,name:P.nom+' · '+P.prix,x:v.x,z:v.z,facing:ry,inside:true,reach:1.2,open(){proposer9(q)}};doors.push(q.achat)}}
}
function percer9(F,len,haut,trous,g=1,coupes=[]){
 const X=[...new Set([-len/2,len/2,...coupes,...trous.flatMap(t=>[t[0],t[1]])].map(v=>Math.round(clamp(v,-len/2,len/2)*1e4)/1e4))].sort((p,q)=>p-q)
 for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1],m=(a+b)/2;if(b-a<.002)continue;let y=0;const e=1e-3,f=(y0,y1,y2)=>F.face([[a,y0,0],[b,y0,0],[b,y2,0],[a,y1,0]],[0,0,-1],g)
  for(const t of trous.filter(t=>m>t[0]&&m<t[1]).sort((p,q)=>p[2]-q[2])){if(t[2]>y+e)f(y,t[2],t[2]);y=t[3]}
  const h0=haut(a+e),h1=haut(b-e);if(min(h0,h1)>y+e)f(y,h0,h1)}
}
const lambrisse=r=>{const s=(decors9.mur[r.decor.mur]||decors9.mur.creme).s;return s<13}
function boiser9(r,c,M){
 const W=r.cotes[c],B=decors9.bois[r.decor.bois]||decors9.bois.origine,{len}=murDe(r,c),haut=W.haut||(()=>r.h),T=[...(W.baies||[]).map(b=>{const e=b.pierre?.23:.14;return [b.u-b.w/2-e,b.u+b.w/2+e,0,b.h+e]}),...(W.masques||[])].sort((p,q)=>p[0]-q[0]),F=W.fenetres||[],p=B.a,l=B.b
 const suite=(y,H,D,z,col,layer,x0=-len/2,x1=len/2,opt)=>{let x=x0;for(const t of [...T.filter(t=>t[3]>y-H/2+.02&&t[2]<y+H/2-.02&&t[1]>x0&&t[0]<x1),[x1,x1]]){if(t[0]-x>.03)M.box((x+t[0])/2,y,z,t[0]-x,H,D,col,layer,opt);x=max(x,t[1])}}
 if(!W.nu){
  if(lambrisse(r)&&W.soubassement!==false){let H=1.0;suite(H/2+.02,H,.06,-.03,l,11,-len/2,len/2,{skip:'b'});suite(H+.04,.085,.13,-.065,mixColor(l,0xffffff,.16),3);suite(H-.03,.03,.085,-.045,mixColor(l,0,.18),3)}
  suite(.075,.15,.10,-.05,mixColor(l,0,.22),3)
 }
 if(!W.sansPoteaux){const n=max(2,Math.round(len/2.5));for(let i=0;i<=n;i++){const x=mix(-len/2+.09,len/2-.09,i/n),h=haut(x)-.1,prises=[...T.map(t=>[t[0]-.1,t[1]+.1]),...F.map(f=>[f.u-f.w/2-.18,f.u+f.w/2+.18])];if(i&&i<n&&prises.some(t=>x>t[0]&&x<t[1]))continue;M.box(x,h/2,-.075,.19,h,.19,p,3,{skip:'tu'})}}
 if(!W.sansSabliere){M.box(0,r.h-.12,-.085,len+.10,.25,.25,p,3);M.box(0,r.h+(c==='e'||c==='o'?.049:.045),.06,len+.5,.09,.46,mixColor(p,0,.3),3)}
 for(const b of W.baies||[]){if(b.pierre)continue;const x=b.u;for(const s of [-1,1])M.box(x+s*(b.w/2+.075),b.h/2,-.085,.15,b.h,.23,p,3,{skip:'tu'});M.box(x,b.h+.10,-.095,b.w+.42,.20,.27,p,3);for(const s of [-1,1])M.box(x+s*(b.w/2-.055),b.h-.115,-.06,.10,.32,.12,p,3,{rz:s*-.72})}
 for(const f of F)chassis9(M,f,p,l)
 if((decors9.mur[r.decor.mur]||{}).s===16&&!W.nu){const y=r.h-.40;let x=-len/2+.12;M.cyl(0,y,-.055,.018,.018,len-.2,brass,0,8,{rz:PI/2});for(;x<len/2;x+=.30)M.lathe(x,y-.005,-.055,[[.024,-.006],[.032,0],[.024,.006]],brass,0,8,{rz:PI/2})}
 W.bois?.(M,p,l)
}
function chassis9(M,f,p,l){
 const {u,y,w,h}=f,X=w/2,Y=h/2;for(const s of [-1,1]){M.box(u+s*(X+.05),y,-.0605,.10,h+.20,.119,p,3,{skip:'b'});M.box(u,y+s*(Y+.05),-.0605,w,.10,.119,p,3,{skip:'b'})}
 const n=f.cols||2;for(let i=1;i<n;i++)M.box(u-X+w*i/n,y,.10,.055,h,.07,p,3,{skip:'tu'});for(const v of f.rangs||[-.33,.33])M.box(u,y+v*Y,.105,w,.040,.055,p,3,{skip:'lr'})
 M.box(u,y-Y-.085,-.12,w+.36,.06,.34,mixColor(p,0xb07a45,.25),3);for(const s of [-1,1])M.box(u+s*(X-.06),y-Y-.17,-.07,.07,.12,.16,p,3)
}
function baieVitree9(F,f,claire=false){const {u,y,w,h}=f,X=w/2,Y=h/2,e=.20;if(!claire)for(const [a,b] of f.ouvre?[[-X,-X+w/3],[X-w/3,X]]:[[-X,X]])F.face([[u+a,y-Y,.15],[u+b,y-Y,.15],[u+b,y+Y,.15],[u+a,y+Y,.15]],[0,0,-1],25);for(const s of [-1,1]){F.face([[u+s*X,y-Y,0],[u+s*X,y-Y,e],[u+s*X,y+Y,e],[u+s*X,y+Y,0]],[-s,0,0],27,{k:[1,1.25,1.25,1]});F.face([[u-X,y+s*Y,0],[u+X,y+s*Y,0],[u+X,y+s*Y,e],[u-X,y+s*Y,e]],[0,-s,0],27,{k:s<0?[1.1,1.1,1.35,1.35]:[.8,.8,1,1]})}}
const joue9=.03,giron9=.26,volee9=12
function cage9(r,q,F,M){
 const {u,w,h,genre}=q,porte=genre==='porte',X=w/2+(porte?.09:joue9),B=decors9.bois[r.decor.bois]||decors9.bois.origine,L=q.long,bois=mixColor(B.a,0xb07a45,.42)
 const z0=q.pierre?.011:.031;for(const s of [-1,1])F.face([[u+s*w/2,0,z0],[u+s*w/2,0,.26],[u+s*w/2,h,.26],[u+s*w/2,h,z0]],[-s,0,0],q.pierre?26:27,{k:[.8,.7,.8,.9]});F.face([[u-w/2,h,z0+.01],[u+w/2,h,z0+.01],[u+w/2,h,.26],[u-w/2,h,.26]],[0,-1,0],q.pierre?26:27,{k:.6})
 if(!porte){
  const n=volee9,a9=giron9,H9=a9*pente9,g=q.pierre?26:27,D=.16+n*a9,monte=genre==='monte',e=(s,v)=>[u+s*X,...v]
  const T9=q.toit||3.26,P=monte?[[.26,h+.05],[.26+(T9-h-.05)*.95,T9],[D,T9]]:[[.26,h+.05],[D,h+.05-(D-.26)*pente9]],bas=monte?0:-(n+1)*H9,haut=P.at(-1)[1],sous=c=>c<2.4?.62:1.02
  F.face([[u-X,0,0],[u+X,0,0],[u+X,0,.18],[u-X,0,.18]],[0,1,0],q.pierre?30:0,{k:.92})
  for(let i=0;i<n;i++){const z=.16+i*a9,y=(monte?i+1:-i-1)*H9,k=mix(monte?1:.92,.66,i/n)
   if(q.pierre){if(monte)F.pave(u,y/2,z+a9*.5,2*X,y,a9,26,'ft',{k:1-.03*i});else F.face([[u-X,y,z],[u+X,y,z],[u+X,y,z+a9],[u-X,y,z+a9]],[0,1,0],30,{k})}
   else{M.box(u,y-.028,z+a9*.5-.02,2*X,.056,a9+.05,bois,3,{skip:monte?'blr':'blru'});if(monte)M.box(u,y-H9*.5-.02,z+.01,2*X,H9,.03,mixColor(bois,0,.28),3,{skip:'blrtu'})}}
  for(const s of [-1,1])F.face([e(s,[bas,.26]),e(s,[bas,D]),...[...P].reverse().map(([z,y])=>e(s,[y,z]))],[-s,0,0],g,{k:monte?[.72,.62,1.12,1.0,.80]:[.8,1.25,.7,.72]})
  for(let i=0;i<P.length-1;i++){const [[z0,y0],[z1,y1]]=[P[i],P[i+1]];F.face([[u-X,y0,z0],[u+X,y0,z0],[u+X,y1,z1],[u-X,y1,z1]],[0,-1,monte?.3:-.6],g,{k:[.62,.62,.95,.95]})}
  F.face([[u-X,bas,D],[u+X,bas,D],[u+X,haut,D],[u-X,haut,D]],[0,0,-1],g,{k:monte?[.6,.6,1.1,1.1]:[1.3,1.3,.7,.7]})
  if(monte){const y=haut-.62,W=min(.62,w*.46);if(!q.battant){F.face([[u-W/2,y-.30,D-.012],[u+W/2,y-.30,D-.012],[u+W/2,y+.30,D-.012],[u-W/2,y+.30,D-.012]],[0,0,-1],25);for(const s of [-1,1]){M.box(u+s*(W/2+.03),y,D-.03,.06,.72,.06,bois,3,{skip:'b'});M.box(u,y+s*.33,D-.03,W,.06,.06,bois,3,{skip:'b'})}}
   else{const y0=n*H9;M.box(u,(y0+haut)/2,D-.03,min(1.0,2*X-.1),haut-y0,.05,B.b,11,{skip:'b'});for(const v of [.3,.72])M.box(u,mix(y0,haut,v),D-.06,min(.9,2*X-.2),.06,.02,iron,0,{skip:'b'});M.ball(u+.32,mix(y0,haut,.5),D-.075,.03,.03,.03,brass,0,7);M.box(u,y0+.012,D-.058,min(.98,2*X-.12),.022,.012,0xffb765,0,{glow:-1.1,skip:'b'})}}
  if(!q.pierre){
   const Lz=n*a9,R9=atan2(H9,a9);for(const s of [-1,1])M.box(u+s*(X-.014),(monte?1:-1)*(n*H9/2+H9*.5)+(monte?.06:.10),.16+Lz/2,.028,.24,hypot(Lz,n*H9),bois,3,{rx:monte?-R9:R9,skip:'fb'})
   if(monte){for(let i=0;i<4;i++){const z=.55+i*.72,y=(z-.16)*pente9+.98;M.ball(u+X-.05,y,z,.026,.026,.026,brass,0,8)}M.strand([...Array(12)].map((_,i)=>{const v=i/11,z=.50+v*2.3,k=abs(((v*3.2)%1)-.5);return [u+X-.055,(z-.16)*pente9+.965-.05*(1-2*k),z]}),()=>.017,0xc9a56b,9,7)}
   else for(const s of [-1,1]){M.box(u+s*(w/2-.03),.50,.60,.06,1.0,.07,B.a,3);M.strand([[u+s*(w/2-.03),.98,.12],[u+s*(w/2-.03),.52,.9],[u+s*(w/2-.03),-.34,2.3]],()=>.018,0xc9a56b,9,7)}}
 }else{
  M.at(u-w/2+.035,0,.29,-1.60,()=>battant(M,min(w-.06,1.30),h-.04,false,decors9.porte[r.decor.porte]?.a??(B.b===0x5f6f86?0x4f7f86:B.b)));
  const D=q.fond||1.75;F.face([[u-X,.004,0],[u+X,.004,0],[u+X,.004,D],[u-X,.004,D]],[0,1,0],30);for(const s of [-1,1])F.face([[u+s*X,0,.26],[u+s*X,0,D],[u+s*X,h+.1,D],[u+s*X,h+.1,.26]],[-s,0,0],q.pierre?26:27,{k:[.8,1.15,1.15,.8]});F.face([[u-X,h+.1,.26],[u+X,h+.1,.26],[u+X,h+.1,D],[u-X,h+.1,D]],[0,-1,0],28,{k:[.6,.6,1,1]})
 }
}
let barrageMat9=null
const ecranMat13=()=>barrageMat9??=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide,fog:false})
function ecran13(r,c,g,L=r.issues.filter(q=>q.cote===c&&q.genre==='porte').map(q=>[q.u,q.w/2+.11,q.h+.13,(q.fond||1.75)+.03])){
 if(R.software||!L.length)return;const m=murDe(r,c),P=[],I=[],z=.085,pan=(...L)=>{const n=P.length/3;for(const p of L)P.push(...p);I.push(n,n+1,n+2,n,n+2,n+3)}
 for(const [u,X,h,D] of L){const a=u-X,b=u+X;for(const x of [a,b])pan([x,-.03,z],[x,-.03,D],[x,h,D],[x,h,z]);pan([a,h,z],[b,h,z],[b,h,D],[a,h,D]);pan([a,-.03,D],[b,-.03,D],[b,h,D],[a,h,D])}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);const o=new T.Mesh(G,ecranMat13());o.position.set(m.x,0,m.z);o.rotation.y=m.ry;o.renderOrder=-6;o.userData.ecran=true;g.add(o)}
function barrage9(r,c,g){
 const m=murDe(r,c),T9=r.issues.filter(q=>q.cote===c).map(q=>{const d=q.w/2+(q.genre==='porte'?.09:joue9)+.02;return [q.u-d,q.u+d,q.h+(q.genre==='porte'?.12:.07),q.genre==='descend'?-.24:-.02]}).sort((p,q)=>p[0]-q[0]);if(R.software||!T9.length)return;if(r.jardin){ecran13(r,c,g);return}
 const P=[],I=[],E=9,z=.30,pan=(x0,x1,y0,y1)=>{const n=P.length/3;P.push(x0,y0,z,x1,y0,z,x1,y1,z,x0,y1,z);I.push(n,n+1,n+2,n,n+2,n+3)};let x=-m.len/2-E
 for(const [a,b,h,bas] of T9){pan(x,a,-6,14);pan(a,b,h,14);pan(a,b,-6,bas);x=b
  for(const e of [a,b]){const n=P.length/3;P.push(e,bas,0,e,bas,z,e,h,z,e,h,0);I.push(n,n+1,n+2,n,n+2,n+3)}const n=P.length/3;P.push(a,h,0,b,h,0,b,h,z,a,h,z);I.push(n,n+1,n+2,n,n+2,n+3)}pan(x,m.len/2+E,-6,14)
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I)
 const o=new T.Mesh(G,ecranMat13());o.position.set(m.x,0,m.z);o.rotation.y=m.ry;o.renderOrder=-6;o.userData.ecran=true;g.add(o)
}
function pas9(r,q){
 const m=murDe(r,q.cote),B=decors9.bois[r.decor.bois]||decors9.bois.origine,F=new Parement(),M=new Mason(),g=group(town),X=q.w/2+joue9,H9=giron9*pente9;q.pas?.traverse(o=>o.geometry?.dispose());q.pas?.parent?.remove(q.pas);q.pas=g;g.userData.q=r.k;g.visible=false
 F.at(m.x,0,m.z,m.ry,()=>M.at(m.x,0,m.z,m.ry,()=>{if(q.genre==='porte'){F.pave(q.u,-.08,.55,2*X,.16,1.1,30,'blrt');return}
  if(q.genre==='descend')F.pave(q.u,-.09,.08,2*X,.17,.16,q.pierre?26:28,'blrt')
  for(let i=0;i<5;i++){const y=(q.genre==='monte'?i+1:-i-1)*H9,z=.16+(i+.5)*giron9,e=q.genre==='monte'?y:.17;if(q.pierre)F.pave(q.u,y-e/2,z,2*X,e,giron9,26,'fblrt');else M.box(q.u,y-e/2,z,2*X,e,giron9+.01,mixColor(B.a,0xb07a45,.42),3)}}))
 if(F.n)F.build(g);if(M.n)M.build(g)
}
const jours9=[]
function embrasure9(g,q,m){const D=(q.fond||1.75)-.01,X=q.w/2+.09,H=q.h+.1,P=[],C=[],I=[],E=q.dedans?[[0,0x8a6a48],[.3,0xb98a58],[.62,0xe8c08a],[1,0xc99a62]]:[[0,0x7fa04e],[.24,0x9dbb62],[.25,0xc9b48c],[.50,0xd8c49c],[.51,0xbfe2fb],[1,0x7fc4f6]];E.forEach(([v,c],i)=>{const k=new T.Color(c);for(const s of [-1,1]){P.push(q.u+s*X,v*H,D);C.push(k.r,k.g,k.b)}if(i)I.push(2*i-2,2*i,2*i-1,2*i-1,2*i,2*i+1)})
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('color',new T.Float32BufferAttribute(C,3));G.setIndex(I);const o=group(g,m.x,0,m.z);o.rotation.y=m.ry;o.add(new T.Mesh(G,jour))}
const loger9=(r,fn)=>{const n=town.children.length;fn();for(const o of town.children.slice(n)){o.userData.q=r.k;if(roomNow!==r)o.visible=roomNow===null&&!roam.active?o.visible:false}seen=''}
function mur9(r,c){
 const m=murDe(r,c),W=r.cotes[c],g=group(town),F=new Parement(),K=new Parement(),haut=W.haut||(()=>r.h);g.userData={face:W.face||[m.nx,m.nz],cote:c};r.walls.push(g);r.murs[c]=g
 const trous=[...(W.baies||[]).map(b=>[b.u-b.w/2,b.u+b.w/2,-.01,b.h]),...(W.fenetres||[]).map(f=>[f.u-f.w/2,f.u+f.w/2,f.y-f.h/2,f.y+f.h/2]),...(W.vides||[])]
 const clair=typeof alentour9==='object'&&!!alentour9.vitrer?.(r,c,g)
 F.at(m.x,0,m.z,m.ry,()=>{percer9(F,m.len,haut,trous,1,W.coupes||[]);for(const f of W.fenetres||[])baieVitree9(F,f,clair&&f.dehors!==false);W.maconnerie?.(F)})
 g.userData.bois=group(g);F.build(g);bois9b(r,c);barrage9(r,c,g);return g
}
function bois9b(r,c){
 const g=r.murs[c],m=murDe(r,c),W=r.cotes[c],h=g.userData.bois;h.traverse(o=>o.geometry?.dispose());h.clear();const M=new Mason(),F=new Parement();M.at(m.x,0,m.z,m.ry,()=>{F.at(m.x,0,m.z,m.ry,()=>{boiser9(r,c,M);for(const q of r.issues)if(q.cote===c)cage9(r,q,F,M)})})
 if(M.n)M.build(h);if(F.n)F.build(h);for(const q of r.issues)if(q.cote===c){if(q.genre==='porte'&&!(typeof alentour9==='object'&&alentour9.porte?.(r,q)))embrasure9(h,q,m);if(!r.jardin)pas9(r,q)}
}
function sol9(r){
 const F=new Parement(),M=new Mason();F.at(r.x,0,r.z,0,()=>{if(r.dalle9)r.dalle9(F);else F.face([[-r.w/2,0,-r.d/2],[r.w/2,0,-r.d/2],[r.w/2,0,r.d/2],[-r.w/2,0,r.d/2]],[0,1,0],0)});F.build(town)
 if(!r.dalle9){M.box(r.x,-.17,r.z,r.w+.02,.30,r.d+.02,0x4a2e20,11,{skip:'t'});for(let i=0;i<9;i++)for(const s of [-1,1])M.box(r.x+mix(-r.w/2+.3,r.w/2-.3,i/8),-.17,r.z+s*(r.d/2+.03),.16,.20,.09,0x6b4a30,3);M.build(town,{cast:false})}
}
const habiller9=(r,g)=>{if(g!=='sol'&&r.murs)for(const c in r.murs)bois9b(r,c);r.surDecor?.(g);if(roomNow===r)interieur.regler(r)}
function batir9(r){
 if(r.bati)return;r.bati=true;r.murs={};const fen=[];for(const c in r.cotes){const m=murDe(r,c);for(const f of r.cotes[c].fenetres||[]){const p=dansVille(r,{cote:c,u:f.u},0,.1);fen.push([p.x-r.x,f.y,p.z-r.z,-m.nx,-m.nz,f.w/2,f.h/2,f.force??1,f.soleil?0:1])}}
 r.fen=fen.sort((p,q)=>p[8]-q[8]).slice(0,3)
 loger9(r,()=>{sol9(r);for(const c in r.cotes)mur9(r,c);r.garnir?.(r);rayons9(r);for(const q of r.issues)if(!ouvert9(q)&&q.achat)barrer9(r,q)})
}
let rayon9=null
function rayons9(r){
 if(R.software||!r.fen?.length||!r.rai)return;const d=V(...r.rai).normalize(),P=[],U=[],I=[];let n=0
 for(const [x,y,z,nx,nz,hw,hh,force] of r.fen){const c=d.x*nx+d.z*nz;if(c<.12)continue;const tx=-nz,tz=nx,L=min(5.2,(y+hh)/max(.2,-d.y));for(let i=0;i<6;i++){const b=(i+.5)/6*2-1;for(const [a,l] of [[-1,0],[1,0],[1,1],[-1,1]]){P.push(r.x+x+tx*a*hw+d.x*L*l,y+b*hh+d.y*L*l,r.z+z+tz*a*hw+d.z*L*l);U.push(a,l,b,force*c)}I.push(n,n+1,n+2,n,n+2,n+3);n+=4}
  for(let i=0;i<4;i++){const a=(i+.5)/4*2-1;for(const [b,l] of [[-1,0],[1,0],[1,1],[-1,1]]){P.push(r.x+x+tx*a*hw+d.x*L*l,y+b*hh+d.y*L*l,r.z+z+tz*a*hw+d.z*L*l);U.push(b,l,a,force*c)}I.push(n,n+1,n+2,n,n+2,n+3);n+=4}}
 if(!n)return;const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('trait',new T.Float32BufferAttribute(U,4));G.setIndex(I)
 rayon9??=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcColorFactor,fog:false,uniforms:{uVoile:ciel.commun.uVoile,uTemps:airs.uTime,uJourC:interieur.u.uJourC,uAxe:{value:V(0,-1,0)},uMoi:{value:new T.Vector2()}},vertexShader:'attribute vec4 trait;varying vec4 q;varying vec3 w,v;void main(){q=trait;w=position;v=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec4 q;varying vec3 w,v;uniform sampler2D uVoile;uniform float uTemps;uniform vec3 uJourC,uAxe;uniform vec2 uMoi;void main(){float n=texture2D(uVoile,w.xy*.13+vec2(uTemps*.006,w.z*.11)).r,m=texture2D(uVoile,w.zy*.37-vec2(0.,uTemps*.012)).g,a=smoothstep(1.,.72,abs(q.x))*smoothstep(.02,.24,q.y)*pow(1.-q.y,1.15)*(.45+.9*n)*(.8+.4*m)*q.w*mix(1.,.16,smoothstep(.55,.95,abs(dot(normalize(v),uAxe))))*smoothstep(.5,2.6,length(v))*mix(smoothstep(.34,1.05,length(w.xz-uMoi)),1.,smoothstep(1.9,2.5,w.y))*smoothstep(.35,1.75,w.y);gl_FragColor=vec4(linearToOutputTexel(vec4(uJourC*a*.042,1.)).rgb*.62,1.);}'})
 const m=new T.Mesh(G,rayon9),axe=toWorld(d.x,d.z);m.onBeforeRender=()=>{rayon9.uniforms.uAxe.value.set(axe.x,d.y,axe.z);rayon9.uniforms.uMoi.value.set(here.x,here.z)};m.renderOrder=4;m.userData.rayon=true;town.add(m);r.rayon=m
}
const drawRoom9=drawRoom
drawRoom=()=>{
 drawRoom9();const r=roomNow;if(!r?.hauts)return;const c=toTown(camera.position.x,camera.position.z),plan=pastime?.kind==='nid'||tournette13.la&&!tournette13.leve,y=camera.position.y
 for(const g of r.hauts){const u=g.userData;if(u.plan)g.visible=!plan&&(c.x-r.x)*u.plan[0]+y*u.plan[1]+(c.z-r.z)*u.plan[2]>u.plan[3];else if(u.ferme!==undefined){const p=here.z-r.z,D=here.z-c.z;g.visible=!plan&&abs(D)>2.2&&(u.ferme-p)*Math.sign(D)>.7}}
 if(r.rayon)r.rayon.visible=!plan
}
{const avant=drawRoom;drawRoom=()=>{avant();const r=roomNow;if(!r?.issues)return;for(const q of r.issues)if(q.pas){const [X,Z]=dansMur(r,q,here.x,here.z);q.pas.visible=!r.murs[q.cote].visible&&Z>-.5&&abs(X)<q.w/2+.2}}}
Object.assign(home,{surDecor(){for(const g of this.hauts||[])g.userData.charpente?.()},issues:[],origine:{sol:'chene',mur:'creme',bois:'origine'},rai:[.62,-.60,.30]});home.decor={...home.origine,...etages.decor.logis}
home.cotes={
 nord:{baies:[{u:.80,w:1.30,h:2.35},{u:-.56,w:1.22,h:2.24,pierre:true}],masques:[[1.72,3.68,0,1.62]],maconnerie:F=>arc9(F,-.56,1.22,2.24,true)},
 est:{baies:[{u:1.6,w:1.16,h:2.2}]},
 ouest:{fenetres:[{u:-1.1,y:1.95,w:1.15,h:1.35,soleil:true}]},
 sud:{baies:[{u:0,w:1.24,h:2.3}],fenetres:[{u:-2.9,y:1.9,w:1.1,h:1.25},{u:2.9,y:1.9,w:1.1,h:1.25}]}}
function arc9(F,u,w,h,serre=false){const R=w/2,y=h-.42;for(const s of [-1,1]){const g=serre&&s>0?.10:.24;for(let j=0;j<4;j++)F.pave(u+s*(R+g/2-.012),y*(j+.5)/4,-.055,g+(g>.2?(j%2)*.05:0),y/4-.012,.13,26,'flrtu');const n=5;for(let i=0;i<n;i++){const v0=PI/2*i/n,v1=PI/2*(i+1)/n,p=(v,k)=>[u+s*sin(v)*(R+k),y+cos(v)*(.42+k*.9)],[a,b]=[p(v0,0),p(v1,0)],[c,d]=[p(v1,g),p(v0,g)];F.face([[...a,-.12],[...b,-.12],[...c,-.12],[...d,-.12]],[0,0,-1],26,{k:i%2?1:.88});F.face([[...a,-.12],[...b,-.12],[...b,.02],[...a,.02]],[-s*sin(v0),-1,0],26,{k:.7});F.face([[...c,-.12],[...d,-.12],[...d,.0],[...c,.0]],[s,1,0],26,{k:.95})
  F.face([[...a,-.002],[...b,-.002],[u+s*R,h,-.002],[u+(i?s*R:s*sin(v0)*R),h,-.002]],[0,0,-1],26,{k:.8})}}}
function plafond9(r){
 r.hauts??=[];const g=group(town),h=r.h+.05;g.userData={plan:[0,-1,0,-(r.h-.06)]};r.hauts.push(g);const F=new Parement();F.at(r.x,0,r.z,0,()=>F.face([[-r.w/2-.2,h,-r.d/2-.2],[r.w/2+.2,h,-r.d/2-.2],[r.w/2+.2,h,r.d/2+.2],[-r.w/2-.2,h,r.d/2+.2]],[0,-1,0],28,{k:.80,t:[1,0,0]}));F.build(g,{receive:false})
 const k=group(g);g.userData.charpente=()=>{k.traverse(o=>o.geometry?.dispose());k.clear();const M=new Mason(),p=(decors9.bois[r.decor.bois]||decors9.bois.origine).a;M.at(r.x,0,r.z,0,()=>{const n=Math.round(r.w/.86);for(let i=0;i<=n;i++)M.box(mix(-r.w/2+.12,r.w/2-.12,i/n),r.h-.045,0,.13,.19,r.d+.1,p,3,{skip:'tfb'})});M.build(k,{cast:false,receive:false}).userData.sand=!R.software};g.userData.charpente()
}
works.push(()=>{const q=quarter;home.garnir=r=>{
  const g=r.murs.sud,m=murDe(r,'sud'),M=new Mason(),R9=.62,b=R9+.3,e=1.62,h=2.3;M.at(m.x,0,m.z,m.ry,()=>{for(const s of [-1,1]){craft.face(M,[[s*R9,0,.031],[s*R9,0,.28],[s*R9,h,.28],[s*R9,h,.031]],[-s,0,0],oak,3);craft.face(M,[[s*b,0,.27],[s*b,0,e],[s*b,h+.12,e],[s*b,h+.12,.27]],[-s,0,0],0xf0cf9a,1,[.62,.95,1.05,.74])}
   craft.face(M,[[-b,h+.12,.27],[b,h+.12,.27],[b,h+.12,e],[-b,h+.12,e]],[0,-1,0],0x6a4430,3,[.6,.6,.9,.9]);craft.face(M,[[-b,0,0],[b,0,0],[b,0,e],[-b,0,e]],[0,1,0],limestone,10,[.7,.7,1.1,1.1])});M.build(g,{cast:false});battantDeSalle(r,g,r);ecran13(r,'sud',g,[[0,b+.02,h+.14,e+.02]])
  plafond9(r)}
 batir9(home)})
{const der=works.pop();quarter='logis';works.push(der)}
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
  for(const s of [-1,1]){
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
  const M=new Mason(),F=new Parement(),o=livery(),N=r.d/2;M.at(r.x,0,r.z,0,()=>{M.box(0,.22,N-.36,2.62,.40,.62,0x7a4a2c,11);M.box(0,.44,N-.37,2.74,.06,.70,0xa9713f,3);for(let i=-1;i<=1;i++){M.box(i*.86,.21,N-.68,.70,.28,.03,0x8a5a34,11);M.ball(i*.86,.24,N-.705,.022,.022,.018,brass,0,7);M.box(i*.86,.51,N-.36,.80,.10,.54,i?o.main:o.two,9,{soft:.33})}
   for(const [x,c,t9] of [[-1.05,o.hem,.3],[1.08,o.main,-.35]])M.at(x,.72,N-.20,0,()=>M.box(0,0,0,.40,.36,.13,c,9,{soft:.34}),{rx:.28,rz:t9})})
  F.at(r.x+2.75,0,r.z+N,0,()=>{const w=.50,D9=-.46,h=x=>hautRampant(2.75+x)-.02;F.face([[-w,0,D9],[w,0,D9],[w,h(w),D9],[-w,h(-w),D9]],[0,0,-1],20,{z:.02});for(const s of [-1,1])F.face([[s*w,0,D9],[s*w,0,0],[s*w,h(s*w),0],[s*w,h(s*w),D9]],[s,0,0],20,{z:.02});F.pave(0,.10,D9/2-.03,2*w+.10,.20,-D9+.06,26,'flrt');F.pave(0,1.30,D9/2-.05,2*w+.14,.10,-D9+.10,26,'flrtu')})
  M.at(r.x+2.75,1.35,r.z+N-.30,0,()=>{taper5(M,-.30,0,0,.17);taper5(M,-.18,0,.05,.11);M.lathe(.22,0,.02,[[.05,0],[.075,.09],[.045,.17],[.06,.21]],0x3f6f9a,4,12);for(let i=0;i<5;i++){const v=i*1.26;M.strand([[.22,.19,.02],[.22+.05*sin(v),.32,.02+.05*cos(v)],[.22+.10*sin(v),.40+.02*(i%2),.02+.08*cos(v)]],()=>.006,0x4f7f38,0,4);M.ball(.22+.10*sin(v),.42+.02*(i%2),.02+.08*cos(v),.032,.03,.032,i%2?0xf6c244:0xf59ab8,0,6)}})
  M.build(town);F.build(town)
  wall(r.x,r.z+N-.38,2.75,.76,false);wall(r.x+2.75,r.z+N-.24,1.05,.52,false)
 }})
const lucarne9=(M,p,u)=>{for(const s of [-1,1])M.box(u+s*.54,1.86,-.05,.11,1.32,.13,p,3,{skip:'tu'});M.box(u,2.49,-.05,1.2,.11,.15,p,3)}
passage9('logis','nord',.80,1.30,2.35,'monte','chambre','sud',0,1.30,2.2)
const clin9=fn=>{const o=$('#veil');if(!vraiJeu||!o?.classList||typeof o.append!=='function'){fn();return}
 veiled=true;o.style.transitionDuration='.12s';o.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>{o.classList.remove('on');veiled=false;setTimeout(()=>{o.style.transitionDuration=''},160)},70)},135)}
function franchir9(r,q){
 if(etages.route)return;etages.route=true;const v=rooms[q.vers],j=v.issues.find(o=>o.vers===r.k),p=dansVille(r,q,0,q.long-.35);batir9(v)
 if(vraiJeu)mene([[p.x,p.z]],0,()=>{},3.1);clin9(()=>{if(roomNow===r)entrer9(v,j,r);etages.route=false})
}
function entrer9(v,j,avant){
 roomNow=v;for(const k of ['sky','back','monte'])v[k]=avant[k];const p=dansVille(v,j,0,vraiJeu?(j.genre==='porte'?.75:1.05):-.9),q=dansVille(v,j,0,-1.25),w=toWorld(p.x,p.z)
 a.x=w.x;a.z=w.z;a.h=gateAngle+atan2(p.x-q.x,p.z-q.z);here=p;a.floor=ground(p.x,p.z);for(const l of a.legs){l.px=null;l.swing=null}a.cape.reset?.();goal=null
 passe=null;if(vraiJeu)mene([[q.x,q.z]],0,null,3.3);dedans9(v)
}
function dedans9(v){
 zoom=v.zoom||7.4;kept=null;seen='';hudKey='';lens.indoor=v.dehors?0:1;backdrop.visible=!!v.dehors;const [k,n]=moodGoal();lens.dusk=k;lens.night=n;world.background=v.dehors?v.sky||world.background:new T.Color(0x120c14);v.enter?.(v);say(v.name,1.8);signal('room',{k:v.k})
}
etages.aller=k=>{const v=rooms[k],r=roomNow;if(!v||!r||v===r||!(k==='logis'||etages.ouvert.includes(k)))return false;batir9(v);roomNow=v;for(const q of ['sky','back','monte'])v[q]=r[q];const p={x:v.x+(v.milieu?.[0]||0),z:v.z+(v.milieu?.[1]??-.6)},w=toWorld(p.x,p.z);a.x=w.x;a.z=w.z;here=p;a.floor=0;passe=null;dedans9(v);return true}
{const avant=pousse;pousse=d=>{const r=roomNow
 if(r?.issues&&!veiled&&!etages.route&&!pastime&&!sheet&&!speech)for(const q of r.issues)if(ouvert9(q)){const [X,Z]=dansMur(r,q,here.x,here.z);if(abs(X)<q.w/2&&Z>(q.genre==='porte'?.42:.98)&&(!passe||!passe.fin)){franchir9(r,q);break}}
 avant(d);if(etages.ouvrage)etages.ouvrage(d)}}
listeners.push((name,e)=>{if(name==='room'){const r=roomNow||rooms[e.k];if(r)interieur.regler(r)}else if(name==='look'&&!sheet)oublier9()})
function decrocher9(r){
 const m=den?.children.find(o=>o.isMesh&&o.geometry.index),g=m?.geometry;if(!g||m.userData.trie)return;m.userData.trie=true;const P=g.attributes.position.array,I=g.index.array,A=[],B=[];let i=0
 while(i<I.length){let fin=-1,bas=1e9,k=i,y=1e9,z=1e9;for(;k<I.length;k+=3){const u=min(I[k],I[k+1],I[k+2]);if(u>fin&&k>i)break;bas=min(bas,u);fin=max(fin,I[k],I[k+1],I[k+2])}for(let v=bas;v<=fin;v++){y=min(y,P[v*3+1]);z=min(z,P[v*3+2])}(y>1.1&&z>2.6?B:A).push([i,k]);i=k}
 if(!B.length)return;const tri=L=>{const J=new I.constructor(L.reduce((n,[a,b])=>n+b-a,0));let n=0;for(const [a,b] of L){J.set(I.subarray(a,b),n);n+=b-a}return new T.BufferAttribute(J,1)},G=new T.BufferGeometry();for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);G.setIndex(tri(B));g.setIndex(tri(A));G.computeBoundingSphere()
 const h=group(town,r.x,0,r.z),n=new T.Mesh(G,m.material);n.castShadow=m.castShadow;n.receiveShadow=m.receiveShadow;n.userData.scenery=true;h.add(n);h.userData={q:r.k,face:[0,1]};(r.hung??=[]).push(h)
}
{const avant=home.enter;home.enter=r=>{avant(r);decrocher9(r);home.surDecor?.()}}
{const avant=drawRoom,o=V(),p=V();drawRoom=()=>{avant();if(!roomNow||pastime?.kind==='nid'||sheet?.fixe)return;for(const g of nidMeshes){if(g.userData.nid&&['mur','plafond'].includes(nidGoods[g.userData.nid.k]?.kind))continue
 if(pastime?.objet&&pastime.objet===g.userData.nid){g.visible=true;continue}
 const m=g.children.find(m=>m.isMesh);if(!m)continue;const q=m.geometry;if(!q.boundingBox)q.computeBoundingBox();const B=q.boundingBox;if(B.max.y<1)continue;o.copy(camera.position);p.set(a.x,a.floor+1.15,a.z);g.updateWorldMatrix(true,false);g.worldToLocal(o);g.worldToLocal(p)
 const dans=(v,e)=>v.x>B.min.x-e&&v.x<B.max.x+e&&v.y>B.min.y-e&&v.y<B.max.y+e&&v.z>B.min.z-e&&v.z<B.max.z+e;let cache=dans(o,.42)
 if(!cache&&B.max.y>1.3&&!dans(p,.12)){let u=0,v=1;for(const k of 'xyz'){const d=p[k]-o[k]||1e-6,s=(B.min[k]+.06-o[k])/d,r=(B.max[k]-.06-o[k])/d;u=max(u,min(s,r));v=min(v,max(s,r))}cache=u<v}
 g.visible=!cache}}}
let pancartes9=null
function pancarte9(g,clef,x,y,z,rz=0){
 const M=new Mason();M.at(x,y,z,0,()=>{M.box(0,0,0,.98,.54,.045,0xd9b77e,11);for(const s of [-1,1]){M.box(0,s*.275,-.012,1.04,.045,.06,0x7a4a2c,3);M.box(s*.50,0,-.012,.045,.58,.06,0x7a4a2c,3);for(const q of [-1,1])M.ball(s*.44,q*.21,-.030,.018,.018,.012,iron,0,6)}M.strand([[-.30,.28,0],[0,.52,.01],[.30,.28,0]],()=>.010,0xc9a56b,9,5);M.ball(0,.52,0,.026,.026,.026,iron,0,6)},{rz});const pan=group(g);pan.userData.pancarte9=true;M.build(pan,{cast:false})
 if(R.software||typeof document.createElement!=='function')return
 const noms=Object.keys(devis9),i=noms.indexOf(clef);if(!pancartes9){const c=document.createElement('canvas');c.width=512;c.height=1024;const k=c.getContext('2d'),dess=()=>{k.clearRect(0,0,512,1024);noms.forEach((n,j)=>{const Y=j*200,P=devis9[n];k.textAlign='center';k.textBaseline='middle';k.fillStyle='#4a2414';k.font='700 '+(P.nom.length>11?58:76)+'px Georgia,"Times New Roman",serif';k.fillText(P.nom,256,Y+66);k.font='700 72px Georgia,"Times New Roman",serif';const w=k.measureText(P.prix).width,x0=256-(w+74)/2;k.beginPath();k.arc(x0+30,Y+144,29,0,7);k.fillStyle='#e2a01f';k.fill();k.lineWidth=5;k.strokeStyle='#8a5310';k.stroke();k.beginPath();k.arc(x0+30,Y+144,18,0,7);k.lineWidth=3;k.strokeStyle='#fbe08a';k.stroke();k.fillStyle='#4a2414';k.textAlign='left';k.fillText(P.prix,x0+74,Y+148)})};dess()
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;pancartes9=new T.MeshLambertMaterial({map:t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}
 const G=new T.PlaneGeometry(.92,.92*200/512*1.22),U=G.attributes.uv;for(let j=0;j<4;j++)U.setXY(j,U.getX(j),1-(i*200+(1-U.getY(j))*200)/1024);const m=new T.Mesh(G,pancartes9),h=group(pan,x,y,z);h.rotation.order='ZYX';h.rotation.z=rz;m.position.z=-.026;m.rotation.y=PI;h.add(m)
}
const planches9=q=>{const w=q.w+.44,h=q.h,r=dice(Math.round(q.u*31+q.w*97+7)),c=[0xa9713f,0x93602f,0xb98350,0x8a5a34];return [[0,h*.20,w,.02],[.02,h*.44,w,-.035],[-.02,h*.86,w,.045],[0,h*.52,hypot(w,h*.60)*.90,atan2(h*.60,w)]].map(([x,y,L,a9],i)=>({x,y,L,a:a9,z:-.14-.045*(i%3===2?1:i===3?2:0),h:r(.17,.23),c:c[i]}))}
const lattes9=(M,p)=>{M.box(0,0,0,p.L,p.h,.038,p.c,3);for(const s of [-1,1])for(const f of [-1,1])M.ball(s*(p.L/2-.11),f*p.h*.26,-.022,.013,.013,.008,iron,0,6)}
function barrer9(r,q){
 const m=murDe(r,q.cote),g=q.barre=group(r.murs[q.cote],m.x,0,m.z),M=new Mason();g.rotation.y=m.ry;for(const p of planches9(q))M.at(q.u+p.x,p.y,p.z,0,()=>lattes9(M,p),{rz:p.a});M.build(g);pancarte9(g,q.clef,q.u,q.h*.62,-.29,.03)
}
function proposer9(q){
 const P=devis9[q.clef],manque=P.prix-purse.coins,m=murDe(rooms[P.de],q.cote);if(etages.ouvert.includes(q.clef))return
 speak('Pernelle, charpentière',P.dit+'\n'+(manque>0?'Il te manque '+manque+' pièce'+(manque>1?'s':'')+' : un duel ou un service, et j\u2019arrive.':P.titre+' : '+P.prix+' pièces.'),manque>0?[['Je reviendrai',hush]]:[['Ouvrir · '+P.prix+' pièces',()=>acheter9(q)],['Plus tard',hush]])
 if(speech)speech.shot={yaw:gateAngle+m.ry+PI-.62,zoom:5.8,pitch:.26,...offsetTo(dansVille(rooms[P.de],q,0,.2).x,dansVille(rooms[P.de],q,0,.2).z),y:.15}
}
function acheter9(q){
 const k=q.clef,P=devis9[k];if(etages.ouvert.includes(k)||purse.coins<P.prix||!(P.de==='logis'||etages.ouvert.includes(P.de)))return false
 etages.ouvert.push(k);purse.coins-=P.prix;savePurse();sauver9();coinSound();hush();const i=doors.indexOf(q.achat);if(i>=0)doors.splice(i,1);for(const r of [rooms[P.de],rooms[k]])for(const o of r.issues)if(o.clef===k&&!zones.includes(o.zone))zones.push(o.zone)
 signal('logis',{k});chantier9(rooms[P.de],q);return true
}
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
nidAncres=()=>{for(const [k,id,dx,dz] of [['lit_maison','lit',1.3,-.6],['armoire_maison','armoire',0,-1.12]]){const d=doors.find(o=>o.id===id);if(!d)continue;let lieu=null,o=null;for(const [p,L] of [['logis',nid.pose],...Object.entries(nid.salles||{})]){const q=L.find(o=>o.k===k);if(q&&(p==='logis'||etages.ouvert.includes(p)||rooms[p]?.bien)){lieu=rooms[p];o=q;break}}
 if(!o){d.x=d.z=-999;d.piece=null;continue}
 const at=(x,z)=>{const c=cos(o.h),s=sin(o.h);return {x:lieu.x+o.x+x*c+z*s,z:lieu.z+o.z-x*s+z*c}},ok=p=>p.x>lieu.x0+.5&&p.x<lieu.x1-.5&&p.z>lieu.z0+.5&&p.z<lieu.z1-.5;let p=at(dx,dz);if(!ok(p)&&id==='lit')p=at(-dx,dz);if(!ok(p))p=at(0,-1.55);d.x=p.x;d.z=p.z;d.piece=lieu.k}}
{
 const a9=k=>nidTous().flat().some(o=>o.k===k)||nid.stock[k]>0
 for(const [k,L] of [['lit_maison',[[-3.35,2.35,0]]],['armoire_maison',[[-4.12,.36,-PI/2],[4.12,.9,PI/2],[4.12,-3.0+.75,PI/2],[-4.12,-2.75,-PI/2],[1.65,-3.25,PI],[-1.65,-3.25,PI]]]])if(!a9(k)){nidR=home;let o=null;for(const [x,z,h] of L){const q={k,x,z,h};if(nidFits(q)||k==='lit_maison'){o=q;break}}o??=nidRoom(k);if(o)nid.pose.push(o);else nid.stock[k]=1}}
nidAncres()
const possede9=(g,k,r=roomNow)=>!decors9[g][k].price||etages.acquis[g].includes(k)||r?.origine?.[g]===k
function essayer9(g,k){const r=roomNow;if(!r?.decor)return;oublier9(false);etages.essai={r,g,k,avant:r.decor[g]};r.decor[g]=k;habiller9(r,g)}
function oublier9(refaire=true){const e=etages.essai;if(!e)return;etages.essai=null;e.r.decor[e.g]=e.avant;if(refaire||e.g!=='sol')habiller9(e.r,e.g)}
function adopter9(g,k){
 const r=roomNow,f=decors9[g][k];if(!r?.decor)return false;if(!possede9(g,k)){if(purse.coins<f.price)return false;etages.acquis[g].push(k);purse.coins-=f.price;savePurse();coinSound();cheer(.4)}
 etages.essai=null;r.decor[g]=k;etages.decor[r.k][g]=k;sauver9();habiller9(r,g);foley(520,240,.14,.16);return true}
const vue9=()=>vuePiece()
panes.finition=(body,cta,g)=>{
 const L=decors9[g],r=roomNow,mis=r.decor[g],e=etages.essai?.g===g?etages.essai:null,choix=e?e.k:mis,list=make('div','goods');vue9();tournette13.regarder(g==='plafond')
 for(const [k,f] of Object.entries(L)){const b=make('button','good'+(k===choix?' on':''));b.type='button';b.setAttribute('aria-pressed',String(k===choix));const pose=e?e.avant:mis;b.append(R.software?make('i','meuble'):still('finition',g+'-'+k),make('strong','',f.name),make('small','',k===pose?'En place':possede9(g,k)?'À toi':f.price+' pièces'));b.onclick=()=>{const top=list.parentNode?.scrollTop||0;if(k===(etages.essai?.g===g?etages.essai.avant:r.decor[g])){oublier9()}else essayer9(g,k);foley(900,600,.05,.08);renderSheet();$('#sheetBody').scrollTop=top};list.append(b)}
 const f=L[choix],a9=possede9(g,choix),court=(f.price||0)-purse.coins;cta.hidden=false;cta.disabled=!e||!a9&&court>0;cta.textContent=!e?'En place':a9?'Garder ce décor':court>0?'Il te manque '+court+' pièces':'Acheter · '+f.price;cta.onclick=()=>{if(etages.essai&&adopter9(g,etages.essai.k))renderSheet()}
 $('#sheetNote').textContent=e?'Regarde la pièce : c\u2019est un essai. Il s\u2019efface si tu fermes sans le garder.':'Touche un décor pour l\u2019essayer dans la pièce. Acheté une fois, il sert dans toute la maison.';$('#sheetNote').classList?.toggle('general13',!e);return list
}
if(!R.software){
 const u={};for(const k in interieur.u){const v=interieur.u[k].value;u[k]={value:v?.clone?v.clone():Array.isArray(v)?v.map(q=>q.clone()):v}}u.uTemps=airs.uTime;let m=null;const avant=stagePhoto
 stagePhoto=(k,id)=>{
  if(k!=='finition')return avant(k,id);if(!mannequin)avant('cape',purse.worn.cape);booth.clear();mannequin.root.visible=false;const [g,n]=id.split('-'),f=decors9[g][n];u.uVoile.value=ciel.commun.uVoile.value;m??=matiereInterieure(u);u.uCoins.value.set(-99,-99,99,99);u.uOeilV.value.set(0,heaven+2.2,-2.6);u.uFeu.value.set(.9,heaven+.1,2.4,.55);u.uFeuN.value.set(0,-1);u.uAmb.value.set(.7,.66,.6)
  if(g==='bois'){const M=new Mason();M.box(0,.62,0,1.5,.20,.22,f.a,3);M.box(-.55,.0,.05,.2,1.3,.2,f.a,3);M.box(.12,-.05,.10,1.15,1.1,.05,f.b,11);M.box(.12,-.52,.06,1.15,.14,.10,mixColor(f.b,0,.22),3);M.build(booth,{cast:false});return [[-.5,.35,-2.7],[0,.05,0]]}
  const F=new Parement();if(g==='sol'){u.uSol.value.set(f.s,f.g,f.s===1?f.b:0,0);teindre9(u.uSolA,f.a);teindre9(u.uSolB,f.s===1?0:f.b);F.face([[-1.6,0,-1.4],[1.6,0,-1.4],[1.6,0,2.4],[-1.6,0,2.4]],[0,1,0],0)}
  else{u.uMur.value.set(f.s,f.g||0,2.0,f.s===13?f.b:f.b!==f.a?1:0);teindre9(u.uMurA,f.a);teindre9(u.uMurB,f.s===13?0:f.b);F.face([[-1.3,.35,0],[1.3,.35,0],[1.3,2.0,0],[-1.3,2.0,0]],[0,0,-1],1)}
  const q=new T.Mesh(F.geometry(),m);q.position.y=0;booth.add(q);return g==='sol'?[[.0,1.35,-1.55],[0,0,-.05]]:[[-.45,1.25,-1.75],[0,1.18,0]]}}
//@@ annexes.js
'use strict'
const berceau9=x=>1.38+1.92*sqrt(max(0,1-(x/4.2)**2)),pans9=18,coupesVoute9=[...Array(pans9+1)].map((_,i)=>-4.2*cos(PI*i/pans9))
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
  for(const z of [-2.35,0,2.35]){const a9=group(town),F=new Parement();a9.userData={ferme:z};r.hauts.push(a9);F.at(r.x,0,r.z+z,0,()=>{const n=16,p=(i,k)=>{const h=PI*i/n;return [-(4.2-k)*cos(h),1.38+(1.92-k)*sin(h)]};for(let i=0;i<n;i++){const A=p(i,.02),B=p(i+1,.02),C=p(i+1,.36),E=p(i,.36),k=i%2?1:.90,q=PI*(i+.5)/n;for(const s of [-1,1])F.face([[...A,s*.19],[...B,s*.19],[...C,s*.19],[...E,s*.19]],[0,0,s],26,{k});F.face([[...E,-.19],[...C,-.19],[...C,.19],[...E,.19]],[cos(q),-sin(q),0],26,{k:k*.8})}});F.build(a9)}
  const M=new Mason(),F=new Parement(),o=livery();F.at(r.x,0,r.z,0,()=>{for(const z of [-2.35,0,2.35])for(const s of [-1,1]){F.pave(s*4.02,.69,z,.36,1.38,.44,26,'flrb');F.pave(s*3.99,.10,z,.46,.20,.54,26,'flrbt');F.pave(s*3.99,1.34,z,.46,.12,.54,26,'flrbtu')}
   F.pave(-3.80,.24,-1.30,.58,.48,1.62,26,'flrbt');F.pave(-3.80,.50,-1.30,.64,.06,1.70,26,'flrbt')})
  M.at(r.x,0,r.z,0,()=>{
   for(const [x,c] of [[-1.95,0x9a6236],[.25,0x8f5a34]])M.at(x,.98,2.55,0,()=>{for(let i=0;i<20;i++)M.lathe(0,0,0,[[.74,-.72],[.86,-.30],[.88,0],[.86,.30],[.74,.72]],mixColor(c,i%3?0x6a4027:0xc08a50,.12*(i%4)),3,1,{rx:PI/2,from:tau*(i+.02)/20,arc:tau*.96/20});for(const f of [-1,1])M.cyl(0,0,f*.665,.735,.735,.03,mixColor(c,0,.12),11,26,{rx:PI/2});for(const z of [-.62,-.34,.34,.62]){const q=.88-.29*(z/.72)**2;M.lathe(0,0,z,[[q-.012,-.040],[q+.014,-.038],[q+.014,.038],[q-.012,.040]],iron,0,26,{rx:PI/2})}
     M.box(0,-.02,-.70,.16,1.30,.05,0x5a3626,3);M.box(0,.22,-.71,1.16,.13,.05,0x5a3626,3);M.cyl(0,-.44,-.78,.032,.032,.20,brass,0,9,{rx:PI/2});M.box(0,-.36,-.83,.03,.12,.03,brass);M.box(0,-.31,-.83,.12,.022,.022,brass);M.strand([[0,-.44,-.86],[0,-.50,-.885],[0,-.55,-.885]],()=>.022,brass,0,7)
     M.at(0,.44,-.70,0,()=>{M.cyl(0,0,0,.17,.17,.03,0x5a3626,3,18,{rx:PI/2});emblem(M,0,0,-.024,.20,o)})})
   for(const z of [2.05,3.05])M.box(-.85,.10,z,4.1,.20,.20,0x5a3626,3);for(const x of [-1.95,.25])for(const s of [-1,1])M.at(x+s*.50,.24,2.10,0,()=>M.box(0,0,0,.30,.24,.20,0x7a4a2c,3,{rz:s*-.6}))
   M.lathe(.25,0,1.62,[[.17,0],[.22,.24],[.20,.24],[.16,.05]],0xb07a45,3,14);M.lathe(.25,.09,1.62,[[.205,-.02],[.213,0],[.205,.02]],iron,0,14);M.disc(.25,.15,1.62,.18,0x5a1420,0,14)
   for(const [z,c,s] of [[-1.95,0xb9603c,1],[-1.48,0x8a5a34,.82],[-1.06,0xc98a4a,.92]]){M.lathe(-3.82,.53,z,[[.10*s,0],[.19*s,.14*s],[.18*s,.30*s],[.09*s,.42*s],[.11*s,.47*s]],c,0,14);M.disc(-3.82,.53+.455*s,z,.10*s,0xe9d2a0,9,10);M.lathe(-3.82,.53+.43*s,z,[[.112*s,-.012],[.122*s,0],[.112*s,.012]],0x8a5a34,0,10)}
   for(let i=0;i<3;i++)M.cyl(-3.84,.575+i*.085,-.68,.155-.012*i,.16-.012*i,.08,i%2?0xf0cf7a:0xe0b04a,0,18)
   for(const s of [-1,1])M.at(s*3.83,1.42,0,0,()=>{M.box(-s*.02,0,0,.03,.26,.09,iron);M.strand([[-s*.02,-.05,0],[-s*.10,-.05,0],[-s*.13,.05,0]],()=>.014,iron,0,6);M.lathe(-s*.13,.02,0,[[.028,0],[.055,.10],[.075,.20],[.062,.20],[.03,.10]],iron,0,9)})
  });
  M.build(town);F.build(town)
  for(const s of [-1,1])if(!R.software)flammes9(town,r.x+s*3.70,1.575,r.z,.34,s*.4);else(r.flames??=[]).push(flammesSimples(town,r.x+s*3.70,1.6,r.z))
  const N=new Mason();craft.barrel(N,r.x+3.45,r.z+2.85,1,0);craft.barrel(N,r.x+2.70,r.z+3.02,.92,0);craft.barrel(N,r.x+3.42,r.z+2.05,.84,0);craft.sack(N,r.x+3.5,r.z-2.95,0xd9bf8e,1.05,0);craft.sack(N,r.x+3.02,r.z-3.06,0xcbb083,.85,0);N.build(town)
  wall(r.x-.85,r.z+2.62,4.2,1.7,false);wall(r.x-3.82,r.z-1.30,.66,1.72,false);for(const z of [-2.35,0,2.35])for(const s of [-1,1])wall(r.x+s*4.0,r.z+z,.5,.56,false)
 }})
cave.fixes.push([3.35,2.65,1.4,1.55],[3.3,-3.0,1.1,.8],[-1.95,1.7,.1,.1],[.25,1.62,.5,.5])
passage9('logis','nord',-.56,1.22,2.24,'descend','cave','sud',0,1.30,2.42,{pierre:true,retour:{pierre:true,battant:true}})
const cour=piece9('cour',{x:-215,z:330,w:12.6,d:10.6,h:2.05,haut:2.05,zoom:8.2,milieu:[-1.2,-.9],dehors:true,jardin:true,sols9:r=>[{x0:r.x0+.55,x1:r.x1-.55,z0:r.z0+.55,z1:r.z1-.55,m:3.2}],origine:{sol:'dalles',mur:'pierre',bois:'brun'},rai:[0,-1,0],lights:[[-5.7,2.2,-1.6,0],[1.2,2.6,4.4,0]],murs9:[],libres:[[-5.3,-1.6,1.6,1.6],[1.2,4.4,2.4,1.7],[4.2,-4.6,1.5,1.2]],pris:()=>[[-9,9]],
 dalle9(F){const t=(x0,z0,x1,z1,k=1)=>F.face([[x0,.018,z0],[x1,.018,z0],[x1,.018,z1],[x0,.018,z1]],[0,1,0],0,{k});t(-6.3,-3.9,-2.7,1.2);t(-2.7,-2.4,-.1,-.8);t(-.1,-2.4,2.5,-.8);t(.3,-.8,2.1,5.3)}})
Object.assign(cour,{cotes:{
 nord:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true,baies:[{u:1.2,w:1.7,h:2.5}],coupes:[]},sud:{haut:()=>2.05,nu:true,sansPoteaux:true,sansSabliere:true,baies:[{u:-4.2,w:1.5,h:2.06,pierre:true}]},est:{haut:()=>2.05,nu:true,sansPoteaux:true,sansSabliere:true},ouest:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true,baies:[{u:-1.6,w:1.16,h:2.2}]}},
 garnir(r){
  const W=r.w/2,D=r.d/2,al=dice(207),sol=new Mason();
  sol.at(r.x,0,r.z,0,()=>{const n=14;sol.color(0x86ad4c);const f0=sol.n;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=mix(-W,W,i/n),z=mix(-D,D,j/n),b=min(W-abs(x),D-abs(z));sol.vert(x,0,z,0,1,0,x,z,8,0,0,(.72+.28*ease(b/1.1))*(1+.10*sin(x*1.9+z)*cos(z*1.6-x*.5)))}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=f0+j*(n+1)+i,b=a+n+1;sol.tri(a,b,a+1);sol.tri(a+1,b,b+1)}});r.pelouse=sol.build(town,{cast:false})
  const V9=new Mason();V9.at(r.x,0,r.z,0,()=>{for(const [x,z,R0,f] of [[-2.55,1.35,.20,[0xffffff]],[-.35,-.55,.17,[0xf6c244]],[2.75,-2.6,.18,null],[.08,1.6,.17,[0xf59ab8]],[2.35,2.9,.19,null],[-5.9,1.5,.22,[0xffffff,0xf6c244]],[-3.2,-4.2,.20,null]])futaie.touffe(V9,x,.05,z,R0,{graine:floor(abs(x*41+z*23))+3,fleurs:f,n:7,nf:f?5:0,c:0x6f9f45})
   V9.box(W-.42,.10,-.9,.60,.20,5.4,0x5a3f2a,12);for(let i=0;i<9;i++)V9.box(W-.75,.12,-3.45+i*.64,.10,.24,.60,0xb9a688,2,{ry:.06*sin(i*3)});for(let i=0;i<9;i++)futaie.touffe(V9,W-.44+.1*sin(i*2),.36,-3.3+i*.60,.24,{graine:70+i,fleurs:i%3===0?[0x8a5fc9,0xa98ae0]:i%3===1?[0xe8483f,0xf59ab8]:[0xf6c244,0xffffff],n:7,nf:7,c:i%2?0x5f8f3f:0x7dab49})})
  V9.build(town)
  const coiffe=(g,x,z,ry,len,trou)=>{const M=new Mason(),r1=dice(31+len);M.at(r.x+x,0,r.z+z,ry,()=>{for(const [a,b] of trou?[[-len/2,trou[0]],[trou[1],len/2]]:[[-len/2,len/2]]){const m=(a+b)/2,L=b-a;M.box(m,1.0,.22,L,2.0,.36,0xcdb594,2,{fade:.66});M.box(m,2.05,.20,L+.02,.10,.56,0xb9a07c,10);for(const s of [-1,1])M.at(m,2.24,.20+s*.17,0,()=>M.box(0,0,0,L+.06,.045,.42,0xa8503a,4,{rx:s*.62}));M.cyl(m,2.36,.20,.075,.075,L+.04,0xb5603f,0,8,{rz:PI/2})}
    if(ry===PI/2){craft.ivy(M,2.9,.0,2.6,1.9,r1,null);craft.ivy(M,-3.6,.0,1.4,1.7,r1,0xf3a6c0)}else craft.ivy(M,3.4,.0,2.2,1.8,r1,null)});M.build(g)}
  coiffe(r.murs.est,W,0,PI/2,r.d+.4);coiffe(r.murs.sud,0,-D,PI,r.w+.4,[-4.95,-3.45])
  {const M=new Mason();M.at(r.x+4.2,0,r.z-D,PI,()=>{for(const s of [-1,1]){M.box(s*.86,1.15,.20,.34,2.3,.50,0xd9c3a2,10,{fade:.7});M.box(s*.86,2.36,.20,.46,.14,.62,0xe6d2ae,10);M.ball(s*.86,2.58,.20,.15,.17,.15,0xe6d2ae,0,12)}for(let i=0;i<7;i++)M.box(-.63+i*.21,.92,.16,.185,1.75-.18*abs(i-3)*.3,.05,i%2?0x3f6f64:0x4a7d70,11);for(const y of [.42,1.36])M.box(0,y,.11,1.42,.12,.05,0x35594f,3);M.box(0,.89,.11,1.60,.11,.045,0x35594f,3,{rz:.60});M.ball(.50,1.02,.08,.045,.045,.045,brass,0,9)});M.build(r.murs.sud)}
  {const M=new Mason(),g=r.murs.ouest,r1=dice(17),B=finDeB(r),L=r.d;M.at(r.x-W,0,r.z,-PI/2,()=>{for(const [a,b,y0,y1] of [[-L/2,-2.21,0,2.75],[-.99,L/2,0,2.75],[-2.21,-.99,2.23,2.75]])M.box((a+b)/2,(y0+y1)/2,.18,b-a,y1-y0,.36,0xe6cfa8,1,{fade:.84});for(const [a,b] of [[-L/2,-2.23],[-.97,L/2]])M.box((a+b)/2,.257,.14,b-a,.514,.36,0xb39f82,2,{fade:.7})
    for(const s of [-1,1])for(let j=0;j<4;j++)M.box(-1.6+s*(.71+(j%2)*.05),.27+j*.54,-.02,.28+(j%2)*.10,.50,.14,limestone,2,{skip:'b'});M.box(-1.6,2.32,-.03,1.9,.26,.20,limestone,2,{skip:'b'});M.box(-1.6,-.02,-.34,1.5,.11,.62,limestone,10,{fade:.9})
    craft.window(M,1.3,1.62,1.15,1.1,r1,{stone:true,cols:3,shutter:0x28506f,box:0xf59ab8});craft.window(M,3.9,1.62,1.0,1.1,r1,{stone:true,cols:2,shutter:0x28506f,box:0xf6c244});M.box(0,2.83,.05,L+.1,.20,.62,0x46505f,3);M.box(0,4.10,.10,L,2.4,.36,0xf8f0e0,1,{skip:'u'});M.at(0,0,-.09,0,()=>craft.frames(M,L-.1,2.93,2.36,r1,{wood:0x46505f,shutter:0x28506f,flower:0xf59ab8,style:1}));craft.bracketLamp(M,-.55,2.5,.42)
    M.at(0,5.30,1.55,PI/2,()=>{const q=craft.roof(M,3.6,L,1.9,0x9a4a3a,r1,{trim:0x46505f,front:.2,back:.2});craft.gableWall(M,3.6,1.9,q,-L/2+.02,0xf8f0e0,1);craft.gableWall(M,3.6,1.9,q,L/2-.02,0xf8f0e0,1,1)})
    for(const s of [-1,1]){M.box(s*(L/2-.10),1.375,1.85,.20,2.75,3.0,0xe6cfa8,1,{fade:.84});M.box(s*(L/2-.06),.26,1.85,.20,.52,3.0,0xb39f82,2,{fade:.7});M.box(s*(L/2-.10),4.10,1.85,.20,2.4,3.0,0xf8f0e0,1,{skip:'u'});M.box(s*(L/2-.08),2.83,1.85,.24,.20,3.0,0x46505f,3);M.at(s*L/2,0,1.72,-s*PI/2,()=>craft.frames(M,3.2,2.93,2.36,dice(40+s),{wood:0x46505f,shutter:0x28506f,flower:0xf59ab8,style:2}))}
    craft.chimney(M,3.2,6.6,1.5,1.5,r1);craft.ivy(M,2.6,.1,1.1,2.6,r1,0xf3a6c0)});M.build(g)}
  {const M=new Mason(),g=r.murs.nord,r1=dice(29);M.at(r.x,0,r.z+D,0,()=>{const x0=-2.5,x1=5.4,m=(x0+x1)/2,L=x1-x0;for(const [a,b,y0,y1] of [[x0,.32,0,2.9],[2.08,x1,0,2.9],[.32,2.08,2.53,2.9]])M.box((a+b)/2,(y0+y1)/2,.196,b-a,y1-y0,.40,0xc9b292,2,{fade:.74});for(const s of [-1,1])for(let j=0;j<5;j++)M.box(1.2+s*(.98+(j%2)*.05),.27+j*.52,-.04,.30+(j%2)*.10,.48,.16,limestone,2,{skip:'b'});M.box(1.2,2.68,-.08,2.35,.34,.26,0x5a3626,3)
     M.box(m,3.0,.05,L+.2,.22,.6,0x5a3626,3);M.at(m,3.1,3.0,0,()=>{const q=craft.roof(M,L,5.8,3.3,0xa8452d,r1,{trim:0x5a3626,front:.5,back:.3});craft.gableWall(M,L,3.3,q,-2.86,0xb98350,11);M.at(0,0,-2.88,0,()=>{for(const x of [-2.3,-1.15,0,1.15,2.3]){const h=q.at(abs(x)/q.W)-.12;M.box(x,h/2,-.04,.15,h,.10,0x5a3626,3)}M.box(0,1.12,-.05,5.3,.15,.11,0x5a3626,3);M.box(0,.62,-.03,1.2,.92,.05,0x6a4027,11);for(const s of [-1,1])M.box(s*.3,.62,-.06,.05,.96,.03,iron);M.box(0,1.9,-.62,.14,.16,1.2,0x5a3626,3);M.cyl(0,1.55,-1.12,.012,.012,.6,0xc9a56b,0,4);M.cyl(0,1.78,-1.12,.09,.09,.06,iron,0,10,{rz:PI/2})})})
     for(const x of [-1.5,4.2])craft.window(M,x,1.7,.8,.95,r1,{stone:true,arch:true,lit:true});for(const s of [-1,1])craft.bracketLamp(M,1.2+s*1.45,2.5,.42)
     for(const s of [-1,1])M.box(s<0?x0+.20:x1-.20,1.45,3.12,.40,2.9,5.44,0xc9b292,2,{fade:.74});M.box(m,1.45,5.72,L-.8,2.9,.30,0xc9b292,2,{fade:.74});{const R9=L/2+.42,bas=craft.roofHeight(L/2/R9,3.3,.36)-.07;M.at(m,3.1,3.0,0,()=>craft.gableWall(M,L,3.3,{W:R9,at:t=>craft.roofHeight(t,3.3,.36)-bas},2.86,0xb98350,11,1))}
     M.box(6.02,1.0,.20,1.22,2.0,.40,0xcdb594,2,{fade:.66});M.box(6.02,2.05,.20,1.24,.10,.56,0xb9a07c,10);for(const s of [-1,1])M.at(5.98,2.24,.20+s*.17,0,()=>M.box(0,0,0,1.30,.045,.42,0xa8503a,4,{rx:s*.62}));M.cyl(5.98,2.36,.20,.075,.075,1.28,0xb5603f,0,8,{rz:PI/2})
     M.box(-4.38,1.0,.20,3.74,2.0,.40,0xcdb594,2,{fade:.66});M.box(-4.38,2.05,.20,3.76,.10,.56,0xb9a07c,10);for(const s of [-1,1])M.at(-4.3,2.24,.20+s*.17,0,()=>M.box(0,0,0,3.95,.045,.42,0xa8503a,4,{rx:s*.62}));for(let i=0;i<5;i++)M.box(-5.9+i*.8,1.0,-.05,.05,1.9,.05,0x8a6a45,3);for(const y of [.6,1.2,1.75])M.box(-4.3,y,-.07,3.5,.04,.04,0x8a6a45,3);craft.ivy(M,-4.6,.1,2.9,1.9,r1,null)});M.build(g);const N=new Mason();N.at(r.x,0,r.z+D,0,()=>{for(let i=0;i<11;i++){const x=-5.7+i*.29+.1*sin(i*5),y=1.1+.5*sin(i*2.3);for(let k=0;k<9;k++)N.ball(x+.035*sin(k*2.4)*(1-k/10),y-k*.022,-.16+.03*cos(k*2.4),.026,.026,.026,i%2?0x5b2a6a:0x7a3f86,0,6)}});N.build(g,{cast:false})}
  const A=new Mason();craft.tree(A,r.x+4.0,r.z+2.0,.92,al,0x7aa648,0xf7c6d8);A.build(town)
  if(R.software||!layered){const X=new Mason();X.at(r.x,0,r.z,0,()=>{X.color(0x7fa24b);const c=X.vert(0,-.05,0,0,1,0,0,0,8);for(let i=0;i<=28;i++){const h=i*tau/28;X.vert(46*sin(h),-.05,46*cos(h),0,1,0,46*sin(h),46*cos(h),8,0,0,.92)}for(let i=0;i<28;i++)X.tri(c,c+1+i,c+2+i)})
   for(const [x,z,ry,o] of [[W+10.2,1.6,-PI/2,{seed:15,w:5.2,floors:2}],[W+10.6,-4.6,-PI/2,{seed:20,w:4.8,floors:3}],[-3.2,-D-14,PI,{seed:18,w:5.4,floors:2}],[4.2,-D-15,PI,{seed:10,w:5.0,floors:3}],[W+7.2,D+8.4,-.5,{seed:16,w:5.2,floors:3}]])X.at(r.x+x,0,r.z+z,ry+PI,()=>buildHouse(X,{d:4.6,barrel:false,...o,dos:true,ivy:false}));X.build(town,{cast:false})}
  wall(r.x+W-.42,r.z-.9,.72,5.5,false)
 }})
const finDeB=r=>decors9.bois[r.decor.bois]||decors9.bois.brun
cour.fixes.push([W9cour(),-.9,.8,5.6],[4.0,2.0,1.0,1.0]);function W9cour(){return 12.6/2-.42}
passage9('logis','est',1.6,1.16,2.2,'porte','cour','ouest',-1.6,1.16,2.2,{retour:{dedans:true}})
doors.push({id:'portillon',name:'Sortir en ville',...inRoom('cour',4.2,-4.5),facing:PI,inside:true,open(){sort()}})
{const avant=drawRoom;drawRoom=()=>{avant();const r=roomNow;if(!r?.dehors)return;if(!R.software)voileArene(false);backdrop.position.set(0,0,0);for(const g of backdrop.children)g.visible=g===vista||g===skyDome;vista.position.set(a.x,0,a.z);if(skyDome)skyDome.position.set(a.x,0,a.z);const g=airs.uGlow.value;r.lights[0][3]=9*g;r.lights[1][3]=9*g}}
const penteG9=.46,toitG9=x=>3.5+penteG9*(5.9-abs(x))
const armes=piece9('armes',{x:-215,z:190,w:11.8,d:8.4,h:3.5,zoom:7.9,milieu:[0,-1.2],origine:{sol:'chene',mur:'pierre',bois:'brun'},rai:[.12,-.66,-.74],lights:[[-4.1,2.5,.30,11,true],[4.1,2.5,.30,11,true]],plafond:3.2,lustre:3.6,clou:1.85,
 fixes:[[-3.9,3.92,2.5,.60],[3.9,3.92,2.5,.60],[0,3.58,4.7,1.26],...[-1.05,1.60].flatMap(z=>[[-5.6,z,.64,2.42],[5.6,z,.62,2.40]])],libres:[[0,-3.35,2.0,1.7]],pris:L=>abs(sin(L))>.5?sin(L)>0?[[-1.4,1.4]]:[[-1.7,1.3]]:cos(L)>0?[[-5.9,5.9]]:[[-1.2,1.2]]})
Object.assign(armes,{cotes:{
 nord:{haut:toitG9,coupes:[0],fenetres:[{u:-3.7,y:2.55,w:1.15,h:1.05},{u:0,y:2.45,w:1.7,h:1.25,cols:3,soleil:true,force:.38},{u:3.7,y:2.55,w:1.15,h:1.05}]},
 sud:{haut:toitG9,coupes:[0],baies:[{u:0,w:1.7,h:2.5}],fenetres:[{u:-3.6,y:2.4,w:1.1,h:1.0},{u:3.6,y:2.4,w:1.1,h:1.0}]},
 est:{sansPoteaux:true,fenetres:[{u:1.05,y:2.45,w:1.15,h:1.05,force:.7}]},ouest:{sansPoteaux:true}},
 surDecor(){for(const g of this.hauts||[])g.userData.charpente?.()},
 garnir(r){
  r.hauts=[];const D=r.d/2,W=r.w/2,couleurs=[[0x1f4d9c,0xf0bd4f],[0xb52a2a,0xf6ead0],[0x2f8f6a,0xf6c244]]
  ;[-2.4,.3,2.9].forEach((z,j)=>{const g=group(town);g.userData={ferme:z};r.hauts.push(g);g.userData.charpente=()=>{g.traverse(o=>o.geometry?.dispose());g.clear();const M=new Mason(),p=(decors9.bois[r.decor.bois]||decors9.bois.brun).a;M.at(r.x,0,r.z+z,0,()=>{M.box(0,3.52,0,r.w+.1,.28,.26,p,3);for(const s of [-1,1]){M.box(s*(W-.55),2.95,0,.15,1.30,.15,p,3,{rz:s*.80});M.box(s*(W-.12),1.7,0,.20,3.4,.24,p,3,{skip:'tu'})}{const F9=toitG9(0),A9=atan2(F9-3.5,5.9);M.box(0,(3.6+F9)/2-.1,0,.20,F9-3.8,.20,p,3,{skip:'tu'});for(const s of [-1,1]){M.box(s*2.95,toitG9(2.95)-.26,0,hypot(5.9,F9-3.5),.20,.20,p,3,{rz:-s*A9});M.box(s*1.25,4.55,0,.13,2.3,.13,p,3,{rz:-s*.98})}}
    for(const s of [-1,1]){const [c,m]=couleurs[(j+(s>0))%3];M.at(s*2.55,3.34,-.16,0,()=>craft.banner(M,0,0,.78,1.25,c,q=>craft.sun(q,.5,m),.02))}});M.build(g)};g.userData.charpente()})
  for(const s of [-1,1]){const g=group(town),F=new Parement(),Y=toitG9(0),A=atan2(Y-3.5,5.9),L=hypot(5.9,Y-3.5);g.userData={plan:[-s*sin(A),-cos(A),0,-(5.9*sin(A)+3.5*cos(A))+.02],cote:s};r.hauts.push(g);F.at(r.x,0,r.z,0,()=>F.face([[s*6.0,3.45,-D-.1],[s*6.0,3.45,D+.1],[0,Y+.02,D+.1],[0,Y+.02,-D-.1]],[-s*penteG9,-1,0],28,{k:[1.25,1.25,.95,.95],t:[0,0,1]}));F.build(g,{receive:false})
   const h=group(g);g.userData.charpente=()=>{h.traverse(o=>o.geometry?.dispose());h.clear();const M=new Mason(),p=(decors9.bois[r.decor.bois]||decors9.bois.brun).a;M.at(r.x,0,r.z,0,()=>{for(let i=0;i<=10;i++)M.box(s*2.95,toitG9(2.95)-.075,mix(-D+.08,D-.08,i/10),L,.13,.11,p,3,{rz:-s*A,skip:'tlr'});M.box(s*2.9,toitG9(2.9)-.17,0,.18,.16,r.d,p,3,{rz:-s*A,skip:'fb'})});M.build(h,{cast:false,receive:false}).userData.sand=!R.software};g.userData.charpente()}
  const M=new Mason(),o=livery();M.at(r.x,0,r.z,0,()=>{
   const n=28,R9=2.05;M.color(0xe2c48e);const c=M.vert(0,.016,.35,0,1,0,0,0,12);for(let j=1;j<=4;j++)for(let i=0;i<=n;i++){const h=i*tau/n,q=R9*j/4;M.vert(q*sin(h),.016+.006*sin(q*9),.35+q*cos(h),0,1,0,q*sin(h),q*cos(h),12,0,0,j===4?.80:1+.05*sin(q*14))}for(let j=0;j<4;j++)for(let i=0;i<n;i++){const a=c+1+(j-1)*(n+1)+i,b=c+1+j*(n+1)+i;j?(M.tri(a,b,a+1),M.tri(a+1,b,b+1)):M.tri(c,b,b+1)}
   for(let i=0;i<24;i++){const h=(i+.5)*tau/24;M.box((R9+.07)*sin(h),.035,.35+(R9+.07)*cos(h),.56,.07,.15,i%2?0x7a4a2c:0x8a5a34,3,{ry:h})}})
  M.build(town);armurerie.garnir(r)
 }})
craft.bracketLamp9=M=>{M.box(0,.2,-.03,.09,.3,.06,iron);M.box(0,.31,-.21,.035,.035,.42,iron);M.at(0,.0,-.42,0,()=>{M.lathe(0,0,0,[[.055,-.18],[.11,-.15],[.12,-.12]],iron,0,6);M.lathe(0,0,0,[[.095,-.12],[.13,.11]],0xffdf9a,0,6,{glow:-1.1});for(let i=0;i<6;i++){const h=tau*i/6;M.box(sin(h)*.115,-.01,-cos(h)*.115,.018,.24,.018,iron)}M.lathe(0,0,0,[[.16,.11],[.05,.23],[0,.32]],iron,0,6)})}
passage9('cour','nord',1.2,1.7,2.5,'porte','armes','sud',0,1.7,2.5,{dedans:true})
Object.assign(cotes9,{ne:[.7071,.7071,PI/4],so:[-.7071,-.7071,-3*PI/4],se:[.7071,-.7071,3*PI/4],no:[-.7071,.7071,-PI/4]})
const guet9=3.15,pan9=2*guet9*Math.tan(PI/8)
const tourelle=piece9('tourelle',{x:-290,z:60,w:guet9*2,d:guet9*2,h:2.7,octo:true,zoom:6.9,milieu:[0,-.3],dehors:true,origine:{sol:'batons',mur:'chaux',bois:'clair'},rai:[-.30,-.50,-.62],lights:[[0,2.3,0,6,true],[0,2.2,1.4,4]],murs9:[],plafond:3.5,lustre:.6,fixes:[],libres:[[0,-2.45,1.5,1.5]],pris:()=>[[-9,9]],
 sols9:r=>[{x:r.x,z:r.z,r:guet9-.86}],dedans:(x,z)=>max(abs(x),abs(z),(abs(x)+abs(z))*.7071)<guet9-.52,
 dalle9(F){const q=pan9/2,L=[[q,-guet9],[guet9,-q],[guet9,q],[q,guet9],[-q,guet9],[-guet9,q],[-guet9,-q],[-q,-guet9]];for(let i=0;i<8;i++){const [a,b]=[L[i],L[(i+1)%8]];F.face([[0,0,0],[a[0],0,a[1]],[b[0],0,b[1]]],[0,1,0],0)}}})
{const ouvre=(c,o={})=>({sansPoteaux:true,sansSabliere:true,soubassement:false,masques:[],vides:c==='sud'?[]:[[-.78,.78,1.02,2.42]],maconnerie:c==='sud'?null:F=>{for(const s of [-1,1])F.face([[s*.78,1.02,0],[s*.78,1.02,.26],[s*.78,2.42,.26],[s*.78,2.42,0]],[-s,0,0],26);F.face([[-.78,1.02,0],[.78,1.02,0],[.78,1.02,.26],[-.78,1.02,.26]],[0,1,0],26,{k:1.1});F.face([[-.78,2.42,0],[.78,2.42,0],[.78,2.42,.26],[-.78,2.42,.26]],[0,-1,0],26,{k:.7})},
  bois:(M,p,l)=>{for(const s of [-1,1])M.box(s*(pan9/2-.02),1.35,-.05,.19,2.7,.19,p,3,{skip:'tu'});M.box(0,c.length===2?2.624:2.62,-.09,pan9+.06,.20,.24,p,3);if(c==='sud')return;for(const s of [-1,1])M.box(s*.83,1.72,-.061,.10,1.5,.12,p,3);M.box(0,2.46,-.05,1.76,.10,.14,p,3);M.box(0,.99,-.13,1.86,.07,.36,mixColor(p,0xffffff,.12),3);M.box(0,1.72,.13,.06,1.4,.06,p,3);M.at(0,0,-.30,0,()=>{M.box(0,.21,0,pan9-.24,.38,.42,l,11);M.box(0,.43,-.01,pan9-.12,.06,.50,mixColor(l,0xffffff,.10),3);const o=livery();for(const s of [-1,1])M.box(s*.52,.50,0,.94,.09,.42,(c.length+(s>0))%2?o.main:o.two,9,{soft:.33})})},...o})
 tourelle.cotes={nord:ouvre('nord'),est:ouvre('est'),ouest:ouvre('ouest'),ne:ouvre('ne'),no:ouvre('no'),se:ouvre('se'),so:ouvre('so'),sud:ouvre('sud',{baies:[{u:0,w:1.2,h:2.12}]})}}
for(const c of ['ne','no','se','so']){const W=tourelle.cotes[c],b=W.bois;W.bois=(M,p,l)=>M.at(0,.003,0,0,()=>b(M,p,l))}
Object.assign(tourelle,{surDecor(){for(const g of this.hauts||[])g.userData.charpente?.()},garnir(r){
 r.hauts=[];const Y=2.72,F9=5.5,al9=atan2(F9-Y,guet9),L=hypot(guet9,F9-Y)
 for(let i=0;i<8;i++){const h=i*PI/4,g=group(town);r.hauts.push(g);const n=[-sin(h)*sin(al9),-cos(al9),-cos(h)*sin(al9)];g.userData={plan:[...n,n[1]*F9+.02]}
  g.userData.charpente=()=>{g.traverse(o=>o.geometry?.dispose());g.clear();const M=new Mason(),F=new Parement(),p=(decors9.bois[r.decor.bois]||decors9.bois.clair).a,q=pan9/2;F.at(r.x,0,r.z,h,()=>F.face([[-q,Y,guet9],[q,Y,guet9],[0,F9,0]],[0,-1,-1],28,{k:[1.05,1.05,.7]}));M.at(r.x,0,r.z,h+PI/8,()=>{const R0=guet9/cos(PI/8);M.box(0,(Y+F9)/2-.10,R0/2,.13,.17,hypot(R0,F9-Y),p,3,{rx:atan2(F9-Y,R0)})});M.at(r.x,0,r.z,h,()=>{M.box(0,mix(Y,F9,.45)-.08,guet9*.55,pan9*.56,.11,.11,p,3);M.box(0,mix(Y,F9,.22)-.02,guet9*.78,.09,.12,L*.44,p,3,{rx:al9})});F.build(g);M.build(g)};g.userData.charpente()}
 const M=new Mason();M.at(r.x,0,r.z,0,()=>{
  for(let i=0;i<8;i++){const h=i*PI/4,q=i%2?.62:1.02;for(const s of [-1,1])M.sheet([[0,i%2?.016:.020,0],[s*.13*cos(h)+.26*sin(h),i%2?.016:.020,-s*.13*sin(h)+.26*cos(h)],[q*sin(h),i%2?.016:.020,q*cos(h)]],s>0?0x4a2c1c:0xe8c98a,3)}M.lathe(0,.004,0,[[1.10,0],[1.12,.014],[1.16,.014],[1.18,0]],brass,0,40)
  M.box(0,5.35,0,.20,.7,.20,0x7a4a2c,3);M.ball(0,4.95,0,.14,.15,.14,brass,0,12);M.cyl(0,4.05,0,.012,.012,1.7,iron,0,5);M.at(0,3.12,0,0,()=>{M.lathe(0,0,0,[[.09,-.22],[.17,-.19],[.19,-.15]],iron,0,8);M.lathe(0,0,0,[[.15,-.15],[.19,.13]],0xffdf9a,0,8,{glow:-1.0});for(let i=0;i<8;i++){const h=tau*i/8;M.box(sin(h)*.175,-.01,-cos(h)*.175,.020,.29,.020,iron)}M.lathe(0,0,0,[[.23,.13],[.10,.27],[.03,.33],[0,.38]],iron,0,8)})});M.build(town)
 for(const c of ['est','ouest','nord','ne','no','se','so']){const m=murDe(r,c),x=m.x-m.nx*.32,z=m.z-m.nz*.32;for(const s of [-1,0,1])post(x+s*cos(m.ry)*.78,z-s*sin(m.ry)*.78,.36)}
 {const S=new Mason(),R0=guet9/cos(PI/8),nc=chimneys.length,al=dice(63),bois=0x46505f;S.at(r.x,0,r.z,PI/8,()=>{S.lathe(0,0,0,[[R0-.03,-4.4],[R0-.03,-.30]],0xf4e9d4,1,8);S.lathe(0,0,0,[[R0-.03,-.32],[R0+.09,-.30],[R0+.09,-.05],[R0-.02,-.012]],0x6b4026,3,8)})
  S.at(r.x,-5.35,r.z,-.84+PI,()=>{S.at(0,0,-.4,0,()=>craft.roof(S,9.6,7.7,4.9,0x9a4a3a,al,{over:.55,front:.45,back:.45,trim:bois,n:7}));for(const s of [-1,1])S.at(s*4.62,1.02,-.4-s*.5,s*-PI/2,()=>craft.dormer(S,0,0,-.55,1.25,al,0x9a4a3a,0xf8f0e0,bois,0xf59ab8));craft.chimney(S,2.75,1.5,2.7,3.0,al)
   S.box(0,-3.6,-.4,9.4,7.2,7.5,0xf4e9d4,1,{skip:'tu',fade:.8});for(const s of [-1,1])for(let i=0;i<=5;i++)S.box(s*4.72,-1.5,-4.1+i*1.48,.10,3.2,.16,bois,3,{skip:'tu'})})
  const m=S.build(town,{cast:false});r.cheminees=chimneys.slice(nc);chimneys.length=nc}
}})
passage9('chambre','nord',-3.3,1.04,1.98,'monte','tourelle','sud',0,1.2,2.12,{pierre:true,toit:2.9,retour:{pierre:true}})
const agrandie9=()=>({floors:etages.ouvert.includes('chambre')?3:2})
function toitures9(){
 const L=etages.ouvert,M=new Mason();if(L.includes('tourelle'))around(M,-.84,()=>craft.turret(M,-2.45,L.includes('chambre')?7.1:4.4,.95,1.15,5.3,dice(77),0x9a4a3a,0xf8f0e0,0x46505f));return M}
let combles9=null
function poserToits9(){const q=maisonnee?.mesh?.userData;if(combles9){town.remove(combles9);combles9.traverse(o=>o.geometry?.dispose());combles9=null}const M=toitures9();if(!M.n&&!M.feuillu?.n)return;combles9=M.build(town);Object.assign(combles9.userData,{q:'ouest',part:q?.part});for(const o of combles9.children)o.userData.q='ouest';if(roomNow)combles9.visible=false}
quarter='ouest';works.push(()=>{const n=lamps.length;poserToits9();lamps.length=n})
function facade9(){
 const old=maisonnee?.mesh;if(!old||!builtTown)return;const L=[solids,doors,lamps,chimneys,zones].map(a=>[a,[...a]]),M=new Mason(),q=quarter;M.sec=false;maisonnee(M);for(const [a,b] of L){a.length=0;a.push(...b)}quarter=q
 const m=M.build(town);m.userData={...old.userData};for(const c of m.children)c.userData.q??=old.userData.q;m.visible=old.visible;town.remove(old);old.traverse(o=>o.geometry?.dispose());maisonnee.mesh=m;m.geometry.computeBoundingBox();for(const b of boites)if(b[0]===old){b[0]=m;b[1]=m.geometry.boundingBox.clone()}const n=lamps.length;poserToits9();lamps.length=n;seen=''
}
listeners.push((name,e)=>{if(name==='logis'&&['chambre','tourelle'].includes(e.k)){if(vraiJeu)setTimeout(facade9,2600);else facade9()}})
//@@ teintes.js
'use strict'
let etoffe19=null
const lum19=(r,g,b)=>r*.2126+g*.7152+b*.0722,lin19=c=>{const k=new T.Color(c);return [k.r,k.g,k.b]}
Orfevre.prototype.teindre=function(b,t){
 const B=b&&decors9.ebene[b]?.a!==undefined?decors9.ebene[b]:null,D=t&&decors9.drap[t]?.a!==undefined?decors9.drap[t]:null;if(!B&&!D)return this
 const cb=B&&lin19(B.a),lb=B&&lum19(...cb),fb=B?finiDe(B.a):0,siens=D?[D.a,D.b,D.c].map(lin19):[],vert=Orfevre.prototype.vert
 this.vert=function(...o){const g=o[10]?0:this.genreDe(o[8]);let garde=null
  if(B&&(g===g9.bois||g===g9.planche)){garde=[this.r,this.g,this.b,this.fini];const k=clamp(lum19(this.r,this.g,this.b)/.105,.42,2.1)**.62,q=lb>.45?mix(1,k,.45):k;this.r=min(1.05,cb[0]*q);this.g=min(1.05,cb[1]*q);this.b=min(1.05,cb[2]*q);this.fini=fb;if(B.metal)o[8]=g9.metal}
  else if(D&&(g===g9.etoffe||g===g9.velours)){const r=this.r,v=this.g,w=this.b,M=max(r,v,w),m=min(r,v,w);if((M-m)/max(M,1e-3)>.42&&!siens.some(s=>abs(s[0]-r)+abs(s[1]-v)+abs(s[2]-w)<.012)){garde=[r,v,w,this.fini];const s=siens[lum19(r,v,w)>.30?2:lum19(r,v,w)>.045?0:1],k=clamp(lum19(r,v,w)/max(.02,lum19(...s)),.7,1.3);this.r=s[0]*k;this.g=s[1]*k;this.b=s[2]*k}}
  const n=vert.apply(this,o);if(garde)[this.r,this.g,this.b,this.fini]=garde;return n}
 return this}
const tailler9=(M,o)=>{
 const e=nuancier9.essai;if(e?.o===o)o={...o,[e.c]:e.k};if(M.teindre)M.teindre(o.b,o.t);const D=o.t&&decors9.drap[o.t];etoffe19=D?.a!==undefined?{main:D.a,two:D.b,hem:D.c}:null;try{return nidModel(M,o.k)}finally{etoffe19=null}}
const teignable9=new Map(),seTeint9=k=>{let r=teignable9.get(k);if(r)return r;if(!layered)return {b:false,t:false};const M=nidMetier(k);if(!M.genreDe)return {b:false,t:false};let b=0,d=0,tout=0,armes=0;etoffe19={main:0xa8262a,two:0x7a1c22,hem:0xffdc77};try{nidModel(M,k)}finally{etoffe19=null}
 const {P,N,K,F,idx}=M,mur=nidGoods[k].kind==='mur';for(let i=0;i<idx.length;i+=3){const [p,q,s]=[idx[i]*3,idx[i+1]*3,idx[i+2]*3],u=[0,1,2].map(l=>P[q+l]-P[p+l]),v=[0,1,2].map(l=>P[s+l]-P[p+l]),A=hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])/2;if(mur&&(N[p+2]>.6||P[p+2]>-.012))continue;tout+=A;const g=floor(F[idx[i]*2]);if(g===g9.bois||g===g9.planche)b+=A;else if(g===g9.broderie)armes+=A;else if(g===g9.etoffe||g===g9.velours){const x=max(K[p],K[p+1],K[p+2]),n=min(K[p],K[p+1],K[p+2]);if((x-n)/max(x,1e-3)>.42)d+=A}}
 r={b:b>.03&&b>tout*.05,t:d>.03&&d>tout*.05&&d>armes};teignable9.set(k,r);return r}
const possedeTon9=(g,k)=>!decors9[g][k].price||etages.acquis[g].includes(k)||g==='ebene'&&etages.acquis.bois.includes(k)
const rangerTon9=o=>{if(!o.b&&!o.t)return;const L=(nid.tons??={})[o.k]??=[];if(L.length<99)L.push({b:o.b,t:o.t})},sortirTon9=o=>{const L=nid.tons?.[o.k];if(!L?.length)return o;const n=nid.stock[o.k]||0;if(L.length>n){const q=L.pop();if(q.b)o.b=q.b;if(q.t)o.t=q.t}if(!L.length)delete nid.tons[o.k];return o}
{const s=nid.tons,o={};if(s&&typeof s==='object')for(const [k,L] of Object.entries(s))if(nidGoods[k]&&Array.isArray(L)&&nid.stock[k]>0){const q=L.filter(v=>v&&typeof v==='object').slice(0,nid.stock[k]).map(v=>({b:Object.hasOwn(decors9.ebene,v.b)?v.b:undefined,t:Object.hasOwn(decors9.drap,v.t)?v.t:undefined})).filter(v=>v.b||v.t);if(q.length)o[k]=q}nid.tons=o
 for(const o of nidTous().flat()){if(o.b&&!Object.hasOwn(decors9.ebene,o.b))delete o.b;if(o.t&&!Object.hasOwn(decors9.drap,o.t))delete o.t}}
function donnerTon9(o,g,k){
 const c=g==='ebene'?'b':'t',f=decors9[g][k];if(!f)return false;if(!possedeTon9(g,k)){if(purse.coins<f.price){say('Il te manque '+(f.price-purse.coins)+' pièces',1.4);foley(260,120,.12,.12);return false}etages.acquis[g].push(k);purse.coins-=f.price;savePurse();sauver9();coinSound();hudKey=''}
 if(f.a===undefined)delete o[c];else o[c]=k;foley(1100,500,.10,.12);later(()=>foley(900,420,.08,.08),110);nidBuild();nidMark(o);nidSave();return true}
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
const drapes10={avecPlafond:['logis','chambre','armes'],avecRideaux:['logis','chambre','armes']}
const vide9=g=>{g.traverse(o=>o.geometry?.dispose());g.clear()}
function dessous9(M,P,layer,c,{n=1,creux=0,raye=null}={}){
 const [A,B,D,E9]=P,mel=(u,v)=>[0,1,2].map(i=>mix(mix(A[i],B[i],u),mix(E9[i],D[i],u),v)),L=hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]),H=hypot(E9[0]-A[0],E9[1]-A[1],E9[2]-A[2]);let N=[(B[1]-A[1])*(E9[2]-A[2])-(B[2]-A[2])*(E9[1]-A[1]),(B[2]-A[2])*(E9[0]-A[0])-(B[0]-A[0])*(E9[2]-A[2]),(B[0]-A[0])*(E9[1]-A[1])-(B[1]-A[1])*(E9[0]-A[0])];const l=hypot(...N)||1,s=N[1]>0?-1:1;N=N.map(q=>q/l*s)
 for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,m=creux?5:1;M.color(raye?raye[i%raye.length]:c);if(!creux&&layer===g9.planche)M.mesure(L/2,H/2);const f=M.n;for(let j=0;j<=m;j++)for(const u of [a,b]){const v=j/m,p=mel(u,v),d=creux*4*v*(1-v)*L,e=creux*4*(1-2*v)*L/H,k=[N[0]+0*e,N[1],N[2]];p[1]-=d;M.vert(p[0],p[1],p[2],k[0]+(E9[0]-A[0])/H*e*-1,k[1],k[2]+(E9[2]-A[2])/H*e*-1,(u-.5)*L,(v-.5)*H,layer,0,0,.90)}M.demi=0
  for(let j=0;j<m;j++){const q=f+j*2;s*1<0?(M.tri(q,q+3,q+1),M.tri(q,q+2,q+3)):(M.tri(q,q+1,q+3),M.tri(q,q+3,q+2))}}
 return M}
const formePlafond9={
 logis:r=>[{P:[[-r.w/2,3.29,-r.d/2],[r.w/2,3.29,-r.d/2],[r.w/2,3.29,r.d/2],[-r.w/2,3.29,r.d/2]],plan:[0,-1,0,-3.20]}],
 armes:r=>[-1,1].map(s=>{const G=typeof toitG9==='function',W=r.w/2,D=r.d/2,b=G?3.33:3.50,h=G?toitG9(0)-.17:4.82,a=atan2(h-b,W);return {P:[[s*W,b,-D],[s*W,b,D],[0,h,D],[0,h,-D]],plan:[-s*sin(a),-cos(a),0,-(W*sin(a)+b*cos(a))+.08]}}),
 chambre:r=>[-1,1].flatMap(s=>{const D=r.d/2,zl=.5,e=4.8-(2.56-genou9)/rampant9,q=(x,z)=>[s*x,hautRampant(x)-.014,z],a=atan2(faite9-genou9,4.8),plan=[-s*sin(a),-cos(a),0,-(4.8*sin(a)+genou9*cos(a))+.03];return [[q(4.8,-D),q(4.8,zl-.60),q(e,zl-.60),q(e,-D)],[q(4.8,zl+.60),q(4.8,D),q(e,D),q(e,zl+.60)],[q(e,-D),q(e,D),q(0,D),q(0,-D)]].map(P=>({P,plan}))})}
function plafonner9(r){
 if(r===home)for(const g of [...r.hauts||[]])if(g.userData.charpente&&!g.userData.plafond){vide9(g);town.remove(g);r.hauts.splice(r.hauts.indexOf(g),1)}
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
const rayons29={
 moi:{nom:'À toi'},
 meubles:{nom:'Meubles',tiroirs:{assise:'Assises',table:'Tables',range:'Rangements',decor:'Décor',petit:'Petites pièces',tapis:'Tapis',fete:'Fête de l\u2019hiver'}},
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
function conseil9(k){const G=nidGoods[k],r=roomNow,L=[];if(G.kind==='mur'){L.push('S\u2019accroche au mur.');if(r&&!cotesDe9(r).length)L.push('Ici, aucun mur ne s\u2019y prête : garde-le pour une autre pièce.')}else if(G.kind==='plafond'){L.push('Se suspend au plafond.');if(!r?.plafond)L.push('Ici, le plafond, c\u2019est le ciel : garde-le pour une autre pièce.')}else if(G.kind==='petit')L.push('Se pose au sol ou sur une table.');else if(G.dehors)L.push('Fait pour la cour, au grand air.')
 const s=seTeint9(k);if(s.b||s.t)L.push(s.b&&s.t?'Bois et étoffe à la couleur de ton choix.':s.b?'Bois à la couleur de ton choix.':'Étoffe à la couleur de ton choix.');return L.join(' ')||'Il reste où tu le poses, pour toujours.'}
panes.amenager=(body,cta)=>{
 const B=boutique9,fini=k=>k.startsWith('f_');if(nidShow!=='tout'&&nidShow!==B.dernier){if(fini(nidShow)){B.rayon='decor';B.tiroir.decor=nidShow}else if(rayons29[nidShow])B.rayon=nidShow;else if(rayons29.meubles.tiroirs[nidShow]){B.rayon='meubles';B.tiroir.meubles=nidShow}else if(nidShow==='mur')B.rayon='murs'}
 body.className='pane nid';const haut=make('div','kinds rayons9'),bas=make('div','kinds'),R9=rayons29[B.rayon],change=f=>{f();B.vu=null;if(typeof oublier9==='function')oublier9();renderSheet();$('#sheetBody').scrollTop=0}
 const mien=Object.values(nid.stock).reduce((p,q)=>p+q,0);for(const [k,r] of Object.entries(rayons29)){if(k==='cour'&&!etages.ouvert.includes('cour'))continue;const b=make('button',k===B.rayon?'on':'',r.nom+(k==='moi'&&mien?' · '+mien:''));b.type='button';b.setAttribute('aria-pressed',String(k===B.rayon));b.onclick=()=>change(()=>{B.rayon=k});haut.append(b)}
 const T9=Object.entries(R9.tiroirs||{}).filter(([k])=>B.rayon!=='decor'||!(k!=='f_sol'&&roomNow?.dehors)&&!(k==='f_plafond'&&!drapes10.avecPlafond.includes(roomNow?.k))&&!(k==='f_rideau'&&!drapes10.avecRideaux.includes(roomNow?.k)));let t9=B.tiroir[B.rayon];if(T9.length&&!T9.some(([k])=>k===t9))t9=B.tiroir[B.rayon]=T9[0][0]
 for(const [k,n] of T9){const b=make('button',k===t9?'on':'',n);b.type='button';b.setAttribute('aria-pressed',String(k===t9));b.onclick=()=>change(()=>{B.tiroir[B.rayon]=k});bas.append(b)}
 nidShow=B.dernier=B.rayon==='decor'?t9:'tout';const tete=T9.length?[haut,bas]:[haut]
 if(B.rayon==='decor'&&roomNow?.decor){const L=panes.finition(body,cta,t9.slice(2));body.replaceChildren(...tete,L);return}
 const list=make('div','goods'),moi=B.rayon==='moi',L=Object.keys(nidGoods).filter(k=>moi?nid.stock[k]>0||ouPose9(k).length:duRayon9(k,B.rayon,t9));if(moi)L.sort((p,q)=>(nid.stock[q]>0)-(nid.stock[p]>0))
 for(const k of L){const G=nidGoods[k],own=nid.stock[k]||0,P=ouPose9(k),court=G.price-purse.coins,b=make('button','good'+(B.vu===k?' on':'')+(own?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(B.vu===k));const ici=P.some(([s])=>s===roomNow?.k)
  b.append(nidPic(k),make('strong','',G.name),make('small','',own?'À poser'+(own>1?' × '+own:''):moi?ici?'Ici':nomSalle9(P[0][0]):G.gift?'':G.price+' pièces'+(P.length?' · '+P.length+' chez toi':'')));if(!own&&!moi&&court>0)b.classList.add('cher');b.onclick=()=>{B.vu=B.vu===k?null:k;foley(900,600,.05,.08);const top=body.scrollTop;renderSheet();$('#sheetBody').scrollTop=top};list.append(b)}
 if(!L.length)list.append(make('p','vide9',moi?'Rien au magasin : tout ce que tu possèdes est posé.':'Rien ici pour l\u2019instant.'))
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
const miroir29={rt:null,oeil:new T.PerspectiveCamera(),tour:0},boule29=new T.Sphere(),champ29=new T.Frustum()
function refleter9(){
 const E=miroir29,u=interieur.u;u.uPretes.value.z=0;if(R.software||!layered||!roomNow||typeof T.WebGLRenderTarget!=='function')return;let g=null,D=9
 for(const q of nidMeshes){const m=nidGoods[q.userData.nid.k].miroir;if(!m||!q.visible)continue;const d=q.getWorldPosition(V()).distanceTo(camera.position);if(d<D){D=d;g=q}}if(!g)return
 const [X,Y,Z]=nidGoods[g.userData.nid.k].miroir,c=g.localToWorld(V(0,0,Z)),n=V(0,0,-1).transformDirection(g.matrixWorld),e=camera.position.clone().sub(c),h=e.dot(n);if(h<.08)return;camera.updateMatrixWorld();champ29.setFromProjectionMatrix(mat19.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));boule29.set(c,hypot(X,Y));if(!champ29.intersectsSphere(boule29))return
 const o=camera.position.clone().addScaledVector(n,-2*h),vr=V(-1,0,0).transformDirection(g.matrixWorld).multiplyScalar(1),vu=V(0,1,0).transformDirection(g.matrixWorld),vn=n.clone().negate(),q=c.clone().sub(o),x=q.dot(vr),y=q.dot(vu),d=h,near=max(.05,d+.004),k=near/d,L=E.oeil
 vr.negate();L.matrixAutoUpdate=false;L.matrixWorldAutoUpdate=false;L.matrixWorld.makeBasis(vr,vu,vn).setPosition(o);L.matrixWorldInverse.copy(L.matrixWorld).invert();L.projectionMatrix.makePerspective((-x-X)*k,(-x+X)*k,(y+Y)*k,(y-Y)*k,near,40);L.projectionMatrixInverse.copy(L.projectionMatrix).invert()
 E.rt??=new T.WebGLRenderTarget(384,640,{samples:0});u.uMiroirM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(L.projectionMatrix).multiply(L.matrixWorldInverse);u.uMiroirC.value.set(c.x,c.y,c.z,hypot(X,Y)+.02)
 if(E.tour++%2===0||E.pour!==g){E.pour=g;const r=roomNow,M=[...r.walls,...(r.hung||[])],v=M.map(m=>m.visible),S=R.shadowMap.autoUpdate,eye=interieur.oeil.clone(),p=toTown(o.x,o.z);for(const m of M)m.visible=true;g.visible=false;R.shadowMap.autoUpdate=false;interieur.oeil.set(p.x,o.y,p.z);const cible=R.getRenderTarget();u.uMiroir.value=null
  try{R.setRenderTarget(E.rt);R.clear();R.render(world,L)}finally{R.setRenderTarget(cible);R.shadowMap.autoUpdate=S;M.forEach((m,i)=>m.visible=v[i]);g.visible=true;interieur.oeil.copy(eye);u.uMiroir.value=E.rt.texture}}
 u.uPretes.value.z=1}
listeners.push(name=>{if(name==='view')refleter9();else if(name==='draw'&&!roomNow&&miroir29.rt){miroir29.rt.dispose();miroir29.rt=null;interieur.u.uMiroir.value=null}})
//@@ trophees.js
'use strict'
const prises29=()=>Object.entries(album).filter(([k])=>k!=='botte').sort((x,y)=>y[1].best-x[1].best).slice(0,3),placePrise9=(i,n)=>(i-(n-1)/2)*.72,hautPrise9=2.67
const hotte29=Math.atan(.40/(home.h+.12-1.66))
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
 pose(-.2,.004,.6,0,null,M=>tapisBlason9(M,3.3,2.3,1.30))
 pose(2.7,2.42,home.d/2-(.80-.40*(2.42-1.66)/(home.h+.12-1.66)),0,null,M=>M.at(0,0,0,0,()=>M.at(0,0,-.083,0,()=>cartouche29(M)),{rx:hotte29}))
 pose(0,1.55,2.95,0,null,M=>{for(let i=0;i<min(5,laurels.titres);i++)M.at(1.95+i*.37,0,0,.2*(i%2?1:-1),()=>ameublement9.coupe[5](M),{s:.94-.10*(i%2)});if(purse.wins>=10)M.at(3.62,0,0,.25,()=>{const c=0xdde4ee,l=M.genreDe?g9.metal:0;M.box(0,.020,0,.20,.040,.16,0x2a2024,M.genreDe?g9.bois:3);M.lathe(0,.040,0,[[.030,0],[.022,.018],[.052,.030]],0xf0b445,l,12);M.lathe(0,.066,0,[[.070,0],[.082,.030],[.084,.090],[.074,.135],[.046,.168],[0,.180]],c,l,18);M.box(0,.158,-.080,.120,.014,.020,0x15161c,M.genreDe?g9.mat:0);M.box(0,.118,-.084,.014,.090,.010,0xf0b445,l);M.lathe(0,.072,0,[[.086,-.008],[.092,0],[.086,.008]],0xf0b445,l,18);M.strand([[0,.245,.0],[0,.300,.015],[0,.285,.070],[0,.215,.090]],u=>.020-.010*u,0xb8302a,M.genreDe?g9.velours:9,7)})})}
{const avant=home.enter;home.enter=r=>{avant(r);exposer29()}}
//@@ voisins.js
'use strict'
const voisins9={
 lampes:[],
 sol(M,x0,x1,z0,z1,c,l,y=.03,ombre=.72){M.color(c);const n=max(1,Math.round((x1-x0)/1.6)),m=max(1,Math.round((z1-z0)/1.6)),f=M.n;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const x=mix(x0,x1,i/n),z=mix(z0,z1,j/m),b=min(min(x-x0,x1-x),min(z-z0,z1-z));M.vert(x,y,z,0,1,0,x,z,l,0,0,mix(ombre,1,ease(b/.7))*(1+.06*sin(x*1.7+z)*cos(z*1.3-x*.4)))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}},
 *terrain(N,C){
  const {pave,dalle,terre,herbe,sable}=soil,y=.022,c=cos(C.cap),s=sin(C.cap),ici=(X,Z)=>[C.x+c*X+s*Z,C.z-s*X+c*Z],teinte=(r,g,b)=>{const k=new T.Color(r,g,b);return ()=>k}
  const vert=(X,Z)=>new T.Color(1.92,2.04,1.62).multiplyScalar(.95+.07*sin(X*.9+Z*.5)*cos(Z*.7-X*.3)),bords=(X,Z)=>max(0,1-min(6.3-abs(X),5.3-abs(Z))/1.2),pas=[[-6.3,-2.7,-3.9,1.2],[-2.7,2.5,-2.4,-.8],[.3,2.1,-.8,5.3]],aupas=(X,Z)=>min(...pas.map(([a,b,e,f])=>hypot(max(a-X,0,X-b),max(e-Z,0,Z-f))))
  const nappe=(x0,x1,z0,z1,nu,nv,a,rang,{b=herbe,bord=b,ton=teinte(1,1,1),part=()=>0,eau=()=>-.4,pied=()=>0}={})=>{const i0=N.I.length,f=N.n,q=soilSize[a];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const X=mix(x0,x1,i/nu),Z=mix(z0,z1,j/nv),[x,z]=ici(X,Z);N.vert(x,y,z,X/q,Z/q,ton(X,Z),a,b,clamp(part(X,Z)),eau(X,Z),clamp(pied(X,Z)))}
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const o=f+j*(nu+1)+i,e=o+nu+1;N.face(o,e,o+1);N.face(o+1,e,e+1)}N.lot(i0,{rang,bord,a,b,Y:()=>y,contour:[[ici(x0,z0),ici(x1,z0),ici(x1,z1),ici(x0,z1)]]})}
  const usure=(X,Z)=>.10+.10*sin(X*1.3+Z)*cos(Z*1.7-X*.6),faite=etages.ouvert.includes('cour')
  nappe(-4.4,14.4,-15.4,-9.2,15,6,herbe,0,{b:terre,bord:herbe,ton:vert,part:usure});nappe(-9.6,16,5.3,17.5,20,10,herbe,0,{b:terre,bord:herbe,ton:vert,part:usure});yield;nappe(6.3,15.4,-5.3,5.3,10,12,herbe,0,{b:terre,bord:herbe,ton:vert,part:usure});yield
  nappe(-9.6,19,-8.7,-5.3,30,6,pave,1,{ton:teinte(1.04,1,.94),part:(X,Z)=>.62*ease((abs(Z+7)-1.15)/.5),eau:(X,Z)=>-.17+.48*Math.exp(-((X-1.2)**2+(Z+7.0)**2)/1.2)+.42*Math.exp(-((X+5.4)**2+(Z+7.3)**2)/.8),pied:(X,Z)=>.8*ease((abs(Z+7)-1.0)/.6)});yield
  nappe(-6.3,6.3,-5.3,5.3,26,22,herbe,2,{b:terre,bord:herbe,ton:vert,part:(X,Z)=>faite?usure(X,Z)*.7+.62*Math.exp(-((aupas(X,Z)/.32)**2))+.75*Math.exp(-(((X-4)**2+(Z-2)**2)/.5)):usure(X,Z)*2,pied:faite?bords:()=>0});yield
  nappe(8,14.4,-.55,.35,8,2,terre,3,{part:(X,Z)=>.55*ease((abs(Z+.1)-.2)/.25)});nappe(10.7,11.4,-4.9,4.6,2,10,terre,4,{part:(X,Z)=>.55*ease((abs(X-11.05)-.15)/.2)});yield
  nappe(-12,-6.3,-5.3,5.3,6,8,dalle,3,{bord:dalle,ton:teinte(1,.96,.9)});nappe(-2.45,5.35,5.3,11.3,8,6,terre,3,{b:sable,bord:terre,ton:teinte(1.1,1.05,.98),part:usure});yield
 },
 *batir(M,C,S=M){
  const W=6.3,D=5.3,r=dice(412),bois=0x7a5236,planche=0xa9764a,sol=(...o)=>S.at(C.x,0,C.z,C.cap,()=>voisins9.sol(S,...o))
  const feux=[],ici=f=>{const l=lamps.length,c=chimneys.length;M.at(C.x,0,C.z,C.cap,f);voisins9.lampes.push(...lamps.splice(l));feux.push(...chimneys.splice(c))}
  ici(()=>{
   sol(-9.6,19,-8.7,-5.3,0xd2ba98,5,.028);sol(-9.6,19,-7.32,-7.06,0xb39a7c,10,.040,1)
   M.at(0,0,-9.0,0,()=>{craft.muret(M,-4.2,3.0,1.05,.36,r);craft.muret(M,4.7,14.2,1.05,.36,r);for(const s of [-1,1])craft.pilier(M,3.85+s*.95,1.5,.46);craft.claie(M,3.15,4.55,1.05,0x8a5a34)})
  });yield;ici(()=>{
   sol(-4.4,14.4,-15.4,-9.2,0x7fa24b,8,.022);for(const [x,z,s,c,f] of [[2.0,-11.6,.86,0x7aa648,0xf7c6d8],[8.4,-12.4,.92,0x86ad4e,null],[-3.6,-11.0,.70,0x74a046,0xf6e7a0],[12.6,-10.9,.72,0x6f9a45,0xe8483f]])craft.tree(M,x,z,s,r,c,f,false)
   for(const [x,z] of [[5.4,-11.2],[5.4,-12.8]]){M.box(x,.12,z,2.4,.24,.9,0x7a5a40,12,{fade:.7});for(let i=0;i<6;i++)futaie.boule(M,x-.95+i*.38,.34+.03*(i%2),z+r(-.14,.14),.17,.18,.17,[0x7fae4a,0x5f8f3f,0x93b355][i%3],5)}
  });yield;ici(()=>{
   sol(6.3,15.4,-5.3,11.4,0x86a94c,8,.022,1);sol(8.0,14.4,-.55,.35,0xcdb083,12,.034);sol(10.7,11.4,-4.9,4.6,0xcdb083,12,.036)
   for(const [x,z,k] of [[9.2,-3.9,0],[9.2,-1.9,1],[12.9,-3.9,2],[12.9,-1.9,0],[12.9,1.6,1]]){for(const s of [-1,1]){M.box(x,.11,z+s*.62,2.7,.22,.07,bois,3);M.box(x+s*1.32,.11,z,.07,.22,1.24,bois,3)}M.box(x,.10,z,2.6,.18,1.18,0x5a3f2a,12)
    for(let i=0;i<7;i++)for(const s of [-1,1]){const X=x-1.1+i*.37,Z=z+s*.28;if(k===0)futaie.touffe(M,X,.30,Z,.17,{graine:i*7+3,c:0x86b46a,nf:0,n:5});else if(k===1){M.box(X,.52,Z,.03,.7,.03,0x9a7a4a,3);if(i%2)M.ball(X,.40,Z-.03,.055,.055,.055,0xd8402f,0,6);futaie.touffe(M,X,.42,Z,.13,{graine:i*5+1,c:0x5f8f3f,nf:0,n:4})}else futaie.touffe(M,X,.26,Z,.14,{graine:i*3+9,fleurs:[0xf6c244,0xe8483f,0xffffff],n:4,nf:4})}}
   M.at(15.5,0,2.9,PI/2,()=>craft.claie(M,-8.5,8.4,1.15,0x8a5a34));for(const [x,z,s,c,f] of [[11.0,7.8,.80,0x86ad4e,0xf7c6d8],[13.8,9.0,.94,0x6f9a45,null],[14.0,-5.0,.66,0x74a046,0xf6e7a0]])craft.tree(M,x,z,s,r,c,f,false)
  });yield;ici(()=>{
   M.at(11.05,0,-2.9,-1.2,()=>{M.box(0,.85,0,.09,1.7,.09,bois,3);M.box(0,1.28,0,1.35,.07,.07,bois,3);M.lathe(0,.62,0,[[.30,0],[.24,.35],[.13,.78]],0xb0793f,9,9);M.ball(0,1.60,0,.19,.21,.19,0xe3c888,9,9);M.lathe(0,1.70,0,[[.38,-.03],[.36,0],[.17,.05],[.12,.26],[0,.36]],0x8a6a3a,9,10);for(const s of [-1,1]){M.sheet([[s*.14,1.36,-.02],[s*.62,1.34,-.02],[s*.60,1.02,-.02,.05],[s*.18,.86,-.02,.03]],0x9a3a2e,9);for(let i=0;i<4;i++)M.box(s*.70,1.22-.03*i,0,.02,.18,.02,0xe3c264,9,{rz:s*(.5+.3*i)})}M.box(-.07,1.62,-.18,.04,.05,.02,ink);M.box(.07,1.62,-.18,.04,.05,.02,ink)})
   M.at(12.6,0,5.2,PI/2,()=>{M.box(0,1.05,.9,2.5,2.1,1.8,0xa9713f,11,{fade:.66});for(const x of [-1.2,1.2])M.box(x,1.1,-.02,.13,2.2,.13,bois,3);M.box(-.35,.95,-.03,.84,1.8,.05,0x6d4630,11);M.ball(-.02,.95,-.08,.035,.035,.035,iron,0,6);craft.window(M,.72,1.35,.5,.5,r,{cols:2,rows:2,sill:true});M.at(0,2.42,.85,0,()=>craft.slope(M,3.1,2.5,.8,0x9a4a3a));M.cyl(1.02,.55,-.22,.022,.022,1.5,0xa9713f,3,5,{rx:.16});M.box(1.02,-.02+.18,-.36,.26,.30,.03,iron,0,{rx:.16})})
   for(const [x,z] of [[10.0,4.0],[10.0,4.9],[10.05,5.8]]){M.box(x,.30,z,.52,.08,.52,0x7a4d2c,3);for(const s of [-1,1])for(const q of [-1,1])M.box(x+s*.2,.14,z+q*.2,.06,.28,.06,0x7a4d2c,3);M.lathe(x,.34,z,[[.24,0],[.27,.16],[.24,.36],[.14,.5],[0,.55]],0xe0bd6a,9,10);M.cyl(x+.25,.44,z,.05,.05,.04,0x2a2430,0,7,{rz:PI/2})}
  });yield;ici(()=>{
   for(const [a,b] of [[[9.8,2.3,2.0],[14.9,2.35,3.2]],[[9.7,2.3,9.7],[13.2,2.3,11.2]]]){for(const p of [a,b])M.box(p[0],p[1]/2,p[2],.09,p[1]+.1,.09,bois,3,{fade:.6});craft.laundry(M,a,b,r)}
   M.lathe(10.4,0,1.2,[[.24,0],[.31,.30],[.29,.30],[.22,.03]],0xb98a4c,9,10);M.ball(10.4,.27,1.2,.22,.10,.22,0xfaf6ec,9,8)
  });yield;ici(()=>{
   sol(-9.6,6.3,5.3,11.4,0x7fa24b,8,.022,1);sol(-9.6,16,11.4,17.5,0x7fa24b,8,.022,1);for(const [x,z,s,c] of [[-6.2,10.9,1.02,0x6f9a45],[8.4,13.2,.9,0x7aa648]])craft.tree(M,x,z,s,r,c,null,false);for(let j=0;j<4;j++)for(let i=0;i<7-j;i++)M.cyl(6.5+j*.14+i*.27,.15+j*.235,9.6,.13,.13,.7,[0xa88462,0x94725a,0xb58c64][(i+j)%3],14,7,{rx:PI/2})
   M.lathe(-8.0,0,12.4,[[1.2,0],[1.3,.5],[1.0,1.3],[.35,2.0],[0,2.2]],0xe3c264,9,12);M.cyl(-8.0,1.4,12.4,.05,.05,2.9,bois,3,6)
  });yield
  ici(()=>{
   sol(-12,-6.3,-5.3,5.3,0xc9b08c,10,.030,.9);sol(-2.45,5.35,5.3,11.3,0xb98f62,12,.034,.9)
  });yield
  sol(-W,W,-D,D,0x86b04a,8,.022,.86)
  for(const [x,z,ry,o] of [[17.6,1.8,PI/2,{seed:15,w:5.4,floors:2,barrel:false}],[17.9,-4.6,PI/2,{seed:20,w:4.8,floors:3,barrel:false}],[17.4,8.6,PI/2,{seed:31,w:5.2,floors:2,barrel:false}],[5.8,-16.4,PI,{seed:10,w:5.0,floors:3,barrel:false}],[11.6,-16.9,PI,{seed:18,w:5.4,floors:2,barrel:false}],[-7.4,-9.6,PI*.92,{seed:27,w:4.9,floors:2,barrel:false}],[10.6,16.6,0,{seed:16,w:5.2,floors:3,barrel:false}]]){ici(()=>M.at(x,0,z,ry,()=>buildHouse(M,{d:4.6,...o,cotes:[-1,1],ivy:o.seed===15})));yield}
  return feux
 },
 dos(M){
  const w=4.9,bois=pick(palette.bois,15),v=pick(palette.volet,31),p=spotAt(-.52,.9),q=spotAt(-.84,.9),B=0x46505f,n=agrandie9().floors,y=2.95+2.7*(n-1),W=5.2+.24*(n-1)*.7
  M.at(p.x,0,p.z,-.52,()=>{M.at(0,0,4.805,PI,()=>{for(const k of [-1,1])craft.window(M,k*w*.23,1.68,.86,1,dice(15+k),{stone:true,shutter:v})});M.at(0,0,4.81,PI,()=>craft.frames(M,w+.168,3.15,2.48,dice(556),{wood:bois,shutter:v,flower:0xf6c244,style:18}))})
  M.at(q.x,0,q.z,-.84,()=>M.at(0,0,4.81,PI,()=>{if(n>2)craft.frames(M,W,y-2.5,2.48,dice(97),{wood:B,shutter:0x28506f,flower:0xf59ab8,style:1});M.at(0,y,0,0,()=>{const Y=3.1,x=W*.24;M.box(0,.07,-.035,W,.14,.09,B,3,{skip:'b'});M.box(0,Y/2,-.035,.13,Y,.08,B,3,{skip:'b'});M.box(0,Y*.52,-.04,W*.46,.12,.09,B,3,{skip:'b'})
   for(const s of [-1,1]){M.box(s*x,.70,-.035,.11,1.40,.08,B,3,{skip:'b'});M.box(s*x*.5,Y*.3,-.03,.09,hypot(x,Y*.5),.07,B,3,{rz:s*atan2(x,Y*.5),skip:'b'})}M.cyl(0,Y*.27,-.055,.36,.36,.06,B,3,16,{rx:PI/2});M.cyl(0,Y*.27,-.07,.27,.27,.05,0x6f7d92,0,16,{rx:PI/2,glow:1})})}))
 },
 dalles(M){for(const [x0,z0,x1,z1] of [[-6.3,-3.9,-2.7,1.2],[-2.7,-2.4,2.5,-.8],[.3,-.8,2.1,5.3]])voisins9.sol(M,x0,x1,z0,z1,0xd8c4a0,10,.045,.94)},
 friche(M){const r=dice(52);for(const [x,z,s,c,f] of [[-3.2,2.2,.9,0x7aa648,0xf7c6d8],[2.8,-1.6,1.0,0x6f9a45,null],[4.6,3.0,.74,0x86ad4e,0xf6e7a0]])craft.tree(M,x,z,s,r,c,f,false);for(let i=0;i<16;i++)futaie.touffe(M,r(-5.8,5.8),.14,r(-4.8,4.8),r(.22,.36),{graine:i*13+2,c:i%2?0x7f9f45:0x93a84e,fleurs:i%4===0?[0xffffff,0xf6c244]:null,n:6,nf:i%4===0?4:0});M.at(-.6,.45,-3.2,.5,()=>{M.box(0,.2,0,1.2,.08,2.0,0x8a6a45,3);for(const s of [-1,1]){M.box(s*.6,.42,0,.06,.4,2.0,0x8a6a45,3);M.lathe(s*.72,.05,.3,[[.44,-.04],[.48,0],[.44,.04]],0x7a5236,3,12,{rz:PI/2});M.box(s*.4,.1,-1.7,.06,.06,1.5,0x8a6a45,3)}})},
 fenetre(M,y){
  const r=dice(77),tuile=0x9a4a3a,b=0x5a3626
  M.at(0,y+.50,-.34,0,()=>{craft.slope(M,7.2,1.15,.62,tuile)});M.box(0,y+.02,-.98,7.3,.10,.14,b,3);for(let i=-3;i<=3;i++)M.box(i*1.1,y-.14,-.62,.12,.12,.86,b,3)
  M.box(0,y+.86,-.30,2.3,.20,.26,0x7a4a2e,3);for(let i=0;i<7;i++)futaie.touffe(M,-.98+i*.33,y+1.03,-.30,.17,{graine:i*11+5,fleurs:i%3?[0xe8483f,0xf59ab8]:[0xffffff,0xf6c244],c:i%2?0x5f8f3f:0x7dab49,n:6,nf:6});for(const s of [-1,1])M.box(s*.86,y+.72,-.24,.05,.10,.34,iron)
  for(const s of [-1,1]){M.box(s*1.68,y+1.90,-.05,.82,1.76,.05,0x28506f,11);for(const v of [-.55,.55])M.box(s*1.68,y+1.90+v,-.085,.74,.09,.03,0x28506f,3)}
  M.at(-3.1,y+.9,0,0,()=>craft.sign(M,0,0,1.25,m=>{m.ball(0,.06,0,.17,.2,.05,0x9fb2cc,0,12);m.box(0,-.05,0,.3,.17,.06,0x9fb2cc);m.box(0,.0,-.05,.25,.045,.02,ink);m.box(0,.27,0,.06,.12,.04,0x2a6fb0)}))
  const n=lamps.length;craft.bracketLamp(M,2.55,y+1.35,.46);voisins9.lampes.push(...lamps.splice(n))
  const A=[2.9,y+2.55,-.10],B=[7.6,y+1.1,-8.4];craft.laundry(M,A,[mix(A[0],B[0],.62),A[1]-.35,mix(A[2],B[2],.62)],r)
 },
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
const alentour9={calque:7,on:true,debut:false,pret:false,jumeaux:[],bilan:null,lieux:{},
 tamis:{ville:[.016,.000009],pays:[.022,.000009],voisins:[.016,.000012]},
 carre:16}
{
 const D=alentour9,phi9=-.84,C9=phi9-PI/2
 const lieu=(k,u,z,h,cap)=>{const p=devant(phi9,u,z);D.lieux[k]={x:p.x,z:p.z,h,cap}}
 lieu('tourelle',0,3.4,12.7,0);lieu('chambre',0,3.8,5.7,phi9+PI);lieu('logis',0,3.7,.05,phi9);lieu('cour',0,13,.02,C9)
 {const c=D.lieux.cour,x=1.2,z=5.3+.4+4.2;const ici=(x,z,h=.05)=>({x:c.x+cos(C9)*x+sin(C9)*z,z:c.z-sin(C9)*x+cos(C9)*z,h,cap:C9});D.lieux.armes=ici(x,z)
 D.lieux['logis>cour']=ici(-6.3-1.75-4.6,0)}
 const pas=(cle,k,x,z,h=0)=>{const q=D.lieux[k],c=cos(q.cap),s=sin(q.cap);D.lieux[cle]={x:q.x+c*x+s*z,z:q.z-s*x+c*z,h:q.h+h,cap:q.cap}}
 pas('logis/sud','logis',0,-1.6);pas('logis/ouest','logis',-4,0);pas('chambre/est','chambre',6,-3);pas('chambre/ouest','chambre',-16,6)
 D.replat=(X,Z)=>max(abs(X-6)-17,abs(Z)-22)
}
if(!R.software&&layered){
 const D=alentour9,L=D.calque,groupe=new T.Group(),oeil=new T.PerspectiveCamera(49,1,.12,640),M4=new T.Matrix4(),UN=new T.Matrix4(),vue=new T.Matrix4(),coin=V()
 groupe.visible=false;groupe.matrixAutoUpdate=false;groupe.userData.dehors=true;town.add(groupe);oeil.layers.set(L);oeil.matrixAutoUpdate=oeil.matrixWorldAutoUpdate=false;D.groupe=groupe;D.oeil=oeil
 const bacs=new Map(),numeros=new Map(),numero=m=>{if(!numeros.has(m))numeros.set(m,numeros.size);return numeros.get(m)}
 const bac=(q,matiere,X,Z,c)=>{const k=q+'|'+numero(matiere)+'|'+Math.floor(X/c)+'|'+Math.floor(Z/c);let b=bacs.get(k);if(!b)bacs.set(k,b={q,matiere,L:[]});return b}
 const part=(b,g,mat)=>{let s=b.L.at(-1);if(!s||s.g!==g)b.L.push(s={g,mat,O:[]});return s.O}
 let coups=0;const souffler=n=>(coups+=n)>4000&&!(coups=0)
 function* trier9(g,M9,ici,[seuil,menu],matiere,quartier,{hors,autour=11,c=D.carre}={}){
  if(tas14.lie(g)&&!(g=yield* tas14.relire(g)))return 0
  const I=g.index?.array;if(!I)return 0;const P=g.attributes.position.array,mat=M9.clone(),[a0,a1,a2,,b0,b1,b2,,c0,c1,c2,,e0,e1,e2]=mat.elements,Hy=ici.h+2,n=I.length;let garde9=0,i=0
  while(i<n){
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
 function* cueillir9(g,M9,ici,seuil,matiere,quartier,{hors,c=D.carre}={}){
  if(tas14.lie(g)&&!(g=yield* tas14.relire(g)))return 0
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
 const place=o=>{o.updateWorldMatrix(true,false);return M4.copy(town.matrixWorld).invert().multiply(o.matrixWorld)}
 function jumelle(o,q,opt={}){
  const g=o.geometry,m=o.isPoints?new T.Points(g,o.material):o.isInstancedMesh?new T.InstancedMesh(g,o.material,o.instanceMatrix.count):new T.Mesh(g,o.material);if(o.isInstancedMesh){m.instanceMatrix=o.instanceMatrix;m.instanceColor=o.instanceColor;m.count=o.count}
  m.matrixAutoUpdate=false;m.matrix.copy(place(o));m.receiveShadow=o.receiveShadow;m.renderOrder=o.renderOrder;g.boundingBox||g.computeBoundingBox();const B=g.boundingBox.clone().applyMatrix4(m.matrix);return ajouter(m,q,B,{o,partout:o.isPoints||o.isInstancedMesh||!isFinite(B.min.x),...opt})
 }
 const poids=g=>(g.index?g.index.count:g.attributes.position.count)/3
 function* serre(M,q,ici,tamis,autour,mat=UN){for(const N of [M,M.feuillu])if(N?.n){const g=N.geometry();yield;if(N===M)yield* trier9(g,mat,ici,tamis,stoneWork??=cityMaterial(),q,{autour});else yield* cueillir9(g,mat,ici,tamis[0]*1.2,futaie.matiere(0),q)}}
 const dansCour=(x,z)=>{const C=D.lieux.cour,c=cos(C.cap),s=sin(C.cap),dx=x-C.x,dz=z-C.z;return [c*dx-s*dz,s*dx+c*dz]}
 const retenus=new Set(['nord','sud','coeur','hotel','fond','pont','rue','mer','quai','front','large','hauts','faubourg','bourg','sente','allee','lices','arene','est','ouest'])
 function* batir(){
  const ici=D.lieux.tourelle,C=D.lieux.cour,T0=performance.now(),noter={},note=(k,de,a)=>{const o=noter[k]??={de:0,a:0};o.de+=Math.round(de);o.a+=Math.round(a)}
  const parties=[[-.824,30.66],[-1.059,30.92],[-.588,31.07]].map(([p,q])=>[q*sin(p),square.z+q*cos(p)])
  const lisse=(X,Z)=>{const u=clamp(((X-.85)*18.05+(Z-7.5)*16.2)/588.2);return hypot(X-.85-18.05*u,Z-7.5-16.2*u)<.45}
  const hors=(x,y,z,t)=>{if(y>24||t>40)return false;for(const [X,Z] of parties)if(hypot(x-X,z-Z)<4.9)return true;const [X,Z]=dansCour(x,z);return (X>-7.6||X>-8.4&&abs(Z)<3)&&X<15.8&&Z>-9.4&&Z<14&&y>-.2&&t<26||y<1.3&&(t<2||t>20)&&lisse(X,Z)}
  const auTilleul=(x,z)=>hypot(x-tilleul.x,z-tilleul.z)<3.9,horsPays=(x,y,z,t)=>t<16&&D.replat(...dansCour(x,z))<6.5||hors(x,y,z,t),pres=D.tamis.ville
  const rangee=new Set();maisonnee?.mesh?.traverse(o=>rangee.add(o));const horsRang=(x,y,z,t)=>chezMoi(x,z)||hors(x,y,z,t)
  for(const o of [skyDome,ciel.nuages,...starry.children])o?.layers.enable(L);world.traverse(o=>{if(o.isLight)o.layers.enable(L)})
  yield* sols9();if(motes)jumelle(motes,'fumees');yield
  for(const m of pays.children){if(!m.isMesh||m===lande.faubourg||m===lande.mer)continue;const g=m.geometry,grand=m===lande.maillage||m===lande.monts||m===lande.ruban||m.material.isShaderMaterial;if(m===lande.maillage)note('pays',poids(g),yield* terrasser(m,C));else if(m.material.isShaderMaterial&&g.index)note('pays',poids(g),yield* trouer(m));else if(grand){jumelle(m,'pays');note('pays',poids(g),poids(g))}
   else{note('pays',poids(g),yield* trier9(g,place(m),ici,D.tamis.pays,m.material,'pays',{hors:horsPays,c:58}));for(const c of m.children)if(c.isMesh&&c.geometry.attributes.fx)note('pays',poids(c.geometry),yield* cueillir9(c.geometry,place(c),ici,.018,c.material,'pays',{hors:horsPays,c:58}))}yield}
  yield* couler();D.debut=true
  {const M=new Mason(),S=new Mason(),feux=yield* voisins9.batir(M,C,S);yield* serre(M,'voisins',{x:C.x,z:C.z,h:3},D.tamis.voisins,16);yield* serre(S,'solplat',{x:C.x,z:C.z,h:3},[0,0],16);yield* terrain9(C)
   const N=new Mason(),f=D.lieux.chambre,p=devant(-.84,0,0);N.at(p.x,0,p.z,-.84,()=>voisins9.fenetre(N,f.h));yield;yield* serre(N,'fenetre',{x:f.x,z:f.z,h:f.h},[.002,.0000008],9);feux9(feux)}
  yield;yield* maCour(C);yield* monToit();yield* couler();lueurs();yield* vivants()
  const sources=[];for(const o of town.children){const q=o.userData.part||o.userData.q;if(o===groupe||!retenus.has(q)||o===combles9||rangee.has(o)&&o!==maisonnee.mesh)continue;o.traverse(m=>{if(m.isMesh&&m.geometry?.attributes.position?.count&&!m.isSkinnedMesh&&!Array.isArray(m.material))sources.push([m,q])})}yield
  for(const [m] of sources){
   const mat=m.material,g=m.geometry,cle=mat===stoneWork?'ville':String(mat.customProgramCacheKey?.()??'').slice(0,22),feuilles=cle==='bouquets'
   if(mat===stoneWork||feuilles){
    const M9=place(m).clone();if(!g.boundingBox)g.computeBoundingBox();const B=g.boundingBox.clone().applyMatrix4(M9).expandByScalar(1),deux=B.containsPoint(coin.set(tilleul.x,(B.min.y+B.max.y)/2,tilleul.z)),non=rangee.has(m)?horsRang:hors;yield
    for(const [q9,h] of deux?[['ville',(x,y,z,t)=>auTilleul(x,z)&&t<9||non(x,y,z,t)],['tilleul',(x,y,z,t)=>!auTilleul(x,z)||t>=9]]:[['ville',non]])note(cle,q9==='ville'?poids(g):0,feuilles?yield* cueillir9(g,M9,ici,pres[0]*1.2,mat,q9,{hors:h}):yield* trier9(g,M9,ici,pres,mat,q9,{hors:h}))}
   else if(cle.startsWith('heaumebourg-flot'))note('bateaux',poids(g),yield* trier9(g,place(m),ici,pres,stoneWork,'ville',{hors}))
   else if(mat.isShaderMaterial){jumelle(m,'eau');if(m===brine.mesh)large9(m);note('eau',poids(g),poids(g));yield}
  }
  yield* couler()
  D.bilan={noter,ms:Math.round(performance.now()-T0),formes:D.jumeaux.length,facettes:Math.round(D.jumeaux.reduce((s,j)=>s+poids(j.m.geometry),0)),ko:Math.round(D.jumeaux.filter(j=>j.fixe).reduce((s,j)=>s+Object.values(j.m.geometry.attributes).reduce((t9,a)=>t9+(a.array?.byteLength||0),j.m.geometry.index.array.byteLength),0)/1024)};D.pret=true;D.lieu=null
 }
 function large9(o){
  const P=[],I=[];for(const [a,b,c,e] of [[147.6,470,-330,350],[37,147.6,189.6,350],[37,147.6,-330,-53.6]]){const k=P.length/3;for(const z of [c,e])P.push(a,-.03,z,b,-.03,z);I.push(k,k+2,k+1,k+1,k+2,k+3)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);G.computeBoundingBox();const f=new T.Mesh(G,o.material);f.matrixAutoUpdate=false;f.matrix.copy(place(o));f.renderOrder=o.renderOrder;ajouter(f,'eau',G.boundingBox.clone().applyMatrix4(f.matrix))
 }
 function* trouer(m){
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
 function* aplanir(o){
  const g=o.geometry,M9=place(o).clone(),inv=M9.clone().invert(),P=g.attributes.position.array.slice(),N=g.attributes.normal.array.slice(),p=V();for(let i=0;i<P.length;i+=3){if(i%5400===5397)yield;p.fromArray(P,i).applyMatrix4(M9);const k=ease(clamp(D.replat(...dansCour(p.x,p.z))/7));if(k>=1)continue;p.y=mix(min(-.07,p.y),p.y,k);p.applyMatrix4(inv).toArray(P,i);N[i]*=k;N[i+1]=mix(1,N[i+1],k);N[i+2]*=k}
  const G=new T.BufferGeometry();for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setIndex(g.index);G.computeBoundingBox();yield;yield* quadriller(G,M9,o.material,'sol',116)
 }
 function* quadriller(g,M9,matiere,q='sol',c=36){
  if(tas14.lie(g)&&!(g=yield* tas14.relire(g)))return
  const I=g.index.array,P=g.attributes.position.array,e=M9.elements,L9=new Map(),X=k=>e[0]*P[k]+e[4]*P[k+1]+e[8]*P[k+2]+e[12],Z=k=>e[2]*P[k]+e[6]*P[k+1]+e[10]*P[k+2]+e[14];for(let i=0;i<I.length;i+=3){if(i%6000===5997)yield;const a=I[i]*3,b=I[i+1]*3,d=I[i+2]*3,k=Math.floor((X(a)+X(b)+X(d))/3/c)+'|'+Math.floor((Z(a)+Z(b)+Z(d))/3/c);let L=L9.get(k);if(!L)L9.set(k,L=[]);L.push(I[i],I[i+1],I[i+2])}
  yield;for(const L of L9.values()){const G=new T.BufferGeometry(),B=new T.Box3();for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);G.setIndex(new T.BufferAttribute(I.constructor.from(L),1));for(const i of L)B.expandByPoint(coin.fromArray(P,i*3));G.boundingBox=B;G.boundingSphere=B.getBoundingSphere(new T.Sphere());const f=new T.Mesh(G,matiere);f.matrixAutoUpdate=false;f.matrix.copy(M9);f.receiveShadow=true;ajouter(f,q,B.clone().applyMatrix4(M9));yield}
 }
 function* sols9(){D.jumeaux=D.jumeaux.filter(j=>{if(j.q!=='sol')return true;groupe.remove(j.m);return false});for(const o of town.children.filter(o=>o.userData.q==='sol'&&o.isMesh)){if(o.userData.pays)yield* aplanir(o);else if(o.geometry.index?.count>9000)yield* quadriller(o.geometry,place(o).clone(),o.material);else jumelle(o,'sol');yield}D.lieu=null}
 function* terrain9(C){
  if(D.terrain||!soils.laid||!soils.skin)return;const N=new Nappe();yield* voisins9.terrain(N,C);for(const p of N.lots)yield* tailler(N,[N],p);N.I=N.lots.flatMap(p=>p.F);const g=N.geometry();g.computeBoundingBox();yield
  const m=new T.Mesh(g,soils.skin);m.matrixAutoUpdate=false;m.receiveShadow=true;ajouter(m,'terrain',g.boundingBox.clone(),{fixe:true});D.terrain=true;D.lieu=null
 }
 function feux9(L9){if(!motes||!L9.length)return;const P=[],S=[];L9.slice(0,6).forEach(([x,y,z],i)=>{for(let k=0;k<5;k++){P.push(x,y,z);S.push((k+.5)/5+i*.07,0)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('kind',new T.Float32BufferAttribute(S,2));const m=new T.Points(g,motes.material);m.matrixAutoUpdate=false;m.renderOrder=4;ajouter(m,'fumees',new T.Box3(),{partout:true})}
 let halos=null,flaques=null
 function lueurs(){
  const L9=[...lamps,...voisins9.lampes];if(L9.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(L9.flat(),3));halos=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:{uGlow:airs.uGlow,uTime:airs.uTime,uPas:{value:1}},
   vertexShader:'uniform float uPas,uTime;varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float L=length(p.xyz);f=(.86+.14*sin(uTime*6.3+position.x*3.7)*sin(uTime*2.9+position.z*2.3))*smoothstep(95.,30.,L);gl_Position=projectionMatrix*vec4(p.xyz*(1.-min(.45,L*.3)/L),1.);gl_PointSize=clamp(3.1*uPas/-p.z,4.,300.);}',
   fragmentShader:'uniform float uGlow;varying float f;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float k=1.-r,a=k*k*.26+pow(k,5.)*.50+pow(k,16.)*.9;gl_FragColor=vec4(mix(vec3(1.,.34,.06),vec3(1.,.62,.26),pow(k,6.))*a*f*uGlow,1.);\n#include <colorspace_fragment>\n}'}));halos.matrixAutoUpdate=false;halos.renderOrder=5;ajouter(halos,'halos',new T.Box3(),{partout:true})}
  if(typeof lightPools!=='undefined'&&lightPools?.isInstancedMesh){flaques=jumelle(lightPools,'flaques');flaques.material=lightPools.material.clone();flaques.material.color.setRGB(1,.44,.13);flaques.renderOrder=3}
 }
 const soir9=()=>{const g=airs.uGlow.value;for(const m of [halos,flaques])if(m)m.userData.rentre=g<.02;if(flaques)flaques.material.opacity=min(.9,.85*g);if(halos)halos.material.uniforms.uPas.value=.5*innerHeight*R.getPixelRatio()*camera.projectionMatrix.elements[5]}
 function* maCour(C){
  const loin={...D.lieux.tourelle,h:12},M=new Mason();if(!etages.ouvert.includes('cour')){M.at(C.x,0,C.z,C.cap,()=>voisins9.friche(M));yield* serre(M,'friche',loin,D.tamis.voisins,14);return}
  const r=rooms.cour;batir9(r);yield;M.at(C.x,0,C.z,C.cap,()=>voisins9.dalles(M));yield* serre(M,'macour',loin,D.tamis.voisins,14)
  const vers=new T.Matrix4().makeRotationY(C.cap).setPosition(C.x-cos(C.cap)*r.x-sin(C.cap)*r.z,C.h,C.z+sin(C.cap)*r.x-cos(C.cap)*r.z),L9=[]
  for(const o of town.children)if(o.userData.q==='cour')o.traverse(m=>{if(m.isMesh&&m.visible)L9.push([m,o===r.murs.nord?'cour-nord':o===r.murs.ouest?'cour-ouest':'macour'])})
  for(const [m,q] of L9){const g=m.geometry,mat=vers.clone().multiply(place(m)),ici=q==='cour-ouest'?{...D.lieux.armes,h:1}:loin;if(m.material===stoneWork)yield* trier9(g,mat,ici,[.012,.000006],stoneWork,q,{autour:14});else if(g.attributes.fx&&m.material.side===T.DoubleSide)yield* cueillir9(g,mat,ici,.014,m.material,q)}
  D.courPrise=true
 }
 const chezMoi=(x,z)=>{const q=D.lieux.logis,dx=x-q.x,dz=z-q.z,c=cos(q.cap),s=sin(q.cap),X=c*dx-s*dz,Z=s*dx+c*dz;return abs(X)<3.3&&Z>-5.8&&Z<2.6}
 function* monToit(){
  const cle=etages.ouvert.length;D.toitDe=cle;const ici={...D.lieux.cour,h:2},L9=[];for(const [o,f] of [[maisonnee?.mesh,(x,y,z)=>!chezMoi(x,z)],[combles9,null]])o?.traverse(m=>{if(m.isMesh)L9.push([m,f])})
  const M=new Mason();voisins9.dos(M);yield* serre(M,'cour-toit',ici,[.012,.000006],15)
  for(const [m,hors] of L9){const g=m.geometry;if(m.material===stoneWork)yield* trier9(g,place(m),ici,[.012,.000006],stoneWork,'cour-toit',{hors,autour:15});else if(g.attributes.fx&&m.material.side===T.DoubleSide)yield* cueillir9(g,place(m),ici,.014,m.material,'cour-toit',{hors})}
 }
 const oter=q=>{D.jumeaux=D.jumeaux.filter(j=>{if(j.q!==q)return true;groupe.remove(j.m);j.m.geometry.dispose();return false})}
 const file9=[];let suite=null,quand=0
 function* derouler(){while(file9.length){const r=file9[0].next();if(r.done)file9.shift();else yield r.value}D.enCours=false}
 D.porte=(r,q)=>q.genre==='porte'&&!q.dedans&&!r.jardin&&!!D.lieux[r.k]
 D.suspendre=()=>{const i=aisance.travaux.findIndex(o=>o.nom==='dehors');if(i>=0)aisance.travaux.splice(i,1);D.enCours=false}
 const prevoir=()=>{if(!builtTown)return false;if(!suite)file9.push(suite=batir());return file9.length>0}
 D.preparer=()=>{if(!D.enCours&&prevoir()){D.enCours=true;etaler(derouler(),'dehors')}}
 D.finir=()=>{D.suspendre();if(prevoir())for(const _ of derouler());}
 D.reprendreCour=()=>{
  if(D.pret&&D.toitDe!==etages.ouvert.length){oter('cour-toit');file9.push((function*(){yield* monToit();yield* couler();D.lieu=null})())}
  if(D.pret&&!D.courPrise&&etages.ouvert.includes('cour')){D.courPrise=true;D.terrain=false;oter('friche');oter('terrain');file9.push(terrain9(D.lieux.cour),(function*(){yield* maCour(D.lieux.cour);yield* couler();D.lieu=null})())}}
 listeners.push((name,e)=>{
  if(name==='draw'){if(quand&&t>quand&&roam.active&&!roomNow&&!veiled&&soils.laid){quand=0;D.preparer()}return}
  if(name==='sols'&&suite){file9.push(sols9(),terrain9(D.lieux.cour));if(roomNow&&D.lieux[roomNow.k])D.preparer();else quand=t+2}
  else if(name==='room'&&D.lieux[e.k]&&!D.lieux[e.k].vif){quand=0;D.reprendreCour();D.preparer()}
  else if(name==='town'||name==='round'||name==='room'){D.suspendre();quand=name==='room'||name==='town'&&e.open?t+2:0}
 })
 D.placer=(r,k=r.k)=>{const q=D.lieux[k];if(!q||D.lieu===k)return q;D.lieu=k;const t9=-q.cap,c=cos(t9),s=sin(t9);groupe.matrix.makeRotationY(t9).setPosition(r.x-c*q.x-s*q.z,-q.h,r.z+s*q.x-c*q.z);groupe.matrixWorldNeedsUpdate=true;groupe.updateMatrixWorld(true);return q}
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
 const ouvertures=r=>r.jours9??=[...Object.entries(r.cotes||{}).flatMap(([c,W])=>[...(W.fenetres||[]).filter(f=>f.dehors!==false).map(f=>[c,D.lieux[r.k+'/'+c]?r.k+'/'+c:r.k,.2,f.u,f.y,f.w,f.h]),...(W.vides||[]).map(v=>[c,r.k,.2,(v[0]+v[1])/2,(v[2]+v[3])/2,v[1]-v[0],v[3]-v[2]])]),
  ...(r.issues||[]).filter(q=>D.porte(r,q)).map(q=>[q.cote,D.lieux[r.k+'>'+q.vers]?r.k+'>'+q.vers:r.k,(q.fond||1.75)-.05,q.u,q.h/2,q.w+.18,q.h+.2])]
  .map(([c,ou,fond,u,y,w,h])=>{const m=murDe(r,c),k=cos(m.ry),s=sin(m.ry);return {c,ou,Q:[0,fond].map(z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const X=u+a*w/2,p=toWorld(m.x+k*X+s*z,m.z-s*X+k*z);return V(p.x,y+b*h/2,p.z)}))}}).map(f=>{const n=f.Q[1][0].clone().sub(f.Q[0][0]).normalize();return {...f,plan:new T.Plane(n,-n.dot(f.Q[0][0])-(f.Q[1][0].distanceTo(f.Q[0][0])>1?1.6:.1))}})
 const plan=new T.Frustum(),cadres=new Map(),tampon=new T.Matrix4(),proj=new T.Matrix4()
 const quatre9=new Float64Array(12),vu9=(r,x,y,z)=>{coin.set(x,y,z).applyMatrix4(camera.projectionMatrix);r[0]=min(r[0],coin.x);r[1]=min(r[1],coin.y);r[2]=max(r[2],coin.x);r[3]=max(r[3],coin.y)}
 function borne(Q){
  const P=quatre9,r=[9,9,-9,-9],e=-.1;for(let i=0;i<4;i++)coin.copy(Q[i]).applyMatrix4(camera.matrixWorldInverse).toArray(P,i*3)
  for(let i=0;i<4;i++){const a=i*3,b=(i+1)%4*3,z=P[a+2],w=P[b+2];if(z<e)vu9(r,P[a],P[a+1],z);if(z<e!==w<e){const k=(e-z)/(w-z);vu9(r,mix(P[a],P[b],k),mix(P[a+1],P[b+1],k),e)}}
  return r[2]<r[0]?null:r
 }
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
 let voile11=1;const tourne13=()=>typeof tournette13==='object'&&tournette13.la
 function viser(r){
  cadres.clear();jours11.length=0;if(r.dehors){cadres.set(r.k,{ou:r.k,S:[-1,-1,1,1],F:[[-1,-1,1,1]]});return true}
  for(const f of ouvertures(r)){
   if(r.murs?.[f.c]&&!r.murs[f.c].visible)continue;const [a,b]=[borne(f.Q[0]),borne(f.Q[1])];if(!a||!b)continue
   const q=[max(-1,a[0]-.01,b[0]-.01),max(-1,a[1]-.01,b[1]-.01),min(1,a[2]+.01,b[2]+.01),min(1,a[3]+.01,b[3]+.01)];if(q[2]-q[0]<.034||q[3]-q[1]<.034)continue
   const cle=f.ou+' '+f.c,o=cadres.get(cle);if(r.bien||r.reserve||tourne13())jours11.push(...bandes11(f.Q,q));if(o){o.F.push(q);o.S=[min(o.S[0],q[0]),min(o.S[1],q[1]),max(o.S[2],q[2]),max(o.S[3],q[3])]}else cadres.set(cle,{ou:f.ou,plan:f.plan,S:[...q],F:[q]})}
  if(r.octo&&cadres.size>1&&D.lieux[r.k]?.vif){const L9=[...cadres.values()],e=camera.matrixWorld.elements,n=V(-e[8],0,-e[10]).normalize(),p=toWorld(r.x,r.z);cadres.clear();cadres.set(r.k,{ou:r.k,plan:new T.Plane(n,-n.x*p.x-n.z*p.z-r.w/2-.1),S:[0,1,2,3].map(i=>(i<2?min:max)(...L9.map(o=>o.S[i]))),F:L9.flatMap(o=>o.F)})}
  return cadres.size>0
 }
 const cachee=(q,ou)=>{const k=ou.split('/')[0];return q==='solplat'?!!D.terrain:q==='macour'?k==='cour':q==='cour-nord'?k==='cour'||k==='armes':q==='cour-ouest'?k!=='armes':q==='cour-toit'?k==='cour'?!roomNow.murs.ouest.visible:k!=='armes':q==='fenetre'?k!=='chambre':q==='tilleul'?k==='chambre':false}
 function choisir(k,F){
  vue.multiplyMatrices(oeil.projectionMatrix,oeil.matrixWorldInverse).multiply(groupe.matrixWorld);const L9=[];for(const j of D.jumeaux){const non=cachee(j.q,k);j.m.visible=!!j.partout&&!non&&!j.m.userData.rentre;if(!j.partout&&!non&&!j.m.userData.rentre)L9.push(j)}
  for(const [x0,y0,x1,y1] of F){const w=(x1-x0)/2,h=(y1-y0)/2;tampon.set(1/w,0,0,-(x0+x1)/2/w,0,1/h,0,-(y0+y1)/2/h,0,0,1,0,0,0,0,1);plan.setFromProjectionMatrix(proj.multiplyMatrices(tampon,vue));for(const j of L9)if(!j.m.visible&&plan.intersectsBox(j.B))j.m.visible=true}
 }
 const rondes=[[0,19,17.2,.13,0],[0,23,13.6,-.11,2.1],[2,27,11.0,.10,4.4],[-12,17,18.6,.14,1.2],[7,20,10.2,-.12,5.2]]
 const tours9=[[[0,60.6],[4.6,62.4],[6.4,67],[4.6,71.6],[0,73.4],[-4.6,71.6],[-6.4,67],[-4.6,62.4]],[[-16,66.4],[-7.4,64.8],[-2,60.4],[5,59.4],[9.4,62.2],[8,68],[12,71],[4,74.4],[-6,71.4]],[[12.6,67],[7.2,64.4],[1,60],[-6,60],[-8.4,66],[-3,73.8],[6.8,73]],[[-13,68.4],[-6.8,70.2],[-4.4,73],[3.4,73.4],[7.4,70],[7.2,63],[-1,59.6],[-7.2,63.6]],[[3.8,60],[8.4,60.8],[9.6,67.6],[7,74.8],[8.6,66]],[[-9,62],[-6.6,68],[-5,72.6],[1,73],[7.8,71],[7.2,63.8],[0,58.6]]]
 const allees=[];let nuee=null
 function* vivants(){
  if(typeof flight==='object'&&flight.loin&&typeof serie9==='function'){nuee=serie9(0,rondes.length,flight.loin.material);nuee.matrixAutoUpdate=false;nuee.count=rondes.length;ajouter(nuee,'oiseaux',new T.Box3(),{partout:true})}
  yield;const pris=(x,z)=>pres(x,z).some(s=>s.r!==undefined?hypot(x-s.x,z-s.z)<s.r+.3:abs(x-s.x)<s.w+.3&&abs(z-s.z)<s.d+.3)
  for(let i=0;i<tours9.length;i++){
   const P=tours9[i],L9=P.map((p,k)=>{const q=P[(k+1)%P.length];return hypot(q[0]-p[0],q[1]-p[1])});let libre=true;for(let k=0;k<P.length&&libre;k++)for(let u=0;u<1;u+=.4/L9[k])if(pris(mix(P[k][0],P[(k+1)%P.length][0],u),mix(P[k][1],P[(k+1)%P.length][1],u))){libre=false;break}yield
   if(!libre)continue;const M=new Mason();voisins9.passant(M,i);const m=new T.Mesh(M.geometry(),stoneWork);m.matrixAutoUpdate=false;ajouter(m,'passants',new T.Box3(),{mobile:true});allees.push({m,P,L:L9,long:L9.reduce((a,b)=>a+b,0),pas:.62+.09*(i*7%5),dep:i*7.3,h:0,B:D.jumeaux.at(-1).B,tard:i>1});yield}
 }
 const pose9=new T.Object3D(),nuitees=q=>q.tard&&soleil9().n>.6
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
 const coupe=new T.Plane(),suivre=plan=>{oeil.fov=camera.fov;oeil.aspect=camera.aspect;oeil.zoom=camera.zoom;oeil.view=camera.view;
  oeil.matrix.copy(camera.matrixWorld);oeil.matrixWorld.copy(camera.matrixWorld);oeil.matrixWorldInverse.copy(camera.matrixWorldInverse);oeil.updateProjectionMatrix();if(!plan)return
  coupe.copy(plan).applyMatrix4(oeil.matrixWorldInverse);const e=oeil.projectionMatrix.elements,{x,y,z}=coupe.normal,w=coupe.constant,X=(Math.sign(x)+e[8])/e[0],Y=(Math.sign(y)+e[9])/e[5],W=(1+e[10])/e[14],k=2/(x*X+y*Y-z+w*W);e[2]=x*k;e[6]=y*k;e[10]=z*k+1;e[14]=w*k;oeil.projectionMatrixInverse.copy(oeil.projectionMatrix).invert()}
 D.peser=()=>{const r=roomNow;if(!D.pret||!r||!D.lieux[r.k]||!viser(r))return [0,0];vivre();let n=0,f=0;for(const {ou,plan,F} of cadres.values()){suivre(plan);D.placer(r,ou);choisir(ou,F);for(const {m} of D.jumeaux)if(m.visible){n++;f+=poids(m.geometry)*(m.isInstancedMesh?m.count:1)}}return [n,Math.round(f)]}
 D.croquer=()=>{const r=roomNow;return viser(r)?[...cadres].map(([k,{F}])=>[k,F]):[]};D.montrer=cle=>{const {ou,plan,F}=cadres.get(cle);D.placer(roomNow,ou);vivre();suivre(plan);choisir(ou,F);return plan?coupe.normal.toArray().concat(coupe.constant):null}
 function dessiner(){
  const r=roomNow;D.vu=null;const vif=r&&D.lieux[r.k]?.vif;if(!D.on||!D.debut&&!vif||!r||!roam.active||!D.lieux[r.k])return
  camera.updateMatrixWorld();if(!viser(r))return
  if(double)reprendre()
  D.vu=[...cadres.keys()];if(!vif)vivre();if(r.pelouse)r.pelouse.visible=!D.terrain
  for(const p of fighters)p.accents?.lamp?.layers.enable(L)
  const W=innerWidth,H=innerHeight,auto=R.autoClear,ombres=R.shadowMap.autoUpdate,fond=world.background,voile=R.getClearAlpha();R.getClearColor(teinte)
  R.setScissorTest(false);R.setClearColor(nuit,1);R.clear(true,true,true);R.setClearColor(teinte,voile);world.background=null;R.autoClear=false;R.shadowMap.autoUpdate=false;groupe.visible=true;plein(true)
  let n=0,f=0;try{for(const {ou,plan,S,F} of cadres.values()){
   if(!r.dehors){R.setScissor(Math.floor((S[0]+1)/2*W),Math.floor((S[1]+1)/2*H),Math.ceil((S[2]-S[0])/2*W)+1,Math.ceil((S[3]-S[1])/2*H)+1);R.setScissorTest(true);if(n){R.setClearColor(nuit,1);R.clear(true,true,false);R.setClearColor(teinte,voile)}}
   suivre(plan);const q=D.placer(r,ou);if(vif)D.vif(q,F,oeil,groupe,()=>R.render(world,oeil));else{airs.uHausse.value=q.h;choisir(ou,F);R.render(world,oeil);if(tourne13())tournette13.toits(oeil,D.jumeaux)}n+=R.info.render.calls;f+=R.info.render.triangles;if((r.bien||r.reserve||tourne13())&&!r.dehors){voile11=voile;voiler11(S)}}}
  finally{D.dessins=[n,f];airs.uHausse.value=0;R.setScissorTest(false);R.setScissor(0,0,W,H);groupe.visible=false;plein(false);R.shadowMap.autoUpdate=ombres}
  R.clearDepth();Object.assign(garde,{piece:r,fond,auto,loin:camera.far,ciel:backdrop.visible});if(r.dehors)backdrop.visible=false;camera.far=70;camera.updateProjectionMatrix();double=true
 }
 listeners.push(name=>{if(name==='view')dessiner()})
 listeners.unshift(name=>{if(name==='draw'&&double)reprendre()})
 const reprendre=()=>{double=false;R.autoClear=garde.auto;camera.far=garde.loin;camera.updateProjectionMatrix();if(roomNow===garde.piece){world.background=garde.fond;backdrop.visible=garde.ciel}}
 const fin=world.onAfterRender;world.onAfterRender=(...o)=>{fin(...o);if(double&&o[2]===camera)reprendre()}
}
//@@ bordures.js
'use strict'
const pas12=[[-6.3,-3.9,-2.7,1.2],[-2.7,-2.4,2.5,-.8],[.3,-.8,2.1,5.3]]
const contour12=[[-6.25,-3.9,-2.7,-3.9,0,-1],[-2.7,-3.9,-2.7,-2.4,1,0],[-2.7,-2.4,2.5,-2.4,0,-1],[2.5,-2.4,2.5,-.8,1,0],[2.5,-.8,2.1,-.8,0,1],[2.1,-.8,2.1,5.05,1,0],[.3,5.05,.3,-.8,-1,0],[.3,-.8,-2.7,-.8,0,1],[-2.7,-.8,-2.7,1.2,1,0],[-2.7,1.2,-6.25,1.2,0,1]]
const japonais12=[[2.86,-2.62,.27,.3],[3.22,-3.12,.25,1.4],[3.52,-3.62,.28,2.2],[3.92,-4.06,.25,.8],[4.18,-4.56,.29,3.0]]
const haies12=[[-.06,1.15,1.70],[-.06,3.55,1.90],[2.46,.55,1.50],[2.46,3.35,2.10]]
const loin12=(X,Z)=>min(...pas12.map(([a,e,b,f])=>hypot(max(a-X,0,X-b),max(e-Z,0,Z-f))),...japonais12.map(([x,z,r])=>max(0,hypot(X-x,Z-z)-r*.8)+.06))
function bordurer12(r){
 const M=new Mason(),al=dice(1207),tons=[0xcdb594,0xb9a386,0xd9c3a2,0xa99a80,0xc4b294],touffe=(x,z,R9,o={})=>futaie.touffe(M,x,.05,z,R9,{graine:floor(abs(x*53+z*31)*3)+5,n:6,nf:0,c:0x6f9f45,...o})
 M.at(r.x,0,r.z,0,()=>{
  for(const [x0,z0,x1,z1,nx,nz] of contour12){const L=hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L;let s=.02;while(s<L-.08){const l=min(L-s,al(.20,.38)),w=al(.115,.150),h=al(.050,.085),m=s+l/2,x=x0+ux*m+nx*w*.42,z=z0+uz*m+nz*w*.42;s+=l+.012
    if(al()<.09){touffe(x,z,.13,{fleurs:al()<.5?[0xffffff]:null,nf:4});continue}
    M.box(x,h/2-.02,z,l,h+.04,w,tons[floor(al(5))],10,{ry:-atan2(uz,ux)+al(-.05,.05),rx:al(-.05,.05),rz:al(-.03,.03),skip:'u',fade:.55,soft:.30})
    if(al()<.42){const d=al(.11,.24);touffe(x+nx*d+ux*al(-.1,.1),z+nz*d+uz*al(-.1,.1),al(.07,.125),al()<.30?{fleurs:[[0xffffff],[0xf6c244],[0xf59ab8]][floor(al(3))],nf:4,n:5}:{n:5})}
    if(al()<.30){const d=al(.14,.42);M.ball(x+nx*d,.008,z+nz*d,al(.03,.055),.020,al(.025,.045),tons[floor(al(5))],17,6)}}}
  for(const [x,z,R9,a] of japonais12){const n=9,P=Array.from({length:n},(_,i)=>{const h=a+i*tau/n,q=R9*(1+.13*sin(i*2.7+a*3)+.07*cos(i*4.1));return [x+sin(h)*q*1.12,z+cos(h)*q*.92]});M.color(tons[floor(a*3)%5]);const c=M.vert(x,.034,z,0,1,0,x,z,10,0,0,1.04);for(let i=0;i<=n;i++){const [X,Z]=P[i%n];M.vert(X,.028,Z,(X-x)*.5,1,(Z-z)*.5,X,Z,10)}for(let i=0;i<=n;i++){const [X,Z]=P[i%n];M.vert(x+(X-x)*1.07,-.01,z+(Z-z)*1.07,X-x,.2,Z-z,X,Z,10,0,0,.6)}for(let i=0;i<n;i++){M.tri(c,c+1+i,c+2+i);const u=c+1+i,v=u+n+1;M.tri(u,v,u+1);M.tri(u+1,v,v+1)}for(let i=0;i<4;i++){const h=a*2+i*1.7;touffe(x+sin(h)*R9*1.16,z+cos(h)*R9*1.0,.075,{n:5})}}
  for(const [x,z,L] of haies12){const n=Math.round(L/.19);for(let i=0;i<n;i++){const Z=z-L/2+.10+(L-.20)*i/(n-1);for(const [y,q] of [[.12,.150],[.25,.135]])futaie.touffe(M,x+.012*sin(i*3+y*20),y,Z,q,{graine:400+i*2+(y>.2),n:6,nf:0,plat:.86,c:y>.2?(i%2?0x5d8f3a:0x6a9c42):0x456f2e,sway:.003})}for(const s of [-1,1])for(let i=0;i<5;i++){const h=i*tau/5;futaie.touffe(M,x+.07*sin(h),.30+.06*(i%2),z+s*(L/2)+.07*cos(h),.145,{graine:460+i,n:7,nf:0,c:i%2?0x5d8f3a:0x6fa548,sway:.003})}}
 });M.build(town)
 for(const [x,z,L] of haies12)wall(r.x+x,r.z+z,.26,L+.14,false)}
{const avant=cour.garnir;cour.garnir=function(r){avant.call(this,r);bordurer12(r)}
 cour.fixes.push(...haies12.map(([x,z,L])=>[x,z,.40,L+.30]))
 const entre=cour.enter;cour.enter=r=>{deloger11(r);entre(r)}}
{const avant=voisins9.terrain;voisins9.terrain=function*(N,C){
  yield* avant.call(this,N,C);if(!etages.ouvert.includes('cour'))return
  const {galet,herbe}=soil,c=cos(C.cap),s=sin(C.cap),ici=(X,Z)=>[C.x+c*X+s*Z,C.z-s*X+c*Z],m=.72,bruit=(X,Z)=>.5+.27*sin(X*4.1+Z*1.7)*cos(Z*3.3-X*1.9)+.23*sin(X*9.7-Z*7.3),part=(X,Z)=>{const d=loin12(X,Z);return clamp(ease((d-.05)/.60)*1.10-.34*(1-ease(d/.7))*(bruit(X,Z)-.35)+(d>.62?1:0))}
  for(const [i,[x0,z0,x1,z1]] of [...pas12,[2.5,-4.95,4.6,-2.4]].entries()){const a=max(-6.3,x0-(i>2?0:m)),b=min(6.3,x1+(i>2?0:m)),e=max(-5.3,z0-(i>2?0:m)),f=min(5.3,z1+(i>2?0:m)),nu=Math.round((b-a)/.17),nv=Math.round((f-e)/.17),i0=N.I.length,n0=N.n,q=soilSize[galet]
   for(let j=0;j<=nv;j++)for(let k=0;k<=nu;k++){const X=mix(a,b,k/nu),Z=mix(e,f,j/nv),[x,z]=ici(X,Z),v=part(X,Z),g=ease(v);N.vert(x,.022,z,X/q,Z/q,new T.Color(mix(1.06,1.92*(.95+.07*sin(X*.9+Z*.5)*cos(Z*.7-X*.3)),g),mix(1.0,2.04*(.95+.07*sin(X*.9+Z*.5)*cos(Z*.7-X*.3)),g),mix(.90,1.62*(.95+.07*sin(X*.9+Z*.5)*cos(Z*.7-X*.3)),g)),galet,herbe,v,-.4,.55*(1-ease(loin12(X,Z)/.5)))}
   for(let j=0;j<nv;j++)for(let k=0;k<nu;k++){const o=n0+j*(nu+1)+k,p=o+nu+1;N.face(o,p,o+1);N.face(o+1,p,p+1)}N.lot(i0,{rang:2.2+i*.1,bord:()=>-1,a:galet,b:herbe,Y:()=>.022,contour:[[ici(a,e),ici(b,e),ici(b,f),ici(a,f)]]});yield}}}
//@@ tetes.js
'use strict'
const tetes=(()=>{
 const {exp,asin,acos,round,floor}=Math,lisse=(a,b,x)=>ease((x-a)/(b-a)),bosse=(x,l)=>exp(-(x*x)/(l*l))
 const lie=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25},creuse=(a,b,k)=>{const h=max(k-abs(a+b),0)/k;return max(a,-b)+h*h*k*.25}
 const oeuf=(x,y,z,a,b,c)=>{const X=x/a,Y=y/b,Z=z/c,k=sqrt(X*X+Y*Y+Z*Z);if(k<1e-6)return -min(a,b,c);return k*(k-1)/sqrt(X*X/(a*a)+Y*Y/(b*b)+Z*Z/(c*c))}
 const boudin=(x,y,z,ax,ay,az,bx,by,bz,ra,rb)=>{const X=x-ax,Y=y-ay,Z=z-az,U=bx-ax,V=by-ay,W=bz-az,h=clamp((X*U+Y*V+Z*W)/(U*U+V*V+W*W)),p=X-U*h,q=Y-V*h,r=Z-W*h;return sqrt(p*p+q*q+r*r)-(ra+(rb-ra)*h)}
 const formes={
  ronde:{nom:'Ronde',crane:[.266,.248,.252,.04,.012],face:[.232,.194,.2,-.062,-.034],joue:[.124,-.1,-.134,.101],menton:[.054,.036,.046,-.216,-.142],angle:[.132,-.118,-.02,.077],pommette:.12,arcade:.12,tempe:.1},
  ovale:{nom:'Ovale',crane:[.256,.256,.25,.046,.012],face:[.214,.2,.198,-.064,-.036],joue:[.106,-.098,-.138,.092],menton:[.05,.04,.048,-.216,-.146],angle:[.114,-.122,-.02,.071],pommette:.3,arcade:.16,tempe:.22},
  carree:{nom:'Carrée',crane:[.258,.242,.248,.038,.014],face:[.224,.196,.198,-.066,-.03],joue:[.112,-.1,-.134,.092],menton:[.08,.042,.05,-.21,-.15],angle:[.164,-.146,-.03,.071],pommette:.25,arcade:.4,tempe:.25},
  coeur:{nom:'En c\u0153ur',crane:[.27,.25,.252,.05,.01],face:[.21,.196,.196,-.056,-.036],joue:[.116,-.088,-.14,.094],menton:[.038,.04,.042,-.216,-.15],angle:[.096,-.11,-.02,.066],pommette:.4,arcade:.12,tempe:.2},
  poire:{nom:'Bien en chair',crane:[.252,.244,.248,.05,.014],face:[.246,.196,.206,-.08,-.03],joue:[.136,-.118,-.13,.114],menton:[.076,.04,.052,-.208,-.146],angle:[.16,-.144,-.03,.087],pommette:.0,arcade:.14,tempe:.08},
  longue:{nom:'Longue',crane:[.242,.262,.244,.06,.014],face:[.2,.206,.194,-.06,-.036],joue:[.098,-.094,-.14,.084],menton:[.054,.046,.048,-.218,-.148],angle:[.116,-.132,-.02,.067],pommette:.35,arcade:.26,tempe:.32},
  anguleuse:{nom:'Anguleuse',crane:[.256,.246,.25,.042,.014],face:[.21,.196,.194,-.064,-.034],joue:[.104,-.08,-.146,.077],menton:[.052,.042,.05,-.214,-.158],angle:[.148,-.134,-.03,.06],pommette:.8,arcade:.45,tempe:.5},
  large:{nom:'Trapue',crane:[.276,.236,.254,.028,.012],face:[.252,.182,.204,-.062,-.032],joue:[.136,-.092,-.134,.099],menton:[.09,.044,.056,-.21,-.164],angle:[.176,-.13,-.03,.077],pommette:.2,arcade:.36,tempe:.12}}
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
 const oeilDe=v=>{const o=yeux[v.oeil]||yeux.ronds,G=1.15,q=x=>Number.isFinite(x)?clamp(x,-1,1):0,T=1+.2*q(v.oeilT);return {...o,w:o.w*(1+.13*q(v.oeilT))*G,h:o.h*T*G,b:o.b*T*G,t:o.t+.22*q(v.oeilR),iris:o.iris*(1+.12*q(v.oeilT))*G}}
 const curseur=(v,d=0)=>Number.isFinite(v)?clamp(v,-1,1):d
 function gabarit(v={},plaie=null){
  const F=formes[v.tete]||formes.ronde,N=nez[v.nez]||nez.bouton,j=curseur(v.joues),m=curseur(v.menton),q=curseur(v.machoire),T=1+.3*curseur(v.nezT),g={F,N,O:oreilles[v.oreilles]||oreilles.rondes}
  g.crane=F.crane;g.face=[F.face[0]+.008*j+.008*q,F.face[1]+.006*m,F.face[2],F.face[3],F.face[4]]
  g.joue=[F.joue[0]+.01*j,F.joue[1]-.006*max(0,j),F.joue[2],F.joue[3]+.017*j];g.menton=[F.menton[0]*(1+.22*q),F.menton[1]*(1+.12*m),F.menton[2]*(1+.1*m),F.menton[3]-.01*m,F.menton[4]-.014*m];g.angle=[F.angle[0]+.02*q,F.angle[1]-.006*q,F.angle[2],F.angle[3]+.01*q]
  g.pommette=clamp(F.pommette-.35*j);g.arcade=F.arcade;g.tempe=F.tempe
  const zr=N.r[1],zp=zr+(N.p[1]-zr)*T;g.nr=[N.r[0],zr,N.a*(.6+.4*T)];g.np=[N.p[0]*(.72+.28*T),zp,N.b*T];g.na=[N.ailes[0]*(.4+.6*T),N.ailes[1]*T,N.ailes[2]*(.72+.28*T),zr+(N.ailes[3]-zr)*T];g.nb=N.bosse*T;g.nd=(N.de||0)+(plaie?.nez||0);g.n9=plaie?.enfleNez||0
  g.oeil=[.104+.012*curseur(v.oeilX),-.013+.016*curseur(v.oeilY)];g.o=oeilDe(v)
  g.oeil[0]+=clamp(.9*g.o.w+.6*max(g.np[2],g.na[0]+g.na[1])+.028+.003*curseur(v.oeilX)-g.oeil[0],0,clamp(.1155-g.oeil[0],0,.0095));g.zo=oeuf0(g);g.bosses=plaie?.bosses||null;g.T=T
  g.cle=[v.tete,v.nez,v.oreilles,j,m,q,T,g.oeil[0],g.oeil[1],v.oeil,v.oeilT,v.oeilR,v.boucles,v.bandeau].join()+(plaie?.cle||'');return g
 }
 const O=[0,-.02,.01]
 function champ(g){
  const [cx,cy,cz,cY,cZ]=g.crane,[fx,fy,fz,fY,fZ]=g.face,[jx,jY,jZ,jr]=g.joue,[mx,my,mz,mY,mZ]=g.menton,[ax,aY,aZ,ar]=g.angle,P=g.pommette,A=g.arcade,Te=g.tempe,[rY,rZ,ra]=g.nr,[pY,pZ,pb]=g.np,[lx,lr,lY,lZ]=g.na,nb=g.nb,nd=g.nd,n9=g.n9,[ox,oY]=g.oeil,{w:ow,h:oh,b:ob,t:ot}=g.o,zo=g.zo,B=g.bosses
  const zm=(rZ+pZ)/2-.004-.013*max(0,nb)+.012*max(0,-nb),ym=mix(rY,pY,.42)
  const jy=jr*.9+.16,ay=ar*.95+.165,mh=mY+my+.14,nh=rY+ra+.115,nb0=min(pY-pb,lY-lr)-.115
  return (x,y,z)=>{
   const X=sqrt(x*x+3e-4);let d=lie(oeuf(x,y-cY,z-cZ,cx,cy,cz),oeuf(x,y-fY,z-fZ,fx,fy,fz),.1)
   if(y<jY+jy)d=lie(d,oeuf(X-jx,y-jY,z-jZ,jr,jr*.9,jr*.98),.075);if(y<aY+ay)d=lie(d,oeuf(X-ax,y-aY,z-aZ,ar,ar*.95,ar*1.25),.08);if(y<mh)d=lie(d,oeuf(x,y-mY,z-mZ,mx,my,mz),.06)
   if(z<.1){
    if(P>0&&y<.11&&y>-.22)d=lie(d,oeuf(X-.15,y+.052,z+.168,.05,.024,.05)+.012*(1-P),.05)
    if(y>-.09&&y<.28)d=lie(d,oeuf(X-.088,y-.094+.18*max(0,X-.088),z+.188,.085,.034,.05)+.014*(1-A),.06)
    if(z<-.07&&abs(y-oY)<.22)d=creuse(d,oeuf(X-ox,y-oY-.004,z+.3,.08,.07,.062),.06)
    if(z<-.03&&y<.03&&y>-.33){d=lie(d,oeuf(x,y+.146,z+.196,.07,.04,.045),.05)
     if(X<.12&&z<-.15)d=creuse(d,oeuf(x,y+.098,z+.262,.008,.022,.014),.018)}
    if(z<-.12&&X<.19&&y<nh&&y>nb0){const u=x-nd*lisse(.05,-.05,y),U=abs(u)
     let n=lie(boudin(u,y,z,0,rY,rZ,0,ym,zm,ra,ra*.96+.006*max(0,nb)),boudin(u,y,z,0,ym,zm,0,pY,pZ,ra*.96+.006*max(0,nb),pb*.82),.02);n=lie(n,oeuf(u,y-pY,z-pZ,pb,pb*.95,pb)-n9,.022);n=lie(n,oeuf(U-lx,y-lY,z-lZ,lr,lr*.92,lr*1.25)-n9*.6,.02)
     d=lie(d,n,.03)}
    if(Te>0&&X>.1&&y>-.17&&y<.31)d=creuse(d,oeuf(X-.295,y-.07,z+.13,.06,.08,.07)+.02*(1-Te),.06)
   }
   if(z<-.1&&zo&&abs(y-oY)<.16)d=creuse(d,oeuf(X-ox,y-oY-ot*(X-ox)-(oh-ob)*.5-.004,z-zo,ow+.0075,(oh+ob)*.5+.013,.095),.003)
   if(B)for(let i=0;i<B.length;i++){const b=B[i];d=lie(d,oeuf(x-b[0],y-b[1],z-b[2],b[3],b[4],b[5]),b[6])}
   return y>=-.1?d:lie(d,boudin(x,y,z,0,-.16,.03,0,-.29,.022,.106,.086),.055)
  }
 }
 const oeuf0=g=>{g.zo=0;const f=champ(g),[x,y]=g.oeil;let z=-.38;for(let k=0;k<30&&z<0;k++){const d=f(x,y,z);z+=d;if(d<2e-4)break}return z}
 const serre=(a,b,n,poids)=>{const K=240,S=[0];for(let i=0;i<K;i++)S.push(S[i]+poids(a+(b-a)*(i+.5)/K));const L=[];for(let j=0,i=0;j<=n;j++){const q=S[K]*j/n;while(i<K-1&&S[i+1]<q)i++;L.push(a+(b-a)*(i+(q-S[i])/(S[i+1]-S[i]))/K)}return L}
 const sens=(h,e)=>[cos(e)*sin(h),sin(e),-cos(e)*cos(h)]
 const toucher=(f,o,s,d=.44)=>{let q=d;for(let i=0;i<26;i++){const e=f(o[0]+s[0]*q,o[1]+s[1]*q,o[2]+s[2]*q);q-=e;if(abs(e)<2e-4)break}return q}
 const pente=(f,x,y,z,e=.0022)=>{const a=f(x+e,y-e,z-e),b=f(x-e,y-e,z+e),c=f(x-e,y+e,z-e),d=f(x+e,y+e,z+e),nx=a-b-c+d,ny=-a-b+c+d,nz=-a+b-c+d,L=hypot(nx,ny,nz)||1;return [nx/L,ny/L,nz/L]}
 class Moule{
  constructor(){this.P=[];this.N=[];this.Q=[];this.K=[];this.I=[]}
  get n(){return this.P.length/3}
  point(p,n,q,k=null){this.P.push(p[0],p[1],p[2]);this.N.push(n[0],n[1],n[2]);this.Q.push(q[0],q[1],q[2],q[3]);k?this.K.push(k[0],k[1],k[2]):this.K.push(1,1,1);return this.n-1}
  tri(a,b,c){this.I.push(a,b,c)}
  trame(o,nu,nv,sens=1){const w=nu+1;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*w+i,b=a+1,c=a+w,d=c+1;if(sens>0)this.I.push(a,b,c,b,d,c);else this.I.push(a,c,b,b,c,d)}}
  lisser(o,t0,soude=true){const P=this.P,N=this.N,I=this.I,S=new Map(),cle=i=>soude?round(P[i*3]*4e4)+','+round(P[i*3+1]*4e4)+','+round(P[i*3+2]*4e4):i
   for(let t=t0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];for(const i of [I[t],I[t+1],I[t+2]]){const k=cle(i),s=S.get(k);if(s){s[0]+=n[0];s[1]+=n[1];s[2]+=n[2]}else S.set(k,n.slice())}}
   for(let i=o;i<this.n;i++){const s=S.get(cle(i));if(!s)continue;const L=hypot(s[0],s[1],s[2])||1;N[i*3]=s[0]/L;N[i*3+1]=s[1]/L;N[i*3+2]=s[2]/L}}
 }
 const grilles=new Map(),grille=fin=>{if(!grilles.has(fin)){const nu=round(88*fin/2)*2,nv=round(60*fin);grilles.set(fin,{H:serre(-PI,PI,nu,h=>.3+1.25*bosse(h,.62)+2.5*bosse(abs(h)-.09,.065)+.9*bosse(h,.05)+1.1*bosse(abs(h)-.74,.15)),E:serre(-1.44,1.5,nv,e=>.4+1.15*bosse(e+.18,.42)+.9*bosse(e+.2,.11)+.35*bosse(e+.7,.3)+.6*bosse(e-.36,.13)),nu,nv})}return grilles.get(fin)}
 const etat=(g,f,[x,y,z,a,b,c])=>[clamp(.55*f(x+a*.028,y+b*.028,z+c*.028)/.028+.45*f(x+a*.075,y+b*.075,z+c*.075)/.075),rougeur(g,x,y,z),clamp(1.25+f(x-a*.045,y-b*.045,z-c*.045)/.045)]
 const tour=(g,x,y)=>{const o=g.o,u=(abs(x)-g.oeil[0]-.0035)/(o.w+.0225),Y=y-g.oeil[1]-o.t*u*o.w;return hypot(u,Y/(Y>0?o.h+.03:o.b+.026))}
 const re=.092,lacet=.19
 const trouDe=(g,x,y)=>{const o=g.o,a=re*sin(asin(clamp((abs(x)-g.oeil[0])/re+sin(lacet),-1,1))-lacet),Y=y-g.oeil[1]-o.t*a;return [a,Y,hypot(a/(o.w+(a>0?.010:.0055)),Y/(Y>0?o.h*1.1+.007:o.b*1.06+.007))]}
 const rentre=(g,x,y)=>{const u=tour(g,x,y);return mix(.0005*lisse(1,.82,u),.0016*lisse(.95,.7,u)+.007*lisse(.93,.77,u),lisse(.3,-.3,(abs(x)-g.oeil[0])/g.o.w))}
 function* moulerPeau(M,g,f,f0,fin){
  const {H,E,nu,nv}=grille(fin),o=M.n,l=nu+1,avant=new Float32Array(l).fill(.44),trou=new Float32Array(l*(nv+1)).fill(9),lieu=[]
  for(let j=nv;j>=0;j--){const e=E[j]
   for(let i=0;i<=nu;i++){const s=sens(H[i],e),q=toucher(f,O,s,min(.5,avant[i]+.05));avant[i]=q;let x=O[0]+s[0]*q,y=O[1]+s[1]*q,z=O[2]+s[2]*q,c=[x,y,z],d=0
    if(z<-.1){d=f0(x,y,z);if(d<-.0006){const r=toucher(f0,O,s,min(.5,q+.07));c=[O[0]+s[0]*r,O[1]+s[1]*r,O[2]+s[2]*r]}}
    const n=pente(f0,...c);let p=[x,y,z];if(z<-.1){const j9=(nv-j)*l+i,w=trou[j9]=trouDe(g,c[0],c[1])[2],k=w<1?d>-.004?.0086:0:rentre(g,c[0],c[1]);lieu[j9]=c;p=(w<1?p:c).map((v,a)=>v-n[a]*k)}
    M.point(p,n,[0,...etat(g,f0,[...c,...n])])}
   yield}
  for(const [w,fond] of [[1,0],[.93,.08]]){const L=[];for(let j=1;j<nv;j++)for(let i=1;i<nu;i++){const n=j*l+i;if(trou[n]<1&&[n-1,n+1,n-l,n+l,n-l+1,n+l-1].some(k=>trou[k]>=1))L.push(n)}
   for(const n of L){const [cx,cy,cz]=lieu[n],[A,Y]=trouDe(g,cx,cy),m=w/trou[n],a9=A*m,k=o+n,x=(cx<0?-1:1)*(g.oeil[0]+a9*cos(lacet)+(sqrt(re*re-a9*a9)-re)*sin(lacet)),y=g.oeil[1]+g.o.t*a9+Y*m;let z=cz;trou[n]=1;for(let q=0;q<14;q++){const d=f0(x,y,z);z+=d;if(abs(d)<1e-5)break}
    const a=pente(f0,x,y,z),e=etat(g,f0,[x,y,z,...a]),r=fond?0:rentre(g,x,y);[x,y,fond?g.zo+fond:z].forEach((v,q)=>{M.P[k*3+q]=v-a[q]*r;M.N[k*3+q]=a[q];M.Q[k*4+1+q]=e[q]})}
   yield}
  M.trame(o,nu,nv);{const q=toucher(f,O,[0,1,0]),t=M.point([O[0],O[1]+q,O[2]],[0,1,0],[0,1,0,0]);for(let i=0;i<nu;i++)M.tri(t,o+i+1,o+i)}
 }
 const rougeur=(g,x,y,z)=>z>.04?0:clamp(bosse(hypot((abs(x)-.142)/1.15,y+.085),.062)*.95+bosse(hypot(x-g.nd*.8,y-g.np[0]-.004),.036)*.8+bosse(hypot(x*.7,y+.235),.045)*.3)
 function devant(f){
  const X0=-.2375,Y0=-.3,pas=.0125,nx=39,ny=49,T=new Float32Array(nx*ny).fill(9)
  const lire=(i,j)=>{const n=j*nx+i;if(T[n]===9){const x=X0+i*pas,y=Y0+j*pas;let z=-.38;for(let k=0;k<30&&z<0;k++){const d=f(x,y,z);z+=d;if(d<2e-4)break}T[n]=min(z,0)}return T[n]}
  const lu=(i,j,a,b)=>{const n=j*nx+i,p=T[n],q=T[n+1],r=T[n+nx],t=T[n+nx+1];if(p===9||q===9||r===9||t===9)return (lire(i,j)*(1-a)+lire(i+1,j)*a)*(1-b)+(lire(i,j+1)*(1-a)+lire(i+1,j+1)*a)*b;return (p*(1-a)+q*a)*(1-b)+(r*(1-a)+t*a)*b}
  const enU=x=>clamp((x-X0)/pas,0,nx-1.001),enV=y=>clamp((y-Y0)/pas,0,ny-1.001),z=(x,y)=>{const u=enU(x),v=enV(y),i=floor(u),j=floor(v);return lu(i,j,u-i,v-j)}
  const s=(x,y,k=0)=>{const e=.009,q=z(x,y),a=(z(x+e,y)-z(x-e,y))/(2*e),b=(z(x,y+e)-z(x,y-e))/(2*e),L=sqrt(a*a+b*b+1);return [x+a/L*k,y+b/L*k,q-k/L,a/L,b/L,-1/L]};s.z=z
  s.dans=(x,y,k,o)=>{const e=.009,u=enU(x),v=enV(y),i=floor(u),j=floor(v),c=u-i,d=v-j,u1=enU(x+e),u2=enU(x-e),v1=enV(y+e),v2=enV(y-e),i1=floor(u1),i2=floor(u2),j1=floor(v1),j2=floor(v2)
   const q=lu(i,j,c,d),a=(lu(i1,j,u1-i1,d)-lu(i2,j,u2-i2,d))/(2*e),b=(lu(i,j1,c,v1-j1)-lu(i,j2,c,v2-j2))/(2*e),L=sqrt(a*a+b*b+1);o[0]=x+a/L*k;o[1]=y+b/L*k;o[2]=q-k/L;return o}
  return s
 }
 function moulerOreille(M,g,f,cote,fin){
  const o9=g.O,sH=o9.h,sL=o9.l,Y0=-.012,Z0=.022,z0=Z0-O[2],h0=PI/2+.05,s=sens(h0*cote,asin((Y0-O[1])/.27)),q=toucher(f,O,s),A=[O[0]+s[0]*(q-.006),O[1]+s[1]*(q-.006),O[2]+s[2]*(q-.006)]
  const pen=.2,D=[sin(o9.dec),0,cos(o9.dec)],Nn=[cos(o9.dec),0,-sin(o9.dec)],U=[-D[0]*sin(pen)*.6,cos(pen),D[2]*sin(pen)],V=[D[0]*cos(pen*.6),-sin(pen)*.25,D[2]]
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
  {const a=.03*sL,c=-.05*sH;return [(abs(A[0])+D[0]*a+U[0]*c+Nn[0]*.002)*cote,A[1]+U[1]*c-.02*a,A[2]+D[2]*a+U[2]*c]}
 }
 const ourlet9=r=>bosse(r-.93,.08)
 const boucles={non:'Aucune',anneau:'Un anneau',anneaux:'Deux anneaux',clou:'Clous d\u2019or',croc:'Un croc',perle:'Perles',os:'Un os'}
 const lin=c=>{const f=v=>(v/=255)<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);return [f(c>>16&255),f(c>>8&255),f(c&255)]}
 function tube(M,P,r,c,n=7,boucle=false){const o=M.n,K=P.length;let s=[0,1,0];for(let i=0;i<K;i++){const a=P[boucle?(i+K-1)%K:max(0,i-1)],b=P[boucle?(i+1)%K:min(K-1,i+1)],t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=hypot(...t)||1;for(let k=0;k<3;k++)t[k]/=L;let d=s[0]*t[0]+s[1]*t[1]+s[2]*t[2];if(abs(d)>.95){s=[1,0,0];d=t[0]}s=s.map((v,k)=>v-d*t[k]);const q=hypot(...s)||1;s=s.map(v=>v/q);const u=[t[1]*s[2]-t[2]*s[1],t[2]*s[0]-t[0]*s[2],t[0]*s[1]-t[1]*s[0]],R0=typeof r==='function'?r(i/(K-1)):r;for(let j=0;j<=n;j++){const h=tau*j/n,x=cos(h),y=sin(h),m=[0,1,2].map(k=>s[k]*x+u[k]*y);M.point([P[i][0]+m[0]*R0,P[i][1]+m[1]*R0,P[i][2]+m[2]*R0],m,[7,1,0,0],c)}}
  for(let i=0;i<(boucle?K:K-1);i++)for(let j=0;j<n;j++){const a=o+i*(n+1)+j,b=o+((i+1)%K)*(n+1)+j;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}}
 function boule(M,x,y,z,r,c,n=9,genre=7){const o=M.n,m=round(n*.6);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const v=PI*j/m,h=tau*i/n,p=[sin(v)*sin(h),cos(v),-sin(v)*cos(h)];M.point([x+p[0]*r,y+p[1]*r,z+p[2]*r],p,[genre,1,0,0],c)}M.trame(o,n,m)}
 function moulerBoucles(M,g,k,lobes){const or=lin(0xf0b93e),ivoire=lin(0xf0e4c4);for(const c of k==='anneau'||k==='croc'||k==='os'?[1]:[-1,1]){const [x,y,z]=lobes[c];
  if(k==='anneau'||k==='anneaux'){const r=k==='anneau'?.026:.019,P=[];for(let i=0;i<20;i++){const h=tau*i/20;P.push([x+c*.004+.006*c*sin(h),y-r*.92+r*cos(h),z+r*sin(h)])}tube(M,P,.0044,or,7,true)}
  if(k==='clou'){boule(M,x+c*.008,y,z,.0085,or);if(c>0)boule(M,x+c*.012,y+.022,z+.012,.0062,or)}
  if(k==='perle'){boule(M,x+c*.008,y,z,.0052,or,7);boule(M,x+c*.008,y-.018,z,.0118,lin(0xf4ece0),10)}
  if(k==='croc'){boule(M,x+c*.007,y,z,.0062,or,7);tube(M,[[x+c*.008,y-.004,z],[x+c*.01,y-.022,z-.001],[x+c*.009,y-.038,z-.006],[x+c*.004,y-.05,z-.014]],u=>.0082*(1-u)**.7+.0006,ivoire,7)}
  if(k==='os'){tube(M,[[x-c*.016,y-.002,z-.008],[x+c*.03,y-.006,z+.004]],.0052,ivoire,7);for(const q of [-.016,.03])for(const e of [-1,1])boule(M,x+c*q,y-.004+e*.0052,z-.004+(q>0?.008:-.004),.0072,ivoire,7)}}}
 function moulerBandeau(M,g,f,c){
  const [ox,oY]=g.oeil,o9=g.o,S=devant(f),W=o9.w+.026,H=o9.h+.022,B=o9.b+.024,cuir=lin(0x2c1d1a),bord=lin(0x4a3026),nu=22,rg=[0,.3,.6,.85,1,1.04],o=M.n,t0=M.I.length
  for(let j=0;j<rg.length;j++)for(let i=0;i<=nu;i++){const h=tau*i/nu,r=min(1,rg[j]),x=c*(ox+W*r*sin(h)*(1-.12*max(0,-cos(h)))),y=oY+(cos(h)>0?H:B)*r*cos(h),q=S(x,y),z=min(q[2],g.zo-.0105)-(.02*sqrt(max(0,1-r*r*.96))+.0055)*(rg[j]>1?.0:1);M.point([x,y,rg[j]>1?q[2]+.004:z],[0,0,-1],[6,1,0,0],j>2?bord:cuir)}
  M.trame(o,nu,rg.length-1,-c);M.lisser(o,t0)
  const A=S(c*ox,oY+.012),u=[A[0]-O[0],A[1]-O[1],A[2]-O[2]],La=hypot(...u);u.forEach((x,k)=>u[k]=x/La);const v=[u[2]*c,.46,-u[0]*c],d=v[0]*u[0]+v[1]*u[1]+v[2]*u[2];v.forEach((x,k)=>v[k]=x-d*u[k]);const lv=hypot(...v);v.forEach((x,k)=>v[k]=x/lv)
  const n=64,o2=M.n,t2=M.I.length;for(let i=0;i<=n;i++){const h=tau*i/n,s=[0,1,2].map(k=>u[k]*cos(h)+v[k]*sin(h)),q=toucher(f,O,s),p=[0,1,2].map(k=>O[k]+s[k]*q),m=pente(f,...p),t=[0,1,2].map(k=>-u[k]*sin(h)+v[k]*cos(h)),w9=[m[1]*t[2]-m[2]*t[1],m[2]*t[0]-m[0]*t[2],m[0]*t[1]-m[1]*t[0]];for(const [w,k] of [[-.0085,-.001],[-.0075,.0052],[.0075,.0052],[.0085,-.001]])M.point([0,1,2].map(j=>p[j]+m[j]*k+w9[j]*w),m,[6,1,0,0],cuir)}
  M.trame(o2,3,n,1);{let sum=0;const P=M.P,I=M.I;for(let k=t2;k<I.length;k+=3){const [x,y,z]=[I[k]*3,I[k+1]*3,I[k+2]*3],ux=P[y]-P[x],uy=P[y+1]-P[x+1],uz=P[y+2]-P[x+2],vx=P[z]-P[x],vy=P[z+1]-P[x+1],vz=P[z+2]-P[x+2],N=M.N;sum+=(uy*vz-uz*vy)*N[x]+(uz*vx-ux*vz)*N[x+1]+(ux*vy-uy*vx)*N[x+2]}if(sum<0)for(let k=t2;k<I.length;k+=3){const q=I[k+1];I[k+1]=I[k+2];I[k+2]=q}}
 }
 function* mouler(v,{fin=1,plaie=null}={}){
  const g=gabarit(v,plaie),f=champ(g),f0=champ({...g,zo:0}),M=new Moule();yield* moulerPeau(M,g,f,f0,fin);
  const lobes={};for(const c of [-1,1]){lobes[c]=moulerOreille(M,g,f,c,fin);yield}
  if(v.boucles&&v.boucles!=='non'&&boucles[v.boucles]){moulerBoucles(M,g,v.boucles,lobes);yield}if(v.bandeau){moulerBandeau(M,g,f0,v.bandeau);yield}
  return {M,g,f:f0,S:devant(f0)}
 }
 const toutDeSuite=(v,o)=>{const G=mouler(v,o);let r;do r=G.next();while(!r.done);return r.value}
 return {re,lacet,trouDe,devant,etat,boucles,yeux,oeilDe,formes,nez,oreilles,gabarit,champ,toucher,pente,sens,O,Moule,mouler,toutDeSuite,lie,creuse,oeuf,boudin,lisse,bosse,serre}
})()
//@@ mines.js
'use strict'
const mines=(()=>{
 const {exp,round,floor,asin}=Math,{lisse,bosse,lie,yeux,oeilDe}=tetes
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
  mono:{nom:'D\u2019un seul trait',p:[[-.001,-.008],[.086,.01],[.152,-.006]],e:[.0105,.016,.007],touffe:.5},
  rases:{nom:'Rasés',p:[[.048,.0],[.1,.012],[.15,-.002]],e:[.0,.0,.0]}}
 const bouches={
  simple:{nom:'Simple',w:.066,h:.0118,b:.0158,coin:.35,arc:.55,av:.0085},
  charnue:{nom:'Charnue',w:.06,h:.0175,b:.0225,coin:.25,arc:.8,av:.0135},
  fine:{nom:'Fine',w:.064,h:.0072,b:.0092,coin:.2,arc:.35,av:.006},
  large:{nom:'Large',w:.08,h:.0112,b:.0152,coin:.4,arc:.45,av:.008},
  coeur:{nom:'En c\u0153ur',w:.046,h:.0162,b:.019,coin:.35,arc:1.25,av:.0125},
  boudeuse:{nom:'Boudeuse',w:.055,h:.0108,b:.0195,coin:-.6,arc:.45,av:.0125},
  rieuse:{nom:'Rieuse',w:.07,h:.0105,b:.0142,coin:1,arc:.45,av:.008},
  travers:{nom:'De travers',w:.064,h:.0112,b:.015,coin:.45,arc:.45,av:.008,biais:.6}}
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
 const {re,lacet}=tetes,ep=.0075
 const cl=cos(lacet),sl=sin(lacet)
 const repere=(c,E)=>(a,b,d)=>[c*(E[0]+a*cl+d*sl),E[1]+b,E[2]+a*sl-d*cl]
 const profil=(s,p,k,c)=>{const q=s<p?(s-p)/(1+p):(s-p)/(1-p);return Math.pow(max(0,1-Math.pow(abs(q),k)),c)}
 function bords(o,e,cote,s,g=0,F=profil(s,o.ph,o.k,o.c),G=profil(s,o.pb,o.k,o.c)){
  let clos=cote>0?e.pd:e.pg;clos=clos<0?clos:clamp((o.tombe||0)+(1-(o.tombe||0))*clos);const b0=o.t*s*o.w
  const col=(e.sf+(o.colere||0)*(1-abs(min(0,e.sf)))),slant=col>0?col*.36*(.5-.5*s):-col*.3*(.5+.5*s);let H=o.h*F*(1-slant),B=o.b*G;if(clos<0){H*=1-.22*clos;B*=1-.1*clos}
  const bas=clamp((o.bas||0)*.35+e.pb*.55);B*=1-.62*bas
  let u=b0+H,l=b0-B;if(g>0){const q=ease(g*1.04),y=b0-.10*o.b*G-.004*F-.0045*s;u=mix(u,y+.0016,q);l=mix(l,y-.0016,q)}
  if(clos>0){const y=b0-o.b*G*.62+.004*(1-F);u=mix(u,y+.0004,clos);l=mix(l,y-.0004,clos*clos)}return [max(u,l+.0006),l]
 }
 const suitMachoire=(x,y,z,my)=>lisse(my+.004,my-.034,y)*lisse(.07,-.06,z)*(1-lisse(-.3,-.4,y))
 const alea=n=>{const x=sin(n*127.1+3.7)*43758.5453;return x-floor(x)}
 const pt=[0,0,0],pose=(x,y,z)=>{pt[0]=x;pt[1]=y;pt[2]=z;return pt}
 const table=(n,f)=>Float64Array.from({length:n},(_,i)=>f(i))
 class Argile{
  constructor(){this.n=0;this.neuf=true;this.I=[];this.cap=0;this.P=this.N=this.Q=this.K=new Float32Array(0)}
  place(k){if(this.n+k<=this.cap)return;const c=max(this.n+k,this.cap*2,512);for(const [a,w] of [['P',3],['N',3],['Q',4],['K',3]]){const b=new Float32Array(c*w);b.set(this[a]);this[a]=b}this.cap=c}
  nappe(nu,nv,fn,ton,sens=1,norme=null,tour=false){
   const w=nu+1,o=this.n,m=w*(nv+1),{P,N,Q,K}=(this.place(m),this);let nul=false
   for(let j=0,n=o*3;j<=nv;j++)for(let i=0;i<=nu;i++,n+=3){const p=fn(i,j);P[n]=p[0];P[n+1]=p[1];P[n+2]=p[2]}
   if(this.neuf||this.repeint)for(let j=0,n=o;j<=nv;j++)for(let i=0;i<=nu;i++,n++){const q=ton(i,j);Q[n*4]=q[0];Q[n*4+1]=q[1];Q[n*4+2]=q[2];Q[n*4+3]=q[3];K[n*3]=q[4]??1;K[n*3+1]=q[5]??1;K[n*3+2]=q[6]??1}
   if(norme)for(let j=0,n=o*3;j<=nv;j++)for(let i=0;i<=nu;i++,n+=3){const q=norme(i,j);N[n]=q[0];N[n+1]=q[1];N[n+2]=q[2]}
   else for(let j=0,n=o;j<=nv;j++)for(let i=0;i<=nu;i++,n++){
    const a=(i?n-1:tour?n+nu-1:n)*3,b=(i<nu?n+1:tour?n-nu+1:n)*3,c=(j?n-w:n)*3,d=(j<nv?n+w:n)*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[d]-P[c],vy=P[d+1]-P[c+1],vz=P[d+2]-P[c+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l2=x*x+y*y+z*z,L=(sqrt(l2)||1)*sens;if(l2<1e-24){nul=true;N[n*3]=N[n*3+1]=N[n*3+2]=0;continue}N[n*3]=x/L;N[n*3+1]=y/L;N[n*3+2]=z/L}
   if(nul)for(let j=0,n=o;j<=nv;j++)for(let i=0;i<=nu;i++,n++){if(N[n*3]||N[n*3+1]||N[n*3+2])continue;for(let c=0;c<4;c++){const q=c===0?j?n-w:-1:c===1?j<nv?n+w:-1:c===2?i?n-1:-1:i<nu?n+1:-1;if(q>=0&&(N[q*3]||N[q*3+1]||N[q*3+2])){N[n*3]=N[q*3];N[n*3+1]=N[q*3+1];N[n*3+2]=N[q*3+2];break}}}
   if(tour?.peau)for(let j=tour.de;j<=nv;j++){const k=ease(1.5*(j-tour.de+1)/max(1,tour.a-tour.de));for(let i=0;i<=nu;i++){const n=(o+j*w+i)*3,q=tour.peau(i,j);N[n]=mix(N[n],q[3],k);N[n+1]=mix(N[n+1],q[4],k);N[n+2]=mix(N[n+2],q[5],k)}}
   if(this.neuf)for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*w+i,b=a+1,c=a+w,d=c+1;sens>0?this.I.push(a,b,c,b,d,c):this.I.push(a,c,b,b,c,d)}
   this.n+=m
  }
 }
 const dents=[[-.0098,.0098,.0118,0],[.0098,.0098,.0118,0],[-.0282,.0085,.0104,0],[.0282,.0085,.0104,0],[-.0448,.0077,.0112,.35],[.0448,.0077,.0112,.35],[-.059,.0066,.0092,0],[.059,.0066,.0092,0]]
 const dessous=[[-.0072,.0072,.0088,0],[.0072,.0072,.0088,0],[-.0218,.0072,.0088,0],[.0218,.0072,.0088,0],[-.0364,.0072,.0094,.3],[.0364,.0072,.0094,.3],[-.05,.0064,.008,0],[.05,.0064,.008,0]]
 const sautees=[[0,0],[1,3],[0,3],[1,0],[0,4]]
 const meches9=new Set(['court','pics','boucle','carre','long','queue','tresses','chignon','cote','bol','ondule','anglaises','natte','queueHaute','vent','criniere','mouille','chignonBas','couettes','catogan','mulet','arriere'])
 class Masque{
  constructor(tete,v,{fin=1,enfle={},perdues=0,ebrechees=0,rougies=0}={}){
   this.f=tete.f;const g=tete.g,S=this.S=tete.S,o=this.o=oeilDe(v);Object.assign(this,{g,v,fin,enfle,perdues,ebrechees,rougies});this.A=new Argile();this.rg=fin>.7?[-1,0,.1,.24,.38,.47,.57,.72,.86,1,1.2]:[-1,0,.38,.62,1,1.2]
   const [ox,oY]=g.oeil,z0=g.zo,E=this.E=[ox-re*sl,oY,z0-.0085+re*cl];this.R=[repere(1,E),repere(-1,E)]
   this.so=sourcils[v.sourcil]||sourcils.naturels;this.bo=bouches[v.bouche]||bouches.simple
   this.sY=oY+.1+.016*(Number.isFinite(v.sourcilY)?clamp(v.sourcilY,-1,1):0)+max(0,o.h-.056)*.7;this.sT=1+.45*(Number.isFinite(v.sourcilT)?clamp(v.sourcilT,-1,1):0)
   this.my=min(-.14,g.np[0]-.076)-.004*(this.bo.h>.012);this.zl=S.z(0,this.my);this.trou=[0,this.my,.05,0,0,0,0]
   this.vus={};this.ouvert=[null,null];this.lashes={aucun:[.0042,0,0],courts:[.0082,.35,0],longs:[.0086,.7,1],ailes:[.0092,1.6,0]}[v.cils]||[.0082,.35,0]
  }
  reteint(){this.A.repeint=true}
  partie(k,L,faire){const A=this.A,d=this.vus[k];if(d&&!A.neuf&&!A.repeint){let i=0;while(i<L.length&&L[i]===d.L[i])i++;if(i===L.length){A.n=d.n;return}}faire();this.vus[k]={L,n:A.n}}
  poser(e){
   const {A,enfle}=this;A.n=0;this.e=e
   for(const c of [1,-1]){const G=enfle[c>0?'oeilD':'oeilG']||0;this.partie('globe'+c,[],()=>this.poserGlobe(c));this.partie('oeil'+c,[c>0?e.pd:e.pg,e.sf,e.pb,e.jo,G],()=>this.poserPaupieres(e,c,G))}
   this.partie('sourcils',[e.sa,e.sf,e.sh],()=>this.poserSourcils(e));this.partie('meches',[this.trempe||0],()=>this.poserMeches());this.poserBouche(e);if(A.repeint){A.repeint=false;this.repeinte=true}A.neuf=false;return this
  }
  poserGlobe(c){
   const {A,o,fin}=this,R=this.R[c>0?0:1],pres=fin>.7,nt=pres?22:10,na=pres?6:3,rg0=re-.0008,surO=(i,j)=>{const h=i*tau/nt,q=j/na,y=cos(h),a=min(.94,(o.w+.005)/re)*q*sin(h),b=min(.94,(y>0?o.h*1.2+.005:o.b*1.09+.003)/re)*q*y;return [a,b,sqrt(max(.02,1-a*a-b*b))]}
   A.nappe(nt,na,(i,j)=>{const [a,b,d]=surO(i,j);return R(a*rg0,b*rg0,d*rg0)},(i,j)=>{const [a,b]=surO(i,j);return [1,1,0,0,a,b,c]},-c,(i,j)=>{const [a,b,d]=surO(i,j);return [c*(a*cl+d*sl),b,a*sl-d*cl]})
  }
  rang(t,L=[]){const o=this.o;L[0]=t;L[1]=ep*(1.05+.3*bosse(t-.2,.18))-o.pli*.0062*bosse(t-.47,.065)+o.pli*.0052*bosse(t-.66,.13);L[2]=ep*(.85+.25*bosse(t-.15,.15))+(o.cerne||0)*.004*bosse(t-.5,.18);L[3]=bosse(t-.4,.25);L[4]=sin(PI*min(1,t*.93+.07))**.85;L[5]=.0024*bosse(t-.42,.3);L[6]=lisse(.42,.8,t);L[7]=lisse(.5,1,t);return L}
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
   const nr=rg.length-1,nl=nu*2,rim=this.bordPeau(c),jo=.0035*max(0,e.jo),gros=min(1,G*2)
   for(let i=0;i<=nl;i++){const k=m[i];bd[i]=v[i]>0?u[k]:v[i]<0?l[k]:(u[k]+l[k])/2}
   const sur=(i,L,leve,q)=>{const t=L[0],a=mix(ws[i],ra[i],t),b=mix(bd[i]+.0012*(1-t)*v[i],rb[i],t),r=re+leve+mix(L[2]+jo*L[3],L[1],H[i])+G*mix(.034,.052,H[i])*L[4],d=sqrt(max(1e-5,r*r-a*a-b*b))
    let x=c*(E0+a*cl+d*sl),y=E1+b,z=E2+a*sl-d*cl;z=lie(z,S.z(x,y)-.0006-L[5]-leve,.012);if(q){const k=mix(L[6],L[7],gros);x+=(q[0]-x)*k;y+=(q[1]-y)*k;z+=(q[2]-z)*k}return pose(x,y,z)}
   A.nappe(nl,nr,(i,j)=>{if(rg[j]>=1)return rim[i][2][j];if(rg[j]>=0)return sur(i,K.R[j],0,rim[i][2][j]);const k=m[i],a=o.w*s[k]*.94,b=mix((u[k]+l[k])/2,bd[i],.94),r=re-.0045,d=sqrt(max(1e-5,r*r-a*a-b*b));return pose(c*(E0+a*cl+d*sl),E1+b,E2+a*sl-d*cl)},
    (i,j)=>{const h=H[i],t=max(0,rg[j]),pd9=.29*(1-lisse(-.12,.62,t));if(rg[j]<0)return [.3,.14,.8,.2];const q=rim[i][2][j],k=q?lisse(.36,.72,t):0,U=rim[i][2][nr],u9=lisse(.06,.42,t);return [pd9,mix(mix(1,U[6],u9)*clamp(mix(1-.18*bosse(t-.1,.12)-(o.cerne||0)*.3*bosse(t-.7,.16),1-.36*o.pli*bosse(t-.47,.075)-.08*(1-t),h)),k?q[6]:1,k),mix(clamp(.55*bosse(t,.2)*(1-u9)+U[7]*u9+(o.cerne||0)*.5*(1-h)*bosse(t-.45,.3)),k?q[7]:0,k),mix(.5,k?q[8]:.5,k)]},-c,null,{peau:(i,j)=>rim[i][2][j],de:pres?nr-4:nr-2,a:nr-1})
   const pointes=this.lashes[2],noir=[6.27,1,0,0,.05,.03,.035],L9=[],lac=(i,k)=>{const p=k===0?sur(i,K.bas,.0002,null):sur(i,this.rang(k*K.cil[i]/(o.h+.027-u[i]*.5+.01),L9),.0021,null);p[1]+=k===0?-.0012:0;p[0]+=K.cx[i]*k;p[1]+=K.cy[i]*k;return p}
   A.nappe(nu,pres?3:1,(i,j)=>lac(i,pres?j/3:j),()=>noir,-c)
   if(pointes&&pres)for(const [q,L] of [[.3,.0085],[.42,.0115],[.54,.014],[.66,.0165],[.77,.0185],[.87,.0185]]){const i=round(q*nu),s9=s[i],m9=lac(i,1).slice(),g=lac(max(0,i-1),1).slice(),d=lac(min(nu,i+1),1).slice(),W=hypot(d[0]-g[0],d[1]-g[1],d[2]-g[2])||1,e9=[0,1,2].map(n=>(d[n]-g[n])/W*.0031),f=[c*(.2+.8*s9),1-.3*abs(s9),-.32],l9=L/hypot(...f)
    A.nappe(2,3,(x,y)=>{const k=y/3,w=(x-1)*(1-k)**.75,b=L*.42*k*k;return pose(m9[0]+e9[0]*w+f[0]*l9*k+c*b*.5,m9[1]+e9[1]*w+f[1]*l9*k+b*.7-.0012,m9[2]+e9[2]*w+f[2]*l9*k-(x===1?.0012*(1-k):0)-.0006)},()=>noir,-c)}
  }
  bordPeau(c){
   const L=this.rims??={};if(L[c])return L[c];const {o,E,g,f,rg}=this,n=this.fin>.7?32:16,R=this.R[c>0?0:1],calme={...zero}
   const C=Array.from({length:n+1},(_,i)=>{const h=tau*i/n,s=-cos(h),v=i%(n/2)?sin(h):0,x=g.oeil[0]+.0035+(o.w+.0225)*s,y=E[1]+o.t*s*o.w+(v>0?(o.h+.03):(o.b+.026))*v,[u,l]=bords(o,calme,c,s),a=o.w*s,b=v>0?u:v<0?l:(u+l)/2,p=R(a,b,sqrt(max(1e-5,re*re-a*a-b*b)));let k=1;if(s<.2)for(;k>.65;k-=.18)if(this.exact(mix(p[0]*c,x,k)*c,mix(p[1],y,k),0)[5]<-.55)break;return {x,y,X0:p[0]*c,Y0:p[1],k}})
   return L[c]=C.map(({x,y,X0,Y0,k},i)=>{const d=C[i?i-1:n-1].k,e=C[i<n?i+1:1].k,m=(d+2*k+e)/4,X1=mix(X0,x,m),Y1=mix(Y0,y,m)
    const Q=rg.map(t=>{if(t<.5)return null;const w=min(1,t),q=this.exact(mix(X0,X1,w)*c,mix(Y0,Y1,w),0),z=t>1?-.020:t>.95?-.001:mix(.0125,-.0004,t),e=tetes.etat(g,f,q);for(let n=0;n<3;n++)q[n]+=q[n+3]*z;return [...q,...e]}),X=X1-E[0],Y=Y1-E[1];let a=X/cl;for(let n=0;n<5;n++)a=(X-sqrt(max(0,(re+ep)**2-a*a-Y*Y))*sl)/cl;return [a,Y,Q]})
  }
  exact(x,y,k=.0006){const {S,f}=this;let z=S.z(x,y);for(let i=0;i<5;i++)z+=f(x,y,z);const n=tetes.pente(f,x,y,z);return [x+n[0]*k,y+n[1]*k,z+n[2]*k,n[0],n[1],n[2]]}
  poserMeches(){
   const {A,f,g,v,fin}=this,k9=this.trempe||0;if(fin<=.7||!meches9.has(v.coupe)||v.sourcilC!=null)return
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
    const C9=Array.from({length:nu+1},(_,i)=>{const u=(i/nu)**1.35;return [...axe(u),...sens(u),gros(u)*m9]})
    A.nappe(nu,nv,(i,j)=>{const q=C9[i],x=q[0],y=q[1],tx=q[2],ty=q[3],k=q[4],v=2*j/nv-1;return S.dans((x-ty*k*v)*c,y+tx*k*v,j===0||j===nv?-.0015:(.42*k+.0035)*(1-.45*v*v),pt)},
     (i,j)=>{const n=.8+.2*alea(floor(i/2)*2.3+j*4.1);return [4,j===0?.7:1,0,0,n,n,n]},-c)
    if(tf&&pres){const dr=so.dresse||0,N9=round(10+3*tf);for(let k=N9;k--;){const n=alea(k*7.3+1),u0=k/N9*.88,rg=k%3-1,[tx,ty]=sens(u0),[x0,y0]=axe(u0),g=gros(min(.8,u0+.08)),q=rg<0?-.05-.05*n:(.05+.1*n)*(rg>0?1.5:.7)+dr*(.2+.34*u0),dx=tx*cos(q)-ty*sin(q),dy=tx*sin(q)+ty*cos(q),L=(.046+.008*tf)*(.86+.28*n)*(1-.2*u0),w=g*(.46+.1*n),X0=x0-ty*g*.42*rg-dx*L*.24,Y0=y0+tx*g*.42*rg-dy*L*.24,ton=.8+.3*alea(k*3.1+2)
      A.nappe(5,4,(i,j)=>{const t=i/5,v=2*j/4-1,l=w*Math.pow(sin(PI*Math.pow(mix(.05,.985,t),.72)),.8),b=L*t*t*(dr*.14+(rg>0?-.05:rg<0?.06:0));return S.dans((X0+dx*L*t-dy*(l*v+b))*c,Y0+dy*L*t+dx*(l*v+b),(j===0||j===4?.0012:(.52*l+.0042)*(1-.4*v*v))+.0034*(1-t)+.0012*k/N9+.36*g,pt)},(i,j)=>{const e9=ton*(j===0||j===4?.7:1)*(.82+.3*i/5);return [4,1,0,0,e9,e9,e9]},-c)}}}
  }
  poserBouche(e){
   const {A,S,bo,my,zl,fin,enfle,perdues,ebrechees,rougies}=this,pres=fin>.7,nu=pres?22:10,W=bo.w*(1+.42*e.la)*(1+.0*e.av),J=max(e.m,.017*lisse(.06,.45,e.lg)),Lv=enfle.levre||0
   const co=bo.coin*.5+e.co,bi=(bo.biais||0)*.5+e.bi,etire=1-.32*e.la,courbe=s=>co*.021*(s*s-.3)+bi*.0105*s,Th=e.lh,Tb=e.lb
   const cote=enfle.levreCote||1
   const pr=pres?[[0,-.0022],[.2,.52],[.46,1],[.7,.82],[.8,.42],[1,.12],[1.02,-9]]:[[0,-.002],[.45,1],[.74,.5],[1,.1],[1.02,-9]]
   const C9=this.levres??=(()=>{const s=table(nu+1,i=>sin(PI*(i/nu-.5))),f=table(nu+1,i=>Math.pow(max(0,1-s[i]*s[i]),.56));return {s,f,h:table(nu+1,i=>Math.pow(f[i],.75)),b:table(nu+1,i=>Math.pow(f[i],.8)),a:table(nu+1,i=>1+bo.arc*(.24*bosse(abs(s[i])-.26,.17)-.26*bosse(s[i],.12))),m:table(nu+1,i=>Math.pow(max(0,1-s[i]*s[i]),.42)),L:new Float64Array((nu+1)*4)}})(),{s:s9,f:f9,L:L9}=C9
   const levre=k=>{
    for(let i=0;i<=nu;i++){const s=s9[i],gonfle=1+Lv*1.25*bosse(s-cote*.40,.58);L9[i*4]=k>0?bo.h*etire*gonfle*C9.h[i]*C9.a[i]:bo.b*etire*gonfle*C9.b[i];L9[i*4+1]=k>0?0:J*C9.m[i];L9[i*4+2]=my+courbe(s)+k*(k>0?Th:Tb)*f9[i];L9[i*4+3]=(bo.av*(1+.7*e.av)+Lv*.013*bosse(s-cote*.40,.55))*(.3+.7*f9[i])}
    A.nappe(nu,pr.length-1,(i,j)=>{const t=pr[j][0],h=pr[j][1],dd=L9[i*4+1];S.dans(W*s9[i],L9[i*4+2]+k*L9[i*4]*(1-min(1,t)),h===-9?0:h<0?h:h*L9[i*4+3],pt);pt[1]-=dd;pt[2]=pt[2]+(h===-9?.014:0)+.3*dd;return pt},
     (i,j)=>{const s=s9[i],t=pr[j][0],m=lisse(0,.3,t);return [5,(t>.98?.5:1)*(1-.45*lisse(.86,1,abs(s))),.3,.4,m,.4+.6*bosse(t-.45,.3),1-.96*lisse(.6,.74,t)-.1*(1-f9[i])]},k>0?1:-1)}
   this.partie('levreH',[e.la,e.co,e.bi,e.av,Th,Lv,cote],()=>levre(1));this.partie('levreB',[e.la,e.co,e.bi,e.av,Tb,J,Lv,cote],()=>levre(-1))
   this.trou=[0,my,W,Th+.3*bo.h*etire,Tb+J+.3*bo.b*etire,co,bi,Th+Tb+J>.003?1:0]
   this.partie('gorge',[e.la,e.co,e.bi,Th,Tb,J],()=>{
    const no=pres?18:8,ng=3,G9=Array.from({length:no+1},(_,i)=>{const h=i*tau/no,s=sin(h)*1.04,k=cos(h),y=my+courbe(clamp(s,-1,1))+(k>0?k*(Th+.012):k*(Tb+J+.013));return [s,y,S.z(W*s*.96,y),1-.62*lisse(.1,-.45,k),k<0?.3*J*-k:0]}),yc=my-J*.45
    A.nappe(no,ng,(i,j)=>{const g=G9[i],q=j===0?1:j===1?.96:j===2?.7:.0;return pose(W*g[0]*q,yc+(g[1]-yc)*q,g[2]+(j===0?.002:j===1?.022:j===2?.055:.066)*g[3]+g[4])},(i,j)=>{const bas=lisse(.15,-.5,cos(i*tau/no)),d=[.5,.34,.12,.06][j]*(1-.62*bas);return [2+.1*j,(.6-.15*j)*(1-.7*bas),0,0,d*.62,d*.13,d*.14]},1)})
   this.partie('langue',[e.lg,e.bi,J,Tb,e.la,e.co,e.av],()=>{
    const lg=clamp(e.lg),nl=pres?12:6,nt=pres?6:3,hb=bo.b*etire,av=bo.av*(1+.7*e.av),yl=my+courbe(0)-Tb-J,xl=bi*.012*lg,bord=(k,h,d)=>[yl-k*hb,S.z(0,yl-k*hb+J)+.3*J-h*av-d]
    const c9=bord(.54,1,.0022),L=[[my-.036-J*.95,zl+.060],[yl+.0040,zl+.034],bord(0,.12,-.004),bord(.20,.60,.0016),c9,[yl-.95*hb,c9[1]-.0030],[yl-hb-.026,c9[1]-.0022]];L[2][0]=yl+.0024
    const fin9=lg>.01?mix(1.75,6,Math.pow(lg,.72)):1.35,en=(s9,k)=>{const q=min(5,floor(s9)),f=s9-q,g=n=>L[clamp(q+n,0,6)][k];return .5*(2*g(0)+(g(1)-g(-1))*f+(2*g(-1)-5*g(0)+4*g(1)-g(2))*f*f+(3*g(0)-g(-1)-3*g(1)+g(2))*f*f*f)}
    A.nappe(nt,nl,(i,j)=>{const t=1-Math.pow(1-j/nl,1.7),u=2*i/nt-1,a9=fin9*t,Y=en(a9,0),Z=en(a9,1),dy=en(min(6,a9+.08),0)-en(max(0,a9-.08),0),dz=en(min(6,a9+.08),1)-en(max(0,a9-.08),1),n=hypot(dy,dz)||1,q9=max(0,(t-.62)/.38),bout=sqrt(max(0,1-q9*q9)),w=.0275*(1-.10*t)*mix(.10,1,bout),e9=(.0085*(1-u*u)*(1-.25*t)-.0022*bosse(u,.18))*bout+.0006;return pose(xl*t*t+w*u,Y-dz/n*e9,Z+dy/n*e9)},(i,j)=>[2.3,1,0,0,.62,.17,.19],1)})
   const b9=i=>i===0||i===3
   const rangee=(L,sup)=>L.forEach(([x,w,h,pointu],k)=>{const rg9=sautees.findIndex(([r,n])=>r===(sup?0:1)&&n===k),saute=rg9>=0&&rg9<perdues,casse=rg9>=perdues&&rg9<perdues+ebrechees?rg9%2?-1:1:0,y0=sup?my+h+.0006:my-h-.0008-J,z0=zl+.0135+x*x*2.1+(sup?0:.0022+.3*J),al=alea(k*3.7+(sup?1:9));A.nappe(3,3,(i,j)=>{const u=i===0?-1:i===1?-.62:i===2?.62:1,v=j===0?-1:j===1?-.55:j===2?.6:1,b=(i===0||i===3||j===0||j===3)?1:0;if(saute)return pose(x,y0+(sup?h:-h),z0+.012);const wx=w*(1-(pointu||0)*.7*max(0,sup?-v:v))*(b&&(j===0||j===3)?.86:1)*.96,mord=sup?j<2:j>1,dy=casse&&mord?(sup?1:-1)*h*(1.02*clamp(.42+.62*u*casse)+.1*(i===1)):0;return pose(x+wx*u,y0+h*v*(1-.1*abs(u))+dy,z0-.0034*(1-.3*u*u)*(1-.2*v*v)+(b?.0055:0))},(i,j)=>{const col=clamp(((sup?j:3-j)/3)*1.25-.15)*rougies*(.45+.75*al)+(b9(i)?.35*rougies:0),q=clamp(col);return [3,(i===0||i===3)?.62:1,0,0,mix(.93,.50,q),mix(.88,.045,q),mix(.74,.04,q)]},-1)})
   this.partie('dentsH',[perdues,ebrechees],()=>rangee(dents,true));this.partie('dentsB',[perdues,ebrechees,J],()=>rangee(dessous,false))
  }
 }
 const humeur=k=>({...zero,...humeurs[k]}),vers=(e,but,k)=>{let d=0;for(const q in zero){const x=but[q]-e[q];d=max(d,abs(x));e[q]+=x*k}return d}
 return {sourcils,bouches,humeurs,zero,re,ep,lacet,repere,profil,bords,suitMachoire,Masque,humeur,vers,alea}
})()
//@@ teint.js
'use strict'
const teint=(()=>{
 const {round,floor,acos,exp}=Math,etendue=2.18
 const peauDe=(k,ton=0)=>{const L=traits.peau,q=clamp(Number.isFinite(k)?k:4,0,L.length-1),i=min(L.length-2,floor(q)),c=mixColor(L[i],L[i+1],q-i);return ton?mixColor(c,ton>0?0xe8a23c:0xe05a78,abs(ton)*.2):c}
 const clair=c=>{const o=new T.Color(c);return .2126*o.r+.7152*o.g+.0722*o.b}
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
 const mouvement=`uniform vec4 uVie; // mâchoire, joues, hauteur de la bouche
  vec3 bouge(vec3 p){float k=(1.-smoothstep(uVie.z-.034,uVie.z+.004,p.y))*(1.-smoothstep(-.06,.07,p.z))*smoothstep(-.4,-.3,p.y)*uVie.x;p.y-=k;p.z+=.3*k;
   vec2 j=vec2(abs(p.x)-.128,p.y+.08);float q=exp(-dot(j,j)/.0032)*step(p.z,0.)*uVie.y;return p+q*vec3(sign(p.x)*.005,.011,-.005);}`
 const vide=()=>{const t=new T.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;return t}
 let blanc=null
 const page=()=>blanc??=vide()
 function matiere(){
  const u={uPeau:{value:new T.Color(0xf0bd8c)},uSang:{value:new T.Color(0xe0604a)},uLevre:{value:new T.Vector4(.7,.3,.25,.6)},uPoil:{value:new T.Color(0x4a2c18)},uIris:{value:[new T.Color(0x8a5420),new T.Color(0x8a5420)]},
   uRegard:{value:new T.Vector4(0,0,.5,.42)},uPupille:{value:new T.Vector4(0,0,0,0)},uOuvre:{value:[V(.06,-.05,0),V(.06,-.05,0)]},uTrou:{value:new T.Vector4(0,-.14,.05,0)},uTrou2:{value:new T.Vector4()},uVie:{value:new T.Vector4(0,0,-.14,0)},
   uFard:{value:blanc??=vide()},uRelief:{value:blanc},uGrain:{value:new T.Vector4(.006,0,0,1)},...ecorche.uniformes(blanc)}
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
    // De très près, un point de la toile couvre plusieurs points de l'écran : on lit entre eux par une courbe, et plus en marches d'escalier.
    vec4 doux9(sampler2D T9,vec2 q){vec2 n=vec2(textureSize(T9,0)),dx=dFdx(q),dy=dFdy(q),w=(abs(dx)+abs(dy))*n;if(max(w.x,w.y)>.62)return textureGrad(T9,q,dx,dy);vec2 p=q*n-.5,i=floor(p),f=p-i,g=1.-f,a=g*g*g/6.,b=(4.-6.*f*f+3.*f*f*f)/6.,d=f*f*f/6.,c=1.-a-b-d,g0=a+b,g1=c+d,h0=(i-.5+b/g0)/n,h1=(i+1.5+d/g1)/n;
     return (textureLod(T9,h0,0.)*g0.x+textureLod(T9,vec2(h1.x,h0.y),0.)*g1.x)*g0.y+(textureLod(T9,vec2(h0.x,h1.y),0.)*g0.x+textureLod(T9,h1,0.)*g1.x)*g1.y;}
    float relief(vec2 q){vec3 t=doux9(uRelief,q).rgb;return (t.r-t.g)*uGrain.x;}
    ${ecorche.fragment}
    // La forme de la pupille : 1 ronde, 2 fendue, 3 étoile, 4 losange, 5 croix, 6 anneau, 7 c\u0153ur.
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
     vec4 q=doux9(uFard,vToile);if(genre>4.5)q*=1.-.45*vFard.x;c=pow(max(pow(c,vec3(.4545))*(1.-q.a)+q.rgb,0.),vec3(2.2));mouille=max(texture2D(uRelief,vToile).b*(genre>4.5?.6:1.),uGrain.y*(.35+.65*vChair.z)*.5);
     // La peau tendue sur une enflure rougit et luit ; son pied fait une ombre.
     c=mix(c,c*vec3(1.02,.74,.72),min(1.,vGonfle.y)*.55*uCoup.y);{float p9=min(1.,vGonfle.x)*smoothstep(.06,-.10,vTete.z);c*=1.-.24*p9*vec3(.70,1.,1.);creux*=1.-.28*p9;}if(genre<.5)brille.x+=.007*min(1.,vGonfle.y);else brille.xz*=1.-.55*min(1.,vGonfle.y); // une paupière gonflée, un bleu : le reflet s'y étale et s'éteint
     if(uCoup.x>.5)c=meurtrir(c,lieuCoup(vToile),mouille,vernis,mat9);
     brille.x+=mouille*.11;brille.z+=mouille*.34;brille.w+=mouille*70.;brille.xz*=1.-.8*mat9;frange*=1.-.6*mat9;brille=mix(brille,vec4(.012,30.,.46,190.),vernis);frange*=1.-.7*vernis;diffuseColor.rgb=c;
    }else if(genre<1.5){
     // L'\u0153il. vFard : place sur le globe et côté.
     int k=vFard.z>0.?0:1;float ir=uRegard.z;vec2 g=vec2(uRegard.x*(k==0?1.:-1.)-.05-uPupille.w,uRegard.y),p=vFard.xy-g;float d=length(p),h=atan(p.y,p.x);vec3 I=k==0?uIris[0]:uIris[1];float mort=k==0?uPupille.y:uPupille.z;
     vec3 o=mix(vec3(.93,.9,.86),vec3(.62,.55,.56),smoothstep(.35,.8,length(vFard.xy)));float mal=k==0?uMal.x:uMal.y,v=max(uGrain.z,mal);
     if(v>.01){float n=sin(h*9.+sin(d*31.)*1.3)*sin(h*17.+d*23.);o=mix(o,vec3(.78,.16,.13),v*smoothstep(.62,.95,n)*smoothstep(ir*1.02,ir*1.9,d));o=mix(o,vec3(.92,.5,.44),v*.42);
      // Un vaisseau a cédé : une tache rouge vif gagne le blanc de l'\u0153il, du côté de la tempe.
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
const toile=(()=>{
 const {acos,floor,round}=Math,{lisse,O}=tetes,K={}
 const css=(c,a=1)=>'rgba('+(c>>16&255)+','+(c>>8&255)+','+(c&255)+','+a+')',melange=(a,b,k)=>{const q=n=>round(mix(a>>n&255,b>>n&255,k));return q(16)<<16|q(8)<<8|q(0)}
 const de=graine=>{let s=(abs(round(graine))+3)*48271%2147483647||7;return (x=0,y=1)=>x+(y-x)*((s=s*16807%2147483647)/2147483647)}
 const tenir=x=>{x.onUpdate=()=>{x.envoyee=x.version};return x},retenir=x=>{if(x)x.version=x.envoyee||0}
 class Toile{
  constructor(n){
   this.n=n;const C=(k)=>{const c=document.createElement('canvas');c.width=c.height=k;return c};this.cf=C(n);this.cr=C(n/2);this.f=this.cf.getContext('2d');this.r=this.cr.getContext('2d')
   if(typeof T==='object'&&T.CanvasTexture){const X=c=>{const x=new T.CanvasTexture(c);x.premultiplyAlpha=true;x.anisotropy=4;return tenir(x)};this.tf=X(this.cf);this.tr=X(this.cr)}
  }
  ouvrir(S,R){retenir(this.tf);retenir(this.tr);this.S=S;Object.assign(this,R);const {f,r,n}=this;f.setTransform(1,0,0,1,0,0);f.globalCompositeOperation='source-over';f.clearRect(0,0,n,n);r.setTransform(1,0,0,1,0,0);r.globalCompositeOperation='source-over';r.fillStyle='#000';r.fillRect(0,0,n/2,n/2);r.globalCompositeOperation='lighter';f.lineJoin=f.lineCap='round';this.vide=true;return this}
  fermer(){if(this.tf){this.tf.needsUpdate=true;this.tr.needsUpdate=true}return this}
  sens(a,b,c){const L=hypot(a,b,c)||1,t=acos(clamp(-c/L,-1,1)),r=hypot(a,b)||1e-6,k=.5*t/teint.etendue/r;return [this.n*(.5+a*k),this.n*(.5-b*k)]}
  px(x,y){const q=this.S(x,y);return this.sens(q[0]-O[0],q[1]-O[1],q[2]-O[2])}
  tour(h,e){return this.sens(cos(e)*sin(h),sin(e),-cos(e)*cos(h))}
  get metre(){return this.n*.5/teint.etendue/.262}
  courbe(P,n=9){const L=[],k=P.length;for(let i=0;i<k-1;i++){const A=P[max(0,i-1)],B=P[i],C=P[i+1],D=P[min(k-1,i+2)];for(let j=i?1:0;j<=n;j++){const t=j/n,q=d=>.5*(2*B[d]+(C[d]-A[d])*t+(2*A[d]-5*B[d]+4*C[d]-D[d])*t*t+(3*B[d]-A[d]-3*C[d]+D[d])*t*t*t);L.push([q(0),q(1)])}}return L}
  contour(P,l){const L=P.map(q=>this.px(q[0],q[1])),n=L.length,m=this.metre,G=[],D=[];for(let i=0;i<n;i++){const a=L[max(0,i-1)],b=L[min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],q=hypot(dx,dy)||1,w=(typeof l==='function'?l(i/(n-1)):l)*m;G.push([L[i][0]-dy/q*w,L[i][1]+dx/q*w]);D.push([L[i][0]+dy/q*w,L[i][1]-dx/q*w])}return G.concat(D.reverse())}
  poly(g,L,k=1){g.beginPath();L.forEach((q,i)=>i?g.lineTo(q[0]*k,q[1]*k):g.moveTo(q[0]*k,q[1]*k));g.closePath();g.fill()}
  ruban(P,l,c,a=1){this.f.fillStyle=css(c,a);this.poly(this.f,this.contour(P,l))}
  relief(P,l,haut,creux=0,mouille=0,couches=3){const g=this.r;for(let i=0;i<couches;i++){const k=1-i/couches;g.fillStyle='rgb('+round(255*haut/couches)+','+round(255*creux/couches)+','+round(255*mouille/couches)+')';this.poly(g,this.contour(P,typeof l==='function'?u=>l(u)*k:l*k),.5)}}
  aplat(P,c,a=1){this.f.fillStyle=css(c,a);this.poly(this.f,P.map(q=>this.px(q[0],q[1])))}
  tache(x,y,rx,ry,tons,rz=0){const f=this.f,[X,Y]=this.px(x,y),m=this.metre;f.save();f.translate(X,Y);f.rotate(-rz);f.scale(rx*m,ry*m);const g=f.createRadialGradient(0,0,0,0,0,1);for(const [p,c,a] of tons)g.addColorStop(p,css(c,a));f.fillStyle=g;f.fillRect(-1,-1,2,2);f.restore()}
  bosse(x,y,rx,ry,haut,creux=0,mouille=0,rz=0){const f=this.r,[X,Y]=this.px(x,y),m=this.metre*.5;f.save();f.translate(X*.5,Y*.5);f.rotate(-rz);f.scale(rx*m,ry*m);const g=f.createRadialGradient(0,0,0,0,0,1),q=k=>'rgb('+round(255*haut*k)+','+round(255*creux*k)+','+round(255*mouille*k)+')';g.addColorStop(0,q(1));g.addColorStop(.45,q(.72));g.addColorStop(.8,q(.16));g.addColorStop(1,q(0));f.fillStyle=g;f.fillRect(-1,-1,2,2);f.restore()}
  point(x,y,r,c,a=1){const f=this.f,[X,Y]=this.px(x,y);f.fillStyle=css(c,a);f.beginPath();f.arc(X,Y,r*this.metre,0,tau);f.fill()}
 }
 K.reperes=g=>({ex:g.oeil[0],ey:g.oeil[1],ew:g.o.w,eh:g.o.h,eb:g.o.b,ny:g.np[0],nz:g.np[1],my:min(-.14,g.np[0]-.076),sy:g.oeil[1]+.1})
 K.taches={non:'Aucune',legeres:'Quelques-unes',rousseur:'De rousseur',constellation:'Partout'}
 const semer=(t,n,x0,x1,y0,y1,r0,r1,c,a,g)=>{const r=de(g);for(let i=0;i<n;i++){const x=r(x0,x1),y=r(y0,y1),q=r();if(abs(x)<.02&&y<t.ny+.02&&y>t.ny-.03)continue;t.tache(x,y,mix(r0,r1,q*q),mix(r0,r1,q*q)*r(.75,1.1),[[0,c,a*r(.6,1)],[.55,c,a*.7],[1,c,0]],r(0,3))}}
 K.peindreTaches=(t,k,peau)=>{const c=melange(peau,0x7a3212,teint.clair(peau)>.12?.62:.8);if(k==='legeres'){semer(t,26,-.165,.165,t.ey-.105,t.ey-.055,.0035,.0062,c,.6,11);return}if(k==='rousseur'||k==='constellation'){semer(t,64,-.19,.19,t.ey-.115,t.ey-.04,.0032,.0072,c,.72,5);semer(t,16,-.05,.05,t.ny-.02,t.ny+.05,.003,.0055,c,.6,17)}if(k==='constellation'){semer(t,60,-.2,.2,-.21,.17,.003,.0068,c,.62,29)}}
 K.grains={non:'Aucun',joue:'Sur la joue',levre:'Près de la lèvre',oeil:'Sous l\u2019\u0153il',menton:'Au menton',trois:'Trois grains'}
 const grain=(t,x,y,r=.0062)=>{t.tache(x,y,r*1.5,r*1.5,[[0,0x24120e,.95],[.5,0x2e1812,.9],[.8,0x4a2a1c,.35],[1,0x4a2a1c,0]]);t.bosse(x,y,r*1.5,r*1.5,.5)}
 K.peindreGrain=(t,k,c)=>{const G={joue:[[.132,t.ey-.125]],levre:[[.062,t.my+.03]],oeil:[[t.ex+.012,t.ey-t.eb-.028]],menton:[[.034,t.my-.052]],trois:[[.15,t.ey-.09],[.122,t.ey-.128],[.166,t.ey-.135]]}[k];for(const [x,y] of G||[])grain(t,x*c,y,k==='trois'?.005:.0065)}
 K.rides={non:'Aucune',legeres:'Légères',marquees:'Marquées',burinees:'Burinées'}
 K.peindreRides=(t,k,peau)=>{const n={legeres:1,marquees:2,burinees:3}[k]||0;if(!n)return;const c=melange(peau,0x5a2418,.55),a=.2+.13*n,ride=(P,l,f=1)=>{const L=t.courbe(P),w=u=>l*sin(PI*clamp(u,.04,.96));t.ruban(L,u=>w(u)*.8,c,a*f);t.relief(L,u=>w(u)*1.5,0,.34*n/3*f+.08);const M=L.map(([x,y])=>[x,y-l*1.7]);t.relief(M,u=>w(u)*1.4,.2*n/3*f)}
  for(const c9 of [-1,1]){const m=P=>P.map(([x,y])=>[x*c9,y]);ride(m([[.052,t.ny-.01],[.082,t.ny-.05],[.09,t.my-.004]]),.0034)
   const E=t.ex+t.ew;for(let i=0;i<n;i++)ride(m([[E+.022,t.ey+.012-.016*i],[E+.05,t.ey+.022-.03*i]]),.0026,.9);ride(m([[t.ex-.03,t.ey-t.eb-.024],[t.ex+.008,t.ey-t.eb-.032],[t.ex+.042,t.ey-t.eb-.022]]),.0026,.8);if(n>2)ride(m([[.108,t.ny-.06],[.128,t.my-.01],[.12,t.my-.05]]),.003,.7);if(n>1)ride(m([[.012,t.sy-.012],[.016,t.sy+.022]]),.0028,.9)}
  for(let i=0;i<n;i++)ride([[-.09+.008*i,t.sy+.045+.026*i],[-.03,t.sy+.052+.026*i],[.03,t.sy+.05+.026*i],[.09-.008*i,t.sy+.044+.026*i]],.003,.9)}
 K.fards={non:'Aucun',khol:'Khôl',ombre:'Ombre à paupières',charbon:'Charbon',trait:'Trait d\u2019aile',joues:'Joues poudrées',larme:'Larme peinte',mouches:'Paillettes'}
 K.peindreFard=(t,k,col)=>{for(const c of [-1,1]){const x=t.ex*c,y=t.ey,w=t.ew,h=t.eh,b=t.eb
  const anneau=(l,co,a,ep)=>{const P=[];for(let i=0;i<=26;i++){const q=tau*i/26;P.push([x+(w+l)*sin(q),y+(q<PI/2||q>PI*1.5?(h+l):(b+l))*cos(q)])}t.ruban(P,ep,co,a)}
  if(k==='khol'){anneau(.002,col,.92,.0075);t.aplat(t.courbe([[x+c*w*.8,y-.004],[x+c*(w+.034),y+.008],[x+c*(w+.004),y+.024]],5),col,.9)}
  if(k==='ombre'){t.tache(x+c*.006,y+h*.55,w+.034,h*.95,[[0,col,.8],[.62,col,.7],[1,col,0]])}
  if(k==='charbon'){t.tache(x,y,w+.05,h+.045,[[0,col,.95],[.6,col,.88],[.78,col,.45],[1,col,0]]);for(const q of [-.022,.006,.03])t.ruban(t.courbe([[x+c*q,y-b*.8],[x+c*(q+.002),y-b-.03],[x+c*q*1.1,y-b-.052-.02*abs(q)*30]]),u=>.0042*(1-u*.8),col,.6)}
  if(k==='trait')t.aplat(t.courbe([[x-c*w*.2,y+h+.001],[x+c*w*.7,y+h*.72],[x+c*(w+.052),y+h*.62],[x+c*(w+.012),y+h*.2],[x+c*w*.86,y+h*.5],[x+c*w*.3,y+h*.92]],6),col,.95)
  if(k==='joues')t.tache(.142*c,y-.088,.062,.046,[[0,col,.62],[.5,col,.45],[1,col,0]],-.3*c)
  if(k==='mouches'){const r=de(3);for(let i=0;i<15;i++){const q=r(-.5,1.9),l=r(.012,.04),X=x+c*(w+l)*sin(q),Y=y-(b+l)*cos(q)*.95;t.point(X,Y,r(.002,.0046),i%3?col:melange(col,0xffffff,.6),.95);t.bosse(X,Y,.004,.004,.3,0,.9)}}}
  if(k==='larme'){const x=t.ex,y=t.ey-t.eb-.022,P=[[x,y],[x+.009,y-.022],[x+.0085,y-.034],[x,y-.041],[x-.0085,y-.034],[x-.009,y-.022]];t.aplat(t.courbe([...P,P[0]],5),col,.95);t.point(x-.003,y-.031,.0024,0xffffff,.8)}}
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
 Toile.prototype.brosse=function(P,l,c,a=.94){
  const L=this.courbe(P,P.length>3?6:10),n=L.length,r=de(round(P[0][0]*9e3+P[0][1]*7e3)+77),B=Array.from({length:n},()=>r(.88,1.1)),w=u=>(typeof l==='function'?l(u):l)*B[min(n-1,round(u*(n-1)))]*(typeof l==='function'?1:.62+.38*sin(PI*clamp(u*1.1+.02,.0,1))**.35);this.ruban(L,w,c,a);this.relief(L,u=>w(u)*.96,.16,0,.12,2)
  const f=this.f;f.save();f.globalCompositeOperation='destination-out';const m=this.metre;for(let i=0;i<5;i++){const d=r(-.8,.8),s=r(.35,.8),Q=[];for(let k=floor(n*s);k<n;k++){const q=L[k],o=L[max(0,k-1)],dx=q[0]-o[0],dy=q[1]-o[1],h=hypot(dx,dy)||1,e=w(k/(n-1))*d;Q.push([q[0]-dy/h*e,q[1]+dx/h*e])}if(Q.length>1){f.fillStyle='rgba(0,0,0,'+r(.35,.75)+')';this.poly(f,this.contour(Q,u=>.0011*(.3+u)))}}f.restore()}
 K.peindrePeinture=(t,k,col,cote=1)=>{const o=K.peintures[k];o?.d?.(t,col,melange(col,0x120a0c,.62),cote,melange(col,0xfff2d8,.62))}
 K.Toile=Toile;K.tenir=tenir;K.retenir=retenir;K.css=css;K.melange=melange;K.de=de;return K
})()
//@@ ecorche.js
'use strict'
const ecorche=(()=>{
 const {floor,round}=Math,E={etendue:1.5,NB:12},{de,melange:me}=toile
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
 E.preparer=function*(){travail??=moudre();while(!grain){travail.next();yield}}
 E.tuile=()=>{travail??=moudre();while(!grain)travail.next();return grain}
 E.uniformes=vide=>({uPlaies:{value:vide},uHemato:{value:vide},uTuile:{value:vide},uCoup:{value:new T.Vector4(0,1,0,1)},uMal:{value:new T.Vector4()},uSouffle:{value:0},uBleu:{value:Array.from({length:5},()=>new T.Color())},uChair:{value:Array.from({length:4},()=>new T.Color())},uSangs:{value:Array.from({length:4},()=>new T.Color())},uBosse:{value:Array.from({length:E.NB*3},()=>new T.Vector4())}})
 E.teindre=(u,peau,sang)=>{
  const k=ease((teint.clair(peau)-.05)/.3),d=(clair9,fonce,a,b)=>me(peau,me(fonce,clair9,k),mix(b,a,k)),L=[d(sang?0xd63a44:0x9a6aa0,sang?0x98262c:0x6a3c68,.8,.52),d(0x6e2c88,0x55225f,.88,.76),d(0x2b0f3e,0x15071c,.92,.9),d(0xa3983a,0x8a6428,.74,.40),d(0x6a4a2c,0xb6926a,.86,.62)]
  L.forEach((c,i)=>u.uBleu.value[i].set(c));[sang?d(0xdc3c36,0xb83a34,.78,.7):d(0xb48a90,0x9a6a6a,.6,.5),d(0xf7a694,0xc9806e,.62,.5),sang?0xa3141a:d(0xa87a80,0x7a4a4c,.7,.6),sang?0x250307:d(0x6a464c,0x3a1e22,.8,.7)].forEach((c,i)=>u.uChair.value[i].set(c))
  const S=u.uSangs.value;S[0].setRGB(.40,.012,.014);S[1].setRGB(.112,.0018,.0045);S[2].setRGB(.150,.028,.018);S[3].setRGB(.040,.0065,.0055)
 }
 E.souffle=`uniform vec4 uMal,uTrou;uniform float uSouffle;
  float suivre(vec3 p,float g){if(p.y>uTrou.y+.002)return 0.;float s=clamp((p.x-uTrou.x)/uTrou.z,-1.,1.),b=pow(1.-s*s,.42);return g>4.5?b:g>2.5?min(1.,b*b*1.15):min(1.,(uTrou.y+.002-p.y)*60.)*b*.8;}`
 E.enflure=`uniform vec4 uBosse[36];
  varying vec2 vGonfle; // le pli au pied d'une bosse, puis la bosse elle-même
  vec3 enfler(vec3 p,float poids,inout vec3 n){ // poids : le bord d'une paupière et le fond de la bouche restent contre l'\u0153il et les dents
  vec3 o=vec3(0.),N=n;
   for(int i=0;i<12;i++){vec4 A=uBosse[i*3];if(abs(A.w)>1e-5){vec4 B=uBosse[i*3+1];vec3 D=uBosse[i*3+2].xyz,q=(p-A.xyz)*B.xyz;float k=1.-dot(q,q);if(k>0.){float f=poids*A.w*pow(k,B.w);vec3 g=-2.*B.w*poids*A.w*pow(k,B.w-1.)*q*B.xyz;o+=D*f;N-=g*dot(D,N)/max(.35,1.+dot(g,D));vGonfle+=abs(A.w)*vec2(6.75*k*(1.-k)*(1.-k),pow(k,1.4))*26.;}}}
   n=normalize(N);return o;}`
 E.sommet=E.souffle+E.enflure
 E.pousse=(B,x,y,z)=>{let a=0,b=0,c=0;for(const q of B){const X=(x-q.c[0])/q.r[0],Y=(y-q.c[1])/q.r[1],Z=(z-q.c[2])/q.r[2],k=1-X*X-Y*Y-Z*Z;if(k>0){const f=q.h*k**q.e;a+=q.d[0]*f;b+=q.d[1]*f;c+=q.d[2]*f}}return [a,b,c]}
 E.gonfler=(u,B,force)=>{const U=u.uBosse.value;for(let i=0;i<E.NB;i++){const q=B[i],A=U[i*3];if(!q){A.w=0;continue}A.set(q.c[0],q.c[1],q.c[2],q.h*force(q));U[i*3+1].set(1/q.r[0],1/q.r[1],1/q.r[2],q.e);U[i*3+2].set(q.d[0],q.d[1],q.d[2],0)}}
 E.fragment=`varying vec2 vGonfle;uniform sampler2D uPlaies,uHemato,uTuile;uniform vec4 uCoup,uMal;uniform vec3 uBleu[5],uChair[4],uSangs[4];
  vec2 lieuCoup(vec2 q){return (q-.5)*${(teint.etendue/1.5).toFixed(5)}+.5;}
  // L'épaisseur d'une couche au bord tremblé : s le masque, f le grain, b où elle commence.
  float couche(float s,float f,float b,float r){return max(s+f*r*min(1.,s*7.)-b,0.)/(1.-b);}
  // La sueur perle au front, aux tempes et sous le nez : quelques grosses gouttes, jamais une peau grêlée.
  float sueur9(vec2 w,float a){vec2 q=w-.5;float ou=smoothstep(.10,.24,q.y)*(1.-smoothstep(.30,.40,length(q)))+.55*exp(-dot(q-vec2(0.,-.115),q-vec2(0.,-.115))/.0016)+.4*smoothstep(.20,.27,abs(q.x))*(1.-smoothstep(.30,.36,abs(q.x)))*step(-.12,q.y);float k=uCoup.z*min(1.,ou);return smoothstep(1.10-.42*k,1.36-.42*k,a+.28*k);}
  // Aucune image ne se lit sous une condition qui change d'un pixel à l'autre : sur certaines cartes, le bord scintillerait.
  float hautCoup(vec2 w){vec4 p=doux9(uPlaies,w),g=texture2D(uTuile,w*17.3);float c=texture2D(uTuile,w*15.).g;float f=g.r-.5,e=p.b+f*.13*min(1.,p.b*7.);
   float h=.0030*smoothstep(.20,.46,e)-.0078*smoothstep(.47,.80,e),s=couche(p.r,f,.13,.15),d=couche(p.g,f,.15,.26);h+=.0052*s/(s+.22);
   d*=1.-min(1.,s*7.);h+=.0024*d/(d+.30)*mix(1.,.45+.55*smoothstep(.02,.20,c),smoothstep(.24,.60,d))+.0006*f*min(1.,d*8.);
   h+=smoothstep(.04,.2,p.b)*(1.-smoothstep(.3,.42,p.b))*.0010*(g.b-.5);
   if(uCoup.z>.01){float a=texture2D(uTuile,w*5.2).a;h+=.0030*sueur9(w,a)*(1.-min(1.,s*6.));}
   return h*uCoup.w;}
  // c la peau, w le lieu ; mouille : ce qui brille ; mat : ce qui ne brille plus.
  vec3 meurtrir(vec3 c,vec2 w,inout float mouille,inout float vernis,inout float mat){
   vec4 P=doux9(uPlaies,w),H=doux9(uHemato,w),A=texture2D(uTuile,w*4.7),B=texture2D(uTuile,w*17.3);float m=A.r-.5,f=B.r-.5,ec=texture2D(uTuile,w*15.).g,lar=max(fwidth(P.r)*1.2,.035);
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
 E.normale=`if(uCoup.x>.5&&(genre<.5||genre>4.5&&genre<5.5)){vec2 w=lieuCoup(vToile),a=dFdx(w),b=dFdy(w);float h0=hautCoup(w),hx=hautCoup(w+a)-h0,hy=hautCoup(w+b)-h0;
     if(abs(hx)+abs(hy)>1e-7){vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition),A=cross(Y,normal),B=cross(normal,X);float D=dot(X,A);normal=normalize(abs(D)*normal-sign(D)*(hx*A+hy*B)*1.5);}}`
 const domes=new Map(),dome=e=>{let L=domes.get(e);if(!L){L=new Float32Array(257);for(let i=0;i<256;i++)L[i]=255*(1-(i+.5)/256)**e;domes.set(e,L)}return L}
 function tamponner(D,N,c,X,Y,rx,ry,cs,sn,f,L,laver){
  if(rx<1){f*=rx;rx=1}if(ry<1){f*=ry;ry=1}
  const ex=hypot(rx*cs,ry*sn),ey=hypot(rx*sn,ry*cs),x0=max(0,Math.ceil(X-ex-.5)),x1=min(N-1,floor(X+ex-.5)),y0=max(0,Math.ceil(Y-ey-.5)),y1=min(N-1,floor(Y+ey-.5)),a=cs/rx,b=-sn/rx,p=sn/ry,q=cs/ry,l=laver?f/255:0
  for(let y=y0;y<=y1;y++){const dx=x0+.5-X,dy=y+.5-Y;let u=dx*a+dy*b,v=dx*p+dy*q,k=(y*N+x0)*4+c;for(let x=x0;x<=x1;x++,k+=4,u+=a,v+=p){const d=u*u+v*v;if(d<1){const s=L[d*256|0],g=D[k];if(laver)D[k]=g*(1-l*s)+.5;else if(s>g)D[k]=g+(s-g)*f+.5}}}
 }
 const couches={frais:[0,0],sec:[0,1],plaie:[0,2],jeune:[1,0],vieux:[1,1],terre:[1,2]}
 const large=()=>[1e9,1e9,-1e9,-1e9],unir=(A,B)=>A?B?[min(A[0],B[0]),min(A[1],B[1]),max(A[2],B[2]),max(A[3],B[3])]:A:B
 let bande9=null;const seau9=(l,h)=>{const k=l*h*4;if(!bande9||bande9.image.data.length<k){const D=new Uint8Array(max(k,1<<18));bande9=new T.DataTexture(D,1,1);bande9.mots=new Uint32Array(D.buffer)}bande9.image.width=l;bande9.image.height=h;return bande9}
 class Masques{
  constructor(n){this.n=n;this.bord=large();this.du=this.envoi=null;this.peint=false;this.k=0;const jeu=()=>({D:[n,n/2].map(k=>new Uint8Array(k*k*4)),bord:null});this.jeux=[jeu(),jeu()];this.P=this.jeux[0].D
   this.X=typeof T==='object'&&T.DataTexture?this.jeux[1].D.map((D,i)=>{const x=new T.DataTexture(D,n>>i,n>>i);x.flipY=true;x.magFilter=T.LinearFilter;x.minFilter=T.LinearMipmapLinearFilter;x.generateMipmaps=true;x.anisotropy=4;return toile.tenir(x)}):[]}
  cadre(d,i){const N=this.n>>i,h=i?.5:1,x0=max(0,floor(d[0]*h)-2),y0=max(0,floor(d[1]*h)-2);return [N,x0,y0,min(N,Math.ceil(d[2]*h)+2)-x0,min(N,Math.ceil(d[3]*h)+2)-y0]}
  ouvrir(S,R,B){this.X.forEach(toile.retenir);const j=this.jeux[this.k];this.P=j.D;if(j.bord)for(let i=0;i<2;i++){const [N,x0,y0,w,l]=this.cadre(j.bord,i);if(w>0)for(let y=y0;y<y0+l;y++)j.D[i].fill(0,(y*N+x0)*4,(y*N+x0+w)*4)}
   j.bord=null;this.bord=large();this.peint=true;this.S=S;this.B=B||[];Object.assign(this,R);return this}
  fermer(){const j=this.jeux[this.k],o=this.jeux[1-this.k];this.peint=false;j.bord=this.bord[2]>this.bord[0]?this.bord:null;this.du=unir(unir(this.du,this.envoi&&this.zone),unir(o.bord,j.bord));this.envoi=null;this.k=1-this.k;this.fini=j.D;this.X.forEach((x,i)=>x.image.data=j.D[i]);if(!this.partiel())this.tout();return this}
  partiel(){return typeof R.copyTextureToTexture==='function'&&this.X.length>0&&this.X.every(x=>x.envoyee>0)}
  tout(){this.du=this.envoi=null;for(const x of this.X)x.needsUpdate=true}
  toucher(x0,y0,x1,y1){const b=this.bord;if(x0<b[0])b[0]=x0;if(y0<b[1])b[1]=y0;if(x1>b[2])b[2]=x1;if(y1>b[3])b[3]=y1}
  envoyer(){
   if(!this.envoi){if(!this.du)return false;if(!this.partiel()){this.tout();return false}const d=this.zone=this.du;this.du=null;this.envoi=[];for(let i=0;i<2;i++){const [N,x0,y0,w,l]=this.cadre(d,i);if(w>0&&l>0)this.envoi.push({i,N,x0,y0,w,l,de:0,D:this.fini[i]})}}
   const q=this.envoi[0];if(q){const n=min(q.l-q.de,max(16,floor(65536/q.w))),m=seau9(q.w,n),B=m.mots,S=q.D.mots??=new Uint32Array(q.D.buffer),x=this.X[q.i];for(let y=0,t=0;y<n;y++){let o=(q.y0+q.de+y)*q.N+q.x0;for(let k=q.w;k--;)B[t++]=S[o++]}
    q.de+=n;const fini=q.de>=q.l;x.generateMipmaps=fini;try{R.copyTextureToTexture(V(q.x0,q.N-q.y0-q.de,0),m,x)}finally{x.generateMipmaps=true}if(fini)this.envoi.shift()}
   if(!this.envoi.length)this.envoi=null;return !!(this.envoi||this.du)}
  px(x,y){const q=this.S(x,y),O=tetes.O,a=q[0]-O[0],b=q[1]-O[1],c=q[2]-O[2],L=hypot(a,b,c)||1,r=hypot(a,b)||1e-6,k=.5*Math.acos(clamp(-c/L,-1,1))/E.etendue/r;return [this.n*(.5+a*k),this.n*(.5-b*k)]}
  get metre(){return this.n*.5/E.etendue/.262}
  gonflee(x,y){const q=this.S(x,y),o=E.pousse(this.B,q[0],q[1],q[2]);return [q[0]+o[0],q[1]+o[1],q[2]+o[2],q[3],q[4],q[5]]}
  tampon(k,x,y,r,f,{e=1,ax=1,rz=0}={}){const [i,c]=couches[k],[X,Y]=this.px(x,y);this.pose(i,c,X,Y,r*this.metre,f,e,ax,rz)}
  pose(i,c,X,Y,r,f,e,ax=1,rz=0){const h=i?.5:1,k=r*max(1,ax)*(rz?1.42:1)+1;this.toucher(X-k,Y-k,X+k,Y+k);tamponner(this.P[i],this.n>>i,c,X*h,Y*h,r*ax*h,r*h,rz?cos(rz):1,rz?sin(rz):0,clamp(f),dome(e),false)}
  trait(k,P,r,f=1,e=1){const [i,c]=couches[k],L=P.map(q=>this.px(q[0],q[1])),m=this.metre,R9=typeof r==='function'?r:()=>r,F9=typeof f==='function'?f:()=>f;let tot=0;const D=[0];for(let n=1;n<L.length;n++)D.push(tot+=hypot(L[n][0]-L[n-1][0],L[n][1]-L[n-1][1]));if(!tot){this.pose(i,c,L[0][0],L[0][1],R9(0)*m,F9(0),e);return}
   for(let d=0,n=1;d<=tot;){while(n<L.length-1&&D[n]<d)n++;const q=clamp((d-D[n-1])/(D[n]-D[n-1]||1)),u=d/tot,w=max(.6,R9(u)*m);this.pose(i,c,mix(L[n-1][0],L[n][0],q),mix(L[n-1][1],L[n][1],q),w,F9(u),e);d+=max(.8,w*.28)}}
  laver(k,P,r,f=.6){const [i,c]=couches[k],h=i?.5:1,m=this.metre,E9=dome(1.4),L=P.map(q=>this.px(q[0],q[1])),R0=max(1.2,r*m*h);for(let n=1;n<L.length;n++){const [X,Y]=L[n-1],[U,W]=L[n],N=max(1,round(hypot(U-X,W-Y)*h/R0*1.6));for(let q=0;q<N;q++)tamponner(this.P[i],this.n>>i,c,mix(X,U,q/N)*h,mix(Y,W,q/N)*h,R0*1.6,R0*1.6,1,0,f*.4,E9,true)}}
  degager(P){const Q=P.map(q=>this.px(q[0],q[1]));for(let i=0;i<2;i++){const N=this.n>>i,h=i?.5:1,L=Q.map(([X,Y])=>[X*h,Y*h]),de9=max(0,floor(min(...L.map(q=>q[1])))),a=min(N-1,Math.ceil(max(...L.map(q=>q[1]))))
   for(let y=de9;y<=a;y++){const c=y+.5,X=[];for(let n=0;n<L.length;n++){const p=L[n],q=L[(n+1)%L.length];if(p[1]<=c!==q[1]<=c)X.push(p[0]+(c-p[1])/(q[1]-p[1])*(q[0]-p[0]))}X.sort((p,q)=>p-q);for(let n=0;n+1<X.length;n+=2){const u=max(0,Math.ceil(X[n]-.5)),v=min(N-1,floor(X[n+1]-.5));if(v>=u)this.P[i].fill(0,(y*N+u)*4,(y*N+v+1)*4)}}}}
  courbe(P,n=7){return toile.Toile.prototype.courbe(P,n)}
 }
 E.Masques=Masques;E.couches=couches;return E
})()
//@@ cicatrices.js
'use strict'
const cicatrices=(()=>{
 const {floor,round,exp}=Math,C={max:7,alias:{fer:'mailles'}},{melange:me,de}=toile
 const tons=(peau,k)=>{const cl9=teint.clair(peau)>.14,vieux=me(peau,cl9?0xfff6f0:0xf0bfa2,cl9?.78:.55),rose=me(peau,cl9?0xf27c78:0xd06a5e,.88),vif=cl9?0xa81c22:0x8e1a1e;return {coeur:k<.4?me(vif,rose,k/.4):me(rose,vieux,(k-.4)/.6),bord:me(peau,k<.4?0x7a1418:0x7a2c24,mix(.85,.5,k)),halo:me(peau,cl9?0xe0503c:0xa8382c,.7),h:mix(.6,.1,min(1,k*1.2)),k}}
 const balafre=(t,P,l,w,{plis=1,g=5,bouts=1,griffe=0}={})=>{
  const L=t.courbe(P),n=L.length,r=de(g),j=Array.from({length:n},()=>r(.8,1.22)),e=u=>l*(griffe?ease(u*9+.12)*(1.12-1.02*u):bouts?.3+.7*sin(PI*clamp(u,.03,.97))**.6:1)*j[min(n-1,round(u*(n-1)))]
  t.ruban(L,u=>e(u)*3.4,w.halo,w.h*.38);t.ruban(L,u=>e(u)*2.3,w.halo,w.h*.6);t.ruban(L,u=>e(u)*1.62,w.bord,.72);t.ruban(L,e,w.coeur,1)
  if(w.k<.35){t.ruban(L,u=>e(u)*.5,0x3c0608,1-w.k*2);t.relief(L,u=>e(u)*2.4,.42);t.relief(L,u=>e(u)*.95,0,.75,.55*(1-w.k*2.5))}
  else{t.relief(L,u=>e(u)*2.1,0,.18);t.relief(L,u=>e(u)*1.25,.62);t.ruban(L.map(([x,y])=>[x+l*.16,y+l*.2]),u=>e(u)*.3,0xffffff,.22)}
  if(plis)for(let i=2;i<n-2;i+=2){const [x,y]=L[i],[a,b]=L[i-1],[c,d]=L[i+1],q=hypot(c-a,d-b)||1,nx=-(d-b)/q,ny=(c-a)/q,s=e(i/(n-1))*r(1.5,2.7);t.ruban([[x-nx*s,y-ny*s],[x+nx*s*r(.6,1),y+ny*s*r(.6,1)]],u=>l*.17*sin(PI*clamp(u,.1,.9)),w.bord,.5)}
  return L}
 const coudre=(t,L,pas,l,fil=0x241614)=>{let d=0;const r=de(3);for(let i=1;i<L.length-1;i++){d+=hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(d<pas)continue;d=0;const [x,y]=L[i],[a,b]=L[i-1],[c,e]=L[i+1],q=hypot(c-a,e-b)||1,s=r(-.18,.18),nx=-(e-b)/q+s*(c-a)/q,ny=(c-a)/q+s*(e-b)/q,P=[[x-nx*l,y-ny*l],[x,y],[x+nx*l,y+ny*l]];t.ruban(P,.0021,fil,1);t.relief(P,.0036,.85);for(const [X,Y] of [P[0],P[2]]){t.point(X,Y,.0031,me(fil,0x7a2018,.35),1);t.bosse(X,Y,.0045,.0045,0,.5)}}}
 const plaque=(t,x,y,rx,ry,q,w,peau,g)=>{const r=de(g),B=[],n=11,D9=Array.from({length:n},()=>r(.86,1.1)),o=(u,v)=>[x+u*rx*cos(q)-v*ry*sin(q),y+u*rx*sin(q)+v*ry*cos(q)],sur=a=>{const k=((a/tau*n)%n+n)%n,i=floor(k),f=ease(k-i);return mix(D9[i],D9[(i+1)%n],f)*(1+.07*sin(3*a+g)+.03*sin(17*a+g)+.018*sin(31*a+2*g))},lie9=(u,v)=>{const l=hypot(u,v);return l/sur(atan2(u,v))}
  for(let i=0;i<=72;i++){const a=tau*i/72,k=sur(a);B.push(o(k*sin(a),k*cos(a)))}
  const l9=rx/.066,cl9=teint.clair(peau)>.14,chair=me(w.coeur,peau,.3+.25*w.k),pale=me(chair,cl9?0xffe4d6:0xf0b8a0,.42),fonce=me(chair,cl9?0xb0483c:0x6a2018,.5);t.tache(x,y,rx*1.5,ry*1.4,[[0,w.halo,.42+.3*w.h],[.62,w.halo,.34+.3*w.h],[1,w.halo,0]],q);for(const [k,a9] of [[1.09,.3],[1.03,.45],[.96,.72],[.88,.8]])t.aplat(B.map(([X,Y],i)=>[x+(X-x)*k*(1+.02*sin(i*2.6)),y+(Y-y)*k*(1+.02*cos(i*3.1))]),chair,a9)
  for(let i=0;i<9;i++){const a=r(0,tau),u=r(.1,.62),[X,Y]=o(u*sin(a),u*cos(a)),l=r(.24,.5);t.tache(X,Y,rx*l*1.5,ry*l*.55,[[0,i%2?pale:fonce,.5],[.5,i%2?pale:fonce,.3],[1,i%2?pale:fonce,0]],q+r(-.7,.7))}
  const pli=(P,l,f9=1)=>{const L=t.courbe(P.map(([u,v])=>o(u,v)),6),e=u=>l*l9*sin(PI*clamp(u,.05,.96))**.7;t.ruban(L,u=>e(u)*1.1,fonce,.34*f9);t.relief(L,u=>e(u)*1.7,0,.3*f9);const H=L.map(([X,Y])=>[X+l*l9*1.25,Y+l*l9*.4]);t.ruban(H,u=>e(u)*.8,pale,.42*f9);t.relief(H,u=>e(u)*1.8,.34*f9)}
  for(let i=0;i<7;i++){const u=mix(-.74,.74,i/6)+r(-.07,.07),h=.86*sqrt(max(.1,1-u*u)),P=[];for(let j=0;j<=4;j++)P.push([u+.1*sin(j*1.7+i*2.3)+r(-.04,.04),mix(h,-h,j/4)*r(.86,1)]);pli(P,.0046*r(.8,1.25))}
  for(let i=0;i<6;i++){const v=r(-.6,.62),u=r(-.55,.3),q9=r(-.3,.3);pli([[u,v],[u+.2,v+q9*.4+.05],[u+.42,v+q9]],.0034,.8)}
  t.bosse(x,y,rx*1.05,ry*1.05,.12,0,.36,q)
  for(let i=0;i<5;i++){const d=floor(r(0,B.length-16)),N=B.slice(d,d+floor(r(8,15)));t.ruban(N,u=>.0034*l9*sin(PI*clamp(u,.04,.96)),w.bord,.4);t.relief(N,u=>.0066*l9*sin(PI*clamp(u,.04,.96)),.42)}}
 C.plaque=plaque
 const encre=(peau,c)=>me(c,peau,.2)
 const m=c=>P=>P.map(([x,y])=>[x*c,y])
 C.liste={
  oeil:{nom:'Sur l\u2019\u0153il',d(t,c,w){const x=t.ex*c;balafre(t,[[x-c*.022,t.sy+.085],[x-c*.012,t.sy+.03],[x-c*.004,t.ey+t.eh+.004]],.0072,w,{g:4});balafre(t,[[x+c*.004,t.ey-t.eb-.002],[x+c*.012,t.ey-t.eb-.045],[x+c*.03,t.ey-t.eb-.088]],.0072,w,{g:9})}},
  estafilade:{nom:'Estafilade',d(t,c,w){balafre(t,m(c)([[.216,t.ey-.03],[.17,t.ey-.068],[.12,t.ey-.105],[.074,t.my+.004]]),.0075,w,{g:6})}},
  croix:{nom:'Croix à la joue',d(t,c,w){balafre(t,m(c)([[.186,t.ey-.052],[.152,t.ey-.092],[.118,t.ey-.136]]),.0068,w,{g:7});balafre(t,m(c)([[.12,t.ey-.056],[.15,t.ey-.092],[.184,t.ey-.132]]),.0068,w,{g:11})}},
  griffes:{nom:'Griffes',d(t,c,w){for(let i=0;i<4;i++)balafre(t,m(c)([[.22-.004*i,t.ey+.0-.034*i],[.17-.004*i,t.ey-.042-.034*i],[.112+.003*i,t.ey-.07-.031*i],[.074+.012*i,t.ey-.072-.03*i]]),.0062-.0006*abs(i-1.5),w,{g:20+i,plis:0})}},
  patte:{nom:'Patte d\u2019ours',deux:1,d(t,c,w){for(let i=0;i<4;i++){const o=-.075+.05*i,P=[[o+.07,t.sy+.1-.012*abs(i-1)],[o+.035,t.sy+.015],[o+.012,t.ey-.03],[o-.012,t.ey-.1],[o-.05,t.ey-.185]].map(([x,y])=>[x*c,y]);balafre(t,P,.0078-.001*abs(i-1.5),w,{g:31+i,plis:0})}}},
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
  ancre:{nom:'L\u2019ancre',tatou:1,d(t,c,w,peau,en){const e=encre(peau,en),x=.156*c,y=t.ey-.088;t.ruban([[x,y+.022],[x,y-.03]],.0032,e,.96);t.ruban([[x-.0135,y+.012],[x+.0135,y+.012]],.003,e,.96);t.ruban(Array.from({length:17},(_,i)=>[x+.0062*sin(tau*i/16),y+.03+.0062*cos(tau*i/16)]),.0024,e,.96);t.ruban(Array.from({length:13},(_,i)=>{const q=mix(-1.25,1.25,i/12);return [x+.026*sin(q),y-.004-.026*cos(q)]}),.0032,e,.96);for(const s of [-1,1])t.aplat([[x+s*.033,y-.006],[x+s*.0175,y-.008],[x+s*.0265,y-.021]],e,.96)}},
  aveugle:{nom:'\u0152il blanc',oeil:1,d(t,c,w){C.liste.oeil.d(t,c,w)}},
  bandeau:{nom:'Bandeau sur l\u2019\u0153il',oeil:1,sec:1,d(){}}}
 C.noms=Object.keys(C.liste)
 C.propre=L=>{const vu=new Set(),out=[];for(const o of Array.isArray(L)?L:[]){const id=Array.isArray(o)?C.alias[o[0]]||o[0]:'';if(!C.liste[id]||vu.has(id)||out.length>=C.max)continue;vu.add(id);out.push([id,[1,-1,0].includes(o[1])?o[1]:1,clamp(Number.isFinite(o[2])?o[2]:.6)])}return out}
 C.peindre=(t,L,peau,en=0x1c2c3c)=>{for(const q of [1,0])for(const [k,cote,age] of L){const o=C.liste[k];if(!o||+!!o.tatou!==q)continue;for(const c of o.deux?[cote||1]:cote?[cote]:[1,-1])o.d(t,c,tons(peau,age),peau,en)}}
 C.oeilMort=(L,c)=>L.some(([k,s])=>k==='aveugle'&&(s===c||!s)),C.bandeau=(L)=>{const o=L.find(([k])=>k==='bandeau');return o?o[1]||1:0}
 C.tons=tons;C.balafre=balafre;C.coudre=coudre
 return C
})()
const cicatricesCorps=(()=>{
 const {floor,round}=Math,C={max:6,alias:{fouet:'clan'}},{melange:me,de}=toile
 const R0=-.045,R1=.706,RW=[.198,.257,.288,.312,.337,.34,.349,.354,.368,.374,.369,.363,.331,.302,.308,.204],larg9=(W,u)=>{const q=clamp(u)*(W.length-1),i=min(W.length-2,floor(q));return mix(W[i],W[i+1],q-i)}
 const patron={a:R0,b:R1,W:RW,bas:-.1,cote:.84,cle:''},mesures=new WeakMap()
 C.mesurer=g=>{let m=mesures.get(g);if(m)return m;const P=g?.attributes?.position?.array,n=RW.length-1;if(!P||P.length<90)return patron;let a=1e9,b=-1e9;for(let i=1;i<P.length;i+=3){a=min(a,P[i]);b=max(b,P[i])}const W=new Array(n+1).fill(0);for(let i=0;i<P.length;i+=3){const j=round((P[i+1]-a)/(b-a)*n);W[j]=max(W[j],abs(P[i]))}
  for(let j=1;j<n;j++)if(W[j]<.75*min(W[j-1],W[j+1]))W[j]=(W[j-1]+W[j+1])/2;const cote=1.05*max(b-a,2*max(...W));m={a,b,W,cote,bas:(a+b-cote)/2,cle:[a,b,max(...W)].map(v=>v.toFixed(2)).join()};mesures.set(g,m);return m}
 class ToileCorps extends toile.Toile{
  constructor(n=512){super(8);this.h=n;for(const [c,k] of [[this.cf,1],[this.cr,.5]]){c.width=2*n*k;c.height=n*k}this.dos=0}
  ouvrirCorps(){const {f,r,h}=this;f.globalCompositeOperation='source-over';f.clearRect(0,0,2*h,h);r.globalCompositeOperation='source-over';r.fillStyle='#000';r.fillRect(0,0,h,h/2);r.globalCompositeOperation='lighter';f.lineJoin=f.lineCap='round';return this}
  lieu(x,y){const q=this.corps||patron,u=(y-R0)/(R1-R0);return [x*larg9(q.W,u)/larg9(RW,u),q.a+(q.b-q.a)*u]}
  centrer(A){const q=this.corps||patron;this.ancre=A;this.ech=(q.b-q.a)/(R1-R0);if(A){const u=(A[1]-R0)/(R1-R0);this.ech=sqrt(this.ech*larg9(q.W,u)/larg9(RW,u));this.la=this.lieu(...A)}return this}
  px(x,y){const q=this.corps||patron,k=this.h/q.cote,A=this.ancre,[X,Y]=A?[this.la[0]+(x-A[0])*this.ech,this.la[1]+(y-A[1])*this.ech]:this.lieu(x,y);return [(clamp(X,-q.cote/2,q.cote/2)+q.cote/2)*k+this.dos*this.h,(q.bas+q.cote-Y)*k]}
  get metre(){return this.h/(this.corps||patron).cote*(this.ech??1)}
 }
 const {balafre,coudre,plaque}=cicatrices,m=c=>P=>P.map(([x,y])=>[x*c,y]),encre=(p,c)=>me(c,p,.2)
 C.liste={
  taillade:{ou:[-.02,.33],nom:'Grande taillade',deux:1,d(t,c,w){balafre(t,m(c)([[-.24,.52],[-.1,.42],[.06,.3],[.2,.14]]),.0125,w,{g:5})}},
  coeur:{ou:[.14,.43],nom:'Croix au c\u0153ur',d(t,c,w){balafre(t,m(c)([[.19,.5],[.14,.43],[.08,.36]]),.0105,w,{g:7});balafre(t,m(c)([[.08,.5],[.14,.43],[.2,.37]]),.0105,w,{g:8})}},
  griffes:{ou:[.19,.28],nom:'Coups de griffes',d(t,c,w){for(let i=0;i<4;i++)balafre(t,m(c)([[.29-.01*i,.36-.052*i],[.2-.01*i,.3-.052*i],[.09,.25-.05*i]]),.0095,w,{g:20+i,plis:0})}},
  flanc:{ou:[.235,.235],nom:'Flanc recousu',d(t,c,w){const L=balafre(t,m(c)([[.27,.33],[.22,.24],[.2,.13]]),.0095,w,{g:9,plis:0});coudre(t,L,.032,.025)}},
  ventre:{ou:[0,.15],nom:'Ventre recousu',deux:1,d(t,c,w){const L=balafre(t,m(c)([[-.16,.16],[-.05,.135],[.07,.14],[.17,.17]]),.01,w,{g:10,plis:0});coudre(t,L,.034,.026)}},
  fleches:{ou:[.127,.353],nom:'Pointes de flèche',d(t,c,w){for(const [x,y] of [[.12,.46],[.19,.33],[.07,.27]]){t.tache(x*c,y,.034,.034,[[0,w.halo,.5],[1,w.halo,0]]);for(let i=0;i<7;i++){const q=tau*i/7,l=.017+.008*(i%2);t.ruban([[x*c,y],[x*c+l*sin(q),y+l*cos(q)]],u=>.0046*(1-u),w.coeur,1)}t.tache(x*c,y,.011,.011,[[0,w.bord,1],[.6,w.coeur,1],[1,w.coeur,0]]);t.bosse(x*c,y,.02,.02,.5);t.bosse(x*c,y,.01,.01,0,1)}}},
  brulure:{ou:[.215,.485],nom:'Épaule brûlée',d(t,c,w,peau){plaque(t,.215*c,.485,.115,.1,.3*c,w,peau,43)}},
  clan:{ou:[0,.41],nom:'Rune de clan',tatou:1,dos:1,deux:1,d(t,c,w,peau,en){const e=encre(peau,en),x=0,y=.41,A=.128,rond=(r9,a,b)=>Array.from({length:15},(_,i)=>{const q=mix(a,b,i/14);return [x+r9*sin(q),y+r9*cos(q)]});for(let k=0;k<4;k++){const q=k*PI/2;t.ruban(rond(A,q+.2,q+PI/2-.2),u=>.0092*(.55+.45*sin(PI*u)),e,.96);t.ruban(rond(A-.021,q+.13,q+PI/2-.13),.0036,e,.96);const p=(r,o)=>[x+r*sin(q+o),y+r*cos(q+o)];t.aplat([p(A-.03,0),p(A,-.1),p(A+.034,0),p(A,.1)],e,.96)}const tr=(P,ep)=>t.ruban(P.map(([u,v])=>[x+u,y+v]),u=>ep*(.6+.4*sin(PI*u)),e,.96);tr([[-.078,-.036],[-.035,.03],[-.004,-.016],[.03,.058],[.08,-.036]],.0098);tr([[.004,-.036],[.03,.012],[.052,-.036]],.0062);tr(t.courbe([[-.066,-.06],[-.036,-.05],[-.008,-.064],[.02,-.052],[.046,-.064],[.066,-.056]],4),.0062);t.point(x-.036,y+.062,.0135,e,.96)}},
  traitre:{ou:[.115,.38],nom:'Coup dans le dos',dos:1,d(t,c,w){const L=balafre(t,m(c)([[.11,.44],[.12,.38],[.115,.32]]),.0115,w,{g:12});coudre(t,L,.026,.028)}},
  patte:{ou:[.215,.455],nom:'Patte d\u2019ours',d(t,c,w){[[1.06,.200,.098,.0118],[.58,.222,.088,.0138],[.10,.192,.100,.0112]].forEach(([a,r0,r1,l],i)=>balafre(t,m(c)([0,.33,.67,1].map(u=>{const q=a+.3-.6*u,r9=mix(r0,r1,u);return [.13+r9*cos(q),.37+r9*sin(q)]})),l,w,{g:50+i,plis:0,griffe:1}))}},
  soleil:{ou:[0,.42],nom:'Le soleil',tatou:1,deux:1,d(t,c,w,peau,en){const e=encre(peau,en),x=0,y=.42;const P=[];for(let i=0;i<=30;i++){const q=tau*i/30;P.push([x+.056*sin(q),y+.056*cos(q)])}t.ruban(P,.0052,e,.96);for(let i=0;i<16;i++){const q=tau*i/16,l=i%2?.036:.062,s=.12,p=(r,o)=>[x+r*sin(q+o),y+r*cos(q+o)];t.aplat([p(.066,-s),p(.066+l,0),p(.066,s)],e,.96)}t.point(x,y,.017,e,.96)}},
  runes:{ou:[0,.36],nom:'Cercle de runes',tatou:1,deux:1,d(t,c,w,peau,en){const e=encre(peau,en),x=0,y=.36,R0=.13,G=[[[0,-1],[0,1],[.6,.4]],[[-.5,-1],[-.5,1],[.5,-.2],[.5,1]],[[-.6,.3],[0,1],[0,-1]],[[-.4,-1],[-.4,1],[.5,.4],[-.4,0],[.5,-1]],[[.4,1],[-.4,.2],[.4,-.2],[-.4,-1]],[[-.5,-.9],[.5,.9]]];for(const r9 of [R0-.03,R0+.03]){const P=[];for(let i=0;i<=44;i++){const q=tau*i/44;P.push([x+r9*sin(q),y+r9*cos(q)])}t.ruban(P,.0036,e,.96)}for(let i=0;i<14;i++){const q=tau*i/14,g=G[i%6];t.ruban(g.map(([a,b])=>{const X=a*.013,Y=R0+b*.0185;return [x+X*cos(q)+Y*sin(q),y-X*sin(q)+Y*cos(q)]}),.0036,e,.96)}}},
  ailes:{ou:[0,.44],nom:'Ailes au dos',tatou:1,dos:1,deux:1,d(t,c,w,peau,en){const e=encre(peau,en);for(const s of [-1,1]){t.ruban(t.courbe([[s*.03,.5],[s*.12,.57],[s*.24,.55]]),u=>.011*(1-.6*u),e,.96);for(let i=0;i<9;i++){const u=i/8,x=mix(.05,.25,u),y=.545+.02*sin(PI*u),l=mix(.36,.13,u*u),q=mix(.05,.5,u);t.aplat(t.courbe([[s*x,y],[s*(x+.016+l*.3*sin(q)),y-l*.5],[s*(x+l*sin(q)*.7),y-l],[s*(x-.014+l*.3*sin(q)),y-l*.55],[s*x,y]],5),e,.9);t.ruban([[s*x,y-.01],[s*(x+l*sin(q)*.62),y-l*.9]],.0018,me(peau,e,.2),.9)}}}},
  entrelacs:{nom:'Ceinture d\u2019entrelacs',tatou:1,deux:1,d(t,c,w,peau,en){const e=encre(peau,en);for(const q of [0,PI*2/3,PI*4/3]){const P=[];for(let i=0;i<=60;i++){const u=i/60;P.push([mix(-.36,.36,u),.12+.024*sin(u*PI*8+q)])}t.ruban(P,.0082,e,.96);t.ruban(P,.0036,me(peau,e,.18),.95)}}}}
 C.propre=L=>{const vu=new Set(),out=[];for(const o of Array.isArray(L)?L:[]){const id=Array.isArray(o)?C.alias[o[0]]||o[0]:'';if(!C.liste[id]||vu.has(id)||out.length>=C.max)continue;vu.add(id);out.push([id,[1,-1,0].includes(o[1])?o[1]:1,clamp(Number.isFinite(o[2])?o[2]:.6)])}return out}
 C.peindre=(t,L,peau,en,corps=null)=>{t.corps=corps;t.ouvrirCorps();for(const q of [1,0])for(const [k,cote,age] of L){const o=C.liste[k];if(!o||+!!o.tatou!==q)continue;t.dos=o.dos?1:0;for(const c of o.deux?[cote||1]:cote?[cote]:[1,-1]){t.centrer(o.ou&&[o.ou[0]*c,o.ou[1]]);o.d(t,c,cicatrices.tons(peau,age),peau,en)}}return t.centrer(null)}
 let essai=null
 C.vignette=(id,peau,en)=>{const c=document.createElement('canvas');c.width=c.height=128;c.className='photo';const g=c.getContext('2d'),t=C.peindre(essai??=new ToileCorps(256),[[id,1,.55]],peau,en),css=toile.css;g.fillStyle='#4a5a7c';g.fillRect(0,0,128,128);g.save();g.beginPath();g.moveTo(34,14);g.bezierCurveTo(8,18,10,44,16,62);g.bezierCurveTo(20,86,22,102,28,122);g.lineTo(100,122);g.bezierCurveTo(106,102,108,86,112,62);g.bezierCurveTo(118,44,120,18,94,14);g.bezierCurveTo(76,20,52,20,34,14);g.closePath();const d=g.createLinearGradient(20,10,108,124);d.addColorStop(0,css(me(peau,0xffffff,.18)));d.addColorStop(1,css(me(peau,0x3a1a14,.32)));g.fillStyle=d;g.fill();g.clip();const o=C.liste[id];g.drawImage(t.cf,o.dos?256:0,0,256,256,0,0,128,128);g.restore();return c}
 C.Toile=ToileCorps;return C
})()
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
//@@
