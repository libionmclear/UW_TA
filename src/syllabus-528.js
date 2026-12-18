// Instructor syllabus for B BUS 528 A Wi 27 (Canvas course 1969849), MBA, Wednesdays 6:00–9:30 pm.
// Built from "New Product Marketing MBA syllabus 2027". Fields the syllabus does not give
// (estTime, instructor) are left empty. Quizzes run at every class except class 1, class 7
// (online) and class 10 (the last class).
// Each row: { session, date (ISO), day, location, estTime, actNum, actType, topic, reading, assignmentDue, points, instructor, notes, isCancelled }

const W = 'Wednesday';
function week(session, date, location, items, day = W) {
  return items.map((it, i) => ({
    session: i === 0 ? session : '',
    date, day, location,
    estTime: '',
    actNum: i + 1,
    actType: it.type,
    topic: it.topic,
    reading: it.reading || '',
    assignmentDue: it.due || '',
    points: it.points ?? null,
    instructor: '',
    notes: it.notes || '',
    isCancelled: false,
  }));
}

const SYLLABUS_528 = [
  ...week('Class 1', '2027-01-06', 'Bothell', [
    { type: 'Online Recorded', topic: 'Ch. 1: The strategic elements of product development', reading: 'Ch. 1 (recorded lecture on Canvas)' },
    { type: 'Simulation', topic: 'New Venture Simulation: The Food Truck Challenge (HBS)', due: 'Food Truck Challenge (10 pts)', points: 10, notes: 'In class, no preparation' },
    { type: 'AI Exercise', topic: 'Lab 0: Why AI', notes: 'How AI is changing product marketing and product management work, what models do well and badly, the risks (made-up facts, bias, data privacy), UW AI policy. Sign in to Purple. Not graded' },
    { type: 'Simulation', topic: 'Cereal Wars turn 1: Set up your company; read the category data', due: 'Cereal Wars turn 1 (5 pts)', points: 5 },
    { type: 'Group Work', topic: 'Form teams; shortlist companies' },
    { type: 'Admin', topic: 'Buy the coursepack; sign up for Purple' },
  ]),
  ...week('Class 2', '2027-01-13', 'Bothell', [
    { type: 'Quiz', topic: 'Quiz: Ch. 1–3', due: 'Quiz Ch. 1–3 (5 pts)', points: 5, notes: 'Blue book' },
    { type: 'Online Recorded', topic: 'Ch. 2–3: The new products process; opportunity identification and selection; STP', reading: 'Ch. 2–3 (recorded lectures on Canvas)' },
    { type: 'Case Discussion', topic: 'Lego (book): discussion', notes: 'Graded as discussion' },
    { type: 'Case Discussion', topic: 'An Exercise in Designing a Travel Coffee Mug (HBS)', due: 'Coffee Mug write-up (15 pts)', points: 15, notes: 'Write-up due at the start of class' },
    { type: 'AI Exercise', topic: 'Lab 1: Your AI hub', due: 'Lab 1 deliverable (10 pts)', points: 10, notes: 'Set up a personal hub in Purple: project with course sources, saved prompts, "about me" profile. Run one question on three models and compare. Due that night, with AI log' },
    { type: 'Simulation', topic: 'Cereal Wars turn 2: Choose your opportunity and target segment', due: 'Cereal Wars turn 2 (5 pts)', points: 5 },
    { type: 'Group Work', topic: 'M1: Initial company review', due: 'M1 due (10 pts)', points: 10, notes: 'One page on the company, its industry and the gaps you may address' },
  ]),
  ...week('Class 3', '2027-01-20', 'Bothell', [
    { type: 'Quiz', topic: 'Quiz: Ch. 4–5', due: 'Quiz Ch. 4–5 (5 pts)', points: 5, notes: 'Blue book' },
    { type: 'Online Recorded', topic: 'Ch. 4–5: Concept generation; the problem find-solve approach', reading: 'Ch. 4–5 (recorded lectures on Canvas)' },
    { type: 'Case Discussion', topic: 'Anker Innovations (A) and (B) (HBS)', due: 'Anker write-up (15 pts)', points: 15, notes: 'Write-up due at the start of class' },
    { type: 'Simulation', topic: 'Jobs-to-be-done (JTBD) interview exercise', notes: 'In class' },
    { type: 'AI Exercise', topic: 'Lab 2: Context pack', due: 'Lab 2 deliverable (10 pts)', points: 10, notes: 'Team context pack: company, market, customers, constraints, sources, what "good" looks like. Due that night, with AI log' },
    { type: 'Simulation', topic: 'Cereal Wars turn 3: Build your idea pipeline (2–4 ideas)', due: 'Cereal Wars turn 3 (5 pts)', points: 5 },
    { type: 'Group Work', topic: 'Team context pack; run at least 5 customer interviews; list problems and 10+ ideas' },
  ]),
  ...week('Class 4', '2027-01-27', 'Bothell', [
    { type: 'Quiz', topic: 'Quiz: Ch. 6', due: 'Quiz Ch. 6 (5 pts)', points: 5, notes: 'Blue book' },
    { type: 'Online Recorded', topic: 'Ch. 6: Analytical attribute approaches; perceptual mapping', reading: 'Ch. 6 (recorded lecture on Canvas)' },
    { type: 'Case Discussion', topic: 'Chase Sapphire: Creating a Millennial Cult Brand (HBS)', due: 'Chase Sapphire write-up (15 pts)', points: 15, notes: 'Write-up due at the start of class' },
    { type: 'Simulation', topic: 'Marketing Simulation: The Positioning Game (HBS)', due: 'Positioning Game (15 pts)', points: 15, notes: 'In class' },
    { type: 'AI Exercise', topic: 'Lab 3: Voice and tone, internal (ROB update)', due: 'Lab 3 deliverable (10 pts)', points: 10, notes: 'Capture your writing style as a reusable skill, then write a one-page internal rhythm-of-business update: status, numbers, risks, asks. Due that night, with AI log' },
    { type: 'Simulation', topic: 'Cereal Wars turn 4: Buy research: focus groups and a perceptual map', due: 'Cereal Wars turn 4 (5 pts)', points: 5 },
    { type: 'Group Work', topic: 'Launch your survey (aim for 50 responses); draft perceptual map; first ROB update' },
  ]),
  ...week('Class 5', '2027-02-03', 'Bothell', [
    { type: 'Quiz', topic: 'Quiz: Ch. 7–8', due: 'Quiz Ch. 7–8 (5 pts)', points: 5, notes: 'Blue book' },
    { type: 'Online Recorded', topic: 'Ch. 7–8: Concept evaluation and testing; the full screen', reading: 'Ch. 7–8 (recorded lectures on Canvas)' },
    { type: 'Case Discussion', topic: 'Unilever: Building for the Age of AI (HBS)', due: 'Unilever write-up (5 pts)', points: 5, notes: 'Write-up due at the start of class' },
    { type: 'Simulation', topic: 'MVP and concept test exercise; conjoint in action; A/B testing workshop', notes: 'In class' },
    { type: 'AI Exercise', topic: 'Lab 4: Value proposition', due: 'Lab 4 deliverable (10 pts)', points: 10, notes: 'Turn interviews, survey and concept test into a value proposition and positioning statement; mark every claim sourced, verified or assumption. Due that night, with AI log' },
    { type: 'Simulation', topic: 'Cereal Wars turn 5: Concept test, then the go/no-go gate', due: 'Cereal Wars turn 5 (5 pts)', points: 5 },
    { type: 'Presentation', topic: 'M2: Proposal memo, Product Innovation Charter and 5-minute pitch; gate 1 go/no-go', due: 'M2 with charter due (15 pts)', points: 15, notes: 'Two-page memo, PIC (max one page), 1–3 slides' },
  ]),
  ...week('Class 6', '2027-02-10', 'Bothell', [
    { type: 'Quiz', topic: 'Quiz: Ch. 9–10', due: 'Quiz Ch. 9–10 (5 pts)', points: 5, notes: 'Blue book' },
    { type: 'Online Recorded', topic: 'Ch. 9–10: Sales forecasting and the ATAR model; product protocol', reading: 'Ch. 9–10 (recorded lectures on Canvas)' },
    { type: 'Case Discussion', topic: 'Cree Inc.: Introducing the LED Light Bulb (HBS)', due: 'Cree write-up (15 pts)', points: 15, notes: 'Write-up due at the start of class' },
    { type: 'Simulation', topic: 'ATAR forecasting exercise (Excel)', notes: 'In class' },
    { type: 'AI Exercise', topic: 'ATAR forecasting with AI', notes: 'Each input marked sourced, verified or assumption' },
    { type: 'Simulation', topic: 'Cereal Wars turn 6: ATAR forecast, then launch or postpone', due: 'Cereal Wars turn 6 (5 pts)', points: 5 },
    { type: 'Group Work', topic: 'Draft ATAR forecast: best, average and worst cases; product protocol' },
  ]),
  ...week('Class 7', '2027-02-17', 'Zoom', [
    { type: 'Group Work', topic: 'Team project consultations with the professors (Zoom, by team slot); gate 2 go/no-go' },
    { type: 'Group Work', topic: 'M3: Plan outline and forecast', due: 'M3 due (20 pts)', points: 20, notes: 'Plan outline plus ATAR forecast with best, average and worst cases, inputs labelled' },
    { type: 'Online Recorded', topic: 'Watch the Ch. 11–12 lectures; read Crossing the Chasm', reading: 'Ch. 11–12 (recorded lectures on Canvas); Crossing the Chasm' },
    { type: 'Simulation', topic: 'Cereal Wars turn 7: First sales results after launch', due: 'Cereal Wars turn 7 (5 pts)', points: 5 },
  ]),
  ...week('Class 8', '2027-02-24', 'Bothell', [
    { type: 'Quiz', topic: 'Quiz: Ch. 11–13', due: 'Quiz Ch. 11–13 (5 pts)', points: 5, notes: 'Blue book' },
    { type: 'Online Recorded', topic: 'Ch. 11–13: Design; development team management; product use testing', reading: 'Ch. 11–13; Crossing the Chasm' },
    { type: 'Case Discussion', topic: 'Crossing the Chasm (book): discussion', due: 'Crossing the Chasm book write-up (10 pts)', points: 10 },
    { type: 'Case Discussion', topic: 'Chipotle (book, Ch. 13): discussion', notes: 'Graded as discussion' },
    { type: 'Simulation', topic: 'Innovation Marketing Simulation: Crossing the Chasm (HBS)', due: 'Crossing the Chasm simulation (15 pts)', points: 15, notes: 'In class' },
    { type: 'Simulation', topic: 'Cereal Wars turn 8: Pick your beachhead segment and region', due: 'Cereal Wars turn 8 (5 pts)', points: 5 },
    { type: 'Group Work', topic: 'Choose your beachhead; development plan with gates; use-test plan' },
  ]),
  ...week('Class 9', '2027-03-03', 'Bothell', [
    { type: 'Quiz', topic: 'Quiz: Ch. 14–15', due: 'Quiz Ch. 14–15 (5 pts)', points: 5, notes: 'Blue book' },
    { type: 'Online Recorded', topic: 'Ch. 14–15: Strategic launch planning; implementing the launch plan', reading: 'Ch. 14–15 (recorded lectures on Canvas)' },
    { type: 'Case Discussion', topic: 'Tesla (book)', due: 'Tesla write-up (15 pts)', points: 15, notes: 'Write-up due at the start of class' },
    { type: 'Simulation', topic: 'Launch workshop', notes: 'In class' },
    { type: 'AI Exercise', topic: 'Lab 5: Voice and tone, external (launch blog post)', due: 'Lab 5 deliverable (10 pts)', points: 10, notes: 'Build a brand voice skill for your product and write a launch blog post with it. Due that night, with AI log' },
    { type: 'AI Exercise', topic: 'Lab 6: Delegation to agents', due: 'Lab 6 deliverable (10 pts)', points: 10, notes: 'Hand repeatable work to a team agent (launch checklist, competitor monitor) and build a judge agent to rehearse the final pitch. Due that night, with AI log' },
    { type: 'Simulation', topic: 'Cereal Wars turn 9: Positioning, price, message and the ATAR lever to fund', due: 'Cereal Wars turn 9 (5 pts)', points: 5 },
    { type: 'Group Work', topic: 'Launch plan: marketing mix, test market, success metrics; gate 3 criteria' },
  ]),
  ...week('Class 10', '2027-03-10', 'Bothell', [
    { type: 'Online Recorded', topic: 'Ch. 16–17: Market testing; launch management; course review', reading: 'Ch. 16–17 (recorded lectures on Canvas)' },
    { type: 'Exam', topic: 'Final exam case: Gillette (book, Ch. 17), in class', due: 'Final exam (40 pts)', points: 40, notes: 'No AI' },
    { type: 'Simulation', topic: 'Cereal Wars turn 10: Respond to competitors; shelf space and line extensions; final results', due: 'Cereal Wars turn 10 (5 pts)', points: 5 },
    { type: 'Group Work', topic: 'Rehearse with the judge agent; finish slides and report' },
  ]),
  ...week('Finals', '2027-03-17', 'Bothell', [
    { type: 'Presentation', topic: 'Final presentations to industry judges', due: 'Final presentation (60 pts)', points: 60, notes: '20 minutes plus judge Q&A; submit slides. Attend all presentations' },
    { type: 'Admin', topic: 'Cereal Wars awards' },
  ]),
  ...week('', '2027-03-18', '', [
    { type: 'Admin', topic: 'Final report due by midnight, with AI use appendix', due: 'Final report (50 pts)', points: 50 },
  ], 'Thursday'),
  ...week('', '2027-03-19', '', [
    { type: 'Admin', topic: 'Peer evaluation due by midnight', due: 'Peer evaluation (20 pts)', points: 20 },
  ], 'Friday'),
];

module.exports = SYLLABUS_528;
