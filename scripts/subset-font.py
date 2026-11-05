"""Optional asset regeneration. Requires fonttools and brotli (pip install fonttools brotli)."""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parent.parent
source = root / 'assets/PretendardVariable.original.woff2'
target = root / 'web/assets/AdblesSans.woff2'
sources = ['index.html', 'app.js', 'gallery.js', 'styles.css', 'redesign.css',
           'industry.css', 'industry.js', 'interior/index.html', 'repair/index.html']
text = ''.join((root / 'web' / f).read_text() for f in sources)
text += ''.join(chr(i) for i in range(32, 127))
font = TTFont(source)
options = subset.Options()
options.flavor = 'woff2'
options.name_IDs = ['*']
options.name_legacy = True
options.name_languages = ['*']
subsetter = subset.Subsetter(options=options)
subsetter.populate(text=text)
subsetter.subset(font)
# The upstream font reserves its family name; rename modified font name records.
for record in font['name'].names:
    if record.nameID in {1, 2, 3, 4, 6, 16, 17, 21, 22, 25}:
        value = record.toUnicode().replace('Pretendard', 'AdblesSans')
        record.string = value.encode(record.getEncoding(), errors='replace')
font.save(target)
print(f'{source.stat().st_size:,} -> {target.stat().st_size:,} bytes')
