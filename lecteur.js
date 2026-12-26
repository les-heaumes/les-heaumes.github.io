'use strict'
// Le second fil de calcul : il ouvre une planche de matières et recompose ses quatre images grises en une seule couche (voir planches.js).
// Rien du jeu n'arrive ici, et rien d'ici ne touche l'écran. En cas d'échec, il rend la main sans image : planches.js lit alors lui-même.
const libres=[] // le jeu rend la mémoire d'une couche dès qu'il l'a versée : elle ressert à la suivante
onmessage=async e=>{
 const {k,src,N,rendu}=e.data;if(rendu){if(libres.length<2)libres.push(rendu);return}
 try{
  const r=await fetch(src);if(!r.ok)throw r.status
  const img=await createImageBitmap(await r.blob()),W=N+32,L=img.width,H=img.height,g=new OffscreenCanvas(L,H).getContext('2d',{willReadFrequently:true});if(L<2*N+64||H<2*N+64)throw L
  g.drawImage(img,0,0);img.close();const libre=libres.pop(),data=libre?.byteLength===N*N*4?new Uint8Array(libre):new Uint8Array(N*N*4);let s=0
  for(let q=0;q<4;q++){const px=g.getImageData(16+(q%2)*W,16+(q>>1)*W,N,N).data;for(let i=0,n=N*N;i<n;i++){const v=px[i*4];data[i*4+q]=v;if(!q)s+=v}}
  postMessage({k,data,clarte:s/N/N/255},[data.buffer])
 }catch{postMessage({k})}
}
