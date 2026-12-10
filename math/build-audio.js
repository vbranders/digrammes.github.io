// Liste déterministe des phrases rencontrées dans les exercices.
require('./exercices.js');require('./objects.js');
let phrases=new Set(['Appuie sur voir. Observe les points, puis choisis combien tu en as vu.','Appuie sur voir.','Combien de points as-tu vus ?','Regarde les points à nouveau.','Il en manque encore.','Il y en a un peu trop.','Bien joué !','Tu as trouvé !','Bravo !','C’est ça !','Belle réussite !','Regardons ensemble.','Série terminée. Tu peux faire une pause.']);
let seed=12345678;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(const l of MathExercises.levels)for(const a of l.activities)for(const [m] of a.range)for(let i=0;i<10000;i++){let q=MathExercises.make(a.id,m);for(let t of [q.say,q.previewSay,q.hint,q.correction])if(t)phrases.add(t);}
for(let i=0;i<=10;i++)phrases.add(`Fais ${i} brique${i===1?'':'s'}. Compte les briques.`);
phrases.add('Regarde les points.');phrases.add('Tu peux compter ou reconnaître les points.');
const all=new Set();for(const t of MathObjects.types)for(const p of phrases)all.add(MathObjects.text(p,t));
require('fs').writeFileSync(process.argv[2]||'/tmp/je-calcule-phrases.json',JSON.stringify([...all].sort()));
