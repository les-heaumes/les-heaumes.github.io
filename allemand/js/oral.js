'use strict';
/* Oral : étiquettes, présentation à apprendre, phrases de secours, dialogue avec Claude. */
const OM=()=>[{id:'ant',n:'Répondre'},{id:'fra',n:'Poser les questions'},{id:'pres',n:'Ma présentation'},{id:'sos',n:'Secours'},...(ASK?[{id:'chat',n:'Dialoguer'}]:[])];
const oItems=(id,typ)=>{const o=ORAL.find(z=>z.id===id);return o.q.map((q,i)=>({a:'sprechen',k:`o:${id}:${i}${typ==='fra'?':f':''}`,typ,o,q}));};
ART.sprechen=(b,x,api)=>{
  api.ohne();const q=x.q,o=x.o,fr=x.typ==='fra';
  b.innerHTML=`<div class="etikett"><b lang="de">${o.n}</b><span>${fr?'À vous de poser la question.':`En face de vous : ${o.r}.`}</span></div>
  ${fr?`<p class="frage">${/\?/.test(q.f)?'Demander':'Dire'} : « ${esc(q.f)} »</p>`:`<div class="reihe" style="justify-content:center">${spk(q.p,'xl')}</div><div data-q></div>`}
  <div data-a class="antwort"></div><div class="reihe" data-k style="justify-content:center">${fr?'':'<button type="button" class="knopf hell" data-l>Lire la question</button>'}<button type="button" class="knopf" data-v>${fr?'Voir la phrase juste':'Voir une réponse'}</button></div><div class="drei" hidden><button type="button" class="r" data-n="0">Bloqué</button><button type="button" class="y" data-n="1">Hésité</button><button type="button" class="g" data-n="2">Fluide</button></div>`;
  const zeig=()=>{b.querySelector('[data-l]')?.remove();if(!fr)b.querySelector('[data-q]').innerHTML=`<p class="frage" lang="de">${esc(q.p)}</p><p class="ueb">${esc(q.f)}</p>`;};
  if(!fr){sag(q.p);b.querySelector('[data-l]').onclick=zeig;}
  b.querySelector('[data-v]').onclick=()=>{zeig();b.querySelector('[data-k]').remove();
    const l=fr?[q.p]:q.a;b.querySelector('[data-a]').innerHTML=l.map(a=>`<div>${spk(a)}<span lang="de">${esc(a)}</span></div>`).join('')+(q.w&&!fr?`<p class="erkl">${esc(q.w)}</p>`:'')+(fr?`<p class="ueb">Réponse possible : <span lang="de">${esc(q.a[0])}</span></p>`:'');
    b.querySelector('.drei').hidden=false;if(S.ton)sag(l[0]);};
  b.querySelectorAll('[data-n]').forEach(z=>z.onclick=()=>{if(api.fertig)return;api.fertig=true;const n=+z.dataset.n,w=api.q;if(w.n===1){notiz(x.k,n===2);if(n===2)LAUF.gut++;else LAUF.falsch.push({x,r:{m:esc(q.p),kurz:esc(q.p),n:esc(q.a[0]),s:q.p}});}LAUF.erg[LAUF.i]=n?1:0;if(!n&&w.n<2)LAUF.q.push({x,n:2});api.nach();});
};
function oralSeite(){
  const liste=OM(),m=(liste.find(z=>z.id===S.mod.oral)||liste[0]).id;
  app.innerHTML=kopf('oral','Oral','Vingt minutes de jeu de rôle, sans préparation')+`<main class="breite">${modusLeiste('oral',liste,m)}<div id="oi"></div></main>`;
  app.querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{still();S.mod.oral=b.dataset.modus;sichern();oralSeite();});
  const z=app.querySelector('#oi');({ant:oEtik,fra:oEtik,pres:oPres,sos:oSos,chat:oChatWahl})[m](z,m);
}
function oEtik(z,m){
  z.innerHTML=`<div class="saetze"><button type="button" class="satz" data-z style="background:var(--gelb);color:#14120B"><b>Tirer au sort</b><small style="color:#4A4425">Comme à l'examen</small></button>${ORAL.map(o=>{const p=stand(o.q.map((_,j)=>`o:${o.id}:${j}${m==='fra'?':f':''}`));return `<button type="button" class="satz ${p===1?'voll':''}" data-o="${o.id}"><b lang="de">${o.n}</b><small>${o.f}, ${/^(vor|fam|fre|tag|ges)$/.test(o.id)?'annoncé':'possible'}</small><span class="stand" role="img" aria-label="${Math.round(p*100)} % fluide"><i style="width:${Math.round(p*100)}%"></i></span></button>`;}).join('')}</div><p class="leise klein" style="margin-bottom:40px">Annoncé : thème cité pour janvier dans le document pédagogique. Possible : thème des leçons 3, 5 et 7, ou métier.</p>`;
  const los=id=>lauf({t:'Oral',items:oItems(id,m),zurueck:oralSeite,kurz:1});
  z.querySelector('[data-z]').onclick=()=>los(eins(ORAL).id);z.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>los(b.dataset.o));
}
/* présentation : on remplit, on écoute, puis on cache de plus en plus de mots */
const presSaetze=p=>{const s=[];s.push(`Hallo! Ich heiße ${p.name||'…'}.`);s.push(`Ich bin ${p.alter&&+p.alter>9&&+p.alter<100?L.zahl(+p.alter):'…'} Jahre alt.`);s.push(`Ich komme ${p.land||'aus Belgien'} und ich wohne in ${p.stadt||'Brüssel'}.`);s.push('Ich studiere Betriebswirtschaft in Brüssel.');s.push('Ich spreche Französisch, Englisch und ein bisschen Deutsch.');s.push(`In meiner Freizeit ${p.hobby||VORST.hobby[0][0]}.`);s.push(`Später ${p.plan||VORST.plan[0][0]}.`);s.push('Und du?');return s.map(z=>z.replace('….','…'));};
function oPres(z){
  const p=S.pres=S.pres||{};let stufe=0;
  const o=(l,w)=>l.map(x=>Array.isArray(x)?x:[x,x]).map(([v,n])=>`<option value="${esc(v)}" ${w===v?'selected':''}>${esc(n)}</option>`).join('');
  z.innerHTML=`<div class="zwei" style="margin-bottom:44px"><div class="block" data-halt><h3>Vos réponses</h3><div class="form2"><label>Prénom<input data-f="name" value="${esc(p.name||'')}" maxlength="30" autocomplete="off"></label><label>Âge<input data-f="alter" type="number" inputmode="numeric" min="10" max="99" value="${esc(p.alter||'')}"></label><label>Pays<select data-f="land">${o(VORST.land,p.land||'aus Belgien')}</select></label><label>Ville<select data-f="stadt">${o(VORST.stadt,p.stadt||'Brüssel')}</select></label><label>Loisir<select data-f="hobby">${o(VORST.hobby,p.hobby||VORST.hobby[0][0])}</select></label><label>Projet<select data-f="plan">${o(VORST.plan,p.plan||VORST.plan[0][0])}</select></label></div></div><div><div class="rede" lang="de" data-r></div><div class="reihe" style="margin-top:20px"><button class="knopf" data-h>${I.ton} Écouter</button><button class="knopf hell" data-v></button></div></div></div>`;
  const r=z.querySelector('[data-r]'),v=z.querySelector('[data-v]');
  const mal=()=>{const T=presSaetze(p);r.innerHTML=T.map((s,i)=>s.split(' ').map((w,j)=>{const auf=stufe===0||(stufe===1&&(j+i)%2===0)||(stufe===2&&j===0);return auf?esc(w):`<i>${esc(w)}</i>`;}).join(' ')).join(' ');v.textContent=['Cacher un mot sur deux','Garder le premier mot','Tout cacher','Tout montrer'][stufe];if(stufe===3)r.innerHTML=T.map(s=>`<i>${esc(s)}</i>`).join(' ');};
  v.onclick=()=>{stufe=(stufe+1)%4;mal();};z.querySelector('[data-h]').onclick=()=>sag(presSaetze(p));
  z.querySelectorAll('[data-f]').forEach(f=>f.oninput=()=>{p[f.dataset.f]=f.value;sichern();mal();});mal();
}
function oSos(z){
  z.innerHTML=`<p class="leise" style="margin-bottom:14px">Ces phrases gardent la conversation en vie quand un mot manque.</p><ul class="fliste">${SOS.map(([d,f])=>`<li><div><b lang="de">${esc(d)}</b><small>${esc(f)}</small></div>${spk(d,'s')}</li>`).join('')}</ul><div class="reihe" style="margin:18px 0 44px"><button class="knopf" data-l>M'entraîner</button></div>`;
  z.querySelector('[data-l]').onclick=()=>lauf({t:'Secours',zurueck:oralSeite,kurz:1,items:misch(SOS.map(([d,f],i)=>({a:'dreh',k:'k:sos:'+i,vo:`<b>${esc(f)}</b><span class="klein">Toucher pour retourner</span>`,hi:`<b lang="de">${esc(d)}</b>`,ton:d,kurz:`${esc(d)} · ${esc(f)}`})))});
}
/* dialogue écrit ou dicté avec Claude */
function oChatWahl(z){
  z.innerHTML=`<p class="leise" style="margin-bottom:14px">Claude joue le partenaire. Il répond en allemand et corrige à part.</p><div class="saetze">${ORAL.map(o=>`<button type="button" class="satz" data-o="${o.id}"><b lang="de">${o.n}</b><small>${o.f}</small></button>`).join('')}</div>`;
  z.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>chat(ORAL.find(o=>o.id===b.dataset.o)));
}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let srAus=false;
function chat(o){
  still();const V=[{w:'p',t:o.q[0].p}];let warte=false;
  app.innerHTML=kopf('oral',o.n,`En face de vous : ${o.r}`)+`<main class="breite umlwo" data-halt style="padding-block:20px 40px;display:grid;gap:18px"><div class="chat" aria-live="polite" lang="de"></div><div class="eingabe"><textarea class="feld" rows="1" id="ce" lang="de" placeholder="Répondre en allemand" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Votre réponse" style="min-height:58px;font-size:18px"></textarea><div class="reihe">${SR&&!srAus?`<button type="button" class="spk" data-mik aria-label="Dicter en allemand" style="width:54px;height:54px">${I.mik}</button>`:''}<button type="button" class="knopf" data-send>Envoyer</button></div></div>${UML}<div class="reihe"><button type="button" class="knopf hell klein" data-ende disabled>Terminer et recevoir l'avis</button></div></main>`;
  const c=app.querySelector('.chat'),f=app.querySelector('#ce'),s=app.querySelector('[data-send]'),en=app.querySelector('[data-ende]');
  const zug1=(t,ich)=>{const b=document.createElement('div');b.className='blase'+(ich?' ich':'');if(!ich)b.innerHTML=spk(t,'s');const sp=document.createElement('span');sp.textContent=t;b.append(sp);c.append(b);b.scrollIntoView({block:'nearest'});return b;};
  zug1(V[0].t);sag(V[0].t);
  const proto=()=>V.map(v=>(v.w==='p'?'Partenaire : ':'Étudiant : ')+v.t).join('\n');
  const senden=async()=>{const t=f.value.trim().slice(0,400);if(!t||warte)return;warte=true;s.disabled=true;f.value='';V.push({w:'i',t});zug1(t,true);const w=zug1('…');
    try{const r=await ASK.json(`Tu joues le partenaire d'un jeu de rôle oral d'allemand, niveau A1 (première année, leçons 1 à 7), face à un étudiant francophone. Thème : ${o.n} (${o.f}). Ton rôle : ${o.r}. Règles : une ou deux phrases courtes, vocabulaire A1, présent ou Perfekt ; termine presque toujours par une question simple ; reste dans le thème ; ne corrige jamais dans ta réplique.\nÉchange jusqu'ici :\n${proto()}\nRéponds en JSON : {"replique":"ta prochaine réplique, en allemand","correction":"si la dernière phrase de l'étudiant contient une faute d'allemand : la phrase corrigée, puis une raison de 12 mots au plus en français ; sinon une chaîne vide"}`,{cache:false});
      w.remove();if(r.correction){const k=document.createElement('p');k.className='korr';k.lang='fr';k.textContent=String(r.correction);c.append(k);}
      const a=String(r.replique||'Und du?');V.push({w:'p',t:a});zug1(a);sag(a);en.disabled=V.length<5;}
    catch(e){w.remove();V.pop();f.value=t;c.lastElementChild?.remove();if(e&&e.code==='not_granted'){ASK=null;meldung('Le dialogue n\u2019est pas autorisé ici.');oralSeite();return;}meldung(e&&e.code==='rate_limited'?'Claude est très sollicité. Réessayer dans un moment.':'La réponse n\u2019est pas arrivée. Réessayer.');}
    warte=false;s.disabled=false;if(!TOUCH)f.focus();};
  s.onclick=senden;f.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();senden();}};
  en.onclick=async()=>{if(warte)return;warte=true;en.disabled=true;en.textContent='Claude rédige l\u2019avis…';
    try{const r=await ASK.json(`Tu évalues à l'écrit un jeu de rôle d'allemand A1. Critères du cours : grammaire, message clair, vocabulaire dans son contexte, consigne respectée, prise d'initiative. La prononciation ne peut pas être jugée ici. Thème : ${o.n}.\n${proto()}\nRéponds en JSON : {"avis":[{"critere":"nom court en français","note":"une phrase simple en français, 18 mots au plus"}],"phrases":["deux à quatre phrases correctes en allemand que l'étudiant devrait retenir de cet échange"]}`,{cache:false});
      const b=document.createElement('div');b.className='block';b.lang='fr';b.innerHTML='<h3>L\u2019avis</h3>';for(const a of (r.avis||[]).slice(0,6)){const p=document.createElement('p'),g=document.createElement('b');g.textContent=String(a.critere||'')+'. ';p.append(g,String(a.note||''));b.append(p);}
      if((r.phrases||[]).length){const h=document.createElement('h3');h.textContent='À retenir';h.style.marginTop='16px';b.append(h);for(const t of r.phrases.slice(0,4)){const d=document.createElement('p');d.lang='de';d.style.fontWeight=600;d.textContent=String(t);b.append(d);}}
      en.parentElement.replaceWith(b);b.scrollIntoView({block:'start'});}
    catch(e){en.disabled=false;en.textContent='Terminer et recevoir l\u2019avis';meldung('L\u2019avis n\u2019est pas arrivé. Réessayer.');}
    warte=false;};
  const mk=app.querySelector('[data-mik]');if(mk)mk.onclick=()=>{still();let r;try{r=new SR();}catch(e){mk.remove();return;}r.lang='de-DE';r.interimResults=true;mk.classList.add('an');
    r.onresult=e=>{f.value=[...e.results].map(x=>x[0].transcript).join('');};r.onend=()=>mk.classList.remove('an');
    r.onerror=e=>{mk.classList.remove('an');if(e.error==='not-allowed'||e.error==='audio-capture'||e.error==='service-not-allowed'){srAus=true;mk.remove();meldung('La dictée n\u2019est pas disponible ici. Écrire la réponse.');}};
    try{r.start();}catch(e){mk.classList.remove('an');}};
}
