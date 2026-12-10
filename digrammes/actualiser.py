#!/usr/bin/env python3
"""Contrôle et régénère la banque de lecture. Python 3 ; dépendances facultatives pour les PDF."""
from pathlib import Path
import argparse, base64, html, json, re, sys, unicodedata
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--verifier', action='store_true', help='Contrôler sans modifier les fichiers')
parser.add_argument('--autonome', type=Path, help='Créer aussi un HTML autonome')
parser.add_argument('--sans-pdf', action='store_true', help='Régénérer le site sans les PDF')
args = parser.parse_args()
errors, warnings = [], []
def image_key(s):
    return ''.join(
        c for c in unicodedata.normalize('NFD', s.lower())
        if not unicodedata.combining(c)
    )
formats = {'.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'}
def find_images(d, mot):
    return [
        p for p in (root/'images'/d).glob('*')
        if p.is_file()
        and p.suffix.lower() in formats
        and image_key(p.stem) == image_key(mot)
    ]
def fail(message): errors.append(message)
def stop():
    if errors:
        for e in errors: print('ERREUR : '+e, file=sys.stderr)
        print('Aucun fichier généré. Corrigez les erreurs puis relancez.', file=sys.stderr)
        sys.exit(1)
def letters(s): return isinstance(s,str) and bool(re.fullmatch(r'[^\W\d_]+',s)) and s == s.lower() and unicodedata.normalize('NFC',s)==s
try:
    config=json.loads((root/'digrammes.json').read_text(encoding='utf-8-sig'))
    if not isinstance(config,list) or not config: raise ValueError('liste vide ou invalide')
    for d in config:
        if not isinstance(d,dict) or not letters(d.get('son')) or len(d['son'])!=2 or not letters(d.get('exemple')) or not re.fullmatch(r'#[0-9a-fA-F]{6}',str(d.get('couleur'))): raise ValueError(f'Entrée invalide : {d!r}')
    sons=[d['son'] for d in config]
    if len(set(sons))!=len(sons): raise ValueError('digramme en double')
except (OSError,ValueError,TypeError) as e: sys.exit(f'ERREUR digrammes.json : {e}')
listes,annotations={},{}
for d in sons:
    listes[d]=[]
    try: lignes=(root/f'{d}.txt').read_text(encoding='utf-8-sig').splitlines()
    except (OSError,UnicodeError) as e: fail(f'{d}.txt : {e}'); continue
    for n,ligne in enumerate(lignes,1):
        ligne=unicodedata.normalize('NFC',ligne.strip())
        if not ligne: continue
        mot=ligne.replace('(','').replace(')','')
        if not re.fullmatch(r'(?:[^\W\d_]|\([^\W\d_]+\))+',ligne) or not letters(mot):
            fail(f'{d}.txt ligne {n} : annotation invalide : {ligne!r}'); continue
        if mot in listes[d]: fail(f'{d}.txt ligne {n} : doublon {mot!r}')
        if mot in annotations and annotations[mot]!=ligne: fail(f'Annotations différentes pour {mot!r}')
        annotations[mot]=ligne; listes[d].append(mot)
    if not listes[d]: fail(f'{d}.txt : aucun mot')
    if any(d not in m for m in listes[d]): fail(f'{d}.txt : contient un mot sans {d!r}')
    for f in (root/'images'/d).glob('*'):
        if f.is_file() and f.suffix.lower() in formats and image_key(f.stem) not in {image_key(m) for m in listes[d]}: warnings.append(f'Image inutilisée : {f.relative_to(root)}')

def image_ok(p):
    data=p.read_bytes(); ext=p.suffix.lower()
    if ext=='.svg':
        if re.search(br'<!DOCTYPE|<!ENTITY',data,re.I): raise ValueError('DTD ou entité interdite')
        tree=ET.fromstring(data)
        if tree.tag not in ('svg','{http://www.w3.org/2000/svg}svg') or not len(tree): raise ValueError('SVG vide ou invalide')
        for e in tree.iter():
            if e.tag.split('}')[-1].lower() in ('script','foreignobject'): raise ValueError('SVG actif interdit')
            for k,v in e.attrib.items():
                local=k.split('}')[-1].lower()
                if local.startswith('on') or (local=='href' and not v.startswith('#')): raise ValueError('référence externe ou événement interdit')
    elif ext=='.png' and not (data.startswith(b'\x89PNG\r\n\x1a\n') and len(data)>33 and data[12:16]==b'IHDR' and b'IEND' in data[-12:]): raise ValueError('signature/structure PNG invalide')
    elif ext in ('.jpg','.jpeg') and not (data.startswith(b'\xff\xd8\xff') and data.endswith(b'\xff\xd9')): raise ValueError('signature JPEG invalide')
    elif ext=='.webp' and not (len(data)>16 and data[:4]==b'RIFF' and data[8:12]==b'WEBP' and int.from_bytes(data[4:8],'little')+8==len(data)): raise ValueError('signature/longueur WebP invalide')
    return data
resultat=[]; seen_paths=set()
for mot in dict.fromkeys(m for d in sons for m in listes[d]):
    ds=[d for d in sons if d in mot]
    if not ds or any((mot in listes[d])!=(d in mot) for d in sons): fail(f'{mot!r} doit figurer dans ces listes et seulement celles-ci : {ds}'); continue
    # Les graphèmes sélectionnés doivent être non chevauchants et ne pas être coupés par des parenthèses.
    occurrences=[(i,i+len(d),d) for d in ds for i in range(len(mot)) if mot.startswith(d,i)]
    if any(a[0]<b[1] and b[0]<a[1] for i,a in enumerate(occurrences) for b in occurrences[i+1:]): fail(f'{mot!r} : digrammes chevauchants, non pris en charge')
    visible=re.sub(r'\([^()]+\)','|',annotations[mot])
    if any(visible.count(d)!=mot.count(d) for d in ds): fail(f'{mot!r} : annotation coupe ou masque un digramme')
    paths=[]; data_list=[]
    for d in ds:
        candidates=find_images(d, mot)
        if len(candidates)!=1: fail(f'images/{d}/{mot} : '+('image manquante' if not candidates else 'plusieurs formats, gardez une seule image')); continue
        p=candidates[0];paths.append(p);seen_paths.add(p)
        try: data_list.append(image_ok(p))
        except (OSError,ValueError,ET.ParseError) as e: fail(f'{p.relative_to(root)} : {e}')
    if len(data_list)>1 and any(b!=data_list[0] for b in data_list[1:]): warnings.append(f'{mot} : images différentes entre dossiers ; le jeu utilise la première')
    if paths: resultat.append({'word':mot,'annotated':annotations[mot],'digraphs':ds,'image':paths[0].relative_to(root).as_posix()})
for d in config:
    if d['exemple'] not in listes[d['son']]: fail(f"{d['son']} : exemple {d['exemple']!r} absent de sa liste")
for w in warnings: print('ATTENTION : '+w)
stop()
print(f'OK : {len(sons)} digrammes, {len(resultat)} mots distincts, {len(seen_paths)} fichiers images contrôlés.')
if args.verifier: sys.exit(0)
if not args.sans_pdf:
    try:
        from imprimer import generer_pdf
        generer_pdf(root, config, listes, annotations, find_images)
    except ImportError as e:
        sys.exit(f'PDF : dépendance manquante ({e}). Installez : python3 -m pip install reportlab svglib Pillow ; ou utilisez --sans-pdf.')
    except Exception as e:
        sys.exit(f'ERREUR génération PDF : {e}')
def js(items):
    return '// Généré par actualiser.py ; ne pas modifier.\nwindow.DIGRAMMES = '+json.dumps(config,ensure_ascii=False,indent=2)+';\nwindow.MOTS = '+json.dumps(items,ensure_ascii=False,indent=2)+';\n'
def atomic(p,s):
    temp=p.with_name(p.name+'.tmp');temp.write_text(s,encoding='utf-8');temp.replace(p)
# Planche de contrôle pour les adultes : le navigateur décode réellement les images.
rows=[]
pdf_links = ''
if not args.sans_pdf:
        pdf_links = (
        '<section class="print-panel">'
        '<h2>Version papier</h2>'
        '<details style="color:#b00020;margin-bottom:16px">'
        '<summary style="cursor:pointer;font-weight:600">'
        'Réglages impression'
        '</summary>'
        '<h3>Format A4 classique</h3>'
        '<ul>'
        '<li>Papier A4, orientation portrait</li>'
        '<li>Taille réelle (100 %)</li>'
        '<li>Recto ou recto-verso, bord long</li>'
        '</ul>'
        '<h3>Format livret A5</h3>'
        '<ul>'
        '<li>Papier A4, orientation paysage</li>'
        '<li>Recto-verso, retournement sur le <b>bord court</b></li>'
        '<li>Taille réelle (100 %)</li>'
        '<li>Une page PDF par face</li>'
        '<li>Ne pas activer le mode livret de l’imprimante</li>'
        '<li>Ne pas supprimer les pages blanches</li>'
        '</ul>'
        '<p>Superposer les feuilles dans leur ordre, couverture '
        'à l’extérieur, puis les plier ensemble au milieu.</p>'
        '</details>'
        '<a class="back-link" href="pdf/tous-a4.pdf">'
        'Tous les mots — PDF A4</a>'
        '</section>'
    )
for d in sons:
    rows.append(f'<h2 class="group-title">{d} <small>— {len(listes[d])} mots</small></h2>')
    if not args.sans_pdf:
        rows.append(f'<div class="group-print"><a class="back-link" href="pdf/{d}-a4.pdf">PDF A4</a> <a class="back-link" href="pdf/{d}-livret.pdf">PDF livret A5</a></div>')
    for mot in listes[d]:
        p=find_images(d, mot)[0]
        src=html.escape(p.relative_to(root).as_posix(),quote=True)
        rows.append(f'<figure><img loading="lazy" decoding="async" src="{src}" alt="" onerror="this.parentElement.classList.add(\'error\');this.alt=\'IMAGE INDISPONIBLE\'"><figcaption>{html.escape(annotations[mot])} · {d}</figcaption></figure>')
review='<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Contrôle des illustrations</title><style>body{font:16px system-ui;margin:24px;color:#203a43}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}figure{margin:0;padding:12px;border:1px solid #ddd;border-radius:8px;text-align:center}img{width:100%;height:110px;object-fit:contain}.error{border:3px solid #b00020;background:#fee}figcaption{margin-top:8px}.back-link{display:inline-flex;padding:11px 15px;border:1px solid #cedbd4;border-radius:12px;background:white;color:#203a43;text-decoration:none;font-weight:600;margin-bottom:20px}.back-link:hover{background:#e7efea}.group-title{grid-column:1/-1;margin:24px 0 0;padding-bottom:8px;border-bottom:1px solid #cedbd4}.group-title small{font-size:15px;font-weight:400}.group-print{grid-column:1/-1}.group-print .back-link{margin-bottom:0}.print-panel{background:#f4f5ee;border:1px solid #cedbd4;border-radius:12px;padding:12px 16px}.print-panel h2{margin-top:0}</style><a class="back-link" href="./index.html">← Revenir à la lecture</a><h1>Contrôle des illustrations — adulte</h1><p>Vérifiez que chaque dessin est visible et représente le mot. Les images illisibles sont encadrées en rouge. Les mots mixtes apparaissent dans chaque dossier.</p>'+pdf_links+'<main>'+''.join(rows)+'</main></html>'
atomic(root/'mots.js',js(resultat));atomic(root/'controle-images.html',review)
if args.autonome:
    for item in resultat:
        p=root/item['image']; item['image']='data:'+formats[p.suffix.lower()]+';base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
    page=(root/'index.html').read_text(encoding='utf-8')
    page=page.replace('<link rel="stylesheet" href="style.css">','<style>'+(root/'style.css').read_text(encoding='utf-8')+'</style>').replace('<script defer src="mots.js"></script>','<script>'+js(resultat)+'</script>').replace('<script defer src="app.js"></script>','').replace('</body>','<script>'+(root/'app.js').read_text(encoding='utf-8')+'</script>\n</body>')
    atomic(args.autonome,page)
    print(f'HTML autonome : {args.autonome}')
print('mots.js et controle-images.html régénérés.')
