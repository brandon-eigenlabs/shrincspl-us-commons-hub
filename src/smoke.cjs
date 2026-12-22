// Offline browser regression checks for the live reader. Run from the gh-pages tree.
const {chromium} = require('playwright-core');
const {execFileSync} = require('node:child_process');
const {pathToFileURL} = require('node:url');
const assert = require('node:assert/strict');

(async () => {
 const browser = await chromium.launch({executablePath: process.env.CHROME || undefined});
 try {
  const page = await browser.newPage({offline:true});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(pathToFileURL(process.argv[2] || 'index.html').href);
  const code = await page.evaluate(() => JSON.parse(document.getElementById('data').textContent).edition);
  assert.match(code, /^\d{3}$/);
  const files = execFileSync('git', ['ls-tree','-rz','--name-only','refs/tags/wiki-' + code], {encoding:'utf8'}).split('\0');
  const results = await page.evaluate(files => {
   const el = id => document.getElementById(id);
   const data = JSON.parse(el('data').textContent);
   const go = key => {
    history.replaceState(null, '', '#' + key);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
   };
   const keys = new Map([['home'],['budget'],['cycles']]);
   for (const [group,k] of Object.entries({overviews:'o',papers:'p',negatives:'n',leads:'q',concepts:'c',submissions:'s'})) {
    for (const x of data[group]) keys.set(k + '/' + (k === 's' ? x.short : x.id), x);
   }
   const failures = [];
   const check = (ok, ...details) => { if (!ok) failures.push(details); };
   const points = () => document.querySelectorAll('#drawing [data-row]').length;
   const promoted = data.submissions.filter(s => s.promotion_status === 'promoted');
   const best = promoted.reduce((a,b) => BigInt(a.score) <= BigInt(b.score) ? a : b);
   const expected = promoted.filter(s => s.S === best.S).length;
   check(points() === expected && el('seriesTab').textContent.includes(best.S.toLocaleString('en-US')), 'chart', points(), expected);
   el('allS').click();
   check(points() === promoted.length, 'all promotions', points(), promoted.length);
   el('seriesTab').click();
   let presets = 0, links = 0;
   for (const [key, r] of keys) {
    go(key);
    const view = el('view');
    const title = view.querySelector('h1')?.textContent;
    check(title && title !== 'Record unavailable', key, title);
    if (key === 'budget') {
     const total = () => view.querySelector('#bTiles b').textContent;
     check(total() === '39,576 B', 'initial', total());
     check(el('bCmp').selectedOptions[0].textContent.includes(best.short), 'reference');
     for (const b of view.querySelectorAll('[data-bp]')) {
      b.click();
      const values = ['S','KG','SG','VF'].map(x => Number(el('bIn'+x).value));
      const sum = values.slice(1).reduce((a,v) => a+v);
      check(values.join(',') === b.dataset.values && total() === sum.toLocaleString('en-US')+' B', b.dataset.bp, values, total());
      presets++;
     }
     check(presets >= 18, 'missing presets');
    }
    if (r?.transfer_status === 'deployed') check(view.querySelector('.pill.tag.ok')?.textContent === 'deployed', key);
    if (key.startsWith('n/')) {
     const expected = r.role === 'guide' ? 'Guide' : r.status === 'unaccepted-lead' ? 'Unaccepted outcome' : 'Quantified negative result';
     check(view.querySelector('.pill.tag')?.textContent === expected, key, expected);
    }
    for (const a of view.querySelectorAll('a[href]')) {
     const dest = a.getAttribute('href');
     const m = dest.match(/\/blob\/wiki-\d+\/([^?#]+)/);
     if (m) check(files.includes(decodeURIComponent(m[1])), key, dest);
     if (dest.startsWith('#')) check(keys.has(dest.slice(1)), key, dest);
     if (m || dest.startsWith('#')) links++;
    }
   }
   return {routes:keys.size, links, presets, chart:expected, failures};
  }, files);
  console.log(JSON.stringify({...results, errors, browser: browser.version()}));
  assert.deepEqual(errors, []);
  assert.deepEqual(results.failures, []);
 } finally {
  await browser.close();
 }
})();
