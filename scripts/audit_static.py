import json
import os
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
errors = []

html_files = [
    ROOT / 'index.html',
    ROOT / '404.html',
    ROOT / 'mis' / 'index.html',
    ROOT / 'analytics-engineering' / 'index.html',
]

# 1. CSP & Inline Script / Event Attribute Checks
for hf in html_files:
    if not hf.exists():
        errors.append(f'Missing HTML file: {hf}')
        continue
    text = hf.read_text(encoding='utf-8')
    if 'Content-Security-Policy' not in text:
        errors.append(f'Missing CSP meta tag in {hf.name}')
    # Reject non-ld+json inline <script> without src=
    for m in re.finditer(r'<script(?![^>]*\bsrc=)(?![^>]*application/ld\+json)[^>]*>', text, re.I):
        errors.append(f'Inline script found in {hf.relative_to(ROOT)}: {m.group(0)}')
    if re.search(r'\bon(click|load|error|change|submit)\s*=', text, re.I):
        errors.append(f'Inline event handler attribute found in {hf.relative_to(ROOT)}')
    # Reject target="_blank" without rel="noreferrer" or "noopener"
    for a in re.finditer(r'<a\b[^>]*target="_blank"[^>]*>', text, re.I):
        if 'noopener' not in a.group(0) and 'noreferrer' not in a.group(0):
            errors.append(f'Unsafe target=_blank in {hf.relative_to(ROOT)}: {a.group(0)}')

# 2. JS Safety Audit (0 eval / new Function) & ES Module Import->Export Resolution
for jf in [ROOT / 'app.js', *sorted((ROOT / 'js').glob('*.js'))]:
    txt = jf.read_text(encoding='utf-8')
    if not txt.strip():
        errors.append(f'Empty JS file: {jf.relative_to(ROOT)}')
    if re.search(r'\beval\s*\(|\bnew\s+Function\s*\(', txt):
        errors.append(f'Unsafe eval/Function found in {jf.relative_to(ROOT)}')
    for m in re.finditer(r'import\s+\{([^}]+)\}\s+from\s+[\'"]([^\'"]+)[\'"]', txt):
        syms = [x.strip().split(' as ')[0].strip() for x in m.group(1).split(',') if x.strip()]
        tgt = (jf.parent / m.group(2).split('?')[0]).resolve()
        if not tgt.exists():
            errors.append(f'Missing ES import file {m.group(2)} in {jf.name}')
            continue
        ts = tgt.read_text(encoding='utf-8')
        for sym in syms:
            if not re.search(rf'export\s+(?:async\s+)?(?:function|const|let|class)\s+{re.escape(sym)}\b', ts):
                errors.append(f'Missing export "{sym}" in {tgt.name} (imported by {jf.name})')

# 3. SW Precache Manifest Verification
sw_text = (ROOT / 'sw.js').read_text(encoding='utf-8')
assets = re.findall(r"'(\./[^']+)'", sw_text)
for asset in assets:
    clean = asset.split('?')[0].lstrip('./')
    target = ROOT / (clean or 'index.html')
    if clean.endswith('/'):
        target = ROOT / clean / 'index.html'
    if not target.exists():
        errors.append(f'SW precache target missing: {asset} -> {target}')

# 4. XML / JSON / RFC-9116 Verification
for xf in ['sitemap.xml', 'opensearch.xml']:
    try:
        ET.parse(ROOT / xf)
    except Exception as ex:
        errors.append(f'Invalid XML {xf}: {ex}')

try:
    manifest = json.loads((ROOT / 'manifest.json').read_text(encoding='utf-8'))
    if not manifest.get('name'):
        errors.append('manifest.json missing name')
except Exception as ex:
    errors.append(f'Invalid manifest.json: {ex}')

repos = json.loads((ROOT / 'data' / 'repos_catalog.json').read_text(encoding='utf-8'))
if len(repos) < 64:
    errors.append(f'Expected at least 64 repos in catalog, got {len(repos)}')

reg_src = (ROOT / 'js' / 'atelier_pavilions_registry.js').read_text(encoding='utf-8')
realm_ids = [int(m) for m in re.findall(r'^\s*\[(\d+),', reg_src, re.M)]
if realm_ids != list(range(1, 401)):
    errors.append(f'atelier_pavilions_registry.js realms mismatch: count={len(realm_ids)}')

shard_file = ROOT / 'data' / 'atelier_100k_realms.json'
if not shard_file.exists():
    errors.append('Missing data/atelier_100k_realms.json')
else:
    shard_data = json.loads(shard_file.read_text(encoding='utf-8'))
    shard_ids = [int(r['id']) for r in shard_data.get('realms', [])]
    if shard_ids != list(range(401, 1001)):
        errors.append(f'atelier_100k_realms.json realms mismatch: count={len(shard_ids)}')

shard150_file = ROOT / 'data' / 'atelier_150k_realms.json'
if not shard150_file.exists():
    errors.append('Missing data/atelier_150k_realms.json')
else:
    shard150_data = json.loads(shard150_file.read_text(encoding='utf-8'))
    shard150_ids = [int(r['id']) for r in shard150_data.get('realms', [])]
    if shard150_ids != list(range(1001, 1501)):
        errors.append(f'atelier_150k_realms.json realms mismatch: count={len(shard150_ids)}')

shard200_file = ROOT / 'data' / 'atelier_200k_realms.json'
if not shard200_file.exists():
    errors.append('Missing data/atelier_200k_realms.json')
else:
    shard200_data = json.loads(shard200_file.read_text(encoding='utf-8'))
    shard200_ids = [int(r['id']) for r in shard200_data.get('realms', [])]
    if shard200_ids != list(range(1501, 2001)):
        errors.append(f'atelier_200k_realms.json realms mismatch: count={len(shard200_ids)}')

for sname, lo, hi in [
    ('atelier_300k_realms.json', 2001, 3001),
    ('atelier_400k_realms.json', 3001, 4001),
    ('atelier_500k_realms.json', 4001, 5001),
]:
    sf = ROOT / 'data' / sname
    if not sf.exists():
        errors.append(f'Missing data/{sname}')
    else:
        sd = json.loads(sf.read_text(encoding='utf-8'))
        s_ids = [int(r['id']) for r in sd.get('realms', [])]
        if s_ids != list(range(lo, hi)):
            errors.append(f'{sname} realms mismatch: count={len(s_ids)} (expected {lo}..{hi - 1})')

sec_txt = (ROOT / '.well-known' / 'security.txt').read_text(encoding='utf-8')
if 'Expires:' not in sec_txt:
    errors.append('.well-known/security.txt missing Expires field')
if not (ROOT / '.nojekyll').exists():
    errors.append('Missing .nojekyll file')

if errors:
    print('STATIC AUDIT FAILED:')
    for e in errors:
        print('  -', e)
    sys.exit(1)

print(f'STATIC AUDIT PASSED: {len(html_files)} HTML, {len(assets)} SW assets, {len(repos)} repos, strict CSP OK, 0 inline scripts/eval.')
