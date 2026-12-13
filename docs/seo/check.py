"""Run python3 check.py path/to/dist after npm run build. Standard library only."""
import json
import sys
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

root = Path(sys.argv[1] if len(sys.argv) > 1 else 'dist')
base = 'https://www.basicshapes.co/'
excluded = {'404.html', 'contact/thanks/index.html'}
ns = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
tree = ElementTree.parse(root / 'sitemap.xml')
assert tree.getroot().tag == ns + 'urlset'
urls = [el.text for el in tree.findall(f'{ns}url/{ns}loc')]
assert len(urls) == len(set(urls)) > 0
raw = (root / 'robots.txt').read_text()
robots = RobotFileParser()
robots.parse(raw.splitlines())
assert robots.site_maps() == [base + 'sitemap.xml']
search = {'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'}
training = {'GPTBot', 'ClaudeBot'}
groups = [set(e.useragents) for e in robots.entries]
assert any(search <= g and not g & training for g in groups)
assert any(training <= g and not g & search for g in groups)
for bot in search | training | {'Googlebot', 'bingbot', 'OtherBot'}:
    for url in urls:
        assert robots.can_fetch(bot, url), (bot, url)

class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.meta = defaultdict(list)
        self.schema = []
        self.ids = set()
        self.text = []
        self.tag = ''
        self.feed(file.read_text())
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.tag = tag
        if 'id' in a:
            self.ids.add(a['id'])
        if tag == 'meta':
            self.meta[a.get('name', a.get('property'))].append(a.get('content'))
        if tag == 'link' and a.get('rel') == 'canonical':
            self.meta['canonical'].append(a['href'])
        if tag == 'script' and a.get('type') == 'application/ld+json':
            self.tag = 'jsonld'

    def handle_endtag(self, tag):
        self.tag = ''

    def handle_data(self, data):
        if self.tag == 'jsonld':
            obj = json.loads(data)
            assert obj['@context'] == 'https://schema.org'
            self.schema.extend(obj['@graph'])
        elif self.tag == 'title':
            self.meta['title'].append(data)
        elif self.tag not in {'script', 'style'}:
            self.text.append(data)

expected = set()
titles, descriptions = set(), set()
for rel in excluded:
    page = Page(root / rel)
    assert page.meta['robots'] == ['noindex'] and not page.meta['canonical'] and not page.schema, rel
for file in root.rglob('*.html'):
    rel = file.relative_to(root).as_posix()
    if rel in excluded:
        continue
    assert rel.endswith('index.html'), rel
    url = base + rel.removesuffix('index.html')
    expected.add(url)
    page = Page(file)
    m = page.meta
    assert m['canonical'] == m['og:url'] == [url] and not m['robots'], url
    assert 70 <= len(m["description"][0]) <= 160, url
    for key, seen in [('title', titles), ('description', descriptions)]:
        assert len(m[key]) == 1 and m[key][0].strip() and m[key][0] not in seen, (url, key)
        seen.add(m[key][0])
        assert m[key] == m['og:'+key] == m['twitter:'+key], (url, key)
    assert m['og:type'] == ['website'] and m['og:site_name'] == ['BASICSHAPES']
    assert m['twitter:card'] == ['summary_large_image']
    assert len(m['og:image']) == 1 and m['og:image'] == m['twitter:image']
    image = m['og:image'][0]
    assert image.startswith(base) and (root / image.removeprefix(base)).is_file(), image
    nodes = {node['@id']: node for node in page.schema}
    assert len(nodes) == len(page.schema)
    org, web = nodes[base+'#organization'], nodes[base+'#website']
    assert org['@type'] == 'Organization' and web['@type'] == 'WebSite'
    assert org['name'] == web['name'] == 'BASICSHAPES' and org['url'] == web['url'] == base
    assert web['publisher']['@id'] == org['@id']
    services = [node for node in page.schema if node['@type'] == 'Service']
    assert len(services) == (3 if url == base+'services/' else 0)
    for svc in services:
        assert svc['provider']['@id'] == org['@id']
        assert svc['url'].startswith(url+'#') and svc['url'].split('#')[1] in page.ids
        assert svc['description'] in page.text and svc['name'] in page.text
assert set(urls) == expected, set(urls) ^ expected
print(f'PASS: {len(urls)} sitemap URLs with matching canonicals, unique metadata, local social images, Organization and WebSite. Three visible services match schema. Two noindex exclusions. Eight crawler policies checked.')
