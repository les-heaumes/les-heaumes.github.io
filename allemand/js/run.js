'use strict';
/* Moteur d'exercices : une ligne de stations, un exercice à la fois, les erreurs reviennent en fin de ligne. */
let LAUF=null;
function lauf(o){ // {t:titre, items, task, zurueck}
  if(!o.items||!o.items.length){meldung('Rien à travailler ici pour le moment.');return;}
  still();/* les voix de la série se chargent d'avance */const P=new Set();for(const x of o.items)for(const k of [x.s,x.ton,x.ton0,x.tonVor,x.q&&x.q.p,x.x&&rein(x.x.s)].flat()){const e=k&&AUDIO.i[k];if(e)P.add(AUDIO.p[e[0]]);}vorlad(...P);
  LAUF={...o,q:o.items.map(x=>({x,n:1})),i:0,gut:0,falsch:[],erg:[]};maleLauf();
}
function streckeHtml(){const n=LAUF.q.length;return `<div class="gl"></div>${LAUF.q.map((q,i)=>`<i class="h ${LAUF.erg[i]===1?'gut':LAUF.erg[i]===0?'weg':''}" style="left:${n>1?i/(n-1)*100:50}%"></i>`).join('')}`;}
function setzZug(){const n=LAUF.q.length,s=app.querySelector('.strecke');if(!s)return;s.querySelectorAll('.gl,.h').forEach(e=>e.remove());s.insertAdjacentHTML('afterbegin',streckeHtml());s.querySelector('.zug').style.left=(n>1?Math.min(LAUF.i,n-1)/(n-1)*100:50)+'%';app.querySelector('.zaehl').textContent=Math.min(LAUF.i+1,n)+' / '+n;}
function maleLauf(){
  app.innerHTML=`<div class="lauf"><header class="lkopf"><div class="breite"><button class="ikon" data-raus aria-label="Quitter l'exercice">${I.zu}</button><div class="strecke" aria-hidden="true">${zug}</div><span class="zaehl"></span></div></header>
  <main class="breite buehne umlwo" id="buehne"></main><footer class="lfuss"><div class="breite"><div class="urteil" aria-live="polite"></div><button class="knopf" id="weiter" disabled>Vérifier</button></div></footer></div>`;
  scrollTo(0,0);app.querySelector('[data-raus]').onclick=()=>{still();const z=LAUF.zurueck;LAUF=null;z?z():zeige();};
  zeigItem();
}
function zeigItem(){
  setzZug();const q=LAUF.q[LAUF.i],b=document.getElementById('buehne'),f=app.querySelector('.lfuss'),u=app.querySelector('.urteil'),w=document.getElementById('weiter');
  b.innerHTML='';u.innerHTML='';f.className='lfuss';w.textContent='Vérifier';w.disabled=true;w.hidden=false;w.onclick=null;scrollTo(0,0);
  let fertig=false;
  const api={
    bereit:v=>{if(!fertig)w.disabled=!v;},
    ohne:()=>{w.hidden=true;f.classList.add('leer');},
    pruef:fn=>{w.onclick=()=>{if(!w.disabled)api.loes(fn());};},
    /* r : {ok:0|1|2, t, m, n, s} ; m et n sont du HTML déjà protégé */
    loes:r=>{if(fertig||!r)return;fertig=true;api.fertig=true;
      if(q.n===1){notiz(q.x.k,r.ok>0);if(r.ok>0)LAUF.gut++;else LAUF.falsch.push({x:q.x,r});}
      LAUF.erg[LAUF.i]=r.ok>0?1:0;
      if(r.ok===0&&q.n===1&&!LAUF.kurz)LAUF.q.push({x:q.x,n:2});
      f.classList.remove('leer');f.classList.add(r.ok===2?'gut':r.ok===1?'mittel':'falsch');
      u.innerHTML=(r.s&&(hatTon(Array.isArray(r.s)?r.s[0]:r.s)||r.sprich)?spk(r.s):'')+`<div><b>${r.t||(r.ok===2?eins(['Juste.','C\u2019est ça.','Parfait.']):r.ok===1?'Juste, à soigner.':'À revoir.')}</b>${r.m?`<div class="m">${r.m}</div>`:''}${r.n?`<p>${r.n}</p>`:''}</div>`;
      w.hidden=false;w.disabled=false;w.textContent=LAUF.i+1<LAUF.q.length?'Continuer':'Terminer';w.onclick=api.nach;setzZug();
      if(S.ton&&r.s)sag(r.s);if(!TOUCH)w.focus();
    },
    nach:()=>{still();LAUF.i++;LAUF.i<LAUF.q.length?zeigItem():ankunft();}
  };
  api.q=q;b.classList.toggle('mittig',!/^(tippen|schreiben|perfekt)$/.test(q.x.a));ART[q.x.a](b,q.x,api);
}
document.addEventListener('keydown',e=>{if(!LAUF||e.key!=='Enter'||e.isComposing)return;const t=e.target;if(t.matches&&t.matches('textarea')&&!e.ctrlKey&&!e.metaKey&&e.shiftKey)return;if(t.matches&&t.matches('button'))return;const w=document.getElementById('weiter');if(w&&!w.hidden&&!w.disabled){e.preventDefault();w.click();}});
function ankunft(){
  const L=LAUF,n=L.items.length;if(L.task){S.done[L.task]=Date.now();sichern();}
  const naechste=L.task?naechsteAufgabe(L.task):null;const pct=L.gut/n;
  app.innerHTML=`<div><header class="lkopf"><div class="breite"><button class="ikon" data-raus aria-label="Retour">${I.zu}</button><span class="zaehl" style="margin-right:auto">Arrivée</span></div></header>
  <main class="breite ankunft"><div class="gz"><b>${L.gut}</b><span>sur ${n}, du premier coup<br>${pct===1?'Sans une faute.':pct>=.8?'Solide.':pct>=.5?'En bonne voie.':'À reprendre demain.'}</span></div>
  ${L.falsch.length?`<div><h2 style="font-size:26px;margin-bottom:12px">À retenir</h2><ul class="fliste">${L.falsch.map(f=>`<li><div><b>${f.r.kurz||f.r.m||''}</b>${f.r.n?`<small>${f.r.n}</small>`:''}</div>${f.r.s&&hatTon(Array.isArray(f.r.s)?f.r.s[0]:f.r.s)?spk(f.r.s,'s'):''}</li>`).join('')}</ul></div>`:''}
  <div class="reihe">${naechste?`<button class="knopf gross" data-n>${esc(naechste.t)} ${I.vor}</button>`:''}${L.falsch.length?`<button class="knopf ${naechste?'hell':''}" data-f>${I.neu} Refaire les erreurs</button>`:''}<button class="knopf hell" data-r>${L.task?'Tableau des départs':'Retour'}</button></div></main></div>`;
  scrollTo(0,0);const z=()=>{LAUF=null;L.task?geh(''):L.zurueck?L.zurueck():zeige();};
  app.querySelector('[data-raus]').onclick=z;app.querySelector('[data-r]').onclick=z;
  const a=app.querySelector('[data-n]');if(a)a.onclick=()=>{LAUF=null;naechste.go();};
  const b=app.querySelector('[data-f]');if(b)b.onclick=()=>lauf({t:L.t,items:misch(L.falsch.map(f=>f.x)),zurueck:L.zurueck});
}

/* ---- types d'exercices : ART[type](scène, item, api) ---- */
const ART={};
const kleinHinweis=(v,ref)=>v.note==='cap'?`Majuscule : <b>${esc(v.mots.join(', '))}</b>.`:v.note==='uml'?`À l'écrit : <b>${esc(v.mots.join(', '))}</b>.`:'';

/* choix : {q (html), opts:[{t,c}], r:indice, w, s, m} */
ART.wahl=(b,x,api)=>{
  api.ohne();const o=misch(x.opts);
  b.innerHTML=`${x.h?`<p class="hilfe">${x.h}</p>`:''}${x.q}<div class="wahl ${x.g3?'g3':''}">${o.map((t,i)=>`<button type="button" data-i="${i}" class="${x.g3?esc(t):''}">${esc(t)}</button>`).join('')}</div>`;
  if(x.nach)x.nach(b);if(x.ton0)sag(x.ton0);
  b.querySelectorAll('.wahl button').forEach(k=>k.onclick=()=>{if(api.fertig)return;const t=o[+k.dataset.i],ok=t===x.r;
    b.querySelectorAll('.wahl button').forEach(z=>{z.disabled=true;if(o[+z.dataset.i]===x.r)z.classList.add('ri');});if(!ok)k.classList.add('fa');
    const u=b.querySelector('.luecke u');if(u)u.textContent=x.r;api.loes({ok:ok?2:0,m:x.m,n:x.w?esc(x.w):'',s:x.s,kurz:x.kurz});});
};
/* réponse écrite : {q, acc:[…], ph, w, s} */
ART.tippen=(b,x,api)=>{
  b.innerHTML=`${x.h?`<p class="hilfe">${x.h}</p>`:''}${x.q}<input class="feld" id="antw" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de" placeholder="${esc(x.ph||'En allemand')}" aria-label="Votre réponse">${UML}`;
  if(x.nach)x.nach(b);if(x.ton0)sag(x.ton0);
  const f=b.querySelector('#antw');f.oninput=()=>api.bereit(!!f.value.trim());if(!TOUCH)f.focus();
  api.pruef(()=>{f.disabled=true;const v=L.vergleiche(f.value,x.acc);const ig=x.klein&&v.note==='cap';
    return {ok:v.ok===1&&ig?2:v.ok,m:v.ok===2||(v.ok===1&&ig)?'':esc(x.acc[0]),n:[kleinHinweis(ig?{}:v),x.w?esc(x.w):''].filter(Boolean).join(' '),s:x.s,kurz:x.kurz||esc(x.acc[0]),sprich:1};});
};
/* chiffres à l'écoute : {ton, r:'47', fmt} */
ART.tasten=(b,x,api)=>{
  let w='';const zeig=()=>{b.querySelector('.anzeige').textContent=w||'–';api.bereit(!!w);};
  b.innerHTML=`<div class="mitte"><p class="hilfe">${x.h||'Écouter, puis taper le nombre.'}</p><div class="reihe" style="justify-content:center">${spk(x.ton,'xl')}<button type="button" class="knopf hell klein" data-lang>Plus lentement</button></div><div class="anzeige" aria-live="polite">–</div>
  <div class="tasten">${['1','2','3','4','5','6','7','8','9',x.komma?',':'','0','⌫'].map(t=>t?`<button type="button" data-t="${t}" ${t==='⌫'?'aria-label="Effacer"':''}>${t}</button>`:'<span></span>').join('')}</div></div>`;
  const druck=t=>{if(api.fertig)return;if(t==='⌫')w=w.slice(0,-1);else if(w.replace(/\D/g,'').length<14)w+=t;zeig();};
  b.querySelectorAll('[data-t]').forEach(k=>k.onclick=()=>druck(k.dataset.t));b.querySelector('[data-lang]').onclick=()=>sag(x.ton,.72);
  const kd=e=>{if(!b.isConnected||api.fertig){document.removeEventListener('keydown',kd);return;}if(/^\d$/.test(e.key))druck(e.key);else if((e.key===','||e.key==='.')&&x.komma)druck(',');else if(e.key==='Backspace')druck('⌫');};document.addEventListener('keydown',kd);
  sag(x.ton);const norm=s=>s.replace(/[^\d,]/g,'').replace(/,00$/,'').replace(/,(\d)$/,',$10');
  api.pruef(()=>{const ok=norm(w)===norm(x.r);return {ok:ok?2:0,m:ok?'':esc(x.r),n:esc(x.w||''),s:x.ton,kurz:`${esc(x.r)} · ${esc(x.w||'')}`};});
};
/* horloge à régler : {h,m,txt,ton,nurTon} */
ART.uhr=(b,x,api)=>{
  b.innerHTML=`<div class="mitte"><p class="hilfe">Tirer les aiguilles sur la bonne heure.</p><div class="reihe" style="justify-content:center">${x.nurTon?spk(x.ton,'xl'):`<p class="frage">${esc(x.txt)}</p>${spk(x.ton)}`}</div><div class="mitte" id="su"></div></div>`;
  let st;do{st=[1+Math.random()*12|0,(Math.random()*12|0)*5];}while(st[0]===x.h&&st[1]===x.m);
  const w=stellbar(b.querySelector('#su'),st[0],st[1]);api.bereit(true);if(x.nurTon||S.ton)sag(x.ton);
  api.pruef(()=>{const ok=w.h%12===x.h%12&&w.m===x.m;const u=b.querySelector('.uhr');if(!ok)stellUhr(u,x.h,x.m);b.querySelectorAll('.steller button').forEach(k=>k.disabled=true);u.style.pointerEvents='none';
    const z=`${x.h}:${String(x.m).padStart(2,'0')}`;return {ok:ok?2:0,m:ok?'':`${z} = ${esc(L.uhr(x.h,x.m))}`,n:ok?esc(x.txt):'L\u2019horloge montre maintenant la bonne heure. '+esc(x.w||''),s:x.ton,kurz:`${z} · ${esc(x.txt)}`};});
};
/* tableau de conjugaison : {v, f:[6], tense} */
const PRON=['ich','du','er / sie','wir','ihr','sie / Sie'],PR1=['ich','du','er','wir','ihr','sie'];
ART.tabelle=(b,x,api)=>{
  const g=Array(6).fill(null);let j=0;const bank=misch([...new Set(x.f),...(x.extra||[])]);
  b.innerHTML=`<p class="frage">${esc(x.v)} <span class="leise">${esc(x.fr)}</span></p><div class="vtab">${PRON.map((p,i)=>`<button type="button" data-z="${i}"><span>${p}</span><div><b></b></div></button>`).join('')}</div><div class="bank">${bank.map(t=>`<button type="button" class="form" data-f="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
  const mal=()=>{b.querySelectorAll('[data-z]').forEach((z,i)=>{z.querySelector('b').textContent=g[i]||'';z.classList.toggle('jetzt',i===j&&!api.fertig);});api.bereit(g.every(Boolean));};
  b.querySelectorAll('[data-z]').forEach(z=>z.onclick=()=>{if(api.fertig)return;j=+z.dataset.z;g[j]=null;mal();});
  b.querySelectorAll('[data-f]').forEach(k=>k.onclick=()=>{if(api.fertig||j<0)return;g[j]=k.dataset.f;const n=g.findIndex(y=>!y);j=n;mal();});mal();
  api.pruef(()=>{let f=0;b.querySelectorAll('[data-z]').forEach((z,i)=>{if(g[i]!==x.f[i]){f++;z.classList.add('f');z.lastElementChild.insertAdjacentHTML('beforeend',`<em>${esc(x.f[i])}</em>`);}});b.querySelector('.bank').remove();api.fertig=true;b.querySelectorAll('.jetzt').forEach(z=>z.classList.remove('jetzt'));
    return {ok:f?0:2,t:f?`${6-f} formes justes sur 6.`:'',m:f?'':esc(x.f.map((y,i)=>PR1[i]+' '+y).slice(0,3).join(' · ')),n:esc(x.w||''),s:x.f.map((y,i)=>PR1[i]+' '+y),kurz:`${esc(x.v)} : ${esc(x.f.join(', '))}`};});
};
/* Perfekt : {v, fr, aux:'hat'|'ist', pp} */
ART.perfekt=(b,x,api)=>{
  let a='';b.innerHTML=`<p class="hilfe">Choisir l'auxiliaire, puis écrire le participe.</p><p class="frage">${esc(x.v)} <span class="leise">${esc(x.fr)}</span></p><div class="verbzeile"><span>er</span><div class="seg" role="group" aria-label="Auxiliaire"><button type="button" data-x="hat" aria-pressed="false">hat</button><button type="button" data-x="ist" aria-pressed="false">ist</button></div><input class="feld" id="antw" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de" placeholder="participe" aria-label="Participe"></div>${UML}`;
  const f=b.querySelector('#antw'),t=()=>api.bereit(a&&f.value.trim());b.querySelectorAll('[data-x]').forEach(k=>k.onclick=()=>{if(api.fertig)return;a=k.dataset.x;b.querySelectorAll('[data-x]').forEach(z=>z.setAttribute('aria-pressed',z===k));t();if(!f.value)f.focus();});f.oninput=t;
  api.pruef(()=>{f.disabled=true;const v=L.vergleiche(f.value,[x.pp]),ao=a===x.aux;const ok=v.ok&&ao;
    return {ok:ok?(v.note==='uml'?1:2):0,t:ok?'':!ao&&v.ok?'L\u2019auxiliaire à revoir.':ao?'Le participe à revoir.':'',m:`er ${x.aux} ${esc(x.pp)}`,n:esc(x.w||''),s:`er ${x.aux} ${x.pp}`,kurz:`${esc(x.v)} : er ${x.aux} ${esc(x.pp)}`};});
};
/* tableau des cas : {tab:'der'} */
ART.faelle=(b,x,api)=>{
  const T=TABELLEN[x.tab],Z=['Sujet','Accusatif','Datif'],S1=['der','die','das','pluriel'];const zel=[];T.f.forEach((r,i)=>r.forEach((v,k)=>{if(v)zel.push([i,k,v]);}));const g={};let j=0;
  b.innerHTML=`<p class="frage">Remplir le tableau : ${esc(T.n)}</p><div class="ktab"><span></span>${S1.map(s=>`<span class="t ${s}">${s}</span>`).join('')}${T.f.map((r,i)=>`<span class="z">${Z[i]}</span>${r.map((v,k)=>v?`<button type="button" data-c="${zel.findIndex(z=>z[0]===i&&z[1]===k)}"></button>`:'<span></span>').join('')}`).join('')}</div><div class="bank">${T.b.map(t=>`<button type="button" class="form" data-f="${t}">${t}</button>`).join('')}</div>`;
  const mal=()=>{b.querySelectorAll('[data-c]').forEach((z,i)=>{z.textContent=g[i]||'';z.classList.toggle('jetzt',i===j&&!api.fertig);});api.bereit(zel.every((_,i)=>g[i]));};
  b.querySelectorAll('[data-c]').forEach(z=>z.onclick=()=>{if(api.fertig)return;j=+z.dataset.c;delete g[j];mal();});
  b.querySelectorAll('[data-f]').forEach(k=>k.onclick=()=>{if(api.fertig||j<0)return;g[j]=k.dataset.f;j=zel.findIndex((_,i)=>!g[i]);mal();});mal();
  api.pruef(()=>{let f=0;api.fertig=true;b.querySelectorAll('[data-c]').forEach((z,i)=>{const ok=g[i]===zel[i][2];z.classList.remove('jetzt');z.classList.add(ok?'g':'f');if(!ok){f++;z.textContent=zel[i][2];}});b.querySelector('.bank').remove();
    return {ok:f?0:2,t:f?`${zel.length-f} cases justes sur ${zel.length}.`:'',n:'Accusatif : seul le masculin change. Datif : finales m, r, m, n.',kurz:'Tableau : '+esc(T.n)};});
};
/* carte retournée puis auto-évaluée : {vo (html), hi (html), ton, k} */
ART.dreh=(b,x,api)=>{
  api.ohne();b.innerHTML=`<p class="hilfe" style="text-align:center">${x.h||'Répondre à voix haute, puis retourner la carte.'}</p><button type="button" class="karte" id="kt">${x.vo}</button><div class="drei" hidden><button type="button" class="r" data-n="0">Pas encore</button><button type="button" class="y" data-n="1">Hésité</button><button type="button" class="g" data-n="2">Je sais</button></div>`;
  const k=b.querySelector('#kt');if(x.tonVor)sag(x.tonVor);
  k.onclick=()=>{if(k.classList.contains('um')){if(x.ton)sag(x.ton);return;}k.classList.add('um');k.innerHTML=x.hi;b.querySelector('.drei').hidden=false;if(x.ton&&S.ton)sag(x.ton);};
  b.querySelectorAll('[data-n]').forEach(z=>z.onclick=()=>{if(api.fertig)return;api.fertig=true;const n=+z.dataset.n,q=api.q;if(q.n===1){notiz(x.k,n===2);if(n===2)LAUF.gut++;else if(n===0)LAUF.falsch.push({x,r:{m:x.kurz||x.hi,s:x.ton,kurz:x.kurz}});}LAUF.erg[LAUF.i]=n?1:0;if(!n&&q.n<2)LAUF.q.push({x,n:q.n+1});api.nach();});
};
