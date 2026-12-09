"""Writes the share image (src/assets/brand/og.jpg, 1200x630): green field, the Samatva logo in white with the
gold dot, the tagline, and the address of the site. Text is drawn as DM Sans outlines (see gen-wordmark.py).
Usage: python3 scripts/gen-brand.py   (needs fonttools, brotli; uses node + sharp to rasterise)
"""
import importlib.util
import pathlib
import subprocess

spec = importlib.util.spec_from_file_location('wm', pathlib.Path(__file__).with_name('gen-wordmark.py'))
wm = importlib.util.module_from_spec(spec)
spec.loader.exec_module(wm)

name, name_w = wm.outline('Samatva', 120)
tag1, _ = wm.outline('Dari gejolak ke stabil.', 54)
tag2, _ = wm.outline('Konsultan negosiasi hutang untuk perorangan dan perusahaan', 30)
url, _ = wm.outline('samatva.id', 28)

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#0F4C45"/>
<g opacity="0.12" stroke="#F4F1EA" stroke-width="1">
{''.join(f'<line x1="{x}" y1="0" x2="{x}" y2="630"/>' for x in range(0, 1201, 60))}
{''.join(f'<line x1="0" y1="{y}" x2="1200" y2="{y}"/>' for y in range(0, 631, 60))}
</g>
<g transform="translate(96 232) scale(2.64)">
<path d="M3 0C3 -10 8 -21.5 14 -21.5C22 -21.5 28 17 36 17C43 17 48 -9 55 -9C58 -9 60 0 63 0L89 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="94" cy="0" r="5" fill="#D9B46A"/>
</g>
<path transform="translate(380 262)" fill="#FFFFFF" d="{name}"/>
<rect x="96" y="352" width="1008" height="2" fill="#2A6159"/>
<path transform="translate(96 450)" fill="#D9B46A" d="{tag1}"/>
<path transform="translate(96 510)" fill="#BFD0CB" d="{tag2}"/>
<path transform="translate(96 576)" fill="#FFFFFF" d="{url}"/>
</svg>'''

out = pathlib.Path('src/assets/brand/og.jpg')
subprocess.run(
    ['node', '-e', "require('sharp')(Buffer.from(require('fs').readFileSync(0))).jpeg({quality:86}).toFile(process.argv[1])", str(out)],
    input=svg.encode(), check=True)
print(f'wrote {out}')
