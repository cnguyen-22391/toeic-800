// TOEIC Part 7 — Reading Comprehension (Single 3Q + Single 4Q + Double 5Q = 12 Qs/test x 30 tests = 360 Qs)
window.TOEIC_PART7_SINGLE3 = [
  {
    title: 'ADVERTISEMENT — Co-Working Space Membership',
    passage: `DISCOVER {company} WORKSPACE — DOWNTOWN {city}

Need a quiet, modern office without a long-term commercial lease? {company} Workspace offers flexible desks, high-speed fiber internet, and soundproof video-call booths just two minutes from Central Metro Station.

• Hot Desk Plan: $149/month (24/7 access + free specialty coffee)
• Dedicated Desk Plan: $269/month (includes lockable storage + 4 hours of meeting room credits)
• Private Team Suite (up to 6 people): $980/month

Special Offer: Sign up before {date} and receive your first two weeks completely free! Book a guided tour today at www.{domain}.com.`,
    questions: [
      {
        q: 'What is a key benefit of {company} Workspace?',
        opts: ['Free downtown parking for all members.', 'Flexible memberships without a long-term lease.', 'Complimentary lunch every weekday.', 'On-site accounting consultants.'],
        ans: 1,
        exp: 'The opening line highlights a modern office "without a long-term commercial lease."'
      },
      {
        q: 'What is included with the Dedicated Desk Plan?',
        opts: ['A private suite for six people.', 'Lockable storage and meeting room hours.', 'Free overnight courier delivery.', 'Two months of free rent.'],
        ans: 1,
        exp: 'The Dedicated Desk Plan ($269/month) includes lockable storage and 4 hours of meeting room credits.'
      },
      {
        q: 'How can someone receive two free weeks?',
        opts: ['By referring a colleague.', 'By registering before {date}.', 'By paying a full year upfront.', 'By attending a Friday seminar.'],
        ans: 1,
        exp: 'The Special Offer states that signing up before {date} grants the first two weeks free.'
      }
    ]
  },
  {
    title: 'TEXT MESSAGE CHAIN — Event Setup',
    passage: `Rachel (9:12 A.M.): Morning team! Has the catering truck from {company} arrived at the {city} Convention Center yet?
Marcus (9:15 A.M.): Just checked with the loading dock. They got stuck in highway traffic, so they’ll pull in around 9:40 A.M.
Rachel (9:16 A.M.): Thanks for checking. Our keynote starts at 10:30, so we’ll still have time to set up the coffee stations before guests enter at 10:00.
Daniel (9:18 A.M.): Good news—I already laid out all the tablecloths and printed agendas in Hall B, so the caterers can unload immediately.
Rachel (9:19 A.M.): You’re a lifesaver, Daniel! Let’s meet at the registration table at 9:35.`,
    questions: [
      {
        q: 'Why is the catering truck running late?',
        opts: ['They went to the wrong hall.', 'They were delayed by highway traffic.', 'Their refrigerator malfunctioned.', 'They forgot the coffee urns.'],
        ans: 1,
        exp: 'Marcus says the catering truck "got stuck in highway traffic."'
      },
      {
        q: 'At 9:19 A.M., what does Rachel mean when she writes, "You’re a lifesaver, Daniel!"?',
        opts: ['Daniel helped save them valuable setup time.', 'Daniel called an ambulance for a guest.', 'Daniel drove the catering truck himself.', 'Daniel fixed the registration computers.'],
        ans: 0,
        exp: 'Implied meaning: Daniel already prepared the tablecloths and agendas, saving the team valuable setup time.'
      },
      {
        q: 'What will the team do at 9:35 A.M.?',
        opts: ['Begin the keynote speech.', 'Open Hall B to attendees.', 'Gather at the registration table.', 'Call {company} to cancel.'],
        ans: 2,
        exp: 'Rachel writes: "Let’s meet at the registration table at 9:35."'
      }
    ]
  },
  {
    title: 'NOTICE — Shuttle Bus Schedule Update',
    passage: `EMPLOYEE COMMUTER SHUTTLE UPDATE — {company} {city} CAMPUS

Effective {date}, Route B (Express Shuttle between North Rail Station and Building 3) will operate every 15 minutes during peak hours (7:00 A.M. – 9:30 A.M. and 4:30 P.M. – 7:00 P.M.), up from every 25 minutes previously.

Please note that the shuttle stop at North Rail Station has moved from Exit 2 to Exit 4 due to municipal sidewalk repairs. Employees must tap their company ID badge when boarding. Real-time bus locations can now be viewed on the {company} Connect mobile app.`,
    questions: [
      {
        q: 'What is the main purpose of the notice?',
        opts: ['To announce increased shuttle frequency and a stop change.', 'To cancel the Route B commuter shuttle.', 'To charge employees a monthly bus fee.', 'To hire licensed shuttle drivers.'],
        ans: 0,
        exp: 'The notice announces higher shuttle frequency (every 15 mins) and a pickup stop relocation.'
      },
      {
        q: 'Why did the North Rail Station pickup point move to Exit 4?',
        opts: ['Exit 2 was too far from the train.', 'Sidewalk repairs are underway.', 'More parking spaces were needed.', 'The train line closed permanently.'],
        ans: 1,
        exp: 'The stop moved from Exit 2 to Exit 4 "due to municipal sidewalk repairs."'
      },
      {
        q: 'What is required when boarding the shuttle?',
        opts: ['A paper bus ticket.', 'A company ID badge.', 'A seat reservation.', 'A supervisor’s signature.'],
        ans: 1,
        exp: 'Employees must "tap their company ID badge when boarding."'
      }
    ]
  },
  {
    title: 'ARTICLE — Local Retailer Expands Green Delivery',
    passage: `{city} BUSINESS DAILY — {company} Retail announced yesterday that it will replace 60% of its urban delivery vans with zero-emission electric vehicles by December. The $2.4 million initiative is expected to cut the company’s annual fuel expenditures by $310,000 while reducing noise in residential neighborhoods.

"Customers increasingly care about how their online orders reach their doorstep," said Operations Chief Hannah Lin. {company} also plans to install twelve solar-powered charging bays at its Eastside warehouse next month.`,
    questions: [
      {
        q: 'What is {company} Retail planning to do by December?',
        opts: ['Open twelve new retail stores.', 'Transition most urban delivery vans to electric vehicles.', 'Raise online shipping fees.', 'Relocate its headquarters to {city}.'],
        ans: 1,
        exp: 'The article reports that {company} Retail will replace 60% of urban delivery vans with electric vehicles by December.'
      },
      {
        q: 'How much does the company expect to save on fuel each year?',
        opts: ['$60,000', '$120,000', '$310,000', '$2.4 million'],
        ans: 2,
        exp: 'The initiative is expected to cut annual fuel expenditures by $310,000.'
      },
      {
        q: 'What will be installed at the Eastside warehouse next month?',
        opts: ['Automated packing robots.', 'Solar-powered charging bays.', 'A new customer showroom.', 'Extra cold-storage rooms.'],
        ans: 1,
        exp: 'Twelve solar-powered charging bays will be installed at the Eastside warehouse next month.'
      }
    ]
  }
];

window.TOEIC_PART7_SINGLE4 = [
  {
    title: 'EMAIL — Annual Performance Review Guidelines',
    passage: `To: All Department Managers
From: Human Resources, {company}
Date: {date}
Subject: Q4 Performance Appraisals

Dear Managers,

It is time to begin our annual performance appraisal cycle. [1] All employee self-evaluations are due in the HR portal by November 12. Once submitted, managers should schedule a 30-minute one-on-one review meeting with each direct report between November 15 and November 26.

[2] During the meeting, please review each employee’s accomplishments against their annual objectives and identify two concrete professional development goals for next year. Remember that all merit-based salary adjustment recommendations must be submitted to Compensation by December 3.

[3] If you are overseeing newly hired employees who joined after September 1, you do not need to complete a formal rating this cycle; instead, hold an informal check-in conversation. [4] Please contact HR Extension 118 if you need help accessing the appraisal templates.

Best regards,
Olivia Grant, Director of Human Resources`,
    questions: [
      {
        q: 'When must employees submit their self-evaluations?',
        opts: ['By November 12', 'By November 15', 'By November 26', 'By December 3'],
        ans: 0,
        exp: 'Employee self-evaluations are "due in the HR portal by November 12."'
      },
      {
        q: 'What are managers asked to identify during the one-on-one meeting?',
        opts: ['Upcoming vacation dates.', 'Two professional development goals for next year.', 'Candidates for team transfers.', 'New office equipment needs.'],
        ans: 1,
        exp: 'Managers should identify "two concrete professional development goals for next year."'
      },
      {
        q: 'Which employees are exempt from a formal rating this cycle?',
        opts: ['Part-time contractors.', 'Managers in the {city} branch.', 'Employees hired after September 1.', 'Staff scheduled to retire in December.'],
        ans: 2,
        exp: 'Newly hired employees who joined after September 1 do not need a formal rating this cycle.'
      },
      {
        q: 'In which position marked [1], [2], [3], or [4] does the following sentence best belong? "A copy of the updated rating rubric is attached to this email for your reference."',
        opts: ['[1]', '[2]', '[3]', '[4]'],
        ans: 3,
        exp: 'Sentence insertion: placing the attached rubric sentence at [4] smoothly precedes the note about help accessing appraisal templates.'
      }
    ]
  },
  {
    title: 'WEB PAGE — Hotel Business Travel Program',
    passage: `{company} EXECUTIVE STAY — CORPORATE PARTNER PROGRAM

Designed for frequent business travelers visiting {city}, the {company} Executive Stay program offers predictable rates and productivity-focused amenities year-round.

Member Benefits:
• Guaranteed 18% off standard room rates with no blackout dates
• Complimentary high-speed Wi-Fi and full hot breakfast buffet
• Free late checkout until 3:00 P.M. upon request
• Priority access to our 24-hour Business Lounge with free printing

Enrollment Requirements:
Companies must commit to a minimum of 25 room nights per calendar year across all employees. [1] There is no enrollment fee. [2] Invoices can be consolidated into a single monthly corporate statement for easy accounting. [3] To apply, complete the partner inquiry form online, and an account specialist will respond within two business days. [4]`,
    questions: [
      {
        q: 'Who is the {company} Executive Stay program intended for?',
        opts: ['Tourists visiting on weekends.', 'Frequent corporate travelers.', 'Airline flight crews.', 'Event catering vendors.'],
        ans: 1,
        exp: 'The page states it is "Designed for frequent business travelers visiting {city}."'
      },
      {
        q: 'Which of the following is NOT listed as a member benefit?',
        opts: ['Complimentary hot breakfast.', 'Late checkout until 3:00 P.M.', 'Free airport limousine transfer.', '18% discount on room rates.'],
        ans: 2,
        exp: 'Free airport limousine transfer is NOT listed among the member benefits.'
      },
      {
        q: 'What is required for a company to enroll?',
        opts: ['Paying an annual $500 membership fee.', 'Booking at least 25 room nights per year.', 'Having headquarters in {city}.', 'Using a specific corporate credit card.'],
        ans: 1,
        exp: 'Companies must commit to "a minimum of 25 room nights per calendar year."'
      },
      {
        q: 'What can be inferred about corporate billing under this program?',
        opts: ['Employees must always pay in cash.', 'Multiple stays can be combined onto one monthly bill.', 'Discounts apply only in winter.', 'Receipts are mailed once a year.'],
        ans: 1,
        exp: 'Invoices can be consolidated into a single monthly corporate statement.'
      }
    ]
  },
  {
    title: 'PRESS RELEASE — Software Acquisition',
    passage: `FOR IMMEDIATE RELEASE — {date}

{city} — {company} Cloud Systems today announced the acquisition of DataPulse Analytics, a fast-growing developer of real-time inventory forecasting tools. The purchase will integrate DataPulse’s predictive algorithms directly into {company}’s enterprise resource platform.

"Retailers lose millions each year to either overstocking or sudden shortages," stated {company} CEO Victor Morales. "Combining our global cloud reach with DataPulse’s forecasting engine gives merchants unmatched accuracy."

All 45 DataPulse engineers will join {company}’s R&D division and remain based at their current {city} office. Existing DataPulse subscribers will experience no interruption in service, and integrated features will roll out at no extra fee in Q2.`,
    questions: [
      {
        q: 'What is the main topic of the press release?',
        opts: ['The launch of a new retail store.', 'The acquisition of an analytics software firm.', 'The relocation of a company headquarters.', 'The retirement of a chief executive.'],
        ans: 1,
        exp: 'The release announces {company} Cloud Systems’ acquisition of DataPulse Analytics.'
      },
      {
        q: 'What problem does DataPulse’s software help retailers solve?',
        opts: ['Slow website loading speeds.', 'Overstocking and inventory shortages.', 'High employee turnover.', 'Credit card processing fees.'],
        ans: 1,
        exp: 'The CEO notes retailers lose millions each year to overstocking or sudden shortages.'
      },
      {
        q: 'What will happen to DataPulse’s 45 engineers?',
        opts: ['They will transfer to overseas offices.', 'They will stay in {city} as part of {company}’s R&D team.', 'They will become independent contractors.', 'They will manage customer support lines.'],
        ans: 1,
        exp: 'All 45 engineers will join {company}’s R&D division and remain at their current {city} office.'
      },
      {
        q: 'What is assured to current DataPulse customers?',
        opts: ['A 50% refund on annual plans.', 'Uninterrupted service and free integrated updates in Q2.', 'Free hardware scanners.', 'A new account number next week.'],
        ans: 1,
        exp: 'Existing subscribers will have uninterrupted service and free integrated updates in Q2.'
      }
    ]
  }
];

window.TOEIC_PART7_DOUBLE5 = [
  {
    title: 'DOUBLE PASSAGE — Invoice & Customer Inquiry Email',
    passage1Title: 'Document 1: Invoice #INV-{num}',
    passage1: `{company} OFFICE FURNITURE
Invoice Date: October 4 | Payment Terms: Net 30 Days
Bill To: Summit Design Studio, {city}

Item Description                  Qty    Unit Price    Subtotal
---------------------------------------------------------------
ErgoPro Mesh Chair (Black)         12      $220.00    $2,640.00
Standing Desk Converter            6       $180.00    $1,080.00
White-Glove Assembly Service       1       $150.00      $150.00
---------------------------------------------------------------
Subtotal:                                             $3,870.00
Corporate Bulk Discount (10%):                        -$387.00
Total Amount Due:                                     $3,483.00`,
    passage2Title: 'Document 2: Email from Summit Design Studio',
    passage2: `To: billing@{domain}.com
From: k.tanaka@summitdesign.com
Date: October 8
Subject: Issue with Invoice #INV-{num}

Hello Billing Team,

Our furniture shipment arrived yesterday in great condition, and our staff love the new chairs. However, I noticed two issues when reviewing Invoice #INV-{num}:

First, we only received 4 Standing Desk Converters instead of the 6 listed on the invoice—your delivery driver noted the shortage on the packing slip and said the remaining 2 were backordered until October 18. Second, our account representative, Sarah Cho, waived the $150 assembly fee as part of our October promotional offer.

Could you please send a revised invoice reflecting the waived assembly fee? We are happy to pay for all 6 converters once the backordered units arrive.

Best regards,
Kenji Tanaka, Office Manager`,
    questions: [
      {
        q: 'When is payment originally due according to the invoice?',
        opts: ['October 8', 'October 18', 'November 3', 'November 30'],
        ans: 2,
        exp: 'The invoice date is October 4 with "Net 30 Days" terms, making payment due November 3.'
      },
      {
        q: 'How many Standing Desk Converters were actually delivered on October 7?',
        opts: ['2', '4', '6', '12'],
        ans: 1,
        exp: 'In the email, Mr. Tanaka writes they "only received 4 Standing Desk Converters."'
      },
      {
        q: 'Why does Mr. Tanaka request a revised invoice?',
        opts: ['The 10% bulk discount was missing.', 'Two chairs arrived damaged.', 'The $150 assembly fee was supposed to be waived.', 'The unit price of the chairs increased.'],
        ans: 2,
        exp: 'Account representative Sarah Cho waived the $150 assembly fee under an October promotion.'
      },
      {
        q: 'Who is Sarah Cho?',
        opts: ['A delivery driver.', 'An account representative at {company}.', 'The CEO of Summit Design Studio.', 'An external auditor.'],
        ans: 1,
        exp: 'The email identifies Sarah Cho as "our account representative" at {company}.'
      },
      {
        q: 'What does Mr. Tanaka indicate about paying for the backordered converters?',
        opts: ['He wants to cancel the remaining two units.', 'He will pay for all six once the last two are delivered.', 'He already paid for them by credit card.', 'He wants a 50% discount on them.'],
        ans: 1,
        exp: 'He states they are happy to pay for all 6 converters once the backordered units arrive.'
      }
    ]
  },
  {
    title: 'DOUBLE PASSAGE — Conference Schedule & Attendee Email',
    passage1Title: 'Document 1: {city} Tech Leadership Forum — Afternoon Schedule',
    passage1: `Hosted by {company} Institute | Friday, May 16

1:00 P.M. – 2:00 P.M.  | Hall A: AI in Supply Chains (Dr. Priya Nair)
1:00 P.M. – 2:00 P.M.  | Hall B: Remote Team Culture (Mark Ellis)
2:15 P.M. – 3:15 P.M.  | Hall A: Cybersecurity Essentials (Elena Torres)
2:15 P.M. – 3:15 P.M.  | Hall C: Sustainable Packaging (David Park)
3:30 P.M. – 4:30 P.M.  | Grand Ballroom: Closing Keynote & Q&A
4:30 P.M. – 6:00 P.M.  | Rooftop Terrace: Networking Reception

*Note: All Hall A sessions will be recorded and uploaded to the attendee portal within 48 hours.*`,
    passage2Title: 'Document 2: Email to Conference Organizers',
    passage2: `To: events@{domain}.com
From: l.nguyen@horizoncorp.com
Date: May 14
Subject: Session Change & Dietary Request

Dear Forum Team,

I am registered for Friday’s forum (Badge #F-{num}). I originally signed up for Mark Ellis’s 1:00 P.M. session, but my manager asked me to attend the Supply Chains talk instead. Since both run at the same time, could you update my registration?

Also, I have to catch a 5:15 P.M. train back to the office, so I will unfortunately miss the Rooftop Terrace reception. However, I noticed a colleague mentioned lunch boxes are provided at noon—could I request a vegetarian meal?

Thank you,
Linh Nguyen`,
    questions: [
      {
        q: 'Which session does Ms. Nguyen want to switch to?',
        opts: ['Remote Team Culture', 'AI in Supply Chains', 'Cybersecurity Essentials', 'Sustainable Packaging'],
        ans: 1,
        exp: 'Her manager asked her to attend the "AI in Supply Chains" talk instead of Mark Ellis’s session.'
      },
      {
        q: 'In which room will Ms. Nguyen’s newly requested 1:00 P.M. session take place?',
        opts: ['Hall A', 'Hall B', 'Hall C', 'Grand Ballroom'],
        ans: 0,
        exp: 'Cross-referencing Document 1: "AI in Supply Chains" takes place in Hall A.'
      },
      {
        q: 'What is true about the session Ms. Nguyen wants to attend?',
        opts: ['It is led by David Park.', 'It will be recorded and shared online.', 'It starts at 2:15 P.M.', 'It is held on the Rooftop Terrace.'],
        ans: 1,
        exp: 'The footnote in Document 1 states all Hall A sessions will be recorded and uploaded within 48 hours.'
      },
      {
        q: 'Why will Ms. Nguyen skip the Networking Reception?',
        opts: ['She has a conflicting workshop.', 'She needs to catch a 5:15 P.M. train.', 'She is feeling unwell.', 'She did not register in time.'],
        ans: 1,
        exp: 'She writes that she must catch a 5:15 P.M. train back to the office.'
      },
      {
        q: 'What additional request does Ms. Nguyen make in her email?',
        opts: ['A front-row seat for the keynote.', 'A vegetarian lunch box.', 'A printed copy of the slides.', 'A parking voucher.'],
        ans: 1,
        exp: 'She asks if she can request a vegetarian lunch box.'
      }
    ]
  },
  {
    title: 'DOUBLE PASSAGE — Job Posting & Applicant Email',
    passage1Title: 'Document 1: Job Advertisement — {company}',
    passage1: `NOW HIRING: REGIONAL LOGISTICS COORDINATOR ({city})

{company} Global Trade seeks an organized Logistics Coordinator to manage import/export schedules and communicate with customs brokers across Asia.

Qualifications:
• Bachelor’s degree in Business, Supply Chain, or a related field
• At least 3 years of experience in freight forwarding or warehouse operations
• Proficiency in spreadsheet analytics and ERP software
• Fluency in English; knowledge of Japanese or Korean is a strong plus

To Apply: Email your resume and cover letter to careers@{domain}.com by {date}. Please mention job code LOG-{num} in the subject line.`,
    passage2Title: 'Document 2: Application Email',
    passage2: `To: careers@{domain}.com
From: m.sato@mailservice.com
Subject: Application for Job Code LOG-{num}

Dear Hiring Committee,

I am excited to apply for the Regional Logistics Coordinator position at {company}. For the past four years, I have worked as an Operations Specialist at Pacific Freight in Osaka, where I coordinated over 150 monthly ocean shipments and reduced customs clearance delays by 20%.

I hold a degree in Supply Chain Management, use SAP ERP daily, and speak fluent English and Japanese. I am relocating to {city} next month and will be available for an in-person interview anytime after the 10th. My resume and two supervisor references are attached.

Sincerely,
Minoru Sato`,
    questions: [
      {
        q: 'What is one responsibility of the advertised position?',
        opts: ['Designing retail storefronts.', 'Coordinating with customs brokers.', 'Auditing corporate tax returns.', 'Training software developers.'],
        ans: 1,
        exp: 'The job ad states the coordinator will "communicate with customs brokers across Asia."'
      },
      {
        q: 'How does Mr. Sato exceed the minimum experience requirement?',
        opts: ['He has four years of relevant experience instead of three.', 'He has managed ten warehouses.', 'He holds a doctoral degree.', 'He has worked at {company} before.'],
        ans: 0,
        exp: 'The posting requires at least 3 years of experience, and Mr. Sato has 4 years.'
      },
      {
        q: 'Which preferred qualification mentioned in the ad does Mr. Sato possess?',
        opts: ['A commercial driver’s license.', 'Knowledge of Japanese.', 'Experience in marketing.', 'Previous work in {city}.'],
        ans: 1,
        exp: 'The ad lists Japanese or Korean as a strong plus, and Mr. Sato speaks fluent Japanese.'
      },
      {
        q: 'What did Mr. Sato include in his email that was NOT explicitly required in the job posting?',
        opts: ['A resume.', 'The job code in the subject line.', 'Two supervisor references.', 'His cover letter.'],
        ans: 2,
        exp: 'The posting only asked for a resume and cover letter, while Mr. Sato also attached two supervisor references.'
      },
      {
        q: 'When will Mr. Sato be available for an in-person interview in {city}?',
        opts: ['Immediately today.', 'Anytime after the 10th of next month.', 'Only on weekends.', 'In three months.'],
        ans: 1,
        exp: 'He writes he will be available for an in-person interview "anytime after the 10th" next month.'
      }
    ]
  }
];

// Generate 30 full Part 7 sets (each test gets: 1 Single-3Q + 1 Single-4Q + 1 Double-5Q = 12 Qs)
(function () {
  const companies = ['Apex', 'Horizon', 'Vertex', 'BrightStar', 'Nova', 'Summit', 'Pacific', 'Crestline', 'Harbor', 'GreenLeaf'];
  const cities = ['Singapore', 'Tokyo', 'Seattle', 'Chicago', 'Toronto', 'Seoul', 'Boston', 'London', 'Sydney', 'Osaka'];
  const dates = ['May 31', 'June 15', 'July 20', 'August 10', 'September 30', 'October 25'];

  function fill(str, v) {
    return str
      .replace(/\{company\}/g, v.company)
      .replace(/\{domain\}/g, v.company.toLowerCase())
      .replace(/\{city\}/g, v.city)
      .replace(/\{date\}/g, v.date)
      .replace(/\{num\}/g, v.num);
  }

  function buildBlock(tpl, v, seed, isDouble) {
    const questions = tpl.questions.map((qObj, qIdx) => {
      const opts = qObj.opts.map((o) => fill(o, v));
      const targetPos = (seed + qIdx * 3) % 4;
      const correctText = opts[qObj.ans];
      opts.splice(qObj.ans, 1);
      opts.splice(targetPos, 0, correctText);
      return {
        question: fill(qObj.q, v),
        options: opts,
        answer: targetPos,
        explanation: fill(qObj.exp, v)
      };
    });

    if (isDouble) {
      return {
        isDouble: true,
        title: fill(tpl.title, v),
        passage1Title: fill(tpl.passage1Title, v),
        passage1: fill(tpl.passage1, v),
        passage2Title: fill(tpl.passage2Title, v),
        passage2: fill(tpl.passage2, v),
        questions
      };
    }
    return {
      isDouble: false,
      title: fill(tpl.title, v),
      passage: fill(tpl.passage, v),
      questions
    };
  }

  const sets = [];
  for (let i = 0; i < 30; i++) {
    const v1 = { company: companies[i % companies.length], city: cities[(i * 2) % cities.length], date: dates[i % dates.length], num: String(4010 + i * 13) };
    const v2 = { company: companies[(i + 3) % companies.length], city: cities[(i * 3 + 1) % cities.length], date: dates[(i + 2) % dates.length], num: String(5120 + i * 17) };
    const v3 = { company: companies[(i + 6) % companies.length], city: cities[(i * 5 + 2) % cities.length], date: dates[(i + 4) % dates.length], num: String(7800 + i * 19) };

    sets.push({
      single3: buildBlock(window.TOEIC_PART7_SINGLE3[i % window.TOEIC_PART7_SINGLE3.length], v1, i, false),
      single4: buildBlock(window.TOEIC_PART7_SINGLE4[i % window.TOEIC_PART7_SINGLE4.length], v2, i + 7, false),
      double5: buildBlock(window.TOEIC_PART7_DOUBLE5[i % window.TOEIC_PART7_DOUBLE5.length], v3, i + 13, true)
    });
  }
  window.TOEIC_PART7_SETS = sets;
})();
