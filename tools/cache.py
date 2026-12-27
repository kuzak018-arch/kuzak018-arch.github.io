"""Refresh the pre-cache for the static GitHub Pages distribution, including edited chunks."""
from hashlib import sha256
from pathlib import Path
import re
import sys
import os

os.chdir(Path(__file__).resolve().parents[1])
sw = Path('sw.js')
before = sw.read_text()
resources = sorted(p.as_posix() for p in Path('.').rglob('*')
                   if p.is_file() and p.suffix in ('.js','.css','.woff2','.gz','.svg','.webp','.png','.html','.webmanifest')
                   and not p.name.startswith(('workbox-', 'sw.js')) and p.parts[0] in ('assets','ocr',p.name)
                   and 'node_modules' not in p.parts)
entries = []
for name in resources:
    data = Path(name).read_bytes()
    if not data:
        raise ValueError(f'Empty resource: {name}')
    revision = sha256(data).hexdigest()[:32]
    entries.append('{url:"%s",revision:"%s"}' % (name, revision))
after, count = re.subn(r'precacheAndRoute\(\[.*?\],\{\}\)', 'precacheAndRoute(['+',\n'.join(entries)+'],{})', before, flags=re.S)
if count != 1:
    raise ValueError('Missing pre-cache manifest')
if '--check' in sys.argv:
    if after != before:
        sys.exit('Run python3 tools/cache.py before publishing')
else:
    sw.write_text(after)
print(len(entries), 'resources')
