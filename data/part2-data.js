// TOEIC Part 2 — 210 Question-Response items (7 per test x 30 tests)
// Format: [question, [A, B, C], answerIdx, explanation]
window.TOEIC_PART2_RAW = [
  ['Where is the quarterly budget meeting being held?', ['In Conference Room B on the third floor.', 'At two o’clock this afternoon.', 'Ms. Tanaka prepared the slides.'], 0, '"Where" asks for a location → "In Conference Room B on the third floor."'],
  ['Who is responsible for updating the client database?', ['By the end of the week.', 'Kevin from the IT department.', 'Yes, it was updated yesterday.'], 1, '"Who" asks for a person → "Kevin from the IT department."'],
  ['When does the express train to Osaka depart?', ['From Platform 4.', 'In about fifteen minutes.', 'A round-trip ticket, please.'], 1, '"When" asks for a time → "In about fifteen minutes."'],
  ['Why was the product launch postponed?', ['Because the packaging supplier had a delay.', 'It will be held at the Grand Hotel.', 'About two hundred guests.'], 0, '"Why" asks for a reason → "Because the packaging supplier had a delay."'],
  ['How often do we back up the accounting server?', ['Every night at midnight.', 'It costs fifty dollars a month.', 'In the basement storage room.'], 0, '"How often" asks for frequency → "Every night at midnight."'],
  ['Did you receive the revised contract I emailed?', ['Yes, I am reviewing it right now.', 'No, I prefer the blue folder.', 'To the downtown branch.'], 0, 'Yes/No question in past tense → direct confirmation: "Yes, I am reviewing it right now."'],
  ['Would you like to meet on Tuesday or Thursday?', ['Thursday morning works better for me.', 'Yes, I met her last month.', 'For about forty minutes.'], 0, 'Choice question (A or B) → selects one option: "Thursday morning works better for me."'],
  ['Could you help me carry these brochures upstairs?', ['Sure, let me grab that box.', 'They were printed in color.', 'The elevator is on your left.'], 0, 'Polite request ("Could you...") → agrees to help: "Sure, let me grab that box."'],
  ['Isn’t the new branch manager starting today?', ['Actually, she starts next Monday.', 'The branch is near the station.', 'Yes, I managed to finish it.'], 0, 'Negative question ("Isn’t...") → clarifies the schedule: "Actually, she starts next Monday."'],
  ['How long will the software maintenance take?', ['Around two hours at most.', 'It is three meters long.', 'Yes, we maintain it regularly.'], 0, '"How long" asks for duration → "Around two hours at most."'],
  ['Where can I submit my travel expense receipts?', ['Give them to Linda in Accounting.', 'The trip was very productive.', 'Next Friday morning.'], 0, '"Where" answered indirectly by naming the person/department to receive them.'],
  ['Have you booked the hotel rooms for our visitors?', ['I asked my assistant to handle it.', 'Yes, the book is on my desk.', 'At the airport shuttle stop.'], 0, 'Indirect TOEIC answer: instead of Yes/No, the speaker explains who is handling it.'],
  ['Why didn’t Mark attend the morning briefing?', ['He had an urgent client call.', 'Because the coffee is ready.', 'In the main auditorium.'], 0, '"Why" asks for a reason → "He had an urgent client call."'],
  ['What time should we leave for the airport?', ['No later than 6:30 A.M.', 'Terminal 2, Gate 18.', 'By taxi or subway.'], 0, '"What time" asks for a specific time → "No later than 6:30 A.M."'],
  ['Whose laptop is sitting on the reception desk?', ['I think it belongs to Sarah.', 'It is a brand-new model.', 'No, I already turned it off.'], 0, '"Whose" asks about ownership → "I think it belongs to Sarah."'],
  ['Should I order more toner cartridges for the copier?', ['We still have four boxes in the closet.', 'Put the copies on my desk.', 'Yes, it was ordered last Tuesday.'], 0, 'Indirect decline to an offer: having four boxes means no order is needed yet.'],
  ['How did the focus group respond to our new logo?', ['Their feedback was overwhelmingly positive.', 'They arrived by train.', 'On the second page of the catalog.'], 0, '"How did ... respond" asks for an evaluation → "Their feedback was overwhelmingly positive."'],
  ['The air conditioner in Room 402 is making a loud noise.', ['I will call building maintenance right away.', 'Turn the volume up a little.', 'Yes, the room is very spacious.'], 0, 'Statement of a problem → practical response offering to call maintenance.'],
  ['You’ve already sent the press release, haven’t you?', ['Not yet—I’m waiting for final approval.', 'No, I don’t read that newspaper.', 'It was released last year.'], 0, 'Tag question ("haven’t you?") → clarifies status: "Not yet—I’m waiting for final approval."'],
  ['What kind of refreshments should we order for the seminar?', ['Coffee, pastries, and fresh fruit.', 'About sixty people registered.', 'In the lobby at 9 A.M.'], 0, '"What kind of" asks for specific items → "Coffee, pastries, and fresh fruit."'],
  ['How many interns are joining the marketing team this summer?', ['We hired six university students.', 'For twelve weeks.', 'They work on the fourth floor.'], 0, '"How many" asks for a quantity → "We hired six university students."'],
  ['Where did you buy that ergonomic office chair?', ['From an online furniture retailer.', 'It was quite affordable.', 'Yes, it is very comfortable.'], 0, '"Where" asks for the place/source of purchase → "From an online furniture retailer."'],
  ['Do you know if the shipment has cleared customs yet?', ['Let me check the tracking portal.', 'No, it is a custom-made design.', 'By air freight.'], 0, 'Indirect question ("Do you know if...") → natural response offering to check.'],
  ['Why are the elevators out of service?', ['Technicians are inspecting the cables.', 'Take the elevator to the tenth floor.', 'Yes, the service here is great.'], 0, '"Why" asks for the cause → "Technicians are inspecting the cables."'],
  ['Would you rather take the morning flight or the evening one?', ['Either works for my schedule.', 'Yes, I flew to Tokyo twice.', 'About three hours nonstop.'], 0, 'Choice question answered neutrally with "Either works for my schedule."'],
  ['Who will be leading the orientation session?', ['The HR director is scheduled to do it.', 'It lasts ninety minutes.', 'In Training Room C.'], 0, '"Who" asks for a person → "The HR director is scheduled to do it."'],
  ['When is the deadline for the annual performance reviews?', ['Managers must submit them by Friday.', 'She received an excellent review.', 'Every twelve months.'], 0, '"When" asks for a deadline → "Managers must submit them by Friday."'],
  ['Can I reschedule my dentist appointment for next week?', ['Let me check what openings we have on Wednesday.', 'Yes, the clinic is on Oak Street.', 'It took about thirty minutes.'], 0, 'Rescheduling request → receptionist offers to check available Wednesday slots.'],
  ['I forgot to bring the printed handouts for the workshop.', ['No problem, I can share the digital PDF.', 'The workshop starts at ten.', 'Yes, I handed it in yesterday.'], 0, 'Statement of an issue → helpful alternative: sharing the digital PDF.'],
  ['How much does the annual cloud subscription cost?', ['It’s $240 per user.', 'We have fifty subscribers.', 'It expires in December.'], 0, '"How much" asks for a price → "It’s $240 per user."'],
  ['Which vendor offered the lowest quote for catering?', ['GreenLeaf Catering beat everyone by 15%.', 'Lunch will be served at noon.', 'Yes, I quoted that report.'], 0, '"Which vendor" asks for a specific company → "GreenLeaf Catering beat everyone by 15%."'],
  ['Has the CEO approved the renovation budget?', ['She signed off on it this morning.', 'The lobby looks much brighter now.', 'For the third floor only.'], 0, 'Indirect Yes answer: "signed off on it" means she approved it.'],
  ['Why don’t we carpool to the trade show tomorrow?', ['That’s a great idea—I can drive.', 'The show starts at nine.', 'Because the parking lot is full.'], 0, 'Suggestion ("Why don’t we...") → enthusiastic agreement: "That’s a great idea—I can drive."'],
  ['Where should I store these extra display banners?', ['In the supply closet behind reception.', 'They measure two meters tall.', 'For next month’s expo.'], 0, '"Where" asks for a storage location → "In the supply closet behind reception."'],
  ['What did the inspector say about the fire exits?', ['Everything passed with zero issues.', 'He arrived at eight thirty.', 'Near the north stairwell.'], 0, '"What did ... say" asks for feedback/results → "Everything passed with zero issues."'],
  ['Are you planning to attend the networking dinner tonight?', ['I have to catch an early flight, unfortunately.', 'The restaurant serves Italian food.', 'Yes, I planned the seating chart.'], 0, 'Polite indirect refusal giving a reason: catching an early flight.'],
  ['Who authorized the overtime hours for the warehouse crew?', ['The operations supervisor approved them.', 'Overtime pays time and a half.', 'Until nine o’clock tonight.'], 0, '"Who" asks for the authorizing person → "The operations supervisor approved them."'],
  ['How far is the convention center from our hotel?', ['About a ten-minute walk.', 'It holds five thousand people.', 'On Tuesday and Wednesday.'], 0, '"How far" asks for distance → "About a ten-minute walk."'],
  ['Don’t we need to renew our software license soon?', ['It actually renews automatically each year.', 'No, I don’t have a driver’s license.', 'The software is very user-friendly.'], 0, 'Clarifies that manual renewal is unnecessary because it auto-renews.'],
  ['What caused the drop in website traffic last Tuesday?', ['Our server went offline for two hours.', 'Traffic on the highway was heavy.', 'About five thousand visitors.'], 0, '"What caused" asks for a cause → "Our server went offline for two hours."'],
  ['Could you forward me the updated floor plan?', ['I just sent it to your inbox.', 'On the seventh floor.', 'Yes, we plan to expand.'], 0, 'Polite request → confirms it was already sent to their inbox.'],
  ['When will the new ergonomic keyboards arrive?', ['The tracking page says tomorrow afternoon.', 'They are wireless and rechargeable.', 'From our Tokyo supplier.'], 0, '"When" asks for arrival time → "The tracking page says tomorrow afternoon."'],
  ['Is there a pharmacy within walking distance of the office?', ['Yes, right across from the subway entrance.', 'The prescription will be ready at four.', 'No, I already took my medicine.'], 0, '"Is there..." confirmed with exact location: "right across from the subway entrance."'],
  ['Why is the conference call starting fifteen minutes late?', ['Our London colleagues had a connection issue.', 'Use the link in the calendar invite.', 'It usually lasts one hour.'], 0, '"Why" asks for the reason for the delay → connection issue in London.'],
  ['Which color scheme did the client pick for the brochure?', ['They went with navy blue and gold.', 'We printed five hundred copies.', 'The designer finished it yesterday.'], 0, '"Which color scheme" → "They went with navy blue and gold."'],
  ['We’re running low on copy paper in the mailroom.', ['I’ll place a rush order right now.', 'The copies are double-sided.', 'Yes, the room is quite small.'], 0, 'Statement of low supplies → immediate action: placing a rush order.'],
  ['How do I connect my laptop to the projector?', ['Use the HDMI cable on the podium.', 'The presentation has twenty slides.', 'In Room 305.'], 0, '"How do I..." asks for instructions → "Use the HDMI cable on the podium."'],
  ['Did anyone call while I was at lunch?', ['Yes, Mr. Choi left a message for you.', 'I had a sandwich at the deli.', 'No, I’ll call them back tomorrow.'], 0, 'Yes/No question → direct confirmation: "Yes, Mr. Choi left a message for you."'],
  ['Should we hire a freelance photographer or do it in-house?', ['Hiring a professional will look much sharper.', 'The photos are in the shared drive.', 'Next Wednesday afternoon.'], 0, 'Choice question → selects hiring a professional with a clear reason.'],
  ['Where was this quarterly sales chart sourced from?', ['From the regional analytics dashboard.', 'Sales rose by twelve percent.', 'Last quarter ended in March.'], 0, '"Where ... sourced from" asks for the data source → "From the regional analytics dashboard."'],
  ['Have they announced the winner of the innovation award?', ['They’re revealing it at tonight’s banquet.', 'Yes, it was an innovative design.', 'Three teams submitted proposals.'], 0, 'Indirect No answer: the winner will be revealed at tonight’s banquet.'],
  ['How soon can you review the draft proposal?', ['I can look it over right after lunch.', 'It’s about twelve pages long.', 'To the marketing director.'], 0, '"How soon" asks for the earliest time → "I can look it over right after lunch."'],
  ['Isn’t the parking garage free for building tenants?', ['Only if you register your license plate.', 'The garage has five levels.', 'Yes, I parked near the exit.'], 0, 'Clarifies the exact condition for free parking: registering the license plate.'],
  ['What’s the Wi-Fi password for the guest network?', ['It’s printed on the back of your visitor badge.', 'The signal is very strong here.', 'No, I’m using mobile data.'], 0, 'Indirectly answers "What’s the password" by telling where to find it.'],
  ['Who should I contact to fix a broken desk lamp?', ['Send a quick ticket to Facilities.', 'Put the lamp near the window.', 'It broke yesterday morning.'], 0, '"Who should I contact" → names the responsible department (Facilities).'],
  ['Why did the shipping fee increase this month?', ['Fuel surcharges went up across the industry.', 'The package weighs four kilograms.', 'It arrived two days early.'], 0, '"Why" asks for the reason → higher industry-wide fuel surcharges.'],
  ['Would you mind closing the blinds? There’s a glare on my screen.', ['Not at all, I’ll pull them down.', 'Yes, the screen is twenty-seven inches.', 'I don’t mind working late.'], 0, '"Would you mind..." answered politely with "Not at all" (meaning "I’m happy to do it").'],
  ['When does the early-bird registration discount end?', ['At midnight on April 30.', 'It saves you fifty dollars.', 'On the conference website.'], 0, '"When" asks for a cutoff time → "At midnight on April 30."'],
  ['The printer on the second floor keeps jamming.', ['Try using the one in the design wing instead.', 'I printed thirty copies.', 'Yes, it’s a color laser printer.'], 0, 'Statement of an equipment problem → suggests an alternative printer.'],
  ['How many copies of the agenda will we need?', ['Twenty should be more than enough.', 'The agenda covers four topics.', 'By nine o’clock sharp.'], 0, '"How many" asks for a number → "Twenty should be more than enough."'],
  ['Do you prefer working remotely or from the office?', ['A hybrid schedule gives me the best of both.', 'Yes, the office is downtown.', 'I start work at eight thirty.'], 0, 'Choice question answered by preferring a blend of both (hybrid).'],
  ['Where is the closest ATM to the convention hall?', ['There’s one right next to the main lobby café.', 'You can pay by credit card.', 'It opens at eight A.M.'], 0, '"Where" asks for a location → "right next to the main lobby café."'],
  ['Has everyone signed the confidentiality agreement?', ['All except two contractors who start Monday.', 'Yes, it’s a two-page document.', 'Sign at the bottom line.'], 0, 'Specific status update answering the Yes/No question accurately.'],
  ['What are the main agenda items for Friday’s board meeting?', ['Q3 revenue and the Singapore expansion.', 'It’s scheduled for two hours.', 'In the executive boardroom.'], 0, '"What are..." asks for topics → "Q3 revenue and the Singapore expansion."'],
  ['Could we move our one-on-one meeting to 3 P.M.?', ['Three works great—I’ll update the invite.', 'No, I haven’t met him yet.', 'In my office.'], 0, 'Rescheduling request → accepts and agrees to update the calendar invite.'],
  ['Why are there so many boxes in the hallway?', ['The accounting department is relocating to the fifth floor.', 'Each box weighs ten pounds.', 'Put them on the cart.'], 0, '"Why" asks for a reason → Accounting is moving to the fifth floor.'],
  ['Who designed the packaging for our organic tea line?', ['A boutique agency in Seattle.', 'It uses recyclable cardboard.', 'Last autumn.'], 0, '"Who" asks for the designer/company → "A boutique agency in Seattle."'],
  ['How long have you been working with this supplier?', ['For nearly six years now.', 'They deliver every Tuesday.', 'Because their prices are fair.'], 0, '"How long" asks for duration → "For nearly six years now."'],
  ['Are the microphones tested and ready for the keynote?', ['Yes, the AV crew just finished a sound check.', 'The keynote speaker is from Toronto.', 'At ten o’clock sharp.'], 0, 'Yes/No question → confirms the AV crew completed the sound check.'],
  ['I can’t seem to log into the payroll portal.', ['Try clearing your browser cache or resetting your password.', 'Payday is next Friday.', 'Yes, the portal is very helpful.'], 0, 'Statement of a login issue → practical troubleshooting advice.']
];

(function () {
  const base = window.TOEIC_PART2_RAW;
  const variants = [
    (q) => q,
    (q) => [
      q[0]
        .replace('quarterly', 'annual')
        .replace('Tuesday', 'Wednesday')
        .replace('Thursday', 'Friday')
        .replace('Osaka', 'Busan')
        .replace('Sarah', 'Daniel')
        .replace('Mark', 'Rachel')
        .replace('Linda', 'Hannah')
        .replace('Room 402', 'Room 510')
        .replace('second floor', 'fourth floor')
        .replace('Tokyo', 'Seoul')
        .replace('London', 'Berlin')
        .replace('Seattle', 'Chicago')
        .replace('Singapore', 'Bangkok'),
      q[1].map((opt) =>
        opt
          .replace('Conference Room B', 'Conference Room D')
          .replace('Kevin', 'Marcus')
          .replace('Platform 4', 'Platform 7')
          .replace('Thursday', 'Friday')
          .replace('Linda', 'Hannah')
          .replace('Sarah', 'Daniel')
          .replace('GreenLeaf Catering', 'FreshBite Catering')
          .replace('Tokyo', 'Seoul')
          .replace('London', 'Berlin')
          .replace('Seattle', 'Chicago')
          .replace('Singapore', 'Bangkok')
      ),
      q[2],
      q[3]
    ],
    (q) => [
      q[0]
        .replace('quarterly', 'monthly')
        .replace('Tuesday', 'Monday')
        .replace('Thursday', 'Wednesday')
        .replace('Osaka', 'Kyoto')
        .replace('Sarah', 'Emily')
        .replace('Mark', 'David')
        .replace('Linda', 'Grace')
        .replace('Room 402', 'Room 208')
        .replace('second floor', 'sixth floor')
        .replace('Tokyo', 'Taipei')
        .replace('London', 'Paris')
        .replace('Seattle', 'Boston')
        .replace('Singapore', 'Manila'),
      q[1].map((opt) =>
        opt
          .replace('Conference Room B', 'Boardroom A')
          .replace('Kevin', 'Jason')
          .replace('Platform 4', 'Platform 2')
          .replace('Thursday', 'Wednesday')
          .replace('Linda', 'Grace')
          .replace('Sarah', 'Emily')
          .replace('GreenLeaf Catering', 'Harbor Catering')
          .replace('Tokyo', 'Taipei')
          .replace('London', 'Paris')
          .replace('Seattle', 'Boston')
          .replace('Singapore', 'Manila')
      ),
      q[2],
      q[3]
    ]
  ];

  const all210 = [];
  for (let v = 0; v < 3; v++) {
    for (let i = 0; i < 70; i++) {
      const raw = variants[v](base[i]);
      const idx = all210.length;
      const targetPos = (idx * 2 + v) % 3;
      const opts = raw[1].slice();
      const correctText = opts[raw[2]];
      opts.splice(raw[2], 1);
      opts.splice(targetPos, 0, correctText);
      all210.push({
        question: raw[0],
        options: opts,
        answer: targetPos,
        explanation: raw[3]
      });
    }
  }
  window.TOEIC_PART2_BANK = all210;
})();
