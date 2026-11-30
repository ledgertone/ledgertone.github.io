// _redirects (v1.78.0): the host answers /x.html with a temporary redirect (302 in Search Console crawl stats; Cloudflare static assets documents 307).
// These rules answer the same addresses, and the old root addresses of artist pages, with a permanent 301. Generated, never edited by hand. Run by build-all.js.
// Limit of the host: 2,000 static rules in the file (developers.cloudflare.com, Redirects).
const fs = require('fs'), path = require('path');
const { root, pageArtists, CRLF } = require('./lib/ledger.js');
require(path.join(root, 'data', 'old-pages.js'));
const clean = (f) => '/' + f.replace(/\.html$/, '');
const files = new Set(pageArtists().map((a) => a.file));
const rules = [['/index.html', '/']];
['about.html', 'all.html', 'directory.html', 'privacy.html', 'spotify.html'].forEach((f) => rules.push(['/' + f, clean(f)]));
pageArtists().forEach((a) => [a.file, a.fileRu].filter(Boolean).forEach((f) => rules.push(['/' + f, clean(f)])));
(window.LEDGERTONE_OLD_PAGES || []).forEach((slug) => { const f = 'artists/' + slug + '.html'; if (files.has(f)) rules.push(['/' + slug + '.html', clean(f)], ['/' + slug, clean(f)]); });
if (rules.length > 2000) throw new Error('_redirects would have ' + rules.length + ' rules, the host accepts 2000');
fs.writeFileSync(path.join(root, '_redirects'), CRLF(rules.map((r) => r[0] + ' ' + r[1] + ' 301').join('\n') + '\n'));
console.log('built _redirects: ' + rules.length + ' permanent rules');
