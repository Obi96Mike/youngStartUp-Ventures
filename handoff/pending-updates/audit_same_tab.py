#!/usr/bin/env python3
"""Audit a built Astro dist directory. Nonzero exit if a link can target a different tab/frame."""
from pathlib import Path
from html.parser import HTMLParser
import sys
class Audit(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.issues=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs); target=(a.get('target') or '').strip().lower()
        if tag in ('a','area','base') and target not in ('','_self'):
            self.issues.append((self.getpos()[0], tag, target, a.get('href','')))
        if tag in ('a','area') and 'window.open' in (a.get('onclick') or '').replace(' ',''):
            self.issues.append((self.getpos()[0], tag, 'inline window.open', a.get('href','')))
root=Path(sys.argv[1] if len(sys.argv)>1 else 'dist')
files=list(root.rglob('*.html')) if root.is_dir() else [root] if root.is_file() else []
if not files: sys.exit(f'No HTML files found under {root}')
issues=0
for path in files:
    audit=Audit(); audit.feed(path.read_text(encoding='utf-8'))
    for line,tag,target,href in audit.issues:
        issues+=1; print(f'{path}:{line}: {tag} target={target} href={href}')
print(f'Checked {len(files)} HTML files; {issues} non-same-tab links found. Test dynamic handlers separately.')
sys.exit(bool(issues))
