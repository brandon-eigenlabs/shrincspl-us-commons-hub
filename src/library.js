(() => {
'use strict';

const el = id => document.getElementById(id);
const data = JSON.parse(el('data').textContent);
const code = data.edition;
const gh = 'https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub';
const wiki = gh + '/blob/wiki-' + code + '/';
const rawWiki = 'https://raw.githubusercontent.com/brandon-eigenlabs/shrincspl-us-commons-hub/wiki-' + code + '/';
const challenge = 'https://github.com/Layr-Labs/shrincs.golf';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (url, label) => /^(https:\/\/|#)/.test(url) ? '<a href="' + esc(url) + '">' + esc(label) + '</a>' : esc(label);
const short = id => String(id).startsWith('baseline-') ? 'aec5ec43' : String(id).slice(0, 8);
const fmt = n => n == null ? '—' : Number(n).toLocaleString('en-US');
const fmtBig = s => {
 try { return BigInt(s).toLocaleString('en-US'); } catch { return String(s ?? '—'); }
};
const countLabel = n => n + (n === 1 ? ' record' : ' records');
const norm = t => String(t ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

const index = new Map();
const conceptMap = new Map(data.concepts.map(c => [c.id, c]));
const ctitle = id => conceptMap.get(id)?.title || id;

const cats = [
 ['', 'All records'],
 ['p', 'Papers'],
 ['review', 'Submission studies'],
 ['c', 'Concepts'],
 ['q', 'Open leads'],
 ['n', 'Negative results'],
 ['o', 'Contract & overview'],
 ['s', 'All submissions'],
 ['wins', 'Promotions'],
];

const rtype = r => r.study ? 'Study' : ({
 s: 'Submission',
 p: 'Paper',
 c: 'Concept',
 q: 'Open lead',
 n: 'Negative',
 o: 'Overview',
}[r.kind] || r.kind);

const record = (kind, id, fields, sub) => {
 const key = kind + '/' + id;
 const rec = {kind, key, ...fields, sub, concepts: fields.concepts || []};
 const searchParts = [
  key, rtype(rec), rec.id, rec.short, rec.title, rec.author, rec.authors,
  rec.venue, rec.status, rec.promotion_status, rec.mechanism, rec.relevance,
  rec.hypothesis, rec.prose, ...rec.concepts.map(ctitle)
 ].flat().filter(Boolean);
 rec.search = norm(searchParts.join(' '));
 index.set(key, rec);
};

// Order submissions newest-first for browsing, ascending by creation for trajectory plot
const chronoSubs = data.submissions.slice();
const latest = chronoSubs.slice().reverse();
const promotions = chronoSubs.filter(s => s.promotion_status === 'promoted' && s.S != null && s.A != null);
const acceptedSubs = chronoSubs.filter(s => (s.status === 'accepted' || s.status === 'baseline') && s.S != null && s.A != null);
const validatingSubs = chronoSubs.filter(s => s.status === 'validating');
const bestPromoted = promotions.reduce((a, b) => (BigInt(a.score) <= BigInt(b.score) ? a : b), promotions[0]);
const bestAccepted = acceptedSubs.reduce((a, b) => (BigInt(a.score) <= BigInt(b.score) ? a : b), acceptedSubs[0]);
const bestPendingS = validatingSubs.slice().sort((a, b) => (BigInt(a.score) < BigInt(b.score) ? -1 : 1))[0];
const bestPendingA2755 = validatingSubs.filter(s => s.S === 2755).sort((a, b) => a.A - b.A)[0];

for (const o of data.overviews) record('o', o.id, o, 'Overview');
for (const c of data.concepts) record('c', c.id, c, 'Concept');
for (const q of data.leads) record('q', q.id, q, q.state);
for (const n of data.negatives) record('n', n.id, n, 'Negative');
for (const s of latest.filter(x => x.study)) record('s', s.short, s, 'S=' + s.S + ' · A=' + fmt(s.A));
for (const p of data.papers.slice().sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))) {
 record('p', p.id, p, String(p.year));
}
for (const s of latest.filter(x => !x.study)) record('s', s.short, s, s.created_at.slice(0, 10));

const records = Array.from(index.values());
const bySub = id => index.get('s/' + short(id));
const latestOrder = new Map(latest.map((s, i) => [s.short, i]));

const menu = items => items.length ? '<div class="menu">' + items.join('') + '</div>' : '';
const route = (url, title, desc) => '<a class="route" href="' + esc(url) + '"><span><strong>' + esc(title) + '</strong><span class="muted">' + esc(desc) + '</span></span></a>';
const brief = r => {
 if (!r) return '';
 if (r.kind === 's') return r.short + ' · S=' + fmt(r.S) + ' B, A=' + fmt(r.A) + ' B · ' + r.status + '/' + r.promotion_status;
 if (r.kind === 'p') return r.authors.slice(0, 3).join(', ') + (r.authors.length > 3 ? ' et al.' : '') + ' · ' + r.year;
 if (r.kind === 'q') return r.state || 'Open lead';
 if (r.kind === 'n') return 'Refuted / Quantified boundary';
 if (r.kind === 'o') return 'Benchmark overview';
 return 'Concept';
};
const routes = arr => menu(arr.filter(Boolean).map(r => route('#' + r.key, r.title, brief(r))));
const para = (title, body) => body ? '<h3>' + esc(title) + '</h3><p>' + esc(body) + '</p>' : '';
const section = (title, list) => list.filter(Boolean).length ? '<h2>' + esc(title) + '</h2>' + routes(list) : '';
const disclosure = (title, list) => list.filter(Boolean).length ? '<details><summary>' + esc(title) + ' (' + list.filter(Boolean).length + ')</summary>' + routes(list) + '</details>' : '';
const pills = ids => ids && ids.length ? '<div class="pills">' + ids.map(id => '<a class="pill" href="#c/' + esc(id) + '">' + esc(ctitle(id)) + '</a>').join('') + '</div>' : '';
const actions = arr => {
 const clean = arr.filter(Boolean);
 return clean.length ? '<div class="actions">' + clean.join('') + '</div>' : '';
};

// Map internal relative Markdown links (e.g. ../papers/x.md) into reader hash routes cleanly
function resolveWikiHref(href) {
 if (/^https:\/\//.test(href)) return href;
 const clean = href.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '');
 const m = clean.match(/^(papers|submissions|concepts|leads|negatives|overview)\/([^#?]+?)\.md/);
 if (m) {
  const kmap = {papers: 'p', submissions: 's', concepts: 'c', leads: 'q', negatives: 'n', overview: 'o'};
  return '#' + kmap[m[1]] + '/' + m[2];
 }
 if (/^(00-contract-and-thresholds|01-frontier-chronicle)\.md$/.test(clean)) {
  return '#o/' + clean.replace(/\.md$/, '');
 }
 if (/^[a-z0-9-]+\.md$/.test(clean) && index.has('p/' + clean.slice(0, -3))) {
  return '#p/' + clean.slice(0, -3);
 }
 if (clean === 'README.md') return '#home';
 if (clean === 'COMMONS.md' || clean.startsWith('data/')) return wiki + clean;
 return wiki + clean;
}

function inlineMd(text) {
 const tokens = [];
 const stash = html => { tokens.push(html); return '\u0000' + (tokens.length - 1) + '\u0000'; };
 let s = String(text ?? '');
 s = s.replace(/`([^`]+)`/g, (_, c) => stash('<code>' + esc(c) + '</code>'));
 s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
  const resolved = resolveWikiHref(href);
  const labelHtml = esc(label.replace(/`/g, ''));
  if (/^https:\/\//.test(resolved) || resolved.startsWith('#')) {
   return stash('<a href="' + esc(resolved) + '">' + labelHtml + '</a>');
  }
  return labelHtml;
 });
 s = esc(s);
 s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
 s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
 s = s.replace(/\u0000(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
 return s;
}

function mdToHtml(md) {
 if (!md) return '';
 const lines = String(md).replace(/\r\n/g, '\n').split('\n');
 const out = [];
 let i = 0;
 // Skip redundant top H1 & breadcrumb navigation quote already shown by page template
 while (i < lines.length && (!lines[i].trim() || /^#\s+/.test(lines[i]) || /^>\s*\*\*Navigation:/.test(lines[i]))) i++;
 while (i < lines.length) {
  const line = lines[i];
  if (!line.trim()) { i++; continue; }
  if (line.startsWith('```')) {
   const buf = [];
   i++;
   while (i < lines.length && !lines[i].startsWith('```')) { buf.push(lines[i]); i++; }
   i++;
   out.push('<pre><code>' + esc(buf.join('\n')) + '</code></pre>');
   continue;
  }
  const hm = line.match(/^(#{1,4})\s+(.*)$/);
  if (hm) {
   const lvl = Math.min(4, Math.max(2, hm[1].length));
   out.push('<h' + lvl + '>' + inlineMd(hm[2]) + '</h' + lvl + '>');
   i++;
   continue;
  }
  if (line.startsWith('>')) {
   const q = [];
   while (i < lines.length && lines[i].startsWith('>')) { q.push(lines[i].replace(/^>\s?/, '')); i++; }
   out.push('<blockquote><p>' + q.map(inlineMd).join('<br>') + '</p></blockquote>');
   continue;
  }
  if (/^\|.*\|$/.test(line.trim()) && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
   const splitRow = r => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
   const headers = splitRow(line);
   i += 2;
   const rows = [];
   while (i < lines.length && /^\|.*\|$/.test(lines[i].trim())) { rows.push(splitRow(lines[i])); i++; }
   out.push('<table><thead><tr>' + headers.map(h => '<th>' + inlineMd(h) + '</th>').join('') + '</tr></thead><tbody>' +
    rows.map(r => '<tr>' + r.map(c => '<td>' + inlineMd(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>');
   continue;
  }
  if (/^[-*]\s+/.test(line)) {
   const items = [];
   while (i < lines.length && /^[-*]\s+/.test(lines[i])) { items.push('<li>' + inlineMd(lines[i].replace(/^[-*]\s+/, '')) + '</li>'); i++; }
   out.push('<ul>' + items.join('') + '</ul>');
   continue;
  }
  if (/^\d+\.\s+/.test(line)) {
   const items = [];
   while (i < lines.length && /^\d+\.\s+/.test(lines[i])) { items.push('<li>' + inlineMd(lines[i].replace(/^\d+\.\s+/, '')) + '</li>'); i++; }
   out.push('<ol>' + items.join('') + '</ol>');
   continue;
  }
  const p = [];
  while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|>|\s*```|[-*]\s|\d+\.\s|\|.*\|$)/.test(lines[i])) {
   p.push(lines[i].trim());
   i++;
  }
  out.push('<p>' + inlineMd(p.join(' ')) + '</p>');
 }
 return '<div class="prose">' + out.join('') + '</div>';
}

const foot = () => '<footer class="foot"><p>Self-certifying offline Research Commons reader. Data captured ' + esc(data.snapshot) + '. Rankings shift rapidly in validating queues; check ' + link(challenge, 'Layr-Labs/shrincs.golf') + ' for live state.</p><p>' +
 [link(gh + '/tree/wiki-' + code, 'Markdown wiki ↗'), link(gh + '/tree/edition-' + code, 'Signed edition ' + code + ' ↗'), link(wiki + 'COMMONS.md', 'COMMONS.md ↗'), link(rawWiki + 'data/frontier.json', 'frontier.json ↗'), link(rawWiki + 'data/submissions.json', 'submissions.json ↗'), link(rawWiki + 'data/bibliography.bib', 'BibTeX ↗')].join(' ') +
 '</p><details><summary>Verify this snapshot offline</summary><p>Built strictly offline from paired Git tags <code>edition-' + esc(code) + '</code> and <code>wiki-' + esc(code) + '</code>. Every embedded JSON and Markdown payload matched its signed SHA-256 blob digest and inventory bijection during build.</p><p>Collection</p><p class="ident">' + esc(data.collection) + '</p><p>Edition</p><p class="ident">' + esc(data.digest) + '</p><p>Approval Statement</p><p class="ident">' + esc(data.approval) + '</p><p>Inventory Digest</p><p class="ident">' + esc(data.inventory) + '</p></details></footer>';

const option = ([value, name]) => '<option value="' + esc(value) + '">' + esc(name) + '</option>';
el('kind').innerHTML = cats.map(option).join('');
el('topic').innerHTML = [['', 'All concepts'], ...data.concepts.map(c => [c.id, c.title]).sort((a, b) => a[1].localeCompare(b[1]))].map(option).join('');

const active = () => location.hash.slice(1) || 'home';
const matches = (r, k, t, terms) => (
 !k ||
 r.kind === k ||
 (k === 'review' && r.study) ||
 (k === 'wins' && r.promotion_status === 'promoted')
) && (!t || r.concepts.includes(t)) && terms.every(term => r.search.includes(term));

function highlight(align = false) {
 const old = el('list').querySelector('[aria-current]');
 if (old) old.removeAttribute('aria-current');
 const r = index.get(active());
 if (!r) return;
 const a = el('result-' + r.key);
 if (a) {
  a.setAttribute('aria-current', 'page');
  if (align) a.scrollIntoView({block: 'nearest'});
 }
}

function filter() {
 const k = el('kind').value, t = el('topic').value, terms = norm(el('search').value).split(/\s+/).filter(Boolean);
 const hits = records.filter(r => matches(r, k, t, terms));
 if (k === 's' || k === 'wins' || k === 'review') {
  hits.sort((a, b) => (latestOrder.get(a.short) ?? 9999) - (latestOrder.get(b.short) ?? 9999));
 }
 if (terms.length === 1 && terms[0].length >= 4) {
  const key = terms[0];
  const rank = r => (r.short === key || r.id === key) ? 0 : (String(r.id).startsWith(key) || String(r.short).startsWith(key)) ? 1 : 2;
  hits.sort((a, b) => rank(a) - rank(b));
 }
 el('count').textContent = countLabel(hits.length);
 el('list').innerHTML = hits.map(r => '<a class="entry" id="result-' + esc(r.key) + '" href="#' + esc(r.key) + '"><span class="meta"><span>' + esc(rtype(r)) + '</span><span>' + esc(r.sub) + '</span></span><strong>' + esc(r.title) + '</strong></a>').join('') ||
  '<div class="empty">No matches. Try a shorter term, remove a filter or press Reset.</div>';
 el('list').scrollTop = 0;
 highlight();
}

const mobile = matchMedia('(max-width:775px)');
function browse(open, focus = false) {
 const shown = open && mobile.matches;
 document.body.classList.toggle('open', shown);
 el('libraryBtn').setAttribute('aria-expanded', String(shown));
 el('libraryBtn').textContent = shown ? 'Close' : 'Browse';
 if (focus) el(open ? 'search' : 'article').focus({preventScroll: true});
}
function reset(kind = '') {
 el('search').value = ''; el('topic').value = ''; el('kind').value = kind;
 filter(); browse(true, true);
}
el('clear').onclick = () => reset();
el('kind').onchange = el('topic').onchange = el('search').oninput = filter;
el('libraryBtn').onclick = () => browse(!document.body.classList.contains('open'), true);
mobile.addEventListener('change', () => browse(false));
document.addEventListener('keydown', e => {
 if (e.ctrlKey || e.metaKey || e.altKey) return;
 if (e.key === '/' && !e.target.closest('input,select,textarea,[contenteditable]')) { e.preventDefault(); browse(true, true); el('search').select(); }
 if (e.key === 'Escape' && document.body.classList.contains('open')) browse(false, true);
 if (e.key === 'Enter' && e.target === el('search')) el('list').querySelector('a')?.click();
});
document.addEventListener('click', event => {
 const a = event.target.closest('a[href^="#"]');
 if (!a || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
 if (a.getAttribute('href') === '#article') { event.preventDefault(); browse(false, true); return; }
 event.preventDefault();
 const target = a.getAttribute('href');
 if (location.hash !== target) history.pushState(null, '', target);
 show();
});

let showAllChart = false;
function plot() {
 const pane = el('drawing');
 if (!pane || !pane.clientWidth) return;
 // Latest 20 shows S=2,755 program-byte descent (44,508 -> 18,822 B); All shows signature S descent (5,776 -> 2,755 B)
 const series = showAllChart ? promotions : promotions.filter(s => s.S === 2755);
 if (series.length < 2) return;
 const val = s => showAllChart ? s.S : s.A;
 const vals = series.map(val);
 const w = pane.clientWidth, h = w < 455 ? 180 : 196;
 const l = 54, r = w - 12, t = 20, b = h - 28;
 const minV = Math.min(...vals), maxV = Math.max(...vals);
 const pad = showAllChart ? 200 : 1000;
 const lower = Math.max(0, Math.floor((minV - pad * 0.25) / pad) * pad);
 const upper = Math.ceil((maxV + pad * 0.25) / pad) * pad;
 const x = i => l + (r - l) * i / Math.max(series.length - 1, 1);
 const y = n => b - (n - lower) * (b - t) / Math.max(upper - lower, 1);
 const chart = ['<svg viewBox="0 0 ' + w + ' ' + h + '" role="group" aria-label="Promoted SHRINCS+ trajectory. Each point links to its submission record.">'];
 for (let i = 0; i <= 4; i++) {
  const n = Math.round(lower + (upper - lower) * i / 4);
  chart.push('<path d="M' + l + ' ' + y(n) + 'H' + r + '" stroke="#315a56" stroke-width="1"/><text x="' + (l - 8) + '" y="' + (y(n) + 4) + '" text-anchor="end">' + fmt(n) + '</text>');
 }
 const line = series.map((s, i) => (i === 0 ? 'M' + l + ' ' + y(val(s)) : 'H' + x(i) + 'V' + y(val(s)))).join(' ');
 chart.push('<path d="' + line + 'V' + b + 'H' + l + 'Z" fill="#b0f1c3" opacity=".10"/><path d="' + line + '" fill="none" stroke="#a6e5be" stroke-width="2.25" stroke-linejoin="round"/>');
 const ticks = Math.min(series.length, w < 445 ? 3 : 5);
 for (let i = 0; i < ticks; i++) {
  const j = Math.round(i * (series.length - 1) / Math.max(ticks - 1, 1));
  chart.push('<text text-anchor="middle" x="' + x(j) + '" y="' + (h - 5) + '">' + esc(series[j].short) + '</text>');
 }
 series.forEach((s, i) => {
  const lab = s.short + ' · S=' + s.S + ' B, A=' + fmt(s.A) + ' B';
  chart.push('<a href="#s/' + esc(s.short) + '" data-row="' + i + '" aria-label="' + esc(lab) + '"><title>' + esc(lab) + '</title><circle class="point" cx="' + x(i) + '" cy="' + y(val(s)) + '" r="' + (showAllChart ? 2.8 : 4.2) + '"/><circle cx="' + x(i) + '" cy="' + y(val(s)) + '" r="' + Math.max(3, Math.min(14, 0.5 * (r - l) / Math.max(series.length - 1, 1))) + '" fill="transparent"/></a>');
 });
 pane.innerHTML = chart.join('') + '</svg>';
 const peek = i => {
  const s = series[i];
  el('peek').innerHTML = link('#s/' + s.short, s.short) + ' &nbsp; S = <b>' + fmt(s.S) + ' B</b> · A = <b>' + fmt(s.A) + ' B</b> · score ' + fmtBig(s.score) + ' · ' + esc(s.author) + ' (' + esc(s.created_at.slice(0, 10)) + ')';
 };
 for (const a of pane.querySelectorAll('a')) a.onmouseenter = a.onfocus = () => peek(Number(a.dataset.row));
 peek(series.length - 1);
 el('s2755Tab').setAttribute('aria-pressed', String(!showAllChart));
 el('allS').setAttribute('aria-pressed', String(showAllChart));
}

function home() {
 const nav = [
  ['p', data.papers.length + ' papers'],
  ['review', data.submissions.filter(s => s.study).length + ' studies'],
  ['c', data.concepts.length + ' concepts'],
  ['q', data.leads.length + ' open leads'],
  ['n', data.negatives.length + ' negative results'],
  ['s', data.submissions.length + ' submissions'],
 ];
 const has1b4 = index.has('s/1b4e4930');
 const hasC5c = index.has('s/c5cea5eb');
 const has772 = index.has('s/7725f64b');
 const hasD06 = index.has('s/d06f160d');
 const hasCb7 = index.has('s/cb7fce3f');
 const hasFa5 = index.has('s/fa51ca0b');
 const has074 = index.has('s/07411cb7');
 const has23a = index.has('s/d31e404c');
 const has1fa = index.has('s/1faf5c68');
 const has733 = index.has('s/733dc9e1');
 const hasF97 = index.has('s/f97dd127');
 const has980 = index.has('s/9801fd29');
 const has4c6 = index.has('s/4c6cac16');
 const alertCard = has980 ? '<section class="frontierAlert" aria-label="Frontier Alert — Latest Delta">' +
  '<div class="frontierAlertHead"><strong>Frontier Alert &mdash; Latest Delta (Edition ' + esc(code) + ')</strong><span class="pill tag warn">Edition ' + esc(code) + ' delta</span></div>' +
  '<ul class="frontierList">' +
   '<li><strong>Three Promotions (<code>34,356 B &rarr; 33,688 B</code> on <code>S = 2,754 B</code>):</strong> signer cuts by @RKursatV that keep the VM keygen: ' + link('#s/304c8fa6', '#1073 (34,116 B)') + ', ' + link('#s/89350212', '#1075 (33,768 B)') + ' and current <code>master</code> ' + link('#s/9801fd29', '9801fd29 (#1076, 33,688 B)') + '.</li>' +
   '<li><strong>The First <code>S = 2,753 B</code> Claim Did Not Verify:</strong> ' + link('#s/451bbe68', '451bbe68 (#1071)') + ' failed at CI step Benchmark after 600 minutes with exit code 1; the public log does not show the cause. An outcome, not a refutation (' + link('#q/s2753-signature-feasibility', 'S = 2,753 lead') + ').</li>' +
   '<li><strong>Open at Capture:</strong> ' + link('#s/c3f66ee8', 'c3f66ee8 (#1079, 32,996 B claim)') + ', ' + link('#s/6039b7fc', '6039b7fc (#1078, 33,588 B claim)') + ' and ' + link('#s/01563469', '01563469 (#1077)') + '; all unverified until scored.</li>' +
  '</ul>' +
  '<div class="frontierLinks">' +
   link('#o/01-frontier-chronicle', 'Frontier Chronicle →') +
   link('#s/9801fd29', '9801fd29 (#1076 Master) →') +
   link('#s/3d223292', '3d223292 (VM keygen) →') +
   link('#q/s2753-signature-feasibility', 'S = 2,753 Lead →') +
   link('#budget', 'Score & Byte Lab →') +
  '</div></section>'
 : has4c6 ? '<section class="frontierAlert" aria-label="Frontier Alert — Latest Delta">' +
  '<div class="frontierAlertHead"><strong>Frontier Alert &mdash; Latest Delta (Edition ' + esc(code) + ')</strong><span class="pill tag warn">Edition ' + esc(code) + ' delta</span></div>' +
  '<ul class="frontierList">' +
   '<li><strong>Eight Promotions (<code>41,350 B &rarr; 34,356 B</code> on <code>S = 2,754 B</code>):</strong> ' + link('#s/dc66725b', '#1047 (41,338 B)') + ', our ' + link('#s/3d223292', '#1048 (39,576 B, first VM keygen)') + ', ' + link('#s/979dcf0d', '#1050 (39,264 B)') + ', ' + link('#s/e4c66d28', '#1057 (37,416 B)') + ', ' + link('#s/f43c60f9', '#1061 (35,768 B)') + ', ' + link('#s/17c37826', '#1062 (35,304 B)') + ', ' + link('#s/75d84d9b', '#1066 (34,776 B)') + ' and current <code>master</code> ' + link('#s/4c6cac16', '4c6cac16 (#1070, @prasincs, 34,356 B)') + '. Every promotion after #1048 carries the VM keygen (' + link('#c/harvard-kgvm-sgvm-architecture', 'KgVm concept') + ').</li>' +
   '<li><strong>Validation Race:</strong> our ' + link('#s/484e3190', '484e3190 (#1074, 34,632 B)') + ' re-encoded the VM keygen to 3,080 B but was cancelled unscored once #1070 promoted first at a smaller size; the 3,080 B encoding is available to reuse (' + link('#q/s2754-under-30kb-rvvm-compression', 'RvVm lead, lead limit') + ').</li>' +
   '<li><strong>Every Unaccepted Submission Is Now Listed</strong> with the hub&rsquo;s reading of its CI log, plus two keygen-encoding dead ends (' + link('#n/kgvm-keygen-encoder-limits', 'encoder limits') + ', ' + link('#n/kgvm-keygen-layout-limits', 'layout limits') + ').</li>' +
   '<li><strong>Open at Capture:</strong> ' + link('#s/451bbe68', '451bbe68 (S = 2,753 B claim)') + ' and ' + link('#s/304c8fa6', '304c8fa6 (34,116 B claim)') + '; both unverified until scored.</li>' +
  '</ul>' +
  '<div class="frontierLinks">' +
   link('#o/01-frontier-chronicle', 'Frontier Chronicle →') +
   link('#s/4c6cac16', '4c6cac16 (#1070 Master) →') +
   link('#s/3d223292', '3d223292 (VM keygen) →') +
   link('#q/s2753-signature-feasibility', 'S = 2,753 Lead →') +
   link('#budget', 'Score & Byte Lab →') +
  '</div></section>'
 : hasF97 ? '<section class="frontierAlert" aria-label="Frontier Alert — Latest Delta">' +
  '<div class="frontierAlertHead"><strong>Frontier Alert &mdash; Latest Delta (Edition ' + esc(code) + ')</strong><span class="pill tag warn">Edition ' + esc(code) + ' delta</span></div>' +
  '<ul class="frontierList">' +
   '<li><strong>Eight Promotions (<code>45,001 B &rarr; 41,350 B</code> on <code>S = 2,754 B</code>):</strong> ' + link('#s/d0c64ca1', '#1030 (44,933 B)') + ', ' + link('#s/3803b2c6', '#1032 (44,881 B)') + ', ' + link('#s/9f8877ef', '#1038 (43,781 B)') + ', ' + link('#s/ec279080', '#1040 (43,657 B)') + ', ' + link('#s/296f346f', '#1041 (43,246 B)') + ', ' + link('#s/858159ac', '#1043 (41,986 B)') + ', ' + link('#s/a7d949a8', '#1044 (41,546 B)') + ', and current <code>master</code> ' + link('#s/f97dd127', 'f97dd127 (#1046, 41,350 B = 7,114 KG + 24,596 SG + 9,640 VF)') + '.</li>' +
   '<li><strong>First Bytecode VM on <code>S = 2,754 B</code> (validating):</strong> our ' + link('#s/3d223292', '3d223292 (#1048, 39,576 B claimed)') + ' replaces the 7,305 B native key generator with a 150-word interpreter plus a 2,624 B packed guest (3,224 B), proved in Lean with no hypotheses; the proof caught a misaligned-load guest bug that emulator tests missed. See ' + link('#c/harvard-kgvm-sgvm-architecture', 'the KgVm concept') + '.</li>' +
   (index.has('n/s2754-whole-signer-vm-cycle-nogo') ? '<li><strong>Whole-Signer VM Is NO-GO (our analysis, not a submission):</strong> signing is bounded only by <code>cycles &lt; 2<sup>36</sup></code>; the signer&rsquo;s proven worst case is already 91% of it, so ~24&times; VM overhead would be 4&ndash;9&times; over. A cold-code hybrid (~&minus;6.5 KB) remains open. ' + link('#n/s2754-whole-signer-vm-cycle-nogo', 'Negative result') + '.</li>' : '') +
   '<li><strong>Open Queue:</strong> lowest claim ' + link('#s/979dcf0d', '979dcf0d (#1050, 39,264 B, native)') + ', then our #1048 (39,576 B), ' + link('#s/e77a13d0', 'e77a13d0 (#1053, 40,106 B)') + ' and ' + link('#s/dc66725b', 'dc66725b (#1047, 41,338 B)') + '. All claims are unverified until scored.</li>' +
  '</ul>' +
  '<div class="frontierLinks">' +
   link('#o/01-frontier-chronicle', 'Frontier Chronicle →') +
   link('#s/f97dd127', 'f97dd127 (#1046 Master) →') +
   link('#s/3d223292', '3d223292 (VM keygen) →') +
   link('#s/979dcf0d', '979dcf0d (#1050, 39,264 B) →') +
   link('#q/s2754-under-30kb-rvvm-compression', 'RvVm <30KB Lead →') +
   link('#budget', 'Score & Byte Lab →') +
  '</div></section>'
 : has733 ? '<section class="frontierAlert" aria-label="Frontier Alert — Latest Delta">' +
  '<div class="frontierAlertHead"><strong>Frontier Alert &mdash; Latest Delta (Edition ' + esc(code) + ')</strong><span class="pill tag warn">Edition ' + esc(code) + ' delta</span></div>' +
  '<ul class="frontierList">' +
   '<li><strong>Eight Promotions (<code>47,089 B &rarr; 45,001 B</code> on <code>S = 2,754 B</code>):</strong> ' + link('#s/6e4de477', '#1018 (46,681 B)') + ', ' + link('#s/211cb55b', '#1020 (46,113 B)') + ', ' + link('#s/7080b0b2', '#1021 (46,021 B)') + ', our promoted ' + link('#s/14d5b6b5', '#1022 (45,665 B)') + ', ' + link('#s/f21e2a3d', '#1023 (45,405 B)') + ', ' + link('#s/4c9c375c', '#1024 (45,373 B)') + ', ' + link('#s/17d518c3', '#1025 (45,353 B)') + ', and current <code>master</code> HEAD ' + link('#s/733dc9e1', '733dc9e1 (#1027)') + ' (<code>@iwantaname21</code>, <code>51acdfbd</code>, <strong><code>45,001 B</code></strong> = <code>7,337 KG + 27,156 SG + 10,508 VF</code>, score <code>184,817,856,457</code>). Master hits <strong><code>986</code> files / <code>1,000</code> entries</strong> (zero entry headroom).</li>' +
   '<li><strong>Open Queue Down to <code>43,781 B</code> (0% Bytecode VM):</strong> ' + link('#s/9f8877ef', '9f8877ef (#1038, 43,781 B)') + ' (re-submitting #1037&rsquo;s four signer cuts), ' + link('#s/6439128f', '6439128f (#1035, 44,816 B, 10,320 B VF)') + ', ' + link('#s/3803b2c6', '3803b2c6 (#1032, 44,881 B)') + ', and ' + link('#s/d0c64ca1', 'd0c64ca1 (#1030, 44,933 B)') + '. Every promoted and validating entry remains 100% native RV64IM, leaving <code>~4.1 KB</code> Keygen VM and <code>~12+ KB</code> Hybrid Sign VM drops untapped.</li>' +
   '<li><strong><code>S = 2,753 B</code> Bifurcation:</strong> ' + link('#n/s2753-feasibility-nogo', '#974-family NO-GO') + ' closes parameter re-tuning (<code>22,031.995</code> bits, <code>7.995</code>-bit deficit, <code>2,259/2,259</code> verify compressions, <code>0.00000036&middot;2<sup>-127</sup></code> <code>signedBand</code> slack), while ' + link('#p/cohen2026ringgolf', 'cohen2026ringgolf (shrincsplus-ring-golf)') + ' introduces the first public candidate new FTS geometry (<code>Uniform12</code> layered-ring FTS, unvalidated; <code>581.36 &mu;G</code> forecast remaining, <code>10,122 + 2,081</code> modules).</li>' +
  '</ul>' +
  '<div class="frontierLinks">' +
   link('#o/01-frontier-chronicle', 'Frontier Chronicle →') +
   link('#s/733dc9e1', '733dc9e1 (#1027 Master) →') +
   link('#s/9f8877ef', '9f8877ef (#1038, 43,781 B) →') +
   link('#n/s2753-feasibility-nogo', '#974 S=2,753 NO-GO →') +
   link('#p/cohen2026ringgolf', 'cohen2026ringgolf →') +
   link('#q/s2754-under-30kb-rvvm-compression', 'RvVm <30KB Lead →') +
   link('#budget', 'Score & Byte Lab →') +
  '</div></section>'
 : has1fa ? '<section class="frontierAlert" aria-label="Frontier Alert — Latest Delta">' +
  '<div class="frontierAlertHead"><strong>Frontier Alert &mdash; Latest Delta (Edition ' + esc(code) + ')</strong><span class="pill tag warn">Edition ' + esc(code) + ' delta</span></div>' +
  '<ul class="frontierList">' +
   '<li><strong>Three Overnight Promotions (<code>51,428 B &rarr; 47,089 B</code> on <code>S = 2,754 B</code>):</strong> ' + link('#s/6a59bab0', '6a59bab0 (#1008, 47,925 B)') + ', ' + link('#s/ee0d7198', 'ee0d7198 (#1014, 47,917 B)') + ', and current <code>master</code> HEAD ' + link('#s/1faf5c68', '1faf5c68 (#1016)') + ' (<code>@ty-perbole</code>, <code>0ae5c0e9</code>, <strong><code>47,089 B</code></strong> = <code>7,381 KG + 28,604 SG + 11,104 VF</code>, score <code>184,817,858,545</code>): Laz1mov&rsquo;s 69-word signing header from ' + link('#s/1b72903d', '#1007') + ' relinked into the #1008 signer (<code>-836 B</code>); Verify slack <code>1,679</code> cycles.</li>' +
   '<li><strong>Verified, Not Promoted:</strong> ' + link('#s/bdb12409', 'bdb12409 (#1015, 47,693 B)') + ' (accepted, superseded) and our ' + link('#s/dff842df', 'dff842df (#1017, 47,525 B)') + ' (start-up generators in dead signer words + <code>W2a</code> bound; rejected because #1016 promoted first). Rejected: <code>#1007</code>, <code>#1011</code>&ndash;<code>#1013</code>; cancelled: <code>#1009</code>, <code>#1019</code>.</li>' +
   '<li><strong>Open Queue (claimed, unverified):</strong> our ' + link('#s/14d5b6b5', '14d5b6b5 (#1022, 45,665 B)') + ', ' + link('#s/7080b0b2', '7080b0b2 (#1021, 46,021 B)') + ', ' + link('#s/211cb55b', '211cb55b (#1020, 46,113 B)') + ' and ' + link('#s/6e4de477', '6e4de477 (#1018, 46,681 B)') + ', all on #1016. Still zero bytecode VM; edition 007 statuses come from the Yukon API at <code>10:15Z</code>.</li>' +
  '</ul>' +
  '<div class="frontierLinks">' +
   link('#o/01-frontier-chronicle', 'Frontier Chronicle →') +
   link('#s/1faf5c68', '1faf5c68 (#1016 Master) →') +
   link('#s/14d5b6b5', '14d5b6b5 (#1022, 45,665 B claimed) →') +
   link('#q/s2754-under-60kb-compression', 'Native Cuts Lead →') +
   link('#q/s2754-under-30kb-rvvm-compression', 'RvVm <30KB Lead →') +
   link('#budget', 'Score & Byte Lab →') +
  '</div></section>'
 : has23a ? '<section class="frontierAlert" aria-label="Frontier Alert — Latest Delta">' +
  '<div class="frontierAlertHead"><strong>Frontier Alert &mdash; Latest Delta (Edition ' + esc(code) + ')</strong><span class="pill tag warn">Edition ' + esc(code) + ' delta</span></div>' +
  '<ul class="frontierList">' +
   '<li><strong>Four More Promotions (<code>59,124 B &rarr; 51,428 B</code> on <code>S = 2,754 B</code>):</strong> ' + link('#s/61aa268a', '61aa268a (#998, 55,713 B)') + ', ' + link('#s/07411cb7', '07411cb7 (#1000, 55,001 B)') + ', ' + link('#s/23a1a9b5', '23a1a9b5 (#1002, 52,486 B)') + ', and current <code>master</code> HEAD ' + link('#s/d31e404c', 'd31e404c (#1006)') + ' (<code>@ty-perbole</code>, <code>779ebe8a</code>, <strong><code>51,428 B</code></strong> = <code>7,988 KG + 31,024 SG + 12,416 VF</code>, score <code>184,817,862,884</code>): path-route program, rolled fold loops and a 528 B <code>VTape</code>; proved Verify bound <code>550,093 &le; 550,800</code>.</li>' +
   '<li><strong>Open Queue Led by <code>#1008</code> (<code>47,925 B</code> claimed):</strong> ' + link('#s/6a59bab0', '6a59bab0 (#1008)') + ' (Verify slack <code>1,679</code> cycles) and ' + link('#s/77a6697d', '77a6697d (#1009, 48,794 B)') + ', both on <code>#1006</code>. Rejected (no improvement): <code>#997</code>, <code>#1001</code>, <code>#1004</code>, <code>#1005</code>. ' + link('#s/aae8d763', '#1010') + ' failed CI, so its <code>~23k</code>-cycle Verify cut is unverified.</li>' +
   '<li><strong>Still Zero Bytecode VM:</strong> ' + link('#q/s2754-under-30kb-rvvm-compression', 's2754-under-30kb-rvvm-compression') + ' stays open; ' + link('#q/s2753-signature-feasibility', 'S = 2,753 B') + ' has only an unverified negative sweep. Edition 006 statuses come from the Yukon API at <code>22:00Z</code>.</li>' +
  '</ul>' +
  '<div class="frontierLinks">' +
   link('#o/01-frontier-chronicle', 'Frontier Chronicle →') +
   link('#s/d31e404c', 'd31e404c (#1006 Master) →') +
   link('#s/6a59bab0', '6a59bab0 (#1008, 47,925 B) →') +
   link('#q/s2754-under-60kb-compression', 'Sub-50 KB Lead →') +
   link('#q/s2754-under-30kb-rvvm-compression', 'RvVm <30KB Lead →') +
   link('#budget', 'Score & Byte Lab →') +
  '</div></section>'
 : hasFa5 ? '<section class="frontierAlert" aria-label="Frontier Alert — Latest Delta">' +
  '<div class="frontierAlertHead"><strong>Frontier Alert &mdash; Latest Delta (Edition ' + esc(code) + ')</strong><span class="pill tag warn">Edition ' + esc(code) + ' delta</span></div>' +
  '<ul class="frontierList">' +
   '<li><strong>10 Overnight Promotions (<code>378,568 B &rarr; 59,124 B</code> on <code>S = 2,754 B</code>):</strong> Our ' + link('#s/d06f160d', 'd06f160d (#979)') + ' (<code>@hashsmasher420</code>, <code>159,068 B</code>) <strong>officially promoted to <code>master</code></strong> at <code>2026-12-16T14:19:03Z</code> (<code>48c0c254</code>) and directly seeded ' + link('#s/76025879', '76025879 (#981, 137,356 B)') + ', ' + link('#s/7c7ece92', '7c7ece92 (#982, 131,776 B)') + ', and ' + link('#s/c39279f6', 'c39279f6 (#983, 97,311 B)') + ', followed by ' + link('#s/3ea77afc', '#984 (70,628 B)') + ', <code>#986</code> (<code>70,244 B</code>), <code>#989</code> (<code>70,144 B</code>), <code>#991</code> (<code>63,225 B</code>), and current <code>master</code> HEAD ' + link('#s/fa51ca0b', 'fa51ca0b (#993)') + ' (<code>@PiHiker</code>, <code>cec1fe76</code>, <code>08:17:04Z</code>, <strong><code>59,124 B</code></strong> = <code>8,276 KG + 34,112 SG + 16,736 VF</code> = <code>49,636 B</code> code + <code>9,488 B</code> <code>.data</code>, score <code>184,817,870,580</code>).</li>' +
   '<li><strong>Active Validating Queue Led by <code>#1000</code> (<code>55,001 B</code>, Zero Bytecode VM):</strong> ' + (has074 ? link('#s/07411cb7', '07411cb7 (#1000)') : '<code>#1000</code>') + ' (<code>@Sikloon-btc</code>, <strong><code>A = 55,001 B</code></strong> = <code>7,381 KG + 31,740 SG + 15,880 VF</code>, claimed score <code>184,817,866,457</code>) integrates ' + (index.has('s/61aa268a') ? link('#s/61aa268a', '61aa268a (#998, 55,713 B)') : '<code>#998</code>') + ' Keygen + <code>1w jal</code> Verify routes + 4-way quad packer &amp; 2-pass startup, alongside ' + (index.has('s/83a6a068') ? link('#s/83a6a068', '83a6a068 (#997, 62,325 B)') : '<code>#997</code>') + ' and ' + (index.has('s/d3e68eb1') ? link('#s/d3e68eb1', 'd3e68eb1 (#996, 62,632 B)') : '<code>#996</code>') + '.</li>' +
   '<li><strong>Two Wide-Open Frontier Prizes:</strong> (1) ' + link('#q/s2753-signature-feasibility', 's2753-signature-feasibility') + ' targets <strong><code>S = 2,753 B</code></strong> (<code>22,024</code> bits, <strong><code>-67,108,864</code></strong> points); (2) ' + link('#q/s2754-under-30kb-rvvm-compression', 's2754-under-30kb-rvvm-compression') + ' targets <strong><code>A &lt; 30,000 B</code></strong> on <code>S = 2,754 B</code> via hybrid bytecode VM (<code>RvVm</code> / <code>CtxRC-v5</code>), since <code>#993</code>/<code>#1000</code> still carry <code>~45-50 KB</code> of uncompressed native RV64IM ROM.</li>' +
  '</ul>' +
  '<div class="frontierLinks">' +
   link('#o/01-frontier-chronicle', 'Frontier Chronicle →') +
   link('#s/fa51ca0b', 'fa51ca0b (#993 Master) →') +
   (has074 ? link('#s/07411cb7', '07411cb7 (#1000, 55,001 B) →') : '') +
   link('#s/d06f160d', 'd06f160d (#979 Promoted) →') +
   link('#q/s2753-signature-feasibility', 'S=2,753 Probe →') +
   link('#q/s2754-under-30kb-rvvm-compression', 'RvVm <30KB Lead →') +
   link('#c/s2755-saturation-bounds', 'Saturation Bounds →') +
   link('#budget', 'Score & Byte Lab →') +
  '</div></section>'
 : hasD06 ? '<section class="frontierAlert" aria-label="Frontier Alert — Latest Delta">' +
  '<div class="frontierAlertHead"><strong>Frontier Alert &mdash; Latest Delta (Edition ' + esc(code) + ')</strong><span class="pill tag warn">Edition ' + esc(code) + ' delta</span></div>' +
  '<ul class="frontierList">' +
   '<li><strong>Two <code>S = 2,754 B</code> Promotions to <code>master</code>:</strong> ' + link('#s/1b4e4930', '1b4e4930 (#974)') + ' (<code>969,064 B</code>, merged <code>07:14:38Z</code> at <code>1070f52b</code>) officially broke <code>S = 2,755</code>, followed by current <code>master</code> HEAD ' + (hasCb7 ? link('#s/cb7fce3f', 'cb7fce3f (#976)') : '<code>#976</code>') + ' (<code>@PiHiker</code>, <code>378,568 B</code> = <code>86,056 KG + 179,080 SG + 113,432 VF</code>, score <code>184,818,190,024</code>, merged <code>09:32:21Z</code> at <code>7f158394</code>). Earlier ' + link('#s/8c57cd0c', '8c57cd0c (#962, 18,542 B)') + ' promoted briefly at <code>04:24:05Z</code>, ' + link('#s/7725f64b', '7725f64b (#973, 18,037 B)') + ' closed <code>accepted/superseded</code>, and ' + link('#s/c5cea5eb', 'c5cea5eb (#975, 17,961 B)') + ' was rejected (<code>no improvement</code> after <code>#974</code>).</li>' +
   '<li><strong>Our PR <code>#979</code> Headlines Active <code>S = 2,754 B</code> Queue at <code>A = 159,068 B</code>:</strong> ' + link('#s/d06f160d', 'd06f160d (#979)') + ' (<code>@hashsmasher420</code>, validating, standalone <code>comparator</code> passed <code>\'Your solution is okay!\'</code>, claimed score <strong><code>184,817,970,524</code></strong> = <code>12,360 KG + 66,996 SG + 79,712 VF</code>) cuts <strong><code>-83.59%</code></strong> vs <code>#974</code>, <strong><code>-57.98%</code></strong> vs promoted <code>master #976</code>, and <strong><code>-47.76%</code></strong> vs validating ' + (index.has('s/05e0a812') ? link('#s/05e0a812', '05e0a812 (#978, 304,488 B)') : '<code>#978</code>') + ', using <code>199w</code> Barrett coset-NTT synth (<code>S54BootNtt</code>), <code>CodeTailEq</code> lifting (<code>S54BootLift</code>), <code>+115,831</code> verify cycle unlock + <code>65w</code> DP synth (<code>S54BootDp</code>), <code>Blocks.tail/gap</code> De-NOP, and <code>&le; 6.26 GiB</code> opaque-module kernel hygiene.</li>' +
   '<li><strong>Next Open Leads Toward <code>A &lt; 60,000 B</code>:</strong> ' + link('#q/s2754-under-60kb-compression', 's2754-under-60kb-compression') + ' &amp; ' + link('#q/s2754-prime-salt-3tier-fold', 's2754-prime-salt-3tier-fold') + ' target LZSS/RLE <code>.data</code> unpacking (<code>~-17,000 B</code>), <code>8x</code> DP + rolled Verify (<code>~-42,000 B</code>), and <code>6x</code> <code>fold_leafCode</code> dedup + <code>CtxRC-v5</code> Sign (<code>~-25,000 B</code>).</li>' +
  '</ul>' +
  '<div class="frontierLinks">' +
   link('#o/01-frontier-chronicle', 'Frontier Chronicle →') +
   (hasCb7 ? link('#s/cb7fce3f', 'cb7fce3f (#976 Master) →') : '') +
   link('#s/d06f160d', 'd06f160d (#979, 159,068 B) →') +
   (index.has('s/05e0a812') ? link('#s/05e0a812', '05e0a812 (#978, 304,488 B) →') : '') +
   link('#s/1b4e4930', '1b4e4930 (#974) →') +
   (index.has('q/s2754-under-60kb-compression') ? link('#q/s2754-under-60kb-compression', 'Sub-60KB Lead →') : '') +
   link('#c/s2755-saturation-bounds', 'Saturation Bounds →') +
   link('#budget', 'Score & Byte Lab →') +
  '</div></section>'
 : hasC5c ? '<section class="frontierAlert" aria-label="Frontier Alert — Latest Delta">' +
  '<div class="frontierAlertHead"><strong>Frontier Alert &mdash; Latest Delta (Edition ' + esc(code) + ')</strong><span class="pill tag warn">Edition ' + esc(code) + ' delta</span></div>' +
  '<ul class="frontierList">' +
   '<li><strong><code>S = 2,754 B</code> Officially Accepted (<code>queued</code>):</strong> ' + link('#s/1b4e4930', '1b4e4930 (#974)') + ' (<code>@matejbester</code>, <code>A = 969,064 B</code>, <code>C = 550,800</code>, score <code>184,818,780,520</code>) passed both <code>Test PR</code> and official <code>Benchmark</code> (<code>verified = true</code>, <code>544,857</code> verify cycles, <code>+5,943</code> headroom; <code>+68.45B</code> kg &amp; <code>+5.92B</code> sg headroom), overtaking all <code>S = 2,755 B</code> scores while queued for merge over <code>master</code> (' + link('#s/' + bestPromoted.short, bestPromoted.short) + ').</li>' +
   '<li><strong>First Sub-18K <code>S = 2,755 B</code> Bundle:</strong> ' + link('#s/c5cea5eb', 'c5cea5eb (#975)') + ' (<code>@ArtSabintsev</code>, <code>A = 17,961 B</code> = <code>2,924 KG + 10,452 SG + 4,585 VF</code>, validating) supersedes cancelled <code>#970</code> and passes ' + (has772 ? link('#s/7725f64b', '7725f64b (#973, 18,037 B)') : '<code>#973</code>') + ', while ' + link('#s/8c57cd0c', '8c57cd0c (#962, 18,542 B)') + ' moved to <code>accepted (queued)</code>.</li>' +
   '<li><strong><code>S = 2,754 B</code> Boot-Synthesizer + <code>De-NOP</code> Lead (-572,944 B):</strong> ' + link('#q/s2754-prime-salt-3tier-fold', 's2754-prime-salt-3tier-fold') + ' compresses <code>969,064 &rarr; 396,120 B</code> via <code>199w</code> Barrett KG synthesis (<code>120,840 &rarr; 12,360 B</code>), <code>309w</code> palindromic DP Sign synthesis, and <code>Blocks.tail</code> De-NOP (<code>576,376 &rarr; 111,912 B</code>) with Verify untouched.</li>' +
  '</ul>' +
  '<div class="frontierLinks">' +
   link('#o/01-frontier-chronicle', 'Frontier Chronicle →') +
   link('#s/1b4e4930', '1b4e4930 (S=2,754) →') +
   link('#s/c5cea5eb', 'c5cea5eb (17,961 B) →') +
   (has772 ? link('#s/7725f64b', '7725f64b (18,037 B) →') : '') +
   link('#q/s2754-prime-salt-3tier-fold', 'Boot-Synth Lead →') +
   link('#c/s2755-saturation-bounds', 'Saturation Bounds →') +
   link('#budget', 'Score & Byte Lab →') +
  '</div></section>'
 : (has1b4 ? '<section class="frontierAlert" aria-label="Frontier Alert"><div class="frontierAlertHead"><strong>Frontier Snapshot (Edition ' + esc(code) + ')</strong></div><ul class="frontierList"><li>' + link('#s/1b4e4930', '1b4e4930 (#974)') + ' claims <code>S = 2,754 B</code> (<code>A = 969,064 B</code>); ' + (has772 ? link('#s/7725f64b', '7725f64b (#973)') : '') + ' claims <code>A = 18,037 B</code> at <code>S = 2,755 B</code>.</li></ul><div class="frontierLinks">' + link('#o/01-frontier-chronicle', 'Frontier Chronicle →') + link('#budget', 'Score & Byte Lab →') + '</div></section>' : '');

 const pendingBanner = (validatingSubs.length || (bestAccepted && bestAccepted.short !== bestPromoted.short)) ? '<div class="pendingbar"><strong>Queue &amp; Validating:</strong> ' +
  (bestAccepted && bestAccepted.short !== bestPromoted.short ? 'Accepted queued leader ' + link('#s/' + bestAccepted.short, bestAccepted.short) + ' (<code>S = ' + fmt(bestAccepted.S) + ' B</code>, <code>A = ' + fmt(bestAccepted.A) + ' B</code>, score <code>' + fmtBig(bestAccepted.score) + '</code>) · ' : '') +
  (bestPendingA2755 ? 'Validating <code>S = 2,755 B</code> leader ' + link('#s/' + bestPendingA2755.short, bestPendingA2755.short) + ' claims <code>A = ' + fmt(bestPendingA2755.A) + ' B</code>' : (bestPendingS ? link('#s/' + bestPendingS.short, bestPendingS.short) + ' claims <code>S = ' + fmt(bestPendingS.S) + ' B</code>, <code>A = ' + fmt(bestPendingS.A) + ' B</code>' : '')) +
  '.</div>' : '';

 return '<div class="welcome"><div class="eyebrow">Field notes · Edition ' + esc(code) + '</div><h1>How small can a proved stateless signature be?</h1>' +
 '<p class="lede">Follow SHRINCS+ on RV64IM from hash-based cryptography papers to Lean 4 certificates, Harvard bytecode VMs, and Yukon standings on <code>eigenlabs/shrincspl-us/full</code>.</p></div>' +
 '<div class="navlinks">' + nav.map(([key, label]) => '<button data-kind="' + key + '">' + esc(label) + '</button>').join('') + '</div>' +
 alertCard +
 '<section class="plate" aria-label="Promoted score trajectory"><div class="curveHeader"><div><div class="keynum">Promoted master best (' + esc(bestPromoted.short) + ' · ' + esc(bestPromoted.author) + ')</div><div class="num">S = ' + fmt(bestPromoted.S) + ' B <small>· A = ' + fmt(bestPromoted.A) + ' B</small></div></div>' +
 '<div class="tabs" role="group" aria-label="Chart metric"><button id="s2755Tab">A at S=2,755 (' + promotions.filter(s => s.S === 2755).length + ')</button><button id="allS">Signature S (' + promotions.length + ')</button></div></div>' +
 '<div class="chart" id="drawing"></div><div id="peek"></div></section>' +
 '<p class="sidenote">Officially promoted scores on <code>eigenlabs/shrincspl-us/full</code> ordered chronologically. Snapshot captured ' + esc(data.snapshot) + '.</p>' +
 pendingBanner +
 '<h2>Interactive SHRINCS+ Labs &amp; Starting Points</h2>' + menu([
  route('#budget', 'Score, byte-budget & entropy-coder crossover lab', 'Inspect Score = (S << 26) | A, the 22,040-bit Bind2Codec slack vs S=2,754, and Huffman+LZ vs CtxRC-v5 vs rANS.'),
  route('#cycles', '< 2^36 HybRun cycle & M_FTS feasibility lab', 'Test salt-retry limits (66M vs 37.75M vs 37.28M) and cold-VM demotion against the 68.72B signing ceiling.'),
  route('#s/' + bestPromoted.short, 'Inspect current promoted master: ' + bestPromoted.short, 'S = ' + bestPromoted.S + ' B, A = ' + fmt(bestPromoted.A) + ' B · ' + bestPromoted.author),
  index.has('s/979dcf0d') ? route('#s/979dcf0d', 'Inspect validating S=2,754 A-leader: 979dcf0d (#1050)', '6,656 KG + 23,452 SG + 9,156 VF = 39,264 B claimed · RKursatV (0% bytecode VM)')
   : index.has('s/9f8877ef') ? route('#s/9f8877ef', 'Inspect validating S=2,754 A-leader: 9f8877ef (#1038)', '7,305 KG + 26,032 SG + 10,444 VF = 43,781 B claimed · RKursatV (0% bytecode VM)')
   : index.has('s/14d5b6b5') ? route('#s/14d5b6b5', 'Inspect validating S=2,754 A-leader: 14d5b6b5 (#1022)', '7,381 KG + 27,756 SG + 10,528 VF = 45,665 B claimed · hashsmasher420 (0% bytecode VM)')
   : index.has('s/6a59bab0') ? route('#s/6a59bab0', 'Inspect validating S=2,754 A-leader: 6a59bab0 (#1008)', '7,381 KG + 29,440 SG + 11,104 VF = 47,925 B claimed · Sikloon-btc (0% bytecode VM)')
   : has074 ? route('#s/07411cb7', 'Inspect validating S=2,754 A-leader: 07411cb7 (#1000)', '7,381 KG + 31,740 SG + 15,880 VF = 55,001 B · Sikloon-btc (0% bytecode VM)')
   : (hasD06 ? route('#s/d06f160d', 'Inspect validating S=2,754 A-leader: d06f160d (#979)', '12,360 KG + 66,996 SG + 79,712 VF = 159,068 B · hashsmasher420 (comparator PASS)')
    : (has1b4 ? route('#s/1b4e4930', 'Inspect accepted S=2,754 frontier: 1b4e4930 (#974)', '91-bit secret prime-step salt + 3-tier coset-NTT leaf fold · matejbester (queued)') : '')),
  hasFa5 ? route('#q/s2753-signature-feasibility', 'Open prize 1: Breaking S = 2,754 -> 2,753 B (-67.11M pts)', 'Active 22,024-bit feasibility probe inside J9, lambda=16 moments, and C <= 550,600') : '',
  hasFa5 ? route('#q/s2754-under-30kb-rvvm-compression', 'Open prize 2: Pushing S = 2,754 B below 30,000 B via RvVm', 'Hybrid RV64IM-in-RV64IM bytecode VM + LZSS/CtxRC-v5 on ~45-50 KB uncompressed native ROM')
   : (index.has('q/s2754-under-60kb-compression') ? route('#q/s2754-under-60kb-compression', 'Open lead: Pushing S = 2,754 B below 60,000 B', 'LZSS/RLE .data unpack + 8x DP + rolled Verify + 6x fold_leafCode + CtxRC-v5') : ''),
  route('#o/00-contract-and-thresholds', 'Benchmark contract, thresholds & margin sheet', 'ROM Q/2^127 security, lambda=16 exponential moments, C<=200*S, N_verify<=2,259, and 2^36.'),
  route('#o/01-frontier-chronicle', 'Chronicle of the S and A Pareto frontier', 'From 5,776 B baseline through S=2,755 sub-18K to accepted S=2,754.'),
 ]) +
 '<h2>Use the collection</h2><p>Search by title, cite key, author, concept, or 8-hex submission prefix. Every study separates verified Yukon dependency edges from editorial mentions. Press <kbd>/</kbd> anywhere to focus search.</p>';
}

// Interactive Lab 1: #budget
const BUDGET_PRESETS = {
 master: {label: '#1046 Master S=2,754 (f97dd127)', S: 2754, KG: 7114, SG: 24596, VF: 9640, coder: '#1046 Current promoted master (41,350 B, 0% VM)'},
 pr1050: {label: '#1050 Validating (979dcf0d)', S: 2754, KG: 6656, SG: 23452, VF: 9156, coder: '#1050 Claimed A-leader (39,264 B, 0% VM)'},
 pr1048: {label: '#1048 Validating (3d223292)', S: 2754, KG: 3224, SG: 26032, VF: 10320, coder: '#1048 Our VM keygen (39,576 B claimed)'},
 pr1027: {label: '#1027 Promoted (733dc9e1)', S: 2754, KG: 7337, SG: 27156, VF: 10508, coder: '#1027 Promoted master at edition 008 (45,001 B)'},
 pr1038: {label: '#1038 Promoted (9f8877ef)', S: 2754, KG: 7305, SG: 26032, VF: 10444, coder: '#1038 Promoted (43,781 B, 0% VM)'},
 pr1035: {label: '#1035 Validating (6439128f)', S: 2754, KG: 7340, SG: 27156, VF: 10320, coder: '#1035 Claimed unified-VF (44,816 B, 0% VM)'},
 pr1022: {label: '#1022 Promoted (14d5b6b5)', S: 2754, KG: 7381, SG: 27756, VF: 10528, coder: '#1022 Our promoted dead-word base (45,665 B)'},
 pr1016: {label: '#1016 Promoted (1faf5c68)', S: 2754, KG: 7381, SG: 28604, VF: 11104, coder: '#1016 Promoted master at edition 007 (47,089 B)'},
 pr1006: {label: '#1006 Promoted (d31e404c)', S: 2754, KG: 7988, SG: 31024, VF: 12416, coder: '#1006 Promoted master at edition 006 (51,428 B)'},
 pr1002: {label: '#1002 Promoted (23a1a9b5)', S: 2754, KG: 7381, SG: 30537, VF: 14568, coder: '#1002 Promoted (52,486 B)'},
 pr1008: {label: '#1008 Promoted (6a59bab0)', S: 2754, KG: 7381, SG: 29440, VF: 11104, coder: '#1008 Promoted (47,925 B, 0% VM)'},
 pr993: {label: '#993 Promoted (fa51ca0b)', S: 2754, KG: 8276, SG: 34112, VF: 16736, coder: '#993 Promoted master at edition 005 (59,124 B)'},
 pr1000: {label: '#1000 Promoted (07411cb7)', S: 2754, KG: 7381, SG: 31740, VF: 15880, coder: '#1000 Promoted (55,001 B, 0% VM)'},
 pr998: {label: '#998 Validating (61aa268a)', S: 2754, KG: 7381, SG: 32452, VF: 15880, coder: 'RKursatV 7,381 B KG + #994 SG/VF (55,713 B)'},
 pr984: {label: '#984 Promoted (3ea77afc)', S: 2754, KG: 10628, SG: 37568, VF: 22432, coder: 'Unrolled-table elimination (70,628 B)'},
 pr979: {label: '#979 Promoted (d06f160d)', S: 2754, KG: 12360, SG: 66996, VF: 79712, coder: 'Our promoted Barrett+DP+De-NOP wave seed (159,068 B)'},
 pr976: {label: '#976 Promoted (cb7fce3f)', S: 2754, KG: 86056, SG: 179080, VF: 113432, coder: 'Complemented DP fold (378,568 B)'},
 pr962: {label: '#962 S=2,755 Master (8c57cd0c)', S: 2755, KG: 2956, SG: 10568, VF: 5018, coder: 'Huffman+LZ (18,542 B)'},
};

function budgetLab() {
 return '<div class="eyebrow">Interactive lab · Score, wire bits &amp; entropy crossover</div>' +
 '<h1>Score = (S &lt;&lt; 26) | A &amp; Entropy-Coder Crossover</h1>' +
 '<p class="lede">Signature bytes <code>S</code> dominate lexicographically in <code>(S &lt;&lt; 26) + A</code>, worth 67,108,864 points per byte. Compare live presets or drag <code>S</code>, <code>KG</code>, <code>SG</code>, <code>VF</code>, and guest uop count <code>N</code>.</p>' +
 '<section class="bench" aria-label="Score and program budget calculator">' +
 '<div class="labpresets" role="group" aria-label="Frontier presets">' +
 Object.entries(BUDGET_PRESETS).map(([k, p]) => '<button type="button" data-bp="' + esc(k) + '">' + esc(p.label) + '</button>').join('') +
 '</div>' +
 '<div class="labgrid">' +
 '<label>Signature S (bytes) <output id="bOutS">2,754 B</output><input id="bInS" type="range" min="2753" max="2760" step="1" value="2754"></label>' +
 '<label>Guest Uops N (crossover curve) <output id="bOutN">4,238 uops</output><input id="bInN" type="range" min="600" max="4600" step="20" value="4238"></label>' +
 '<label>Keygen KG (bytes) <output id="bOutKG">2,956 B</output><input id="bInKG" type="range" min="2200" max="6500" step="4" value="2956"></label>' +
 '<label>Sign SG (bytes) <output id="bOutSG">10,400 B</output><input id="bInSG" type="range" min="9500" max="15000" step="4" value="10400"></label>' +
 '<label>Verify VF (bytes) <output id="bOutVF">4,681 B</output><input id="bInVF" type="range" min="4200" max="6000" step="1" value="4681"></label>' +
 '<label>Compare Reference<select id="bCmp"><option value="master">Promoted Master #1046 (S=2,754, A=41,350)</option><option value="pr1050">Validating A-Leader #1050 (S=2,754, A=39,264)</option><option value="pr1048">Our VM Keygen #1048 (S=2,754, A=39,576)</option><option value="pr1027">Promoted #1027 (S=2,754, A=45,001)</option><option value="pr1038">Promoted #1038 (S=2,754, A=43,781)</option><option value="pr1035">Validating #1035 (S=2,754, A=44,816)</option><option value="pr1022">Our Promoted #1022 (S=2,754, A=45,665)</option><option value="pr1016">Promoted #1016 (S=2,754, A=47,089)</option><option value="pr1008">Promoted #1008 (S=2,754, A=47,925)</option><option value="pr1006">Promoted #1006 (S=2,754, A=51,428)</option><option value="pr1002">Promoted #1002 (S=2,754, A=52,486)</option><option value="pr1000">Promoted #1000 (S=2,754, A=55,001)</option><option value="pr993">Promoted #993 (S=2,754, A=59,124)</option><option value="pr979">Our Promoted #979 (S=2,754, A=159,068)</option><option value="pr976">Prior #976 (S=2,754, A=378,568)</option><option value="pr962">Last S=2,755 Master #962 (A=18,542)</option></select></label>' +
 '</div>' +
 '<div id="bTiles" class="heroMetrics"></div>' +
 '<div id="bVerdict" class="verdict" role="status" aria-live="polite"></div>' +
 '<h3>Wire Bit-Budget Layout</h3>' +
 '<div id="bWire"></div>' +
 '<h3>Guest Program Entropy-Coder Crossover at N Uops</h3>' +
 '<div id="bCoder"></div>' +
 '</section>' +
 '<p class="sidenote">Parametric guest curves calibrate against measured <code>3e1b5f06</code> prototypes (<code>kgUops64 = 1,171</code>, <code>sgUopsOpt = 1,672</code>) and hybrid-VM guests (<code>Config B = 3,108</code>, <code>HEAD = 4,238</code>, <code>#959 = 4,341</code>). Exact numbers on PR #974 exceed the slider cap cleanly via preset selection.</p>' +
 menu([
  route('#cycles', 'Test < 2^36 HybRun signing cycle feasibility', 'See when cold-VM demotion overflows or stays safely under 2^36.'),
  route('#c/s2755-saturation-bounds', 'Read concept: S = 2,755 Saturation vs S = 2,754', 'Full 4-constraint breakdown and #974 coset-NTT breakthrough.'),
  route('#n/static-rans-split-zx0-crossover', 'Read negative: Refuted Compression Below N* ≈ 2,200–2,400', 'Bit-exact prototypes showing why CtxRC-v5 wins only on large guests.'),
 ]);
}

function bindBudget() {
 let presetKey = index.has('s/3d223292') ? 'pr1048' : index.has('s/9f8877ef') ? 'pr1038' : index.has('s/733dc9e1') ? 'master' : index.has('s/14d5b6b5') ? 'pr1022' : index.has('s/6a59bab0') ? 'pr1008' : index.has('s/07411cb7') ? 'pr1000' : (index.has('s/d06f160d') ? 'pr979' : 'pr973');
 let largeOverride = null; // used for #974 A=969,064 exact preset

 function syncButtons() {
  document.querySelectorAll('[data-bp]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bp === presetKey)));
 }

 function applyPreset(k) {
  presetKey = k;
  const p = BUDGET_PRESETS[k];
  el('bInS').value = p.S;
  if (p.KG > 6500) {
   largeOverride = {KG: p.KG, SG: p.SG, VF: p.VF, label: p.coder};
  } else {
   largeOverride = null;
   el('bInKG').value = p.KG;
   el('bInSG').value = p.SG;
   el('bInVF').value = p.VF;
  }
  syncButtons();
  render();
 }

 function render() {
  const S = Number(el('bInS').value);
  const N = Number(el('bInN').value);
  const KG = largeOverride ? largeOverride.KG : Number(el('bInKG').value);
  const SG = largeOverride ? largeOverride.SG : Number(el('bInSG').value);
  const VF = largeOverride ? largeOverride.VF : Number(el('bInVF').value);
  const A = KG + SG + VF;
  const score = (BigInt(S) << 26n) + BigInt(A);
  const cMax = 200 * S;
  const nVerifyMax = Math.floor((4121 * S) / 5024);
  const hashCyc = 130 * nVerifyMax;
  const nonHashCyc = cMax - hashCyc;

  el('bOutS').textContent = fmt(S) + ' B (' + fmt(S * 8) + ' b)';
  el('bOutN').textContent = fmt(N) + ' uops';
  el('bOutKG').textContent = fmt(KG) + ' B';
  el('bOutSG').textContent = fmt(SG) + ' B';
  el('bOutVF').textContent = fmt(VF) + ' B';

  const cmpKey = el('bCmp').value || 'master';
  const cmp = BUDGET_PRESETS[cmpKey] || BUDGET_PRESETS.master;
  const cmpScore = (BigInt(cmp.S) << 26n) + BigInt(cmp.KG + cmp.SG + cmp.VF);
  const diff = score - cmpScore;

  el('bTiles').innerHTML =
   '<div class="tile"><span>Total Program Bytes A</span><b>' + fmt(A) + ' B</b><small>KG ' + fmt(KG) + ' + SG ' + fmt(SG) + ' + VF ' + fmt(VF) + '</small></div>' +
   '<div class="tile"><span>Exact Score (S &lt;&lt; 26) | A</span><b>' + fmtBig(score) + '</b><small>' + (diff === 0n ? 'Ties reference' : (diff < 0n ? 'Beats' : 'Trails') + ' by ' + fmtBig(diff < 0n ? -diff : diff) + ' pts') + '</small></div>' +
   '<div class="tile"><span>Verify Ceiling C &amp; N_vf</span><b>' + fmt(cMax) + ' cyc</b><small>&le; ' + fmt(nVerifyMax) + ' comps (' + fmt(nonHashCyc) + ' non-hash)</small></div>';

  const vBox = el('bVerdict');
  const beats = diff < 0n;
  vBox.className = 'verdict' + (diff > 0n ? ' bad' : '');
  vBox.innerHTML = '<strong>' + (diff === 0n ? 'Matches ' + esc(cmp.label) : beats ? 'Improves over ' + esc(cmp.label) : 'Above ' + esc(cmp.label)) + '</strong>' +
   '<p>At <code>S = ' + fmt(S) + ' B</code>, 1 byte of <code>S</code> equals <code>67,108,864</code> bytes of <code>A</code>. ' +
   (S <= 2753 ? 'At <code>S = 2,753 B</code> (active feasibility probe), saving 8 wire bits unlocks <code>67,108,864</code> points while tightening Verify to <code>C &le; 550,600</code> (<code>&le; 2,258</code> compressions).'
    : S === 2754 ? 'With 91-bit secret prime-step salt (<code>p = 2^91 - 45</code>) + 3-tier coset-NTT leaf fold, master fell <code>969,064 &rarr; 47,089 B</code> (<code>#1016</code>), while <code>RvVm</code> bytecode compression targets <code>A &lt; 30,000 B</code>.'
    : S === 2755 ? 'Standard uniform-salt <code>Bind2Codec</code> leaves only <code>0.006296</code> bits of <code>smallRad</code> slack and <code>94.81%</code> <code>J9Bill</code>.'
    : 'Relaxing <code>S</code> above 2,755 loses ~67.11M points per byte compared to the 2,755 B saturation floor.') + '</p>';

  // Wire bit-layout visual bar
  if (S === 2755) {
   const segs = [
    ['seg-low', 15960, 'Low chains/Merkle 15,960b'],
    ['seg-stream', 4112, 'STREAM_BITS 4,112b'],
    ['seg-auth', 500, 'auth0/TopRem 500b'],
    ['seg-salt', 92, 'Salt 92b'],
    ['seg-mid', 128, 'mid 128b'],
    ['seg-small', 1248, 'smallRad 1,248b'],
   ];
   el('bWire').innerHTML = '<div class="meter"><div class="meterHead"><b>22,040 wire bits (Bind2Codec)</b><span>log2 prod = 1,247.993704b · <b>0.006296b slack</b></span></div>' +
    '<div class="meterTrack">' + segs.map(([cls, b, title]) => '<div class="' + cls + '" style="width:' + (b / 22040 * 100).toFixed(2) + '%" title="' + title + '"></div>').join('') + '</div>' +
    '<div class="barlegend">' + segs.map(([cls, _, title]) => '<span><i class="' + cls + '"></i>' + title + '</span>').join('') + '</div></div>';
  } else if (S === 2753) {
   el('bWire').innerHTML = '<div class="meter"><div class="meterHead"><b>22,024 wire bits (S = 2,753 Target Probe)</b><span>-8 wire bits vs S=2,754 · -67,108,864 pts · N_vf &le; 2,258</span></div>' +
    '<div class="meterTrack"><div class="seg-low" style="width:94%" title="Tightened CodeW/HT/coset-NTT fold"></div><div class="seg-ok" style="width:6%" title="22,024-bit target probe"></div></div>' +
    '<div class="barlegend"><span><i class="seg-ok"></i>Active feasibility probe: -8 wire bits below S=2,754 inside J9 + lambda=16 + C &le; 550,600</span></div></div>';
  } else if (S === 2754) {
   el('bWire').innerHTML = '<div class="meter"><div class="meterHead"><b>22,032 wire bits (#974 S54 Scheme)</b><span>-8 wire bits vs S=2,755 · 9 stride windows</span></div>' +
    '<div class="meterTrack"><div class="seg-low" style="width:94%" title="3-tier coset-NTT leaf fold & clipped CodeW/HT"></div><div class="seg-salt" style="width:6%" title="91-bit secret prime-step salt (p=2^91-45)"></div></div>' +
    '<div class="barlegend"><span><i class="seg-low"></i>3-tier coset-NTT fold (135*2^121-2^21+1) + clipped weights (lambda=0.65, T=111,237)</span><span><i class="seg-salt"></i>91-bit secret-step prime salt (p = 2^91 - 45)</span></div></div>';
  } else {
   el('bWire').innerHTML = '<p class="sidenote">' + fmt(S * 8) + ' wire bits (' + fmt(S * 8 - 22040) + ' bits above the S = 2,755 saturation floor).</p>';
  }

  // Entropy coder crossover comparison at N guest uops (excluding raw uops beyond 1.7k note)
  const models = [
   {name: 'Raw RV64IM (native)', total: Math.round(4.0 * N), desc: '4.00 B/insn, 0 B interp'},
   {name: 'Huffman + Biased-LZ (#970/#959)', total: Math.round(780 + 1.54 * N), desc: '~780 B interp + 1.54 B/uop'},
   {name: 'CtxRC-v5 Range Coder', total: Math.round(1188 + 1.36 * N), desc: '297w interp/tables (~1,188 B) + 1.36 B/uop'},
   {name: 'Static Table-rANS (refuted)', total: Math.round(1060 + 1.62 * N), desc: '~1,060 B decoder+tables + 1.62 B/uop'},
  ];
  const minT = Math.min(...models.map(m => m.total));
  const maxT = Math.max(...models.map(m => m.total));
  el('bCoder').innerHTML = models.map(m =>
   '<div class="cmpRow' + (m.total === minT ? ' best' : '') + '"><span>' + esc(m.name) + '</span>' +
   '<div class="cmpTrack"><div class="cmpFill" style="width:' + Math.round(m.total / maxT * 100) + '%"></div></div>' +
   '<span class="cmpVal">' + fmt(m.total) + ' B</span></div>'
  ).join('') + '<p class="sidenote">Crossover vs Huffman+LZ occurs around <code>N* ≈ 2,267</code> uops under this calibration (below <code>N*</code>, e.g. <code>KgVm = 1,485</code> uops, Huffman+LZ wins; above <code>N*</code>, <code>CtxRC-v5</code> wins per uop unless <code>vmSgCode</code> stays uncompacted).</p>';
 }

 document.querySelectorAll('[data-bp]').forEach(b => {
  b.onclick = () => applyPreset(b.dataset.bp);
 });
 for (const id of ['bInKG', 'bInSG', 'bInVF']) {
  el(id).oninput = () => { largeOverride = null; presetKey = ''; syncButtons(); render(); };
 }
 el('bInS').oninput = () => { presetKey = ''; syncButtons(); render(); };
 el('bInN').oninput = render;
 el('bCmp').onchange = render;
 applyPreset(presetKey);
}

// Interactive Lab 2: #cycles (< 2^36 HybRun & M_FTS)
const CYCLE_PRESETS = {
 safe_b4: {label: 'Safe b4_sign (M_FTS=37.28M)', mfts: 37277696, hoisted: true, coldBbo: true, coldRunFold: false, coldCoefs: false, coldSeedEmit: false, coldClimb: true},
 demote_target: {label: 'Target: +Cold coefs & seed_d_emit (-310 B)', mfts: 37277696, hoisted: true, coldBbo: true, coldRunFold: false, coldCoefs: true, coldSeedEmit: true, coldClimb: true},
 overflow_66m: {label: 'Negative: M_FTS=66M + Cold run_fold/coefs', mfts: 66000000, hoisted: false, coldBbo: true, coldRunFold: true, coldCoefs: true, coldSeedEmit: false, coldClimb: false},
 pr973_37m: {label: '#959/#968/#973 (M_FTS=37.75M)', mfts: 37748736, hoisted: true, coldBbo: false, coldRunFold: false, coldCoefs: false, coldSeedEmit: false, coldClimb: true},
};

function cyclesLab() {
 return '<div class="eyebrow">Interactive lab · Signing termination margin</div>' +
 '<h1>&lt; 2^36 HybRun Cycle &amp; M_FTS Salt-Retry Feasibility</h1>' +
 '<p class="lede">Every signer path must finish below <code>CYCLE_LIMIT = 2^36 = 68,719,476,736</code> cycles. Lowering salt-retry bound <code>M_FTS</code> frees billions of cycles to pay for ~26x slower cold bytecode demotion.</p>' +
 '<section class="bench" aria-label="HybRun cycle budget calculator">' +
 '<div class="labpresets" role="group" aria-label="Cycle scenarios">' +
 Object.entries(CYCLE_PRESETS).map(([k, p]) => '<button type="button" data-cp="' + esc(k) + '">' + esc(p.label) + '</button>').join('') +
 '</div>' +
 '<div class="labgrid">' +
 '<label>Salt-retry cap M_FTS <output id="cOutM">37,277,696</output><input id="cInM" type="range" min="36000000" max="66000000" step="100000" value="37277696"></label>' +
 '<label>Quick M_FTS snap<select id="cSnap"><option value="37277696">37,277,696 (#933 / b4_sign)</option><option value="37748736">37,748,736 (9*2^22, #959/#968/#973)</option><option value="66000000">66,000,000 (#932/#940 baseline)</option></select></label>' +
 '</div>' +
 '<div class="labtoggles">' +
 '<label><input type="checkbox" id="cHoist" checked><span><strong>Hoist NAT_try_loop params</strong><small>-23 cyc/trial (229 &rarr; 206), +M_FTS*23</small></span></label>' +
 '<label><input type="checkbox" id="cBbo" checked><span><strong>Cold VM bbo_chain + SG_sm</strong><small>+4.76 B worst-case cycles, ~-1,100 B net</small></span></label>' +
 '<label><input type="checkbox" id="cFold"><span><strong>Cold VM CODE_run_fold (81w)</strong><small>+5.54 B cycles (overflows at 66M!), ~-210 B</small></span></label>' +
 '<label><input type="checkbox" id="cCoefs"><span><strong>Cold VM NAT_coefs (81w)</strong><small>+1.92 B cycles, ~-220 B net</small></span></label>' +
 '<label><input type="checkbox" id="cSeedE"><span><strong>Cold VM seed_d_emit (34w, once)</strong><small>+0.02 B cycles, ~-90 B net</small></span></label>' +
 '<label><input type="checkbox" id="cClimb" checked><span><strong>Cold VM seed_d_loop + bgs_climb (91w)</strong><small>+1.15 B cycles, -220 B (#959)</small></span></label>' +
 '</div>' +
 '<div id="cTiles" class="heroMetrics"></div>' +
 '<div id="cVerdict" class="verdict" role="status" aria-live="polite"></div>' +
 '<div id="cBar"></div>' +
 '</section>' +
 '<p class="sidenote">Anchored to <code>b4_sign/B4_VERIFY_REPORT.md</code>: at <code>M_FTS = 66,000,000</code> + unhoisted <code>try_loop</code> (<code>229</code> cyc), provable headroom is <code>+7.508 B</code> cycles; lowering <code>M_FTS</code> to <code>37,277,696</code> gains <code>+7.47 B</code> amortized headroom and requires re-checking <code>NumSheet.fuel</code> rational bounds (<code>13/16 &gt; 210</code>, <code>Zw &gt; 340</code>).</p>' +
 menu([
  route('#n/cold-run-fold-2pow36-overflow', 'Read negative: Cold Coefs + SG_sm 2^36 Overflow', 'Exact -2.62 B deficit arithmetic from B4_VERIFY_REPORT.md.'),
  route('#q/code-coefs-seed-d-vm-demotion', 'Read lead: Demoting NAT_coefs + seed_d_emit', 'Benchmark-ready -280..-340 B net cut under M_FTS = 37,277,696.'),
  route('#c/signer-cycle-budget-mfts', 'Read concept: < 2^36 Signer Cycle Budget & M_FTS', 'How #933, #959, #968, and #973 trade retries for code bytes.'),
 ]);
}

function bindCycles() {
 const LIMIT = 68719476736; // 2^36
 let presetKey = 'safe_b4';

 function syncPresetBtns() {
  document.querySelectorAll('[data-cp]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cp === presetKey)));
 }

 function applyPreset(k) {
  presetKey = k;
  const p = CYCLE_PRESETS[k];
  el('cInM').value = p.mfts;
  el('cSnap').value = String(p.mfts);
  el('cHoist').checked = p.hoisted;
  el('cBbo').checked = p.coldBbo;
  el('cFold').checked = p.coldRunFold;
  el('cCoefs').checked = p.coldCoefs;
  el('cSeedE').checked = p.coldSeedEmit;
  el('cClimb').checked = p.coldClimb;
  syncPresetBtns();
  render();
 }

 function render() {
  const M = Number(el('cInM').value);
  const hoisted = el('cHoist').checked;
  const coldBbo = el('cBbo').checked;
  const coldFold = el('cFold').checked;
  const coldCoefs = el('cCoefs').checked;
  const coldSeedE = el('cSeedE').checked;
  const coldClimb = el('cClimb').checked;

  el('cOutM').textContent = fmt(M);

  // Calibrated to B4_VERIFY_REPORT.md: +7.508B headroom at M=66M + 229 cyc; +7.47B from 66M -> 37.278M
  const baseCredit = 7.508e9 + (66000000 - M) * 260.0 + (hoisted ? M * 23.0 : 0);
  const coldCost = (coldBbo ? 4.758e9 : 0) + (coldFold ? 5.54e9 : 0) + (coldCoefs ? 1.92e9 : 0) + (coldSeedE ? 0.02e9 : 0) + (coldClimb ? 1.15e9 : 0);
  const netHeadroom = baseCredit - coldCost;
  const totalCycles = Math.round(LIMIT - netHeadroom);
  const byteSaved = (coldBbo ? 1100 : 0) + (coldFold ? 210 : 0) + (coldCoefs ? 220 : 0) + (coldSeedE ? 90 : 0) + (coldClimb ? 220 : 0);
  const feasible = netHeadroom > 0;
  const numSheetOk = M >= 37277696;

  el('cTiles').innerHTML =
   '<div class="tile"><span>Worst-Case Signer Cycles</span><b>' + (totalCycles / 1e9).toFixed(2) + ' B</b><small>' + fmt(totalCycles) + ' / ' + fmt(LIMIT) + '</small></div>' +
   '<div class="tile"><span>Margin vs 2^36</span><b>' + (netHeadroom >= 0 ? '+' : '-') + (Math.abs(netHeadroom) / 1e9).toFixed(2) + ' B</b><small>' + (feasible ? 'Inside CYCLE_LIMIT' : 'OVERFLOWS 2^36') + '</small></div>' +
   '<div class="tile"><span>Modeled Cold-VM Gain</span><b>-' + fmt(byteSaved) + ' B</b><small>NumSheet.fuel: ' + (numSheetOk ? 'PASS (>=210 / >340)' : 'RE-CHECK FAIL RISK') + '</small></div>';

  const v = el('cVerdict');
  v.className = 'verdict' + (feasible && numSheetOk ? '' : ' bad');
  v.innerHTML = '<strong>' + (!feasible ? 'OVERFLOWS 2^36 CYCLE_LIMIT by ' + (Math.abs(netHeadroom) / 1e9).toFixed(2) + ' B cycles'
   : !numSheetOk ? 'Cycle bound fits, but M_FTS < 37.28M stresses NumSheet.fuel'
   : 'FEASIBLE: +' + (netHeadroom / 1e9).toFixed(2) + ' B worst-case cycle margin below 2^36') + '</strong>' +
   '<p>Salt retries at <code>M_FTS = ' + fmt(M) + '</code> with ' + (hoisted ? 'hoisted 206-cyc' : 'unhoisted 229-cyc') +
   ' <code>NAT_try_loop</code> yield <code>' + (baseCredit / 1e9).toFixed(2) + ' B</code> cold credit against <code>' +
   (coldCost / 1e9).toFixed(2) + ' B</code> worst-case VM penalties.</p>';

  const pct = Math.min(100, Math.max(0, totalCycles / LIMIT * 100));
  el('cBar').innerHTML = '<div class="meter"><div class="meterHead"><b>2^36 = 68.72 B Cycles</b><span>' + pct.toFixed(1) + '% utilized</span></div>' +
   '<div class="meterTrack"><div class="' + (feasible ? 'seg-ok' : 'seg-warn') + '" style="width:' + pct.toFixed(1) + '%"></div></div></div>';
 }

 document.querySelectorAll('[data-cp]').forEach(b => { b.onclick = () => applyPreset(b.dataset.cp); });
 el('cSnap').onchange = () => { el('cInM').value = el('cSnap').value; presetKey = ''; syncPresetBtns(); render(); };
 for (const id of ['cInM', 'cHoist', 'cBbo', 'cFold', 'cCoefs', 'cSeedE', 'cClimb']) {
  const evt = id === 'cInM' ? 'oninput' : 'onchange';
  el(id)[evt] = () => { presetKey = ''; syncPresetBtns(); render(); };
 }
 applyPreset('safe_b4');
}

function paper(r) {
 const citingLeads = data.leads.filter(q => q.cites && q.cites.includes(r.id)).map(q => index.get('q/' + q.id));
 const citingConcepts = data.concepts.filter(c => c.cites && c.cites.includes(r.id)).map(c => index.get('c/' + c.id));
 const extUrl = r.identifiers?.url || (r.identifiers?.doi ? 'https://doi.org/' + r.identifiers.doi : r.identifiers?.eprint ? 'https://eprint.iacr.org/' + r.identifiers.eprint : r.identifiers?.arxiv ? 'https://arxiv.org/abs/' + r.identifiers.arxiv : '');
 const badgeCls = r.transfer_status === 'refuted-negative' ? 'warn' : (r.transfer_status === 'adopted' || r.transfer_status === 'adapted') ? 'ok' : 'neutral';
 return '<p class="lede">' + esc(r.authors.join(', ')) + '</p><p class="muted">' + esc(r.venue) + ' · ' + esc(r.year) + '</p>' +
 '<div class="pills"><span class="pill tag ' + badgeCls + '">' + esc(r.transfer_status) + '</span>' +
 (r.concepts || []).map(id => '<a class="pill" href="#c/' + esc(id) + '">' + esc(ctitle(id)) + '</a>').join('') + '</div>' +
 actions([extUrl ? link(extUrl, 'Read primary source ↗') : '', r.identifiers?.doi ? link('https://doi.org/' + r.identifiers.doi, 'DOI ' + r.identifiers.doi + ' ↗') : '', link(wiki + 'papers/' + r.id + '.md', 'Wiki entry ↗')]) +
 (r.locators?.length ? para('Pinned Theorem / Section Locator', r.locators.map(l => l.location + ' — ' + l.claim).join('; ')) : '') +
 para('Applicability to shrincspl-us', r.relevance) +
 para('Limitations & contract boundaries', r.limitations) +
 (r.prose ? '<h2>Annotated Notes</h2>' + mdToHtml(r.prose) : '') +
 '<p class="sidenote">Verified at ' + esc(r.verified_at) + '.</p>' +
 section('Concepts citing this work', citingConcepts) +
 section('Open leads citing this work', citingLeads);
}

function concept(r) {
 const linkedPapers = (r.cites || []).map(id => index.get('p/' + id));
 const linkedSubs = (r.submissions || []).map(id => bySub(id));
 const linkedLeads = data.leads.filter(q => q.concepts?.includes(r.id)).map(q => index.get('q/' + q.id));
 const linkedNegs = data.negatives.filter(n => (n.relations || []).some(t => t === 'concepts/' + r.id + '.md')).map(n => index.get('n/' + n.id));
 return actions([link(wiki + r.path, 'Wiki entry ↗')]) +
 mdToHtml(r.prose) +
 section('Open leads', linkedLeads) +
 section('Negative results & boundaries', linkedNegs) +
 section('Anchored submissions', linkedSubs) +
 section('Primary literature', linkedPapers);
}

function leadView(r) {
 return '<div class="pills"><span class="pill tag ' + (r.state === 'active-lead' ? 'ok' : 'warn') + '">' + esc(r.state) + '</span>' +
 (r.concepts || []).map(id => '<a class="pill" href="#c/' + esc(id) + '">' + esc(ctitle(id)) + '</a>').join('') + '</div>' +
 actions([link(wiki + 'leads/' + r.id + '.md', 'Wiki entry ↗'), link('#cycles', 'Test cycle budget →'), link('#budget', 'Check score impact →')]) +
 para('Hypothesis', r.hypothesis) +
 para('Test protocol', r.test_protocol) +
 para('Proof or resource obligation', r.proof_or_resource_obligation) +
 para('Stop criteria', r.stop_criteria) +
 section('Related submissions', (r.submissions || []).map(bySub)) +
 section('Related literature', (r.cites || []).map(id => index.get('p/' + id)));
}

function negativeView(r) {
 return '<div class="pills"><span class="pill tag warn">Quantified negative result</span></div>' +
 actions([link(wiki + r.path, 'Wiki entry ↗'), r.id === 'cold-run-fold-2pow36-overflow' ? link('#cycles', 'Replay in Cycle Lab →') : '', r.id === 's2754-impossibility-boundary' ? link('#budget', 'Compare in Budget Lab →') : '']) +
 mdToHtml(r.prose) +
 section('Anchored submissions', (r.submissions || []).map(bySub)) +
 section('Literature', (r.cites || []).map(id => index.get('p/' + id)));
}

function overviewView(r) {
 return actions([link(wiki + r.path, 'Wiki entry ↗'), link('#budget', 'Open Score & Byte Lab →'), link('#cycles', 'Open Cycle Budget Lab →')]) +
 mdToHtml(r.prose);
}

function submission(r) {
 const stBadge = r.status === 'accepted' ? 'ok' : (r.status === 'validating' ? 'warn' : 'neutral');
 const prBadge = r.promotion_status === 'promoted' ? 'ok' : 'neutral';
 const stat = (label, val) => '<div><span>' + esc(label) + '</span><b>' + esc(val) + '</b></div>';
 const imgBreak = (r.keygen_bytes || r.sign_bytes || r.verify_bytes)
  ? stat('Keygen KG', fmt(r.keygen_bytes) + ' B') + stat('Sign SG', fmt(r.sign_bytes) + ' B') + stat('Verify VF', fmt(r.verify_bytes) + ' B')
  : '';
 const vParents = (r.verified_parents || []).map(bySub);
 const edRel = (r.editorial_related || []).map(bySub);
 const children = data.submissions.filter(x => (x.verified_parents || []).includes(r.id) || (x.editorial_related || []).includes(r.id) || (x.editorial_related || []).includes(r.short)).map(x => index.get('s/' + x.short));
 return '<div class="ident">' + esc(r.id) + '</div>' +
 '<div class="pills">' +
 '<span class="pill tag ' + stBadge + '">status: ' + esc(r.status) + '</span>' +
 '<span class="pill tag ' + prBadge + '">promotion: ' + esc(r.promotion_status) + '</span>' +
 '<span class="pill tag neutral">scope: ' + esc(r.scoreScope) + '</span>' +
 '</div>' +
 '<div class="stats">' +
 stat('Score (S<<26)|A', fmtBig(r.score)) +
 stat('Signature S', fmt(r.S) + ' B') +
 stat('Program Total A', fmt(r.A) + ' B') +
 stat('Verify Ceiling C', fmt(r.C) + ' cyc') +
 imgBreak +
 stat('Author', r.author) +
 stat('Created UTC', r.created_at) +
 '</div>' +
 actions([
  link(challenge + '/commit/' + r.evaluated_commit, 'Commit ' + short(r.evaluated_commit) + ' ↗'),
  r.study ? link(wiki + 'submissions/' + r.short + '.md', 'Markdown study ↗') : '',
  link('#budget', 'Compare in Budget Lab →'),
 ]) +
 pills(r.concepts) +
 (r.mechanism ? para('Mechanism & Delta', r.mechanism) : '') +
 (r.evidence ? para('Verification Evidence', r.evidence) : '') +
 (r.caveats ? para('Caveats & Standing', r.caveats) : '') +
 (r.prose ? '<h2>Full Provenance &amp; Technical Note</h2>' + mdToHtml(r.prose) : '<p class="muted">Officially recorded frontier submission; no separate editorial Markdown note in this edition.</p>') +
 (vParents.filter(Boolean).length ? '<h2>Verified Yukon Parents</h2><p class="sidenote">Confirmed via <code>yukon attribution show</code> dependencies.</p>' + routes(vParents) : '') +
 (edRel.filter(Boolean).length ? '<h2>Editorial Related Ancestors</h2><p class="sidenote">Lineage links documented in public PR notes (distinct from settled Yukon dependency edges).</p>' + routes(edRel) : '') +
 disclosure('Later submissions referencing this node', children);
}

function show() {
 const key = active(), r = index.get(key);
 browse(false);
 const trail = key === 'home' ? '' : actions([link('#home', '← Overview'), r ? '<button id="browseType">Browse ' + esc(rtype(r)) + 's</button>' : '']);
 let html = '';
 if (!r) {
  if (key === 'home') html = home();
  else if (key === 'budget') html = budgetLab();
  else if (key === 'cycles') html = cyclesLab();
  else html = '<h1>Record unavailable</h1><p>No record matches <code>' + esc(key) + '</code> in Edition ' + esc(code) + '.</p>';
 } else {
  const eyebrowRight = r.kind === 's' ? r.short + ' · ' + r.status : (r.kind === 'p' ? String(r.year) : 'Edition ' + code);
  html = '<div class="eyebrow">' + esc(rtype(r)) + ' · ' + esc(eyebrowRight) + '</div><h1>' + esc(r.title) + '</h1>' +
   ({s: submission, p: paper, q: leadView, c: concept, n: negativeView, o: overviewView}[r.kind](r));
 }
 el('view').innerHTML = trail + html + foot();
 if (el('browseType')) el('browseType').onclick = () => reset(r?.study ? 'review' : r?.kind || '');
 if (key === 'home') {
  el('s2755Tab').onclick = () => { showAllChart = false; plot(); };
  el('allS').onclick = () => { showAllChart = true; plot(); };
  el('view').querySelectorAll('[data-kind]').forEach(b => b.onclick = () => reset(b.dataset.kind));
  plot();
 } else if (key === 'budget') {
  bindBudget();
 } else if (key === 'cycles') {
  bindCycles();
 }
 document.title = (r ? r.title + ' · ' : key === 'budget' ? 'Score & Byte Lab · ' : key === 'cycles' ? 'Cycle Budget Lab · ' : '') + 'SHRINCS+ research library · ' + code;
 highlight(true);
 el('article').scrollTop = 0;
 el('article').focus({preventScroll: true});
}

window.addEventListener('resize', plot);
window.addEventListener('hashchange', show);
filter();
show();
})();
