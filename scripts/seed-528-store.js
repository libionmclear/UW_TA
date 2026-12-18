// Seed a fresh B BUS 528 A data store from a B BUS 464 backup.
// Carries over only the reusable pieces: quiz bank, rubric library, and survey
// forms (questions only: tokens and responses are cleared). Everything
// course-specific (grades, teams, syllabus, peer-eval responses, notifications,
// presence, panel grading, participation...) starts empty.
//
// Usage: node scripts/seed-528-store.js <source-store.json> [output-store.json]
//   source: data/store.json of the 464 app, or a file downloaded from
//           https://uw-ta.onrender.com/api/backup (has the live data)
//   output: defaults to data/store.json in this folder

const fs = require('fs');
const path = require('path');

const [src, out = path.join(__dirname, '../data/store.json')] = process.argv.slice(2);
if (!src) { console.error('Usage: node scripts/seed-528-store.js <source-store.json> [output]'); process.exit(1); }

const old = JSON.parse(fs.readFileSync(src, 'utf8'));

const surveys = (old.surveys || []).map(s => ({
  ...s,
  id: s.id,
  tokens: {},
  responses: {},
  studentIds: [],
  studentNames: {},
  createdAt: new Date().toISOString(),
}));

const fresh = {
  rubrics: old.rubrics || {},
  grades: {},
  assignmentSettings: {},
  assignmentRubrics: {},          // keyed by 464 assignment ids: not reusable
  quizBank: old.quizBank || { questions: [] },
  syllabus: null,                 // server seeds it from src/syllabus-data.js
  teams: {},
  teamMeta: {},
  dismissed: {},
  notifications: [],
  surveys,
  peerEval: { responses: {}, tokens: {} },
};

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(fresh, null, 2));
console.log(`Wrote ${out}`);
console.log(`  quiz bank questions: ${(fresh.quizBank.questions || []).length}`);
console.log(`  rubrics:             ${Object.keys(fresh.rubrics).length}`);
console.log(`  survey forms:        ${surveys.length}`);
