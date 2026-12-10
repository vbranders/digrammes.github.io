'use strict';
/* Une forme par série ; les positions, couleurs et quantités ne changent pas. */
(function(root){
 const types=['brick','round','star'];
 const words={brick:['brique','briques'],round:['rond','ronds'],star:['étoile','étoiles']};
 const normalize=t=>types.includes(t)?t:'brick';
 function text(s,t){if(typeof s!=='string')return s;t=normalize(t);const f=t!=='round',w=words[t];
  // Accords des phrases liées aux objets, sans toucher aux autres mots.
  return s.replace(/\b(\d+) (?:jetons?|points?|briques?)\b/g,(_,n)=>`${n} ${w[Number(n)===1?0:1]}`)
   .replace(/\bChaque (?:jeton|point|brique)\b/g,'Chaque '+w[0])
   .replace(/\bchaque (?:jeton|point|brique)\b/g,'chaque '+w[0])
   .replace(/\bun (?:jeton|point|brique)\b|\bune (?:jeton|point|brique)\b/g,(f?'une ':'un ')+w[0])
   .replace(/\b(?:Aucun|Aucune) (?:jeton|point|brique)\b/g,(f?'Aucune ':'Aucun ')+w[0])
   .replace(/\b(?:jetons|points|briques)\b/g,w[1]).replace(/\b(?:jeton|point|brique)\b/g,w[0])
   .replace(/\b(?:cachés|cachées)\b/g,f?'cachées':'cachés')
   .replace(/\b(?:barrés|barrées)\b/g,f?'barrées':'barrés')
   .replace(/\b(?:retirés|retirées)\b/g,f?'retirées':'retirés')
   .replace(/\b1 visibles\b/g,'1 visible').replace(/\b1 caché(?:s|es)\b/g,f?'1 cachée':'1 caché')
   .replace(/\b(?:vus|vues)\b/g,f?'vues':'vus')
   .replace(/\b(?:bleus|bleues)\b/g,f?'bleues':'bleus');
 }
 function mark(t,c,r=12){t=normalize(t);if(t==='round')return `<circle r="${r}" fill="${c}"/>`;if(t==='star'){let points=Array.from({length:10},(_,i)=>{let a=-Math.PI/2+i*Math.PI/5,d=i%2?r*.48:r*1.14;return `${(Math.cos(a)*d).toFixed(2)},${(Math.sin(a)*d).toFixed(2)}`;}).join(' ');return `<polygon points="${points}" fill="${c}" stroke-linejoin="round"/>`;}
 let k=r/12;return `<g transform="scale(${k})"><rect x="-14" y="-6" width="28" height="17" rx="3" fill="${c}"/><path d="M-12 5H12V9H-12Z" fill="#123b5a" opacity=".23"/><rect x="-10" y="-10" width="8" height="6" rx="2" fill="${c}" stroke="#193d57" stroke-opacity=".35"/><rect x="2" y="-10" width="8" height="6" rx="2" fill="${c}" stroke="#193d57" stroke-opacity=".35"/></g>`;
 }
 function decorate(host,t){t=normalize(t);if(t==='round')return;for(const c of host.querySelectorAll('circle:not(.object-mark circle)')){const g=document.createElementNS('http://www.w3.org/2000/svg','g');for(const a of c.attributes)if(!['cx','cy','r','fill'].includes(a.name))g.setAttribute(a.name,a.value);g.classList.add('object-mark');g.setAttribute('transform',`translate(${c.getAttribute('cx')||0} ${c.getAttribute('cy')||0})`);g.innerHTML=mark(t,c.getAttribute('fill')||'#397aa9',Number(c.getAttribute('r'))||12);c.replaceWith(g);}}
 root.MathObjects={types,normalize,text,mark,decorate};
})(typeof window!=='undefined'?window:globalThis);
