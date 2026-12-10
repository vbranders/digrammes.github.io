// Add the object-specific variants to the existing dictionary.
require('./objects.js');global.window=global;require('./audio.js');
const map=window.MathAudio;const phrases=new Set([...Object.keys(map),'Regarde les points.','Tu peux compter ou reconnaître les points.','Appuie sur voir. Observe les points, puis choisis combien tu en as vu.']);
const missing=new Set();for(const t of MathObjects.types)for(const p of phrases){const text=MathObjects.text(p,t);if(!map[text])missing.add(text);}
require('fs').writeFileSync(process.argv[2]||'/tmp/je-calcule-v3-missing.json',JSON.stringify([...missing].sort()));
