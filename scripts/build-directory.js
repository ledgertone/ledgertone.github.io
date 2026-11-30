// directory.html (v1.78.0, owner request: fix Search Console indexing): plain links to every artist page, so each page can be reached by a link and not only through sitemap.xml.
// Generated from about.html (head, nav, footer) and the page map of assets/ledger-core.js, never edited by hand. Run by node scripts/build-all.js.
const { SITE, esc, num, pageArtists, readCRLF, writeCRLF } = require('./lib/ledger.js');

const letterOf = (name) => { const c = String(name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^[^\p{L}\p{N}]+/u, '').charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : /[0-9]/.test(c) ? '0-9' : 'Other'; };
const artists = pageArtists().slice().sort((x, y) => x.name.localeCompare(y.name, 'en', { sensitivity: 'base' }));
const groups = new Map();
artists.forEach((a) => { const k = letterOf(a.name); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(a); });
const keys = [...groups.keys()].sort((x, y) => (x === 'Other') - (y === 'Other') || x.localeCompare(y, 'en'));
const idOf = (k) => 'l-' + k.toLowerCase();

const TITLE = 'All artist pages | Ledgertone';
const DESC = 'Every artist with a page on Ledgertone, in alphabetical order. Each page shows the Pandora figures of one artist by snapshot.';
const URL = SITE + 'directory.html';
const ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': URL + '#page', url: URL, name: TITLE, description: DESC, inLanguage: 'en', isPartOf: { '@type': 'WebSite', name: 'Ledgertone', url: SITE } };
const main = ['<main>', '<section class="wrap doc">', '<h1>All artist pages</h1>',
  '<p>' + num(artists.length, 'en') + ' artists, in alphabetical order</p>',
  '<nav class="dirjump" aria-label="Letters">' + keys.map((k) => '<a class="glass glass-flat" href="#' + idOf(k) + '">' + k + '</a>').join('') + '</nav>']
  .concat(keys.map((k) => '<h2 id="' + idOf(k) + '">' + k + '</h2>\n<ul class="dir">\n' + groups.get(k).map((a) => '<li><a href="' + esc(a.file) + '">' + esc(a.name) + '</a></li>').join('\n') + '\n</ul>'))
  .concat(['</section>', '</main>']).join('\n');

let s = readCRLF('about.html');
const sub = (re, to) => { if (!re.test(s)) throw new Error('about.html pattern missing: ' + re); s = s.replace(re, () => to); };
sub(/<title>[^<]*<\/title>/, '<title>' + esc(TITLE) + '</title>');
sub(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(DESC) + '">');
sub(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + URL + '">\n<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '</script>');
s = s.replace(/<meta property="og:[^"]*" content="[^"]*">\n/g, '').replace(/<meta name="twitter:[^"]*" content="[^"]*">\n/g, '').replace(/<script type="application\/ld\+json">(?![\s\S]*?CollectionPage)[\s\S]*?<\/script>\n?/g, '').replace(/ aria-current="page"/g, '');
sub(/<main>[\s\S]*<\/main>/, main);
writeCRLF('directory.html', s);
console.log('built directory.html: ' + artists.length + ' artist links in ' + keys.length + ' groups');
