// One-shot: push local store.json's Ch07/08/09 questions to prod via API.
// Usage (PowerShell):
//   $env:TA_USERNAME="admin"; $env:TA_PASSWORD="..."; node scripts/sync-quiz-bank.js
// Or set BASE_URL to override the prod URL.
const fs = require('fs');
const path = require('path');

const BASE   = process.env.BASE_URL || 'https://uw-ta.onrender.com';
const USER   = process.env.TA_USERNAME;
const PASS   = process.env.TA_PASSWORD;
const STORE  = path.join(__dirname, '..', 'data', 'store.json');
const CHAPTERS_TO_SYNC = ['Chapter 07', 'Chapter 08', 'Chapter 09'];

if (!USER || !PASS) {
  console.error('Set TA_USERNAME and TA_PASSWORD env vars first.');
  process.exit(1);
}

let cookieJar = '';
const setCookie = h => {
  if (!h) return;
  const arr = Array.isArray(h) ? h : [h];
  arr.forEach(c => { cookieJar = c.split(';')[0]; });
};

async function call(method, urlPath, body) {
  const res = await fetch(BASE + urlPath, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(cookieJar ? { Cookie: cookieJar } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  setCookie(res.headers.get('set-cookie'));
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch { json = text; }
  if (!res.ok) {
    throw new Error(`${method} ${urlPath} → ${res.status}: ${typeof json === 'string' ? json.slice(0, 200) : JSON.stringify(json).slice(0, 200)}`);
  }
  return json;
}

const summarize = (qs) => {
  const by = {};
  qs.forEach(q => { const c = q.chapter || '(none)'; by[c] = (by[c] || 0) + 1; });
  return by;
};

(async () => {
  console.log(`Target: ${BASE}`);

  console.log('Logging in…');
  await call('POST', '/auth/login', { username: USER, password: PASS });
  console.log('  cookie:', cookieJar ? 'set' : 'MISSING');

  console.log('Fetching current prod quiz bank…');
  const prod = await call('GET', '/api/quiz-bank');
  const prodQs = (prod && prod.questions) || [];
  console.log(`  prod has ${prodQs.length} questions`);
  console.log('  by chapter:', summarize(prodQs));

  console.log('Reading local store.json…');
  const local = JSON.parse(fs.readFileSync(STORE, 'utf8'));
  const localQs = (local.quizBank && local.quizBank.questions) || [];
  const toSync = localQs.filter(q => CHAPTERS_TO_SYNC.includes(q.chapter));
  console.log(`  local has ${toSync.length} questions across ${CHAPTERS_TO_SYNC.join(', ')}`);
  console.log('  by chapter:', summarize(toSync));

  // Skip chapters already populated on prod
  const prodChapters = new Set(prodQs.map(q => q.chapter));
  const conflicts = CHAPTERS_TO_SYNC.filter(c => prodChapters.has(c));
  if (conflicts.length) {
    console.error(`ABORT: prod already has questions tagged ${conflicts.join(', ')}. Refusing to duplicate.`);
    console.error('       Delete those chapters on prod first, then re-run.');
    process.exit(2);
  }

  const merged = { ...prod, questions: [...prodQs, ...toSync] };
  console.log(`Pushing merged bank: ${prodQs.length} + ${toSync.length} = ${merged.questions.length}`);
  await call('PUT', '/api/quiz-bank', merged);

  console.log('Re-fetching to verify…');
  const after = await call('GET', '/api/quiz-bank');
  const afterQs = (after && after.questions) || [];
  console.log(`  prod now has ${afterQs.length} questions`);
  console.log('  by chapter:', summarize(afterQs));

  console.log('Done.');
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
