// Assembles 30 complete 60-question TOEIC practice tests following official 7-Part structure
// Distribution per test (60 questions total, 36 minutes recommended):
// Listening (30 Qs): Part 1 (2 Qs) + Part 2 (7 Qs) + Part 3 (12 Qs = 4x3) + Part 4 (9 Qs = 3x3)
// Reading   (30 Qs): Part 5 (10 Qs) + Part 6 (8 Qs = 2x4) + Part 7 (12 Qs = 3+4+5)
window.TOEIC_TESTS = (function () {
  const testThemes = [
    'Contracts & Office Basics', 'Marketing & Sales Campaigns', 'Customer Service & Warranties',
    'Corporate Planning & Strategy', 'Conferences & Business Events', 'IT Systems & Tech Support',
    'Office Policies & Procedures', 'Equipment & Facility Operations', 'Business Correspondence',
    'Recruiting & Career Fairs', 'Interviews & Candidate Screening', 'Onboarding & Staff Training',
    'Compensation & Employee Benefits', 'Promotions & Recognition', 'Retail & Consumer Trends',
    'Procurement & Vendor Quotes', 'Logistics & Global Shipping', 'Billing & Invoice Audits',
    'Banking & Corporate Loans', 'Accounting & Financial Audits', 'Investments & Market Growth',
    'Tax Compliance & Regulations', 'Quarterly Financial Reports', 'Real Estate & Office Moves',
    'Executive Board Governance', 'Quality Assurance & Factories', 'R&D & Product Innovation',
    'Commercial Leasing & Amenities', 'Hospitality & Corporate Dining', 'Airlines & International Travel'
  ];

  const tests = [];

  for (let t = 0; t < 30; t++) {
    const testId = t + 1;
    const phase = testId <= 10 ? 1 : testId <= 20 ? 2 : 3;
    const targetBand = phase === 1 ? '550–650' : phase === 2 ? '650–750' : '750–850+';
    const questions = [];
    let qNum = 1;

    // --- PART 1: 2 Photographs ---
    for (let i = 0; i < 2; i++) {
      const item = window.TOEIC_PART1_BANK[t * 2 + i];
      questions.push({
        num: qNum++,
        part: 1,
        section: 'listening',
        scene: item.scene,
        caption: item.caption,
        prompt: 'Listen to the four statements and choose the one that best describes the photograph.',
        audioStatements: item.options,
        transcript: item.options.map((o, idx) => `(${String.fromCharCode(65 + idx)}) ${o}`).join('\n'),
        options: ['Statement (A)', 'Statement (B)', 'Statement (C)', 'Statement (D)'],
        reviewOptions: item.options,
        answer: item.answer,
        explanation: item.explanation
      });
    }

    // --- PART 2: 7 Question-Response ---
    for (let i = 0; i < 7; i++) {
      const item = window.TOEIC_PART2_BANK[t * 7 + i];
      questions.push({
        num: qNum++,
        part: 2,
        section: 'listening',
        prompt: 'Listen to the question and three responses, then select the best response.',
        audioQuestion: item.question,
        audioStatements: item.options,
        transcript: `Q: ${item.question}\n` + item.options.map((o, idx) => `(${String.fromCharCode(65 + idx)}) ${o}`).join('\n'),
        options: ['Response (A)', 'Response (B)', 'Response (C)'],
        reviewOptions: item.options,
        answer: item.answer,
        explanation: item.explanation
      });
    }

    // --- PART 3: 4 Conversations x 3 Qs = 12 Qs ---
    for (let c = 0; c < 4; c++) {
      const conv = window.TOEIC_PART3_BANK[t * 4 + c];
      const groupId = `t${testId}_p3_${c + 1}`;
      const startQ = qNum;
      const endQ = qNum + 2;
      conv.questions.forEach((qObj) => {
        questions.push({
          num: qNum++,
          part: 3,
          section: 'listening',
          groupId,
          groupRange: `Questions ${startQ}–${endQ}`,
          groupTitle: conv.title,
          turns: conv.turns,
          transcript: conv.transcript,
          question: qObj.question,
          options: qObj.options,
          answer: qObj.answer,
          explanation: qObj.explanation
        });
      });
    }

    // --- PART 4: 3 Short Talks x 3 Qs = 9 Qs ---
    for (let k = 0; k < 3; k++) {
      const talk = window.TOEIC_PART4_BANK[t * 3 + k];
      const groupId = `t${testId}_p4_${k + 1}`;
      const startQ = qNum;
      const endQ = qNum + 2;
      talk.questions.forEach((qObj) => {
        questions.push({
          num: qNum++,
          part: 4,
          section: 'listening',
          groupId,
          groupRange: `Questions ${startQ}–${endQ}`,
          groupTitle: talk.type,
          gender: talk.gender,
          transcript: talk.transcript,
          question: qObj.question,
          options: qObj.options,
          answer: qObj.answer,
          explanation: qObj.explanation
        });
      });
    }

    // --- PART 5: 10 Incomplete Sentences ---
    for (let i = 0; i < 10; i++) {
      const item = window.TOEIC_PART5_BANK[t * 10 + i];
      questions.push({
        num: qNum++,
        part: 5,
        section: 'reading',
        question: item.question,
        options: item.options,
        answer: item.answer,
        explanation: item.explanation
      });
    }

    // --- PART 6: 2 Text Completion Passages x 4 Qs = 8 Qs ---
    for (let p = 0; p < 2; p++) {
      const textObj = window.TOEIC_PART6_BANK[t * 2 + p];
      const groupId = `t${testId}_p6_${p + 1}`;
      const startQ = qNum;
      const endQ = qNum + 3;
      textObj.questions.forEach((qObj) => {
        questions.push({
          num: qNum++,
          part: 6,
          section: 'reading',
          groupId,
          groupRange: `Questions ${startQ}–${endQ}`,
          groupTitle: textObj.title,
          passage: textObj.passage,
          question: qObj.question,
          options: qObj.options,
          answer: qObj.answer,
          explanation: qObj.explanation
        });
      });
    }

    // --- PART 7: Reading Comprehension (3 + 4 + 5 = 12 Qs) ---
    const p7Set = window.TOEIC_PART7_SETS[t];
    [p7Set.single3, p7Set.single4, p7Set.double5].forEach((blk, bIdx) => {
      const groupId = `t${testId}_p7_${bIdx + 1}`;
      const startQ = qNum;
      const endQ = qNum + blk.questions.length - 1;
      blk.questions.forEach((qObj) => {
        questions.push({
          num: qNum++,
          part: 7,
          section: 'reading',
          groupId,
          groupRange: `Questions ${startQ}–${endQ}`,
          groupTitle: blk.title,
          isDouble: !!blk.isDouble,
          passage: blk.passage || null,
          passage1Title: blk.passage1Title || null,
          passage1: blk.passage1 || null,
          passage2Title: blk.passage2Title || null,
          passage2: blk.passage2 || null,
          question: qObj.question,
          options: qObj.options,
          answer: qObj.answer,
          explanation: qObj.explanation
        });
      });
    });

    tests.push({
      id: testId,
      title: `Practice Test #${String(testId).padStart(2, '0')}`,
      theme: testThemes[t],
      phase,
      targetBand,
      totalQuestions: questions.length,
      durationMinutes: 36,
      questions
    });
  }

  return tests;
})();
