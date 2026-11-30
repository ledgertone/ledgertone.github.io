// Shared data and ranking logic for the build scripts (v0.81.0). Since v0.85.0 the logic itself lives in assets/ledger-core.js (the artist pages use it in the browser too), this file loads it and adds the file helpers.
// It mirrors assets/app.js render(): if the ranking logic in app.js changes, change assets/ledger-core.js too.
// Nothing is typed by hand: every number comes from data/snapshots.js, data/unverified.js and data/links.js.
const fs = require('fs');
const path = require('path');
global.window = global.window || {};
const root = path.join(__dirname, '..', '..');
['snapshots', 'unverified', 'links', 'settwor-platforms'].forEach((f) => require(path.join(root, 'data', f + '.js')));

const core = require(path.join(root, 'assets', 'ledger-core.js'))(window);
const { ownerCreator, L, LINKS, homeId, norm, esc, banned, genreName, byName, month, num, snapsOf, verifiedKeys, rosterOf, unverifiedOf, rankedAt, topLimit, topOf, artistCount, safeUrl, pandoraLink, spotifyLink, linksOf, OWNER, ownerNode, hasReading, earlierPlaceAt, moveAt, pageArtists, pageFileOf, historyOf } = core;
const SITE = 'https://ledgertone.settwor.com.pl/';

const CRLF = (s) => s.replace(/\r?\n/g, '\r\n');
const readCRLF = (f) => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
// Google sees .html and the clean address as two pages (the host redirects /x.html to /x), so every absolute address of this site is written without .html.
const cleanSiteUrls = (s) => s.replace(/(https:\/\/ledgertone\.settwor\.com\.pl\/(?:[A-Za-z0-9_\-.\/]*?\/)?)index\.html(?=["'#?\s<])/g, '$1').replace(/(https:\/\/ledgertone\.settwor\.com\.pl\/[A-Za-z0-9_\-.\/]*?)\.html(?=["'#?\s<])/g, '$1');
// Local links without .html (v1.78.0): the host answers /x.html with a temporary redirect to /x, so no <a> or <link> points to the .html form. index.html becomes ./ (or ../, /).
const cleanLocalLinks = (s) => s.replace(/(<(?:a|link)\b[^>]*?\shref=")(?![a-z][a-z0-9+.-]*:|\/\/)([^"#?<>]*?)\.html(?=["#?])/gi, (m, head, p) => head + (p.replace(/(^|\/)index$/, '$1') || './'));
const writeCRLF = (f, s) => fs.writeFileSync(path.join(root, f), CRLF(/\.html$/.test(f) ? cleanLocalLinks(cleanSiteUrls(s)) : /\.xml$/.test(f) ? cleanSiteUrls(s) : s));

module.exports = { earlierPlaceAt, moveAt, historyOf, cleanLocalLinks, pageArtists, pageFileOf, verifiedKeys, OWNER, PLATFORMS: core.PLATFORMS, ownerNode, ownerCreator, hasReading, root, L, LINKS, SITE, homeId, norm, esc, banned, genreName, byName, month, num, snapsOf, rosterOf, unverifiedOf, rankedAt, topLimit, topOf, artistCount, safeUrl, pandoraLink, spotifyLink, linksOf, readCRLF, writeCRLF, CRLF };
