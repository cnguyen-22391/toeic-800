// TOEIC Part 4 — Short Talks (3 talks x 3 Qs = 9 Qs per test x 30 tests = 90 talks)
window.TOEIC_PART4_TEMPLATES = [
  {
    type: 'Recorded Phone Message',
    gender: 'F',
    script: 'Thank you for calling {company} Customer Support. Our office hours are Monday through Friday from 8 A.M. to 6 P.M. Please note that our phone lines will be closed this {day1} for annual staff training. If you need to track a shipment or request a warranty replacement, you can submit a request anytime on our website. Otherwise, press one to leave a voicemail and a representative will call you back on {day2} morning.',
    questions: [
      {
        q: 'Why will the phone lines be closed on {day1}?',
        opts: ['For a national holiday.', 'For annual staff training.', 'For office renovations.', 'For a computer upgrade.'],
        ans: 1,
        exp: 'The recording states the phone lines will be closed on {day1} "for annual staff training."'
      },
      {
        q: 'What can callers do on the company website?',
        opts: ['Apply for a job.', 'Track shipments or request warranty replacements.', 'Download product catalogs.', 'Pay utility bills.'],
        ans: 1,
        exp: 'Callers can track shipments or request warranty replacements online.'
      },
      {
        q: 'What should callers do if they want a callback?',
        opts: ['Visit the local branch.', 'Press one to leave a voicemail.', 'Send a registered letter.', 'Call back after 6 P.M.'],
        ans: 1,
        exp: 'Callers are instructed to press one to leave a voicemail for a callback.'
      }
    ]
  },
  {
    type: 'Airport Boarding Announcement',
    gender: 'M',
    script: 'Attention passengers traveling on {company} Flight {num} to {city}. Please note that our departure gate has changed from Gate 12 to Gate {gate} in the East Wing. Boarding for priority members and families with small children will begin in ten minutes at {time}. Have your boarding pass and photo ID ready for inspection. Complimentary bottled water is available near the new gate.',
    questions: [
      {
        q: 'What change is announced for Flight {num}?',
        opts: ['The flight has been canceled.', 'The departure gate has changed.', 'The destination changed to Osaka.', 'Carry-on bags are prohibited.'],
        ans: 1,
        exp: 'The announcer informs passengers that the departure gate changed from Gate 12 to Gate {gate}.'
      },
      {
        q: 'Who will board first at {time}?',
        opts: ['Passengers in row 30 and above.', 'Priority members and families with young children.', 'Travelers with connecting flights.', 'Tour groups from {city}.'],
        ans: 1,
        exp: 'Priority members and families with small children will board first.'
      },
      {
        q: 'What are passengers asked to have ready?',
        opts: ['A hotel voucher.', 'A boarding pass and photo ID.', 'A luggage receipt.', 'A customs declaration form.'],
        ans: 1,
        exp: 'Passengers are asked to have their boarding pass and photo ID ready.'
      }
    ]
  },
  {
    type: 'Staff Meeting Briefing',
    gender: 'F',
    script: 'Good morning everyone, and thanks for coming to our weekly operations briefing. First, I’m thrilled to share that our {city} branch exceeded its quarterly sales target by eighteen percent. Second, starting {day1}, we’ll be piloting a flexible hybrid schedule where staff can work remotely on Fridays. Please make sure your department manager receives your schedule preference by {time} tomorrow.',
    questions: [
      {
        q: 'What achievement does the speaker mention?',
        opts: ['Opening a new warehouse.', 'Exceeding the quarterly sales target.', 'Winning an architecture award.', 'Cutting energy costs in half.'],
        ans: 1,
        exp: 'The {city} branch exceeded its quarterly sales target by eighteen percent.'
      },
      {
        q: 'What new policy is being piloted starting {day1}?',
        opts: ['Free commuter shuttles.', 'A flexible hybrid work schedule.', 'Longer lunch breaks.', 'Extended store hours.'],
        ans: 1,
        exp: 'The company is piloting a flexible hybrid schedule allowing remote work on Fridays.'
      },
      {
        q: 'What are employees asked to do by tomorrow?',
        opts: ['Complete a safety survey.', 'Submit their schedule preference to their manager.', 'Update their payroll details.', 'Attend a training workshop.'],
        ans: 1,
        exp: 'Staff must send their schedule preference to their department manager by {time} tomorrow.'
      }
    ]
  },
  {
    type: 'Radio Advertisement',
    gender: 'M',
    script: 'Looking to upgrade your home office without breaking the bank? Visit {company} Furniture this weekend for our Grand Spring Clearance! Save up to forty percent on ergonomic desks, mesh chairs, and solid-wood bookshelves. Plus, customers who spend over $300 receive free next-day delivery anywhere in {city}. Stop by our showroom on Oak Avenue before Sunday at {time}.',
    questions: [
      {
        q: 'What is being advertised?',
        opts: ['An accounting service.', 'A furniture clearance sale.', 'A downtown apartment complex.', 'An online tech course.'],
        ans: 1,
        exp: 'The radio spot promotes a Grand Spring Clearance sale on home office furniture.'
      },
      {
        q: 'How can customers qualify for free next-day delivery?',
        opts: ['By signing up for a newsletter.', 'By spending more than $300.', 'By ordering before noon.', 'By purchasing a bookshelf.'],
        ans: 1,
        exp: 'Customers who spend over $300 receive free next-day delivery.'
      },
      {
        q: 'When does the promotion end?',
        opts: ['Friday evening.', 'Saturday noon.', 'Sunday at {time}.', 'At the end of the month.'],
        ans: 2,
        exp: 'Shoppers are invited to visit before Sunday at {time}.'
      }
    ]
  },
  {
    type: 'Museum / Factory Tour Introduction',
    gender: 'F',
    script: 'Welcome to the {company} Innovation Center here in {city}! My name is Clara, and I’ll be your guide for the next ninety minutes. We’ll start in the history gallery, then watch our robotic assembly line in action from the observation deck. For safety reasons, flash photography is not permitted inside the production hall. Afterward, you’re welcome to enjoy complimentary coffee in the rooftop café.',
    questions: [
      {
        q: 'How long will the tour last?',
        opts: ['Thirty minutes', 'One hour', 'Ninety minutes', 'Two hours'],
        ans: 2,
        exp: 'The guide says she will lead the tour "for the next ninety minutes."'
      },
      {
        q: 'What rule must visitors follow in the production hall?',
        opts: ['No talking loudly.', 'No flash photography.', 'No backpacks allowed.', 'No food or water.'],
        ans: 1,
        exp: 'Flash photography is prohibited inside the production hall for safety reasons.'
      },
      {
        q: 'What can visitors do after the tour?',
        opts: ['Test a prototype car.', 'Enjoy free coffee at the rooftop café.', 'Purchase discounted electronics.', 'Meet the company founder.'],
        ans: 1,
        exp: 'Afterward, visitors are welcome to enjoy complimentary coffee at the rooftop café.'
      }
    ]
  },
  {
    type: 'Voicemail from a Vendor',
    gender: 'M',
    script: 'Hi, this is David calling from {company} Print Services regarding order number {num}. We finished printing your five hundred conference brochures ahead of schedule! However, when we checked the delivery address, we noticed the suite number was missing. Could you call me back at extension 214 before {time} today so our courier can deliver them first thing {day1} morning?',
    questions: [
      {
        q: 'What did the speaker’s company produce?',
        opts: ['Name badges', 'Conference brochures', 'Office business cards', 'Promotional tote bags'],
        ans: 1,
        exp: 'The print shop finished printing five hundred conference brochures.'
      },
      {
        q: 'Why is the speaker calling?',
        opts: ['The print order is delayed.', 'A suite number is missing from the address.', 'The invoice was not paid.', 'The color ink ran out.'],
        ans: 1,
        exp: 'He noticed that the suite number was missing from the delivery address.'
      },
      {
        q: 'What does the speaker ask the listener to do?',
        opts: ['Pick up the boxes personally.', 'Email a new brochure layout.', 'Call back before {time} today.', 'Confirm the invoice total.'],
        ans: 2,
        exp: 'He asks the listener to call back at extension 214 before {time} today.'
      }
    ]
  },
  {
    type: 'Award Ceremony Introduction',
    gender: 'F',
    script: 'Good evening, colleagues and distinguished guests. Tonight we gather to honor an extraordinary leader who has transformed our {city} engineering division. Over the past ten years, Dr. Kenji Sato has spearheaded three patented clean-energy breakthroughs and mentored over forty junior engineers. Before Dr. Sato takes the stage to accept the Lifetime Innovation Award, please watch this brief tribute video.',
    questions: [
      {
        q: 'What is the purpose of the event?',
        opts: ['To launch a new product.', 'To honor an engineering leader with an award.', 'To welcome newly hired interns.', 'To announce a corporate merger.'],
        ans: 1,
        exp: 'The event honors Dr. Kenji Sato with the Lifetime Innovation Award.'
      },
      {
        q: 'What is mentioned about Dr. Sato?',
        opts: ['He founded the company in 1995.', 'He mentored over forty junior engineers.', 'He is relocating to London.', 'He wrote a bestselling book.'],
        ans: 1,
        exp: 'The speaker notes that Dr. Sato mentored over forty junior engineers.'
      },
      {
        q: 'What will happen immediately next?',
        opts: ['Dinner will be served.', 'A short tribute video will be played.', 'Guests will ask questions.', 'The CEO will give a financial report.'],
        ans: 1,
        exp: 'Before Dr. Sato takes the stage, guests will watch a brief tribute video.'
      }
    ]
  },
  {
    type: 'Department Store Announcement',
    gender: 'M',
    script: 'Attention {company} shoppers! Our store will be closing in twenty minutes at {time}. Please bring your final selections to the checkout registers on the first floor. If you have a {company} Loyalty Card, don’t forget to scan it at the register to earn double reward points on all spring apparel today. We will reopen tomorrow morning at 9 A.M.',
    questions: [
      {
        q: 'Where is this announcement being made?',
        opts: ['At a train station.', 'In a department store.', 'At a public library.', 'In a movie theater.'],
        ans: 1,
        exp: 'Mentions of shoppers, checkout registers, and spring apparel indicate a department store.'
      },
      {
        q: 'Where should shoppers go to pay?',
        opts: ['The customer service desk.', 'The checkout registers on the first floor.', 'The second-floor lounge.', 'The parking garage kiosk.'],
        ans: 1,
        exp: 'Shoppers are directed to the checkout registers on the first floor.'
      },
      {
        q: 'What benefit do loyalty cardholders receive today?',
        opts: ['Free gift wrapping.', 'Double reward points on spring apparel.', 'A complimentary coffee.', 'Free home delivery.'],
        ans: 1,
        exp: 'Loyalty cardholders earn double reward points on all spring apparel today.'
      }
    ]
  },
  {
    type: 'Train Commuter Announcement',
    gender: 'F',
    script: 'Good morning passengers. This is the express train bound for {city} Central Station. Due to routine track inspections near Riverside, we will be running approximately ten minutes behind schedule. All tickets remain valid for connecting regional buses at Central Station. Please keep your luggage out of the aisles so conductors can pass safely. Thank you for riding with {company} Rail.',
    questions: [
      {
        q: 'Why is the train delayed?',
        opts: ['Heavy snowfall on the tracks.', 'Routine track inspections.', 'A signal power outage.', 'Passenger boarding delays.'],
        ans: 1,
        exp: 'The train is running ten minutes late due to routine track inspections.'
      },
      {
        q: 'What reassurance is given about connecting buses?',
        opts: ['Buses will wait an extra hour.', 'Existing tickets remain valid for connecting buses.', 'Taxis are provided free of charge.', 'Passengers will receive a 50% refund.'],
        ans: 1,
        exp: 'All existing tickets remain valid for connecting regional buses at Central Station.'
      },
      {
        q: 'What are passengers asked to do?',
        opts: ['Move to the front cars.', 'Keep luggage out of the aisles.', 'Show ID at the next stop.', 'Purchase a transfer voucher.'],
        ans: 1,
        exp: 'Passengers are reminded to keep luggage out of the aisles.'
      }
    ]
  }
];

// Generate 90 distinct Part 4 talks (3 per test x 30 tests = 270 questions)
(function () {
  const companies = ['Pacific Air', 'Apex Solutions', 'Horizon Home', 'Vertex Tech', 'MetroMart', 'Summit Rail', 'BrightStar', 'Nova Systems', 'Harbor Express', 'Crestline'];
  const cities = ['Tokyo', 'Singapore', 'Chicago', 'Seattle', 'Toronto', 'London', 'Seoul', 'Sydney', 'Boston', 'Osaka'];
  const days = [['Thursday', 'Friday'], ['Wednesday', 'Thursday'], ['Friday', 'Monday'], ['Tuesday', 'Wednesday']];
  const times = ['9:30 A.M.', '11:00 A.M.', '3:30 P.M.', '5:00 P.M.', '8:00 P.M.'];
  const gates = ['B14', 'C22', 'A18', 'D09', 'B27'];

  function fill(str, v) {
    return str
      .replace(/\{company\}/g, v.company)
      .replace(/\{city\}/g, v.city)
      .replace(/\{day1\}/g, v.day1)
      .replace(/\{day2\}/g, v.day2)
      .replace(/\{time\}/g, v.time)
      .replace(/\{num\}/g, v.num)
      .replace(/\{gate\}/g, v.gate);
  }

  const bank = [];
  for (let i = 0; i < 90; i++) {
    const tpl = window.TOEIC_PART4_TEMPLATES[i % window.TOEIC_PART4_TEMPLATES.length];
    const v = {
      company: companies[i % companies.length],
      city: cities[(i * 3) % cities.length],
      day1: days[i % days.length][0],
      day2: days[i % days.length][1],
      time: times[i % times.length],
      num: String(204 + i * 7),
      gate: gates[i % gates.length]
    };
    const script = fill(tpl.script, v);
    const questions = tpl.questions.map((qObj, qIdx) => {
      const opts = qObj.opts.map((o) => fill(o, v));
      const targetPos = (i + qIdx * 3) % 4;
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

    bank.push({
      type: tpl.type,
      gender: tpl.gender,
      transcript: script,
      questions
    });
  }
  window.TOEIC_PART4_BANK = bank;
})();
