'use strict';
/* Version web : ouverture sans réseau et voix gardées dans l'appareil. */
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
document.addEventListener('click',async e=>{const b=e.target.closest('[data-netz]');if(!b)return;b.disabled=true;let n=0;
  for(const p of AUDIO.p){b.textContent=`Voix : ${n} sur ${AUDIO.p.length}`;try{await paket(p);n++;}catch(x){break;}}
  b.textContent=n===AUDIO.p.length?'Voix gardées : la page marche aussi sans réseau':'Le réseau a coupé. Toucher pour reprendre';b.disabled=n===AUDIO.p.length;});
