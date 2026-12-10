"""Génération des fiches de lecture et des livrets imposés pour le recto-verso."""
from pathlib import Path
from io import BytesIO
from functools import lru_cache
import re
import tempfile
import shutil


def generer_pdf(root, config, listes, annotations, find_images):
    # Imports différés : actualiser.py --verifier / --sans-pdf reste autonome.
    from PIL import Image, ImageOps
    from reportlab.pdfgen import canvas
    from reportlab.lib.pagesizes import A4, landscape
    from reportlab.lib.colors import HexColor
    from reportlab.lib.utils import ImageReader
    from reportlab.pdfbase.pdfmetrics import stringWidth, getAscentDescent
    from reportlab.graphics import renderPDF
    from svglib.svglib import svg2rlg

    colors = {d['son']: d['couleur'] for d in config}
    pattern = re.compile(r'(\([^()]+\)|' + '|'.join(re.escape(d) for d in colors) + r')')
    font = 'Helvetica-Bold'
    ink = '#203a43'
    silent = '#819094'

    @lru_cache(maxsize=None)
    def image_data(path):
        if path.suffix.lower() == '.svg':
            drawing = svg2rlg(str(path))
            if drawing is None or drawing.width <= 0 or drawing.height <= 0:
                raise ValueError(f'SVG non convertible : {path}')
            return ('svg', drawing, drawing.width, drawing.height)
        with Image.open(path) as source:
            im = ImageOps.exif_transpose(source).convert('RGBA')
            # Limite la taille des PDF sans modifier les illustrations originales.
            im.thumbnail((1400, 1400), Image.Resampling.LANCZOS)
            bg = Image.new('RGB', im.size, 'white')
            bg.paste(im, mask=im.getchannel('A'))
            data = BytesIO()
            bg.save(data, format='JPEG', quality=92, optimize=True)
            data.seek(0)
            return ('raster', ImageReader(data), *bg.size)

    def draw(c, page, w, h):
        if page is None:
            return
        kind, value = page
        if kind == 'cover':
            c.setFillColor(HexColor(ink))
            c.setFont(font, 24)
            c.drawCentredString(w/2, h*.64, 'Je lis les digrammes')
            c.setFillColor(HexColor(colors[value]))
            c.setFont(font, 95)
            c.drawCentredString(w/2, h*.43, value)
            c.setFillColor(HexColor(ink))
            c.setFont('Helvetica', 12)
            c.drawCentredString(w/2, h*.24, 'Lis le mot, puis tourne la page.')
        elif kind == 'word':
            annotated, selected = value
            parts = [(p[1:-1], silent) if p.startswith('(')
                     else (p, colors.get(p, ink) if selected is None or p == selected else ink)
                     for p in pattern.split(annotated) if p]
            total = sum(stringWidth(s, font, 1) for s, _ in parts)
            size = min(w*.27, w*.84/total)
            width = total*size
            asc, desc = getAscentDescent(font, size)
            x, y = (w-width)/2, h/2-(asc+desc)/2
            c.setFont(font, size)
            for s, color in parts:
                c.setFillColor(HexColor(color))
                c.drawString(x, y, s)
                x += stringWidth(s, font, size)
        elif kind == 'image':
            typ, image, iw, ih = image_data(value)
            scale = min(w*.82/iw, h*.77/ih)
            x, y = (w-iw*scale)/2, (h-ih*scale)/2
            if typ == 'svg':
                c.saveState()
                c.translate(x, y)
                c.scale(scale, scale)
                renderPDF.draw(image, c, 0, 0)
                c.restoreState()
            else:
                c.drawImage(image, x, y, iw*scale, ih*scale)

    def write(path, pages, booklet=False):
        w, h = landscape(A4) if booklet else A4
        c = canvas.Canvas(str(path), pagesize=(w,h), pageCompression=1)
        c.setTitle(path.stem.replace('-', ' '))
        if booklet:
            pages = list(pages)
            pages.extend([None] * (-len(pages) % 4))
            n = len(pages)
            # Recto puis verso, feuilles de l'extérieur vers l'intérieur.
            for i in range(n//4):
                for left, right in [(n-1-2*i, 2*i), (2*i+1, n-2-2*i)]:
                    for pos, k in enumerate((left, right)):
                        c.saveState()
                        c.translate(pos*w/2, 0)
                        draw(c, pages[k], w/2, h)
                        c.restoreState()
                    c.showPage()
        else:
            for page in pages:
                draw(c, page, w, h)
                c.showPage()
        c.save()

    def pages_for(d, words):
        pages = []
        for mot in words:
            pages.extend([('word', (annotations[mot], d)), ('image', find_images(d, mot)[0])])
        return pages

    target = root/'pdf'
    # Évite de publier une série de PDF incomplète si une conversion échoue.
    with tempfile.TemporaryDirectory(prefix='lecture-pdf-', dir=root) as tmp:
        staging = Path(tmp)
        all_pages = []
        seen = set()
        for d in colors:
            pages = pages_for(d, listes[d])
            write(staging/f'{d}-a4.pdf', pages)
            # Couverture recto et verso vide : chaque mot apparaît à droite,
            # sa réponse au dos, après avoir tourné cette page.
            write(staging/f'{d}-livret.pdf', [('cover', d), None] + pages, booklet=True)
            for i, mot in enumerate(listes[d]):
                if mot not in seen:
                    all_pages.extend([('word', (annotations[mot], None)), pages[i*2+1]])
                    seen.add(mot)
        write(staging/'tous-a4.pdf', all_pages)
        target.mkdir(exist_ok=True)
        for file in staging.iterdir():
            file.replace(target/file.name)
    print(f'PDF : {2*len(colors)+1} fichiers générés dans pdf/.')
