'use strict';
(() => {
const $=id=>document.getElementById(id);
const config=window.DIGRAMMES;
const colors=new Map(config.map(d=>[d.son,d.couleur]));
const choices=document.querySelector('.choices');
for(const [i,d] of config.entries()){
  const label=document.createElement('label');label.className='choice';label.style.color=d.couleur;label.style.setProperty('--tint',d.couleur+'12');
  const input=document.createElement('input');input.type='checkbox';input.value=d.son;input.checked=i===0;
  const check=document.createElement('span');check.className='checkmark';check.setAttribute('aria-hidden','true');
  const sound=document.createElement('span');sound.className='choice-sound';sound.textContent=d.son;
  const example=document.createElement('span');
  example.className='example';
  example.textContent='comme dans ';

  const exampleWord=document.createElement('span');
  exampleWord.className='example-word';
  exampleWord.textContent=d.exemple;
  example.append(exampleWord);
  label.append(input,check,sound,example);choices.append(label);
}
const checks=[...document.querySelectorAll('.choice input')];
const soundPattern=new RegExp('(\\([^()]+\\)|'+config.map(d=>d.son).sort((a,b)=>b.length-a.length).join('|')+')','g');
const screens=['setup','exercise','finish'];
let mode='setup', deck=[], index=0, shown=false, active=[], useColor=true;
const PARENT_PIN = '1234'; // Modifier ici pour changer le code parental.
const SESSION_KEY = 'je-lis-digrammes-v3';
let requireFull=false, restoring=false;
function saveSession(){
  if(restoring)return;
  try{
    if(mode==='setup'){sessionStorage.removeItem(SESSION_KEY);return;}
    sessionStorage.setItem(SESSION_KEY,JSON.stringify({mode,words:deck.map(m=>m.word),index,shown,active,useColor,shuffle:$('shuffle').checked,lowercase:$('lowercase').checked,requireFull}));
  }catch(err){/* Le stockage local peut être indisponible. */}
}

const selected=()=>checks.filter(c=>c.checked).map(c=>c.value);
const eligible=ds=>window.MOTS.filter(m=>m.digraphs.every(d=>ds.includes(d)));
function count(){const n=eligible(selected()).length;$('wordCount').textContent=n===0?'Sélectionnez au moins un digramme.':`${n} mot${n>1?'s':''} dans cette série`;$('start').disabled=n===0;}
function setMode(next){mode=next;for(const s of screens)$(s).hidden=s!==next;$('settingsButton').hidden=next==='setup';}
function shuffled(arr){arr=arr.slice();for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;}
function start(){active=selected();const words=eligible(active);if(!words.length)return;useColor=$('highlight').checked;deck=$('shuffle').checked?shuffled(words):words.slice();const chips=$('sessionSounds');chips.replaceChildren();for(const d of active){const chip=document.createElement('span');chip.className='sound-tag';chip.style.color=colors.get(d);chip.style.background=colors.get(d)+'18';chip.textContent=d;chips.append(chip);}setMode('exercise');go(0);}
const imageCache = new Map();

function preloadImages() {
    for (const i of [index, index + 1, index + 2, index - 1]) {
        const item = deck[i];

        if (!item || imageCache.has(item.image)) continue;

        const img = new Image();
        imageCache.set(item.image, img);

        img.onerror = () => imageCache.delete(item.image);
        img.src = item.image;
    }
}
function renderWord(item){
  const el=$('word');el.replaceChildren();
  // Les lettres entre parenthèses sont annotées dans les fichiers TXT.
  for(const part of item.annotated.split(soundPattern)){
    if(!part)continue;
    const span=document.createElement('span');
    if(part.startsWith('(')){span.textContent=part.slice(1,-1);span.className='silent';}
    else{span.textContent=part;if(useColor&&active.includes(part))span.style.color=colors.get(part);}
    el.append(span);
  }
}
function go(i){if(i<0||i>=deck.length)return;index=i;shown=false;setMode('exercise');renderWord(deck[i]);preloadImages();$('counter').textContent=`${i+1} / ${deck.length}`;$('progress').setAttribute('aria-valuemax',deck.length);$('progress').setAttribute('aria-valuenow',i+1);$('progressFill').style.width=`${(i+1)/deck.length*100}%`;$('previous').disabled=i===0;updateAnswer();$('card').focus({preventScroll:true});saveSession();}
function updateAnswer(){const item=deck[index];$('card').classList.toggle('revealed',shown);$('answer').hidden=!shown;$('imageError').hidden=true;$('picture').hidden=false;$('instruction').textContent=shown?'Voici l’image.':'Lis le mot.';$('reveal').hidden=shown;$('next').hidden=!shown;$('reread').hidden=!shown;$('previous').parentElement.classList.toggle('after-answer',shown);$('next').querySelector('span:first-child').textContent=index===deck.length-1?'Terminer':'Suivant';$('next').setAttribute('aria-label',index===deck.length-1?'Terminer la série':'Mot suivant');$('keyboardHint').textContent=shown?'Espace : continuer  ·  R : relire  ·  ← : précédent':'Appuie sur Espace pour voir l’image.';if(shown){$('picture').alt=item.word;$('picture').src=item.image;}else{$('picture').removeAttribute('src');$('picture').alt='';}}
function reveal(){if(mode!=='exercise')return;shown=!shown;updateAnswer();$('card').focus({preventScroll:true});saveSession();}
function advance(){if(mode!=='exercise'||!shown)return;if(index===deck.length-1){$('finishText').textContent=`Tu as parcouru la série de ${deck.length} mots.`;setMode('finish');$('restart').focus({preventScroll:true});saveSession();}else go(index+1);}
function back(){if(mode==='exercise'&&index>0)go(index-1);}
function restart(){setMode('exercise');go(0);}
function settings(){askParent('Accéder aux réglages',()=>{setMode('setup');saveSession();count();$('start').focus({preventScroll:true});});}
checks.forEach(c=>c.addEventListener('change',count));$('start').addEventListener('click',start);$('reveal').addEventListener('click',reveal);$('reread').addEventListener('click',reveal);$('previous').addEventListener('click',back);$('next').addEventListener('click',advance);$('restart').addEventListener('click',restart);$('lastWord').addEventListener('click',()=>go(deck.length-1));$('changeSounds').addEventListener('click',settings);$('settingsButton').addEventListener('click',settings);
$('picture').addEventListener('error',()=>{if(shown){$('picture').hidden=true;$('imageError').hidden=false;}});
window.addEventListener('keydown',e=>{if($('parentDialog').open||$('resumeDialog').open)return;if(e.altKey||e.ctrlKey||e.metaKey)return;if(mode!=='exercise')return;if(![' ','ArrowLeft','ArrowRight','r','R'].includes(e.key))return;e.preventDefault();if(e.repeat)return;switch(e.key){case ' ':shown?advance():reveal();break;case 'ArrowLeft':back();break;case 'ArrowRight':advance();break;case 'r':case 'R':if(shown)reveal();break;}});
const fullscreen=$('fullscreen'), parentDialog=$('parentDialog'), resumeDialog=$('resumeDialog');
let parentAction=null, previousFocus=null;
function askParent(reason,action){
  if(parentDialog.open)return;
  previousFocus=document.activeElement;parentAction=action;
  $('parentReason').textContent=reason+' : saisissez le code parental.';
  $('parentPin').value='';$('pinError').hidden=true;$('parentPin').removeAttribute('aria-invalid');
  parentDialog.showModal();$('parentPin').focus();
}
function cancelParent(){
  parentAction=null;parentDialog.close();$('parentPin').value='';
  if(requireFull&&!document.fullscreenElement&&mode!=='setup')showResume();
  else if(mode==='exercise')$('card').focus({preventScroll:true});
  else previousFocus?.focus({preventScroll:true});
}
$('cancelPin').addEventListener('click',cancelParent);
$('galleryButton').addEventListener('click', () => {
    askParent('Consulter les illustrations', () => {
        window.location.href = './controle-images.html';
    });
});
parentDialog.addEventListener('cancel',e=>{e.preventDefault();cancelParent();});
$('parentPin').addEventListener('input',()=>{$('pinError').hidden=true;$('parentPin').removeAttribute('aria-invalid');});
$('parentForm').addEventListener('submit',e=>{
  e.preventDefault();
  if($('parentPin').value!==PARENT_PIN){$('pinError').hidden=false;$('parentPin').setAttribute('aria-invalid','true');$('parentPin').value='';$('parentPin').focus();return;}
  const action=parentAction;parentAction=null;parentDialog.close();$('parentPin').value='';action?.();
  if(mode==='exercise'&&!resumeDialog.open)$('card').focus({preventScroll:true});
});
function showResume(){if(!resumeDialog.open&&!parentDialog.open){$('resumeError').hidden=true;resumeDialog.showModal();$('resumeFull').focus();}}
resumeDialog.addEventListener('cancel',e=>e.preventDefault());
function syncFull(){
  const full=!!document.fullscreenElement;
  $('fullscreenLabel').textContent=full?'Quitter le plein écran':'Plein écran';
  fullscreen.setAttribute('aria-label',full?'Quitter le plein écran':'Activer le plein écran');
  if(full){requireFull=true;if(resumeDialog.open)resumeDialog.close();saveSession();}
  else if(requireFull&&mode!=='setup')showResume();
}
async function enterFull(){
  try{await document.documentElement.requestFullscreen();syncFull();if(mode==='exercise')$('card').focus({preventScroll:true});}
  catch(err){if(resumeDialog.open)$('resumeError').hidden=false;else alert('Le plein écran est indisponible dans ce navigateur.');}
}
async function authorizedExit(){
  requireFull=false;saveSession();if(resumeDialog.open)resumeDialog.close();
  try{if(document.fullscreenElement)await document.exitFullscreen();}catch(err){alert('Impossible de quitter le plein écran depuis le site.');}
  if(mode==='exercise')$('card').focus({preventScroll:true});
}
$('resumeFull').addEventListener('click',enterFull);
$('allowWindow').addEventListener('click',()=>{resumeDialog.close();askParent('Continuer sans plein écran',authorizedExit);});
if(!document.documentElement.requestFullscreen||!document.fullscreenEnabled){fullscreen.hidden=true;}else{
  fullscreen.addEventListener('click',()=>{
    if(document.fullscreenElement)askParent('Quitter le plein écran',authorizedExit);
    else enterFull();
  });
  document.addEventListener('fullscreenchange',syncFull);
}
function restoreSession(){
  try{
    const session=JSON.parse(sessionStorage.getItem(SESSION_KEY)||'null');
    if(!session||!['exercise','finish'].includes(session.mode)||!Array.isArray(session.words)||!Array.isArray(session.active))return;
    const words=session.words.map(w=>window.MOTS.find(m=>m.word===w));
    if(!words.length||words.some(w=>!w)||!Number.isInteger(session.index)||session.index<0||session.index>=words.length)return;
    restoring=true;active=session.active;useColor=!!session.useColor;requireFull=!!session.requireFull;
    checks.forEach(c=>c.checked=active.includes(c.value));$('highlight').checked=useColor;$('shuffle').checked=!!session.shuffle;
    $('lowercase').checked = session.lowercase ?? true;
    start();deck=words;go(session.index);
    shown=!!session.shown;updateAnswer();
    if(session.mode==='finish'){$('finishText').textContent=`Tu as parcouru la série de ${deck.length} mots.`;setMode('finish');}
    restoring=false;saveSession();
    if(requireFull&&!document.fullscreenElement)showResume();
  }catch(err){restoring=false;}
}
// Empêche les glissements et le menu contextuel accidentels pendant la lecture.
document.addEventListener('dragstart',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>{if(mode!=='setup')e.preventDefault();});
count();
restoreSession();
})();
