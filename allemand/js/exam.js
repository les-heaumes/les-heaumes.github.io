'use strict';
/* Examen blanc : cinq séries, vingt minutes, correction sur quatre critères. */
const ENT='fuenf-saetze-entwurf',DAUER=20*6e4;
const KRIT=[['verb','Verbe'],['ordnung','Ordre'],['fall','Articles et cas'],['sorgfalt','Orthographe']];
const entwurf=()=>{try{const e=JSON.parse(localStorage.getItem(ENT)||'null');return e&&e.ids&&Date.now()-e.t0<DAUER?e:null;}catch(e){return null;}};
const entSichern=e=>{try{e?localStorage.setItem(ENT,JSON.stringify(e)):localStorage.removeItem(ENT);}catch(x){}};
let UHR=0;
function examSeite(task){
  const e=entwurf();
  app.innerHTML=kopf('phrases','Examen blanc','Cinq phrases, vingt minutes, sans notes')+`<main class="breite" style="padding-block:24px 50px;display:grid;gap:18px"><div class="zwei"><div class="block"><h3>Au clavier</h3><p>La page corrige chaque phrase et donne une note sur 20.</p><button class="knopf" data-a="t">Commencer</button></div><div class="block"><h3>Sur papier</h3><p>Les mots s'affichent ici, les phrases s'écrivent sur une feuille, comme le jour J. Vous cochez vos points avec le corrigé.</p><button class="knopf" data-a="p">Commencer</button></div></div>${e?`<div class="block"><h3>Copie en cours</h3><p>Il reste ${Math.ceil((DAUER-(Date.now()-e.t0))/6e4)} minutes.</p><button class="knopf" data-w>Reprendre</button></div>`:''}<p class="leise klein">La note suit un barème d'entraînement : verbe, ordre, cas et orthographe valent un point chacun. Le barème officiel n'est pas connu.</p></main>`;
  app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>examLauf({ids:examZug(),t0:Date.now(),art:b.dataset.a,tx:['','','','',''],task}));
  const w=app.querySelector('[data-w]');if(w)w.onclick=()=>examLauf(e);
}
/* une série par point de l'examen, les moins vues d'abord */
function examZug(){return ['P','M','F','Q',eins(['D','K','D','K','H'])].map(c=>auswahl(saetzeVon(c).map(x=>satzItem(x)),1)[0].x.id);}
const restText=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+M2(s%60);};
function examLauf(E){
  still();const xs=E.ids.map(satzVon);
  app.innerHTML=`<div data-halt><header class="pult"><div class="breite"><button class="ikon" data-raus aria-label="Quitter l'examen blanc">${I.zu}</button><b style="font:600 22px/1 var(--kopf)">Examen blanc</b><span class="rest" role="timer" aria-label="Temps restant"></span></div>${E.art==='t'?`<div class="breite" style="padding-block:0">${UML}</div>`:''}</header><main class="breite umlwo" style="padding-bottom:60px">${xs.map((x,i)=>`<section class="blatt"><span class="zeit-tag">${i+1}. ${TEMPUS[x.t]}</span><p class="roh" lang="de">${esc(rohText(x))}${x.q?' ?':''}</p>${E.art==='t'?`<textarea class="feld" rows="2" data-i="${i}" lang="de" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="sentences" aria-label="Phrase ${i+1}">${esc(E.tx[i])}</textarea>`:''}</section>`).join('')}<div style="margin-top:22px"><button class="knopf gross" data-ab>${E.art==='t'?'Rendre la copie':'Voir le corrigé'}</button></div></main></div>`;
  scrollTo(0,0);entSichern(E);
  const r=app.querySelector('.rest');clearInterval(UHR);
  const tick=()=>{if(!r.isConnected){clearInterval(UHR);return;}const m=DAUER-(Date.now()-E.t0);r.textContent=restText(m);if(m<=0){clearInterval(UHR);examKorrektur(E,true);}};
  UHR=setInterval(tick,500);tick();
  app.querySelectorAll('textarea').forEach(t=>t.oninput=()=>{E.tx[+t.dataset.i]=t.value;entSichern(E);});
  app.querySelector('[data-raus]').onclick=()=>{clearInterval(UHR);geh('examen-blanc');};
  app.querySelector('[data-ab]').onclick=async()=>{const leer=E.art==='t'?E.tx.filter(t=>!t.trim()).length:0;if(leer&&!await frage('Rendre la copie ?',leer===1?'Une phrase est encore vide.':`${leer} phrases sont encore vides.`,'Rendre'))return;clearInterval(UHR);examKorrektur(E,false);};
}
function examKorrektur(E,zu){
  entSichern(null);const xs=E.ids.map(satzVon),d=Math.min(DAUER,Date.now()-E.t0),papier=E.art==='p';
  const V=xs.map((x,i)=>papier?null:(E.tx[i]||'').trim()?SATZ.pruefSatz(x,E.tx[i]):{ok:0,leer:1,krit:{verb:0,ordnung:0,fall:0,sorgfalt:0},ref:rein(x.s)});
  const K=xs.map((x,i)=>papier?{verb:0,ordnung:0,fall:0,sorgfalt:0}:{...V[i].krit});const summe=()=>K.reduce((a,k)=>a+KRIT.reduce((s,[c])=>s+k[c],0),0);
  let fertig=false;const buche=()=>{if(fertig)return;fertig=true;xs.forEach((x,i)=>notiz('s:'+x.id,KRIT.slice(0,3).every(([c])=>K[i][c])));S.mocks.push({id:Date.now(),p:summe(),d:Math.round(d/1000),a:E.art});if(E.task)S.done[E.task]=Date.now();sichern();};
  if(!papier)buche();
  const wt=E.task?(()=>{const d=S.done[E.task];S.done[E.task]=1;const a=naechsteAufgabe(E.task);if(d)S.done[E.task]=d;else delete S.done[E.task];return a;})():null;
  app.innerHTML=kopf('phrases','Corrigé',zu?'Les vingt minutes sont écoulées':`Copie rendue en ${restText(d)}`)+`<main class="breite" ${papier?'data-halt':''} style="padding-bottom:60px"><div class="ankunft" style="padding-block:26px 10px"><div class="gz"><b data-p>${summe()}</b><span>sur 20<br>${papier?'Cocher ce qui est juste sur la feuille.':'Barème d\u2019entraînement'}</span></div></div>
  ${xs.map((x,i)=>{const v=V[i];return `<section class="blatt"><p class="leise" lang="de">${esc(rohText(x))}</p>${papier?'':v.leer?'<p class="leise">Pas de réponse.</p>':v.ok?`<p class="frage" lang="de" style="font-size:24px">${esc(E.tx[i].trim())}</p>`:vergleich(E.tx[i],v.ref)}<div class="reihe" style="flex-wrap:nowrap;align-items:flex-start">${spk(rein(x.s))}${modell(x,v&&v.ok===2?v.ref:null)}</div><p class="ueb">${esc(x.f)}</p><p class="erkl">${v&&v.warum?esc(v.warum)+' ':''}${v&&v.eigen?'Votre ordre se comprend, celui-ci est plus courant. ':''}${esc(x.w)}</p><div class="pkt">${KRIT.map(([c,n])=>papier?`<label><input type="checkbox" data-i="${i}" data-c="${c}">${n}</label>`:`<span class="${K[i][c]?'g':'f'}">${n} ${K[i][c]?1:0}</span>`).join('')}</div>${x.v.length?`<p class="klein leise" lang="de">${x.v.slice(0,2).map(esc).join('<br>')}</p>`:''}</section>`;}).join('')}
  <div class="reihe" style="margin-top:24px">${papier?'<button class="knopf gross" data-sp>Enregistrer la note</button>':''}${wt?`<button class="knopf ${papier?'hell':'gross'}" data-wt>${esc(wt.t)} ${I.vor}</button>`:''}<button class="knopf ${papier||wt?'hell':'gross'}" data-zu="">Accueil</button><button class="knopf hell" data-neu>Autre examen blanc</button></div></main>`;
  scrollTo(0,0);
  app.querySelectorAll('[data-c]').forEach(c=>c.onchange=()=>{K[+c.dataset.i][c.dataset.c]=c.checked?1:0;app.querySelector('[data-p]').textContent=summe();});
  const sp=app.querySelector('[data-sp]');if(sp)sp.onclick=()=>{buche();sp.disabled=true;sp.textContent='Note enregistrée';app.querySelectorAll('[data-c]').forEach(c=>c.disabled=true);};
  app.querySelector('[data-neu]').onclick=()=>examSeite();const wk=app.querySelector('[data-wt]');if(wk)wk.onclick=()=>{if(papier)buche();wt.go();};
}
