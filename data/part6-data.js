// TOEIC Part 6 — Text Completion (2 passages x 4 Qs = 8 Qs per test x 30 tests = 60 passages / 240 Qs)
window.TOEIC_PART6_TEMPLATES = [
  {
    docType: 'Internal Memo',
    title: 'MEMORANDUM — Office Security Upgrade',
    passage: `To: All {city} Office Staff
From: Facilities Management
Subject: New Keycard Access System

Starting next {day1}, our building will transition to an upgraded digital keycard system. All employees must pick up their new access cards at the reception desk [1] _______ Friday at 4:00 P.M. Please bring your current employee ID so the receptionist can verify your identity.

The new cards will grant access to the main lobby, elevators, and the underground parking garage. [2] _______ However, temporary visitors will still need to sign in with security personnel.

We apologize for any minor [3] _______ during this transition. If your card fails to scan properly, please email Facilities so a technician can [4] _______ the issue immediately.`,
    questions: [
      { opts: ['no later than', 'in spite of', 'as well as', 'instead of'], ans: 0, exp: '"No later than" sets a clear deadline (by Friday at 4:00 P.M.).' },
      {
        opts: [
          'They will also work at the fitness center on the second floor.',
          'The reception desk was renovated three years ago.',
          'Parking fees will be billed to external vendors.',
          'Several staff members attended a conference in {city}.'
        ],
        ans: 0,
        exp: 'Sentence insertion: the prior sentence lists areas the new cards unlock, so adding the fitness center fits naturally.'
      },
      { opts: ['convenient', 'inconvenience', 'inconveniently', 'conveniences'], ans: 1, exp: 'A noun ("inconvenience") is required after the adjective "minor."' },
      { opts: ['resolve', 'resolved', 'resolving', 'resolution'], ans: 0, exp: 'A base verb ("resolve") is needed after the modal "can."' }
    ]
  },
  {
    docType: 'Customer Email',
    title: 'EMAIL — Order Shipment Confirmation',
    passage: `Dear Valued Customer,

Thank you for placing an order with {company} Office Supplies. We are pleased to inform you that your shipment of ergonomic chairs has been [1] _______ from our {city} distribution hub.

Your package is scheduled to arrive within three business days. You can monitor its delivery progress [2] _______ using the tracking number listed below. [3] _______

If any items arrive damaged or missing, please contact our support team within 48 hours of delivery so we can arrange a prompt [4] _______. Thank you for choosing {company}!`,
    questions: [
      { opts: ['dispatch', 'dispatched', 'dispatching', 'dispatcher'], ans: 1, exp: 'Present perfect passive ("has been + past participle") → "dispatched."' },
      { opts: ['online', 'on time', 'in bulk', 'at cost'], ans: 0, exp: '"Online" fits the context of tracking a shipment with a tracking number.' },
      {
        opts: [
          'Please note that a signature is required upon delivery.',
          'Our warehouse closes every Sunday for inventory.',
          'We are currently hiring part-time delivery drivers.',
          'The chairs are manufactured in three different colors.'
        ],
        ans: 0,
        exp: 'Sentence insertion: noting that a signature is required upon delivery directly complements the tracking information.'
      },
      { opts: ['replace', 'replaced', 'replacement', 'replacing'], ans: 2, exp: 'A noun ("replacement") is required after "a prompt."' }
    ]
  },
  {
    docType: 'Public Notice',
    title: 'NOTICE — Temporary Library Closure',
    passage: `Attention {city} Public Library Patrons,

The main reading room will be closed for flooring repairs from {day1} through {day2}. During this period, all book drop-off boxes outside the north entrance will remain [1] _______.

Patrons who have reserved books may pick them up at the temporary desk in the West Annex. [2] _______ No overdue fines will be charged for materials due during the closure.

We appreciate your patience as we work to make the library a safer and more [3] _______ space for everyone. Normal operating hours will [4] _______ on Monday at 9:00 A.M.`,
    questions: [
      { opts: ['access', 'accessible', 'accessibly', 'accessibility'], ans: 1, exp: 'An adjective ("accessible") is required after the linking verb "remain."' },
      {
        opts: [
          'In addition, all digital e-book services will operate without interruption.',
          'The library was founded over eighty years ago.',
          'Volunteers are needed to organize the children’s section.',
          'Parking meters downtown accept credit cards.'
        ],
        ans: 0,
        exp: 'Sentence insertion: explains that digital e-book services remain available during the temporary closure.'
      },
      { opts: ['comfort', 'comfortable', 'comfortably', 'comforting'], ans: 1, exp: 'Parallel comparative adjectives: "safer and more comfortable."' },
      { opts: ['resume', 'resumes', 'resumed', 'resuming'], ans: 0, exp: 'A base verb ("resume") follows the modal "will."' }
    ]
  },
  {
    docType: 'Business Letter',
    title: 'LETTER — Annual Trade Expo Invitation',
    passage: `Dear Business Partner,

On behalf of {company}, I am delighted to invite you to the Annual Asia-Pacific Innovation Expo in {city}. This year’s event will bring together over 500 executives to discuss [1] _______ trends in green manufacturing and logistics.

Attendees will have the opportunity to visit exhibitor booths and participate in hands-on workshops. [2] _______ Early-bird registration is available until the end of this month at a 20% discount.

To reserve your seat, please complete the [3] _______ registration form on our website. We look forward to [4] _______ you at the convention center.`,
    questions: [
      { opts: ['emerge', 'emerged', 'emerging', 'emergence'], ans: 2, exp: 'Standard business collocation: "emerging trends."' },
      {
        opts: [
          'A networking banquet will also be hosted on the final evening.',
          'The convention center is located near a river.',
          'Several flights were delayed due to winter fog.',
          'Exhibitors must submit tax receipts by April.'
        ],
        ans: 0,
        exp: 'Sentence insertion: continues listing event highlights by adding the final evening’s networking banquet.'
      },
      { opts: ['enclose', 'online', 'overdue', 'outdated'], ans: 1, exp: '"On our website" indicates an "online" registration form.' },
      { opts: ['welcome', 'welcomes', 'welcoming', 'welcomed'], ans: 2, exp: 'Fixed expression: "look forward to + -ing" ("welcoming").' }
    ]
  },
  {
    docType: 'Company Announcement',
    title: 'ANNOUNCEMENT — Leadership Promotion',
    passage: `Dear Colleagues,

I am pleased to announce that Ms. Elena Torres has been [1] _______ to Vice President of Global Operations at {company}, effective {day1}.

Since joining our {city} headquarters seven years ago, Elena has led three major supply-chain initiatives that reduced shipping costs by 22%. [2] _______ Her dedication and strategic vision have earned the respect of clients and colleagues alike.

In her new role, Elena will [3] _______ all regional warehouses and vendor contracts. Please join me in congratulating her on this well-deserved [4] _______.`,
    questions: [
      { opts: ['promote', 'promoted', 'promoting', 'promotion'], ans: 1, exp: 'Present perfect passive: "has been promoted to."' },
      {
        opts: [
          'Under her guidance, on-time delivery rates also reached a record 99%.',
          'The {city} cafeteria will introduce a new lunch menu next week.',
          'Warehouse safety inspections are conducted twice a year.',
          'She previously studied architecture in university.'
        ],
        ans: 0,
        exp: 'Sentence insertion: adds another measurable achievement under Elena’s leadership.'
      },
      { opts: ['oversee', 'overseen', 'overseeing', 'oversight'], ans: 0, exp: 'A base verb ("oversee") is needed after "will."' },
      { opts: ['achieve', 'achieved', 'achievement', 'achieving'], ans: 2, exp: 'A noun ("achievement") follows "this well-deserved."' }
    ]
  },
  {
    docType: 'Product Recall / Update',
    title: 'NOTICE — Firmware Update for Smart Speakers',
    passage: `Dear {company} Audio Owner,

At {company}, we continuously strive to improve the [1] _______ of our smart home devices. Today, we are releasing Firmware Version 4.2 for the Pulse Mini speaker.

This free update enhances Bluetooth stability and reduces standby power consumption by 15%. [2] _______ To install the update, simply open the {company} mobile app while your speaker is connected to Wi-Fi.

The installation takes approximately three minutes, during [3] _______ the indicator light will flash blue. If you experience any technical difficulties, our help desk is available [4] _______ the clock.`,
    questions: [
      { opts: ['perform', 'performed', 'performance', 'performer'], ans: 2, exp: 'A noun ("performance") is required between "the" and "of."' },
      {
        opts: [
          'It also introduces voice-command support for three additional languages.',
          'Our retail stores are closed on national holidays.',
          'The speaker is available in silver and charcoal.',
          'Replacement power cords are sold separately.'
        ],
        ans: 0,
        exp: 'Sentence insertion: adds another feature included in the firmware update.'
      },
      { opts: ['which', 'that', 'when', 'where'], ans: 0, exp: 'Use "which" after a preposition ("during which") in a relative clause.' },
      { opts: ['around', 'across', 'between', 'under'], ans: 0, exp: 'Idiom: "around the clock" (24 hours a day).' }
    ]
  }
];

// Generate 60 distinct Part 6 passages (2 per test x 30 tests = 240 questions)
(function () {
  const companies = ['Apex', 'Horizon', 'Vertex', 'BrightStar', 'Nova', 'Summit', 'Pacific', 'Crestline', 'Harbor', 'GreenLeaf'];
  const cities = ['Singapore', 'Tokyo', 'Seattle', 'Chicago', 'Toronto', 'Seoul', 'Boston', 'London', 'Sydney', 'Osaka'];
  const days = [['Monday', 'Wednesday'], ['Tuesday', 'Thursday'], ['Wednesday', 'Friday'], ['Thursday', 'Saturday']];

  function fill(str, v) {
    return str
      .replace(/\{company\}/g, v.company)
      .replace(/\{city\}/g, v.city)
      .replace(/\{day1\}/g, v.day1)
      .replace(/\{day2\}/g, v.day2);
  }

  const bank = [];
  for (let i = 0; i < 60; i++) {
    const tpl = window.TOEIC_PART6_TEMPLATES[i % window.TOEIC_PART6_TEMPLATES.length];
    const v = {
      company: companies[i % companies.length],
      city: cities[(i * 3) % cities.length],
      day1: days[i % days.length][0],
      day2: days[i % days.length][1]
    };

    const questions = tpl.questions.map((qObj, qIdx) => {
      const opts = qObj.opts.map((o) => fill(o, v));
      const targetPos = (i + qIdx * 2) % 4;
      const correctText = opts[qObj.ans];
      opts.splice(qObj.ans, 1);
      opts.splice(targetPos, 0, correctText);
      return {
        question: `Select the best option for blank [${qIdx + 1}].`,
        options: opts,
        answer: targetPos,
        explanation: fill(qObj.exp, v)
      };
    });

    bank.push({
      docType: tpl.docType,
      title: fill(tpl.title, v),
      passage: fill(tpl.passage, v),
      questions
    });
  }
  window.TOEIC_PART6_BANK = bank;
})();
