#!/usr/bin/env bash
# Rebuilds the two self-hosted fonts from @fontsource-variable (Latin files), per the logo guide:
#   - DM Sans (headings, logo): weights 500–700, optical size pinned to 24.
#   - Inter (body text): weights 400–600.
# Only basic Latin letters, digits and the punctuation the copy uses are kept (accented letters fall back to the
# system font). Both files are preloaded on every page, so every kilobyte here delays first paint.
# Needs fonttools and brotli: pip install fonttools brotli
set -euo pipefail
unicodes="U+0020-007E,U+00A0,U+00A9,U+00AB,U+00B0,U+00B7,U+00BB,U+00D7,U+2013-2014,U+2018-2019,U+201C-201D,U+2022,U+2026,U+2039-203A,U+20AC,U+2122,U+2192,U+2212"
tmp=$(mktemp -d)
python3 -c "
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
dm = instancer.instantiateVariableFont(TTFont('node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-opsz-normal.woff2'), {'wght': (500, 700), 'opsz': 24})
dm.flavor = None
dm.save('$tmp/dm.ttf')
it = instancer.instantiateVariableFont(TTFont('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'), {'wght': (400, 600)})
it.flavor = None
it.save('$tmp/inter.ttf')"
mkdir -p src/assets/fonts
pyftsubset "$tmp/dm.ttf" --layout-features='kern,liga,tnum' --flavor=woff2 --output-file=src/assets/fonts/dm-sans-subset.woff2 --unicodes="$unicodes"
pyftsubset "$tmp/inter.ttf" --layout-features='kern,liga,tnum' --flavor=woff2 --output-file=src/assets/fonts/inter-subset.woff2 --unicodes="$unicodes"
rm -rf "$tmp"
