'use strict';
/* État, synchronisation, voix, petits composants. */
const app=document.getElementById('app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const frag=html=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild;};
const misch=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const eins=a=>a[Math.random()*a.length|0];
const zieh=(a,n)=>misch(a).slice(0,n);
const TOUCH=matchMedia('(pointer:coarse)').matches;

/* ---- icônes ---- */
const ic=(p,x='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${p}</svg>`;
const I={
  ton:ic('<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>'),
  zu:ic('<path d="M6 6l12 12M18 6L6 18"/>'),zur:ic('<path d="M14.500 5.500L8 12l6.500 6.500"/>'),vor:ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  ok:ic('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),neu:ic('<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500"/>'),mik:ic('<rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>')
};
const zug=`<svg class="zug" viewBox="0 0 86 34" aria-hidden="true"><path d="M3 4h58c12 0 21 9 23 20 .5 3-1 5-4 5H3z" fill="#fff" stroke="#14120B" stroke-width="3"/><path d="M3 20h77" stroke="#C9203A" stroke-width="4"/><g fill="#14120B"><rect x="9" y="9" width="9" height="7" rx="1.500"/><rect x="22" y="9" width="9" height="7" rx="1.500"/><rect x="35" y="9" width="9" height="7" rx="1.500"/><path d="M58 9h5c5 0 9 3 11 7H58z"/></g></svg>`;

/* ---- état ---- */
const KEY='fuenf-saetze-v1';
const TERMINE=[['2027-01-04','4 janv.'],['2027-01-06','6 janv.'],['2027-01-08','8 janv.']];
let S={v:1,ts:0,exam:'2027-01-04',st:{},done:{},mocks:[],decks:[],pres:{},log:{},ton:1,best:0,mod:{}};
function vereint(a,b){
  const n=(b.ts||0)>(a.ts||0)?b:a,o=n===b?a:b,r={...o,...n};
  r.st={...o.st};for(const k in n.st)if(!r.st[k]||n.st[k][3]>=r.st[k][3])r.st[k]=n.st[k];
  r.done={...o.done,...n.done};
  const m={};for(const x of [...(o.mocks||[]),...(n.mocks||[])])m[x.id]=x;r.mocks=Object.values(m).sort((x,y)=>x.id-y.id);
  const d={};for(const x of [...(o.decks||[]),...(n.decks||[])])if(!d[x.id]||x.ts>=d[x.id].ts)d[x.id]=x;r.decks=Object.values(d);
  r.log={...o.log};for(const k in n.log)r.log[k]=Math.max(r.log[k]||0,n.log[k]);
  r.v=1;r.ts=Math.max(a.ts||0,b.ts||0);const z=r.null0=Math.max(a.null0||0,b.null0||0);
  if(z){for(const k in r.st)if(r.st[k][3]<z)delete r.st[k];for(const k in r.done)if(r.done[k]<z)delete r.done[k];r.mocks=r.mocks.filter(m=>m.id>=z);}
  r.best=Math.max((a.null0||0)>=z?a.best||0:0,(b.null0||0)>=z?b.best||0:0);return r;
}
(function(){try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r&&r.v===1)S=vereint(S,r);}catch(e){}})();
let REF=null,schmutz=false,uhrS=0,laeuft=false,fehlt=0;
function lokal(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function sichern(){S.ts=Date.now();lokal();schmutz=true;clearTimeout(uhrS);uhrS=setTimeout(schieb,2500);}
async function schieb(){
  if(!REF||laeuft||!schmutz||fehlt>3)return;laeuft=true;schmutz=false;
  try{await REF.set({ts:S.ts,json:JSON.stringify(S)});fehlt=0;}catch(e){schmutz=true;fehlt++;}
  laeuft=false;if(schmutz){clearTimeout(uhrS);uhrS=setTimeout(schieb,7000);}
}
async function hol(){
  if(!REF)return;
  try{const s=await REF.get();if(s.exists){const r=JSON.parse(s.data().json);const alt=JSON.stringify(S.st)+S.mocks.length+S.exam+Object.keys(S.done).length;S=vereint(S,r);lokal();
      if(alt!==JSON.stringify(S.st)+S.mocks.length+S.exam+Object.keys(S.done).length&&!LAUF&&!document.querySelector('[data-halt]'))zeige();
      if((r.ts||0)<S.ts&&Object.keys(S.st).length){schmutz=true;schieb();}}
    else if(!s.metadata?.fromCache&&S.ts){schmutz=true;schieb();}
  }catch(e){}
}
/* une réponse : [justes, fausses, dernière, date, boîte] */
const heute=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function notiz(k,ok){if(!k)return;const e=(S.st[k]||[0,0,0,0,0]).slice();ok?e[0]++:e[1]++;e[2]=ok?1:0;e[3]=Date.now();e[4]=ok?Math.min(4,e[4]+1):0;S.st[k]=e;const h=heute();S.log[h]=(S.log[h]||0)+1;sichern();}
const tage=iso=>{const [y,m,d]=iso.split('-').map(Number),n=new Date();return Math.round((new Date(y,m-1,d)-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);};
/* part des clés déjà réussies */
const stand=ks=>{let g=0;for(const k of ks)if(S.st[k]&&S.st[k][2])g++;return ks.length?g/ks.length:0;};

/* ---- voix : clips préparés, puis voix de Claude, puis voix de l'appareil ---- */
const AU=new Audio();AU.preload='auto';
const PAKET={};let spielNr=0,TTS=null,ASK=null;
/* iPhone : un son très court, joué pendant un vrai toucher, autorise ensuite toutes les voix */
const LEER='data:audio/wav;base64,'+btoa('RIFF\xb4\x01\0\0WAVEfmt \x10\0\0\0\x01\0\x01\0\x40\x1f\0\0\x40\x1f\0\0\x01\0\x08\0data\x90\x01\0\0'+'\x80'.repeat(400));
let offen=false;
const oeffne=()=>{if(offen||FIN)return;try{AU.src=LEER;const p=AU.play();if(p)p.catch(()=>{});}catch(e){}};AU.addEventListener('playing',()=>{offen=true;});
for(const t of ['touchend','pointerup','click','keydown'])addEventListener(t,oeffne,{capture:true});
function paket(p){return PAKET[p]||(PAKET[p]=fetch('audio/'+p+'.mp3').then(r=>{if(!r.ok)throw new Error('audio');return r.arrayBuffer();}).catch(e=>{delete PAKET[p];throw e;}));}
const vorlad=(...ps)=>ps.forEach(p=>paket(p).catch(()=>{}));
async function clip(k){const e=AUDIO.i[k];if(!e)return null;const b=await paket(AUDIO.p[e[0]]);return URL.createObjectURL(new Blob([b.slice(e[1],e[1]+e[2])],{type:'audio/mpeg'}));}
const hatTon=k=>!!AUDIO.i[k];
/* une seule lecture à la fois : la suivante met fin à la précédente */
let FIN=null;const fertigSpiel=()=>{if(FIN)FIN();};
AU.addEventListener('ended',fertigSpiel);AU.addEventListener('error',fertigSpiel);
function spielUrl(u,rate){return new Promise(res=>{fertigSpiel();let da=false,uhr=0;const fin=()=>{if(da)return;da=true;clearTimeout(uhr);if(FIN===fin)FIN=null;URL.revokeObjectURL(u);res();};
  AU.src=u;AU.defaultPlaybackRate=AU.playbackRate=rate;FIN=fin;uhr=setTimeout(fin,15000);const p=AU.play();if(p)p.catch(fin);});}
function geraetStimme(t,rate){return new Promise(res=>{try{const v=speechSynthesis.getVoices().find(x=>/^de/i.test(x.lang));const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';if(v)u.voice=v;u.rate=.9*rate;u.onend=u.onerror=()=>res();speechSynthesis.cancel();speechSynthesis.speak(u);setTimeout(res,1500+t.length*130);}catch(e){res();}});}
async function sag(k,rate=1){
  const nr=++spielNr;fertigSpiel();try{AU.pause();}catch(e){}
  for(const x of (Array.isArray(k)?k:[k])){
    if(nr!==spielNr)return;let u=null;try{u=await clip(x);}catch(e){}
    if(nr!==spielNr)return;
    if(u){await spielUrl(u,rate);continue;}
    const t=String(x).replace(/^[a-z]:.*/,'');if(!t)continue;
    if(TTS){try{await TTS.speak(t.slice(0,1900),{language:'de',rate:Math.max(.7,.92*rate)});continue;}catch(e){}}
    await geraetStimme(t,rate);
  }
}
const still=()=>{spielNr++;fertigSpiel();try{AU.pause();speechSynthesis.cancel();TTS&&TTS.stop();}catch(e){}};
const spk=(k,c='',l='Écouter')=>`<button type="button" class="spk ${c}" data-sag="${esc(Array.isArray(k)?JSON.stringify(k):k)}" aria-label="${l}">${I.ton}</button>`;
document.addEventListener('click',async e=>{const b=e.target.closest('[data-sag]');if(!b)return;e.preventDefault();let k=b.dataset.sag;if(k[0]==='[')k=JSON.parse(k);b.classList.add('an');await sag(k,+(b.dataset.rate||1));b.classList.remove('an');});

/* ---- horloge ---- */
function uhrSvg(cls='',o={}){
  let s='';for(let i=0;i<60;i++){const h=i%5===0;s+=`<line class="${h?'st':'mi'}" x1="100" y1="${h?8:8}" x2="100" y2="${h?25:14}" transform="rotate(${i*6} 100 100)"/>`;}
  if(o.ziffern)for(let i=1;i<=12;i++){const a=i*Math.PI/6;s+=`<text x="${(100+66*Math.sin(a)).toFixed(1)}" y="${(100-66*Math.cos(a)).toFixed(1)}">${i}</text>`;}
  return `<svg class="uhr ${cls}" viewBox="0 0 200 200" role="img" aria-label="Horloge"><circle class="zi" cx="100" cy="100" r="97"/><circle class="ring" cx="100" cy="100" r="96.500"/>${s}
  <g class="zh"><line class="zg" x1="100" y1="115" x2="100" y2="${o.ziffern?54:46}" stroke-width="10"/>${o.griff?'<circle class="griff" cx="100" cy="54" r="8"/>':''}</g>
  <g class="zm"><line class="zg" x1="100" y1="118" x2="100" y2="16" stroke-width="7"/>${o.griff?'<circle class="griff" cx="100" cy="22" r="8"/>':''}</g>
  ${o.sek?'<g class="zs"><line class="sek" x1="100" y1="122" x2="100" y2="20"/></g>':''}<circle class="nab" cx="100" cy="100" r="5.500"/></svg>`;
}
function stellUhr(svg,h,m,s){const r=(q,a)=>{const g=svg.querySelector(q);if(g)g.setAttribute('transform',`rotate(${a} 100 100)`);};r('.zh',(h%12)*30+m*.5);r('.zm',m*6);if(s!==undefined)r('.zs',s*6);}
/* horloge réglable : renvoie {h,m} ; on tire les aiguilles ou on utilise les touches */
function stellbar(node,h,m,cb){
  const w={h,m};
  node.innerHTML=uhrSvg('stelluhr',{griff:1,ziffern:1})+`<div class="steller"><div><button type="button" data-d="-60" aria-label="Une heure de moins">−</button><span>heures</span><button type="button" data-d="60" aria-label="Une heure de plus">+</button></div><div><button type="button" data-d="-5" aria-label="Cinq minutes de moins">−</button><span>minutes</span><button type="button" data-d="5" aria-label="Cinq minutes de plus">+</button></div></div>`;
  const svg=node.querySelector('svg');const mal=()=>{stellUhr(svg,w.h,w.m);svg.setAttribute('aria-label',`Horloge réglée sur ${w.h} heures ${w.m}`);cb&&cb(w);};
  const plus=d=>{let t=((w.h%12)*60+w.m+d+720)%720;w.h=Math.floor(t/60)||12;w.m=t%60;mal();};
  node.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>plus(+b.dataset.d));
  let wer=null;const winkel=e=>{const r=svg.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;return {a:(Math.atan2(x,-y)*180/Math.PI+360)%360,d:Math.hypot(x,y)/(r.width/2)};};
  svg.addEventListener('pointerdown',e=>{e.preventDefault();const p=winkel(e);const ah=(w.h%12)*30+w.m*.5,am=w.m*6,df=(a,b)=>Math.min(Math.abs(a-b),360-Math.abs(a-b));
    wer=p.d<.62&&df(p.a,ah)<=df(p.a,am)?'h':p.d<.4?'h':'m';try{svg.setPointerCapture(e.pointerId);}catch(x){}zieh1(p);});
  const zieh1=p=>{if(wer==='m'){const n=Math.round(p.a/30)*5%60;if(n===w.m)return;let d=n-w.m;if(d>30)d-=60;if(d<-30)d+=60;plus(d);}else{const n=Math.round((p.a-w.m*.5)/30+12)%12||12;if(n!==w.h){w.h=n;mal();}}};
  svg.addEventListener('pointermove',e=>{if(wer)zieh1(winkel(e));});
  const los=()=>{wer=null;};svg.addEventListener('pointerup',los);svg.addEventListener('pointercancel',los);
  mal();return w;
}

/* ---- touches de l'alphabet allemand ---- */
const UML='<div class="uml" aria-label="Lettres allemandes">'+['ä','ö','ü','ß','Ä','Ö','Ü'].map(c=>`<button type="button" data-uml="${c}">${c}</button>`).join('')+'</div>';
let letztes=null;
document.addEventListener('focusin',e=>{if(e.target.matches('input.feld,textarea'))letztes=e.target;});
document.addEventListener('pointerdown',e=>{if(e.target.closest('[data-uml]'))e.preventDefault();});
document.addEventListener('click',e=>{const b=e.target.closest('[data-uml]');if(!b)return;
  const box=b.closest('.umlwo')||app;let f=letztes&&letztes.isConnected&&!letztes.disabled&&box.contains(letztes)?letztes:box.querySelector('input.feld:not(:disabled),textarea:not(:disabled)');if(!f)return;
  const a=f.selectionStart??f.value.length,z=f.selectionEnd??a;f.value=f.value.slice(0,a)+b.dataset.uml+f.value.slice(z);f.focus();try{f.setSelectionRange(a+1,a+1);}catch(x){}f.dispatchEvent(new Event('input',{bubbles:true}));});

function meldung(t){document.querySelector('.meld')?.remove();const m=frag(`<div class="meld" role="status">${esc(t)}</div>`);document.body.append(m);setTimeout(()=>m.remove(),2600);}
/* boîte de dialogue dans la page ; renvoie true si confirmé */
function frage(titel,text,ja){return new Promise(res=>{const d=frag(`<dialog><h2>${esc(titel)}</h2><p>${esc(text)}</p><div class="reihe"><button class="knopf" value="1">${esc(ja)}</button><button class="knopf hell" value="0">Annuler</button></div></dialog>`);document.body.append(d);d.querySelectorAll('button').forEach(b=>b.onclick=()=>{d.close();d.remove();res(b.value==='1');});d.addEventListener('cancel',()=>{d.remove();res(false);});if(d.showModal)d.showModal();else{d.setAttribute('open','');d.className='alt';d.close=()=>{};}});}

/* ---- phrase modèle : rôles et voies ---- */
const rein=s=>s.replace(/\|[A-Z]/g,'').replace(/ ([.,?!])/g,'$1').trim();
function rollen(s){return s.split(' ').map(t=>{const [w,r]=t.split('|');return {w,r:r||'',p:/^[.,?!]$/.test(w)};});}
/* phrase modèle annotée ; ref : autre ordre admis */
function modell(x,ref){
  let ts=rollen(x.s);
  if(ref&&rein(x.s)!==ref){const vor=ts.filter(t=>!t.p).slice();ts=ref.replace(/([.,?!])/g,' $1').split(' ').filter(Boolean).map(w=>{if(/^[.,?!]$/.test(w))return {w,r:'',p:true};const i=vor.findIndex(t=>t.w.toLowerCase()===w.toLowerCase());const r=i>=0?vor.splice(i,1)[0].r:'';return {w,r,p:false};});}
  const jn=x.q&&ts[0].r==='V';
  const l={V:jn?'en tête':'voie 2',E:'terminus',A:'accusatif',D:'datif',N:'sujet'};
  const o=[];for(const t of ts){if(t.p&&o.length){o.push(`<span class="g">${o.pop()}<i>${t.w}</i></span>`);continue;}o.push(`<span class="${t.r}">${esc(t.w)}${t.r&&t.r!=='N'?`<small>${l[t.r]}</small>`:''}</span>`);}
  return `<div class="modell" lang="de">${o.join('')}</div>`;
}
