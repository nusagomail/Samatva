"""Prints SVG path data for a text set in DM Sans SemiBold (weight 600, optical size 24), at a given font size.

Used to turn the "Samatva" wordmark (src/components/Logo.astro) and the share-image text (scripts/gen-brand.py)
into outlines, so the logo never depends on font loading.
Usage: python3 scripts/gen-wordmark.py "Samatva" 30
Needs fonttools: pip install fonttools brotli
"""
import sys

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

SRC = 'node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-opsz-normal.woff2'


def outline(text: str, size: float) -> tuple[str, float]:
    font = instancer.instantiateVariableFont(TTFont(SRC), {'wght': 600, 'opsz': 24})
    scale = size / font['head'].unitsPerEm
    cmap = font.getBestCmap()
    glyphs = font.getGlyphSet()
    hmtx = font['hmtx']
    kern = {}
    # Pair kerning from GPOS is ignored; DM Sans spacing reads well for this word without it.
    pen = SVGPathPen(glyphs, ntos=lambda v: f'{v:.2f}'.rstrip('0').rstrip('.'))
    x = 0.0
    for ch in text:
        name = cmap[ord(ch)]
        glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, x, 0)))
        x += hmtx[name][0] * scale + kern.get(name, 0)
    return pen.getCommands(), x


if __name__ == '__main__':
    d, width = outline(sys.argv[1], float(sys.argv[2]))
    print(f'width={width:.2f}')
    print(d)
