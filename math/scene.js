'use strict';
/* Une scène par question. Les objets restent dans le même SVG pendant la correction. */
(()=>{
const O=window.MathObjects,E=window.MathExercises, $=id=>document.getElementById(id), reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const ns='http://www.w3.org/2000/svg';
const svg=(body,w=320,h=160)=>`<svg class="stable-scene" viewBox="0 0 ${w} ${h}" xmlns="${ns}" role="img">${body}</svg>`;
let shape='brick';
const piece=(x,y,c='#397aa9',i=0)=>`<g class="piece object-mark" data-i="${i}" data-x="${x}" data-y="${y}" transform="translate(${x} ${y})">${O.mark(shape,c,12)}</g>`;
const brick=piece,circle=piece;
const FLASH_MS=380;
const pos=(n,total=10,y=110)=>Array.from({length:n},(_,i)=>[160+(i%Math.min(total,5)-(Math.min(total,5)-1)/2)*42,y+Math.floor(i/Math.min(total,5))*33]);
const grid=(total,y=110)=>pos(total,total,y).map(([x,y])=>`<rect class="cell" x="${x-19}" y="${y-15}" width="38" height="30" rx="5" fill="#fafbf8" stroke="#9bb1a5" stroke-width="1.3"/>`).join('');
function scatter(q){if(q.answer===0)return [];const doc=new DOMParser().parseFromString(q.visual,'image/svg+xml');return [...doc.querySelectorAll('circle')].map(c=>[35+Number(c.getAttribute('cx'))*.83,12+Number(c.getAttribute('cy'))*.54]);}
// Ordre de dénombrement : abscisse initiale, puis ordonnée initiale en cas d’égalité.
// Ne jamais utiliser la position animée : l’ordre reste stable pendant toute la correction.
function orderedPieces(host){return [...host.querySelectorAll('.piece')].sort((a,b)=>Number(a.dataset.x)-Number(b.dataset.x)||Number(a.dataset.y)-Number(b.dataset.y)||Number(a.dataset.i)-Number(b.dataset.i));}
let scene=null;
function reset(){scene=null;}
function mount(q,objectType){reset();shape=O.normalize(objectType);let host=$('visual');host.className='visual scene-'+q.id;host.innerHTML='';scene={q,host,solved:false};
 if(q.id==='count'){let points=scatter(q),total=Math.max(5,q.max);host.innerHTML=svg(`<g class="target-grid" opacity="0">${grid(total,110)}</g>${points.map(([x,y],i)=>brick(x,y,'#397aa9',i)).join('')}`);scene.target=pos(q.answer,total,110);host.querySelector('svg').setAttribute('aria-label',O.text('Des briques bleues à compter',shape));}
 else if(q.kind==='build'){let total=Math.max(3,q.max);host.innerHTML=`<div class="build-work"><span class="big-number">${q.answer}</span><div class="build-board">${svg(grid(total,49)+pos(total,total,49).map(([x,y],i)=>`<g class="build-piece" data-i="${i}" opacity="0">${brick(x,y,'#397aa9',i)}</g>`).join(''),320,112).replace('viewBox="0 0 320 112"','viewBox="45 0 230 112"')}</div><div class="build-adjust"><button id="plus" aria-label="${O.text('Ajouter une brique',shape)}">+</button><button id="minus" aria-label="${O.text('Enlever une brique',shape)}">−</button></div></div>`;}
 else if(q.flash){host.innerHTML=`<div class="flash-stage"><div class="flash-points" aria-hidden="true">${q.visual}</div><div class="flash-shutter" aria-hidden="true"><span>?</span><i></i></div></div>`;}
 else if(['parts','add','double'].includes(q.id)){let groups=new DOMParser().parseFromString(q.visual,'text/html').querySelectorAll('svg');let points=[];groups.forEach((g,k)=>{let vb=g.getAttribute('viewBox').split(' ').map(Number);g.querySelectorAll('circle').forEach(c=>points.push([15+k*155+Number(c.getAttribute('cx'))/vb[2]*135,12+Number(c.getAttribute('cy'))/vb[3]*65,k?'#c77435':'#397aa9']));});let total=Math.max(5,q.answer);host.innerHTML=svg(`<g class="target-grid" opacity="0">${grid(total,110)}</g><text class="join-sign" x="160" y="48" text-anchor="middle" font-size="21" fill="#526963">+</text>${points.map(([x,y,c],i)=>circle(x,y,c,i)).join('')}`);scene.target=pos(q.answer,total,110);}
 else if(q.id==='frame'){host.innerHTML=q.visual;let g=host.querySelector('svg');let cells=[...g.querySelectorAll('rect')],n=g.querySelectorAll('circle').length;cells.slice(n).forEach((r,i)=>{let c=document.createElementNS(ns,'circle');c.setAttribute('cx',Number(r.getAttribute('x'))+23);c.setAttribute('cy',Number(r.getAttribute('y'))+23);c.setAttribute('r',15);c.setAttribute('fill','#c77435');c.setAttribute('opacity','0');c.classList.add('new-dot');g.append(c);});}
 else if(q.id==='hide'){let total=q.max,visible=total-q.answer;let cells=Array.from({length:total},(_,i)=>[22+i%5*29,40+Math.floor(i/5)*33]);host.innerHTML=svg(cells.map(([x,y],i)=>circle(x,y,'#397aa9',i)).join('')+`<g class="cup" opacity="0"><rect x="169" y="18" width="145" height="100" rx="13" fill="#e5eae2" stroke="#9bb1a5" stroke-width="2"/><text x="241" y="78" text-anchor="middle" font-size="34" fill="#526963">?</text></g>`,320,135);scene.visible=visible;scene.hidden=false;}
 else if(q.id==='neighbor'){host.innerHTML=q.help;}
 else if(['mentalAdd','mentalRemove','mentalMissing','story','spoken'].includes(q.id)){host.innerHTML=`<div class="layered-scene"><div class="scene-main">${q.visual}</div><div class="scene-support" aria-hidden="true">${q.help}</div></div>`;}
 else host.innerHTML=q.visual;
 O.decorate(host,shape);for(const n of host.querySelectorAll('[aria-label]'))n.setAttribute('aria-label',O.text(n.getAttribute('aria-label'),shape));
 return scene;
}
function flash(open){if(!scene)return 0;const stage=scene.host.querySelector('.flash-stage');if(!stage)return 0;const changed=stage.classList.contains('open')!==open;stage.classList.toggle('open',open);scene.host.querySelector('.flash-points')?.setAttribute('aria-hidden',String(!open));return changed&&!reduce()?FLASH_MS:0;}
function hideCover(open){if(!scene||scene.q.id!=='hide')return;let cup=scene.host.querySelector('.cup');if(!open){if(scene.hidden)return;scene.hidden=true;cup.style.opacity='1';cup.style.transform='translateY(0)';scene.host.querySelectorAll('.piece').forEach((p,i)=>{if(i>=scene.visible){let j=i-scene.visible;p.style.transition='transform 330ms ease';p.style.transform=`translate(${184+j%5*28}px,${42+Math.floor(j/5)*33}px)`;}});}else{cup.style.opacity='0';cup.style.transform='translateY(-13px)';}}
function build(n,animate=true){scene?.host.querySelectorAll('.build-piece').forEach((p,i)=>{if(!animate)p.style.transition='none';p.style.opacity=i<n?'1':'0';p.style.transform=i<n?'translateY(0)':'translateY(-7px)';if(!animate){p.getBoundingClientRect();p.style.transition='';}});}
function reveal(){if(!scene)return 0;if(scene.solved)return Math.max(0,(scene.until||0)-performance.now());let {q,host,target}=scene;scene.solved=true;let fast=reduce();const duration=ms=>{scene.until=performance.now()+ms;return ms;};
 if(target){host.querySelector('.target-grid').style.opacity='1';host.querySelector('.join-sign')?.classList.add('faded');let pieces=orderedPieces(host);pieces.forEach((p,i)=>{let [x,y]=target[i];p.style.transition=fast?'none':`transform 420ms ease-in-out ${180+i*420}ms`;p.style.transform=`translate(${x}px,${y}px)`;});return duration(fast?0:pieces.length?180+pieces.length*420:350);}
 if(q.flash){return duration(flash(true));}
 if(q.id==='hide'){hideCover(true);return fast?0:320;}
 if(q.id==='frame'){let nodes=[...host.querySelectorAll('.new-dot')];nodes.forEach((p,i)=>{p.style.transition=fast?'none':`opacity 240ms ease ${i*180}ms`;p.style.opacity='1';});return duration(fast?0:nodes.length*180+240);}
 if(q.id==='sequence'||q.id==='neighbor'){let m=host.querySelector('.missing');if(m){m.textContent=q.answer;m.classList.add('filled');}return 0;}
 let support=host.querySelector('.scene-support');if(support){support.classList.add('shown');support.setAttribute('aria-hidden','false');return fast?0:250;}
 return 0;
}
function canCount(){return !!scene?.target;}
function beginCount(){if(!canCount())return;scene.solved=true;scene.host.querySelector('.target-grid').style.opacity='1';scene.host.querySelector('.join-sign')?.classList.add('faded');}
function countStep(i){if(!canCount())return;const p=orderedPieces(scene.host)[i],t=scene.target[i];if(!p||!t)return;p.style.transition=reduce()?'none':'transform 420ms ease-in-out';p.style.transform=`translate(${t[0]}px,${t[1]}px)`;}
function hint(){if(!scene)return 0;if(scene.q.flash){return flash(true);}if(scene.q.id==='hide')return 0;return reveal();}
window.MathScene={mount,reset,flash,hideCover,build,reveal,hint,canCount,beginCount,countStep};
})();
