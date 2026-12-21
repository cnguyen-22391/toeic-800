// TOEIC Part 5 — 300 Incomplete Sentences (10 per test x 30 tests)
// Format: [sentence, [A, B, C, D], answerIdx, explanation]
window.TOEIC_PART5_CORE = [
  ['All employees must submit their travel reimbursement forms _______ Friday afternoon.', ['by', 'until', 'during', 'among'], 0, '"By + time" indicates a deadline (on or before Friday afternoon).'],
  ['The newly installed software has _______ improved the speed of our invoice processing.', ['signify', 'significant', 'significantly', 'significance'], 2, 'An adverb ("significantly") is required to modify the verb "improved."'],
  ['Ms. Chen was promoted to senior director because of her _______ leadership on the Asia project.', ['exception', 'exceptional', 'exceptionally', 'except'], 1, 'An adjective ("exceptional") is required before the noun "leadership."'],
  ['_______ the severe rainstorm, the outdoor charity concert attracted over 1,200 guests.', ['Although', 'Despite', 'Because', 'Unless'], 1, '"Despite" is a preposition used before a noun phrase ("the severe rainstorm").'],
  ['Please review the attached safety manual carefully before _______ the new machinery.', ['operate', 'operates', 'operating', 'operated'], 2, 'After the preposition "before" (with the same implied subject), use the gerund "operating."'],
  ['The accounting firm is seeking an analyst who is _______ in financial modeling.', ['proficient', 'proficiency', 'proficiently', 'proficiencies'], 0, 'Standard collocation: "be proficient in [skill/field]."'],
  ['Neither the branch manager nor the regional supervisors _______ informed about the policy shift.', ['was', 'were', 'has', 'is'], 1, 'With "Neither A nor B," the verb agrees with the nearer subject ("supervisors" → plural "were").'],
  ['Customers who purchase an annual membership are _______ for a 15% discount on all workshops.', ['eligible', 'responsible', 'affordable', 'compatible'], 0, 'Standard TOEIC collocation: "be eligible for [a discount/benefit]."'],
  ['The board of directors will make a final _______ regarding the factory expansion next Tuesday.', ['decide', 'decisive', 'decision', 'decisively'], 2, 'A noun ("decision") is required after the article "a" and adjective "final."'],
  ['If the shipment _______ before noon, we can still assemble the display booth today.', ['arrives', 'arrived', 'will arrive', 'had arrived'], 0, 'First conditional: use the present simple ("arrives") in the "if" clause.'],
  ['Every department head is required to attend the budget briefing _______ person.', ['at', 'on', 'in', 'by'], 2, 'Fixed prepositional phrase: "in person" (physically present).'],
  ['The marketing team worked _______ to meet the tight product launch deadline.', ['tireless', 'tirelessly', 'tirelessness', 'tired'], 1, 'An adverb ("tirelessly") modifies the verb "worked."'],
  ['Our supplier assured us that all defective components would be replaced at no _______ cost.', ['addition', 'additionally', 'additional', 'add'], 2, 'An adjective ("additional") is required before the noun "cost."'],
  ['Mr. Sato has been managing the Tokyo office _______ more than eight years.', ['since', 'for', 'during', 'while'], 1, 'Use "for" with a duration of time ("more than eight years").'],
  ['To ensure data security, employees should change their network passwords _______.', ['period', 'periodic', 'periodically', 'periodical'], 2, 'An adverb ("periodically") modifies the verb "change."'],
  ['The hotel ballroom is large enough to _______ up to 400 conference attendees.', ['accommodate', 'accumulate', 'accomplish', 'accustom'], 0, '"Accommodate" means to have enough space/capacity to hold guests.'],
  ['_______ you have any questions about your health benefits, please contact Human Resources.', ['Should', 'Would', 'Unless', 'Whether'], 0, 'Inverted first conditional: "Should you have..." = "If you have..."'],
  ['The quarterly report was _______ prepared by the finance committee ahead of schedule.', ['thorough', 'thoroughly', 'thoroughness', 'through'], 1, 'An adverb ("thoroughly") modifies the past participle "prepared."'],
  ['All visitors must wear an identification badge while _______ company premises.', ['on', 'to', 'for', 'with'], 0, 'Standard TOEIC prepositional phrase: "on company premises."'],
  ['The client requested a _______ of the original contract before signing the renewal.', ['revise', 'revised', 'revision', 'revising'], 2, 'A noun ("revision") is needed between "a" and "of."'],
  ['By the time the CEO arrived at the convention hall, the opening panel _______.', ['begins', 'has begun', 'had begun', 'will begin'], 2, 'Past perfect ("had begun") shows an action completed before another past event ("arrived").'],
  ['Employees may choose _______ a standing desk or a traditional workstation.', ['both', 'either', 'neither', 'not only'], 1, 'Correlative conjunction pair: "either A or B."'],
  ['Due to rising fuel prices, the logistics carrier had to _______ a small delivery surcharge.', ['impose', 'impress', 'improve', 'imply'], 0, 'Standard collocation: "impose a surcharge/fee/tax."'],
  ['The training session was postponed _______ the keynote speaker’s flight was canceled.', ['because of', 'because', 'due to', 'despite'], 1, 'A conjunction ("because") is needed before a full clause (subject + verb).'],
  ['Please verify that all items on the packing slip are _______ before signing for delivery.', ['account', 'accounting', 'accounted for', 'accountable'], 2, 'Passive phrasal verb: "be accounted for" (verified as present).'],
  ['The new downtown flagship store is _______ located just two blocks from Central Station.', ['convenient', 'convenience', 'conveniently', 'conveniences'], 2, 'An adverb ("conveniently") modifies the participial adjective "located."'],
  ['Sales of electric bicycles grew _______ last quarter than analysts had predicted.', ['rapid', 'rapidly', 'more rapidly', 'most rapidly'], 2, 'Comparative adverb ("more rapidly") is required before "than."'],
  ['Ms. Park congratulated the engineering team on _______ the prototype ahead of schedule.', ['complete', 'completed', 'completing', 'completion'], 2, 'Pattern: "congratulate someone on + -ing" ("completing").'],
  ['Only authorized personnel have _______ to the confidential payroll archive.', ['access', 'assess', 'excess', 'accent'], 0, 'Fixed expression: "have access to [something]."'],
  ['The architect presented three _______ designs for the renovated office lobby.', ['distinction', 'distinct', 'distinctly', 'distinguish'], 1, 'An adjective ("distinct") is required before the plural noun "designs."'],
  ['Please _______ your receipt if you wish to exchange any merchandise within 30 days.', ['retain', 'remain', 'contain', 'detain'], 0, '"Retain" means to keep possession of (keep your receipt).'],
  ['The workshop is designed _______ for managers who oversee remote teams.', ['specific', 'specify', 'specifically', 'specification'], 2, 'An adverb ("specifically") modifies the verb "designed."'],
  ['Not only did the campaign boost online traffic, _______ it also doubled newsletter sign-ups.', ['and', 'but', 'or', 'so'], 1, 'Correlative conjunction pair: "Not only ... but also ..."'],
  ['All warranty claims must be _______ by the original proof of purchase.', ['accompany', 'accompanying', 'accompanied', 'accompaniment'], 2, 'Passive voice: "must be accompanied by."'],
  ['We are looking for a reliable vendor who can deliver supplies on a _______ basis.', ['consist', 'consistent', 'consistently', 'consistency'], 1, 'Fixed expression: "on a consistent basis" (regularly and reliably).'],
  ['The seminar will be held in the auditorium _______ enough participants register by Friday.', ['provided that', 'in spite of', 'regardless of', 'prior to'], 0, '"Provided that" is a conditional conjunction meaning "if / on condition that."'],
  ['The technician carefully _______ the malfunctioning printer before ordering replacement parts.', ['inspected', 'expected', 'respected', 'suspected'], 0, '"Inspected" (examined closely) fits the context of diagnosing equipment.'],
  ['Employees are encouraged to submit _______ ideas for improving office sustainability.', ['they', 'them', 'their', 'theirs'], 2, 'A possessive determiner ("their") is needed before the noun "ideas."'],
  ['The annual shareholder meeting _______ at the Grand Hotel next Thursday at 10 A.M.', ['holds', 'is holding', 'will be held', 'has held'], 2, 'Future passive voice ("will be held") because a meeting is held by organizers.'],
  ['_______ the recent software update, the mobile banking app loads twice as fast.', ['Following', 'Followed', 'Follow', 'Follows'], 0, '"Following" acts as a preposition meaning "after" before a noun phrase.'],
  ['Our legal counsel reviewed the lease agreement to protect the company’s _______.', ['interests', 'interested', 'interesting', 'interestingly'], 0, 'A noun ("interests") is required after the possessive "company’s."'],
  ['The courier promised to deliver the urgent legal package _______ 4 P.M. today.', ['no later than', 'as long as', 'rather than', 'in addition to'], 0, '"No later than" specifies a strict deadline time.'],
  ['Although the initial investment was high, the solar panels proved to be highly _______.', ['profit', 'profitable', 'profitably', 'profitability'], 1, 'An adjective ("profitable") follows the linking verb phrase "proved to be highly."'],
  ['Staff members who wish to participate in the charity run should sign up _______ the front desk.', ['at', 'into', 'under', 'over'], 0, 'Use "at" for a specific point or counter ("at the front desk").'],
  ['The HR director _______ that all interns complete their orientation modules this week.', ['recommended', 'told', 'informed', 'explained'], 0, 'Subjunctive structure: "recommend that + subject + base verb (complete)."'],
  ['Due to an unexpected power _______, the factory temporarily halted assembly operations.', ['outage', 'output', 'outline', 'outlook'], 0, 'Compound noun: "power outage" (loss of electrical power).'],
  ['Each regional manager is expected to present a _______ summary of Q2 sales figures.', ['brief', 'briefly', 'briefing', 'brevity'], 0, 'An adjective ("brief") is needed before the noun "summary."'],
  ['The new subway line has made commuting to the business district much more _______.', ['efficient', 'efficiency', 'efficiently', 'efficiencies'], 0, 'Structure: "make + object + adjective" ("more efficient").'],
  ['We regret to inform you that the model you ordered is temporarily out of _______.', ['stock', 'store', 'shelf', 'supply'], 0, 'Fixed retail expression: "out of stock" (temporarily unavailable).'],
  ['The merger is still _______ to approval from international trade regulators.', ['subject', 'similar', 'superior', 'suitable'], 0, 'Fixed legal/business phrase: "be subject to approval."'],
  ['Please notify the catering company immediately if there is any change in the _______ headcount.', ['expect', 'expected', 'expectation', 'expecting'], 1, 'Past participle as adjective: "expected headcount" (anticipated number of guests).'],
  ['The company’s reputation for quality has been built over _______ three decades.', ['near', 'nearly', 'nearing', 'nearness'], 1, 'The adverb "nearly" (= almost) modifies the quantity "three decades."'],
  ['Mr. Nguyen, _______ joined our design team last year, just won a national packaging award.', ['who', 'whom', 'whose', 'which'], 0, 'Use the subject relative pronoun "who" for people in a non-defining clause.'],
  ['To avoid late penalties, please ensure that your tax return is filed _______ April 15.', ['prior to', 'in front of', 'next to', 'instead of'], 0, '"Prior to" is a formal prepositional phrase meaning "before."'],
  ['The laboratory conducts _______ quality tests on every batch of skincare products.', ['rigor', 'rigorous', 'rigorously', 'rigorousness'], 1, 'An adjective ("rigorous") modifies the noun phrase "quality tests."'],
  ['Had we ordered the display banners earlier, we _______ paid for overnight express shipping.', ['would not have', 'will not have', 'did not have', 'do not have'], 0, 'Inverted third conditional: "Had + S + V3, S + would not have + V3."'],
  ['The consultant provided several practical _______ for reducing warehouse overhead.', ['suggest', 'suggestive', 'suggestions', 'suggesting'], 2, 'A plural noun ("suggestions") follows "several practical."'],
  ['Refreshments will be available in the main atrium _______ the keynote address concludes.', ['as soon as', 'in case of', 'even though', 'as well as'], 0, '"As soon as" is a time conjunction introducing a clause.'],
  ['The new electric delivery vans are significantly quieter than our _______ fleet.', ['previous', 'previously', 'prevail', 'prevent'], 0, 'An adjective ("previous") modifies the noun "fleet."'],
  ['All expense claims over $250 must receive written _______ from a department vice president.', ['authorize', 'authorized', 'authorization', 'authoritative'], 2, 'A noun ("authorization") is needed after the adjective "written."'],
  ['The bookstore is offering a complimentary tote bag to anyone _______ spends over $50.', ['who', 'which', 'what', 'where'], 0, 'Use the relative pronoun "who" to refer to people ("anyone").'],
  ['Sales representatives should familiarize _______ with the updated warranty terms.', ['they', 'them', 'their', 'themselves'], 3, 'Reflexive pattern: "familiarize oneself with" → "themselves."'],
  ['Because the auditorium was _______ full, latecomers were directed to an overflow room.', ['complete', 'completed', 'completely', 'completion'], 2, 'An adverb ("completely") modifies the adjective "full."'],
  ['The city council approved funds to _______ the historic train terminal next spring.', ['renovate', 'renovation', 'renovated', 'renovating'], 0, 'Use the base verb ("renovate") after "to" to express purpose.'],
  ['_______ being our newest branch, the Da Nang office achieved the highest customer rating.', ['Despite', 'Although', 'However', 'Whereas'], 0, 'The preposition "Despite" is followed by a gerund ("being").'],
  ['The IT help desk resolves most routine network tickets _______ two business hours.', ['within', 'between', 'among', 'across'], 0, '"Within + time period" means inside or before the end of that timeframe.'],
  ['A detailed breakdown of project expenses is _______ in the appendix of the report.', ['include', 'includes', 'included', 'including'], 2, 'Passive voice: "is included in."'],
  ['Customers have responded _______ to the redesigned mobile checkout experience.', ['enthusiasm', 'enthusiastic', 'enthusiastically', 'enthusiast'], 2, 'An adverb ("enthusiastically") modifies the verb "responded."'],
  ['The flight attendant reminded passengers to keep their seatbelts _______ during turbulence.', ['fasten', 'fastened', 'fastening', 'fastener'], 1, 'Structure: "keep + object + past participle" ("keep their seatbelts fastened").'],
  ['Our firm intends to _______ twenty bilingual support specialists before Q4.', ['recruit', 'recruitment', 'recruiter', 'recruiting'], 0, '"Intend to" is followed by a base verb ("recruit").'],
  ['The revised employee handbook clarifies procedures for requesting _______ leave.', ['parent', 'parental', 'parentally', 'parenting'], 1, 'Standard HR collocation: "parental leave."'],
  ['Please direct all media _______ to our public relations office in Suite 800.', ['inquire', 'inquiries', 'inquiring', 'inquired'], 1, 'A plural noun ("inquiries") is required after "all media."'],
  ['The warehouse manager ordered extra pallets _______ a surge in holiday shipments.', ['in anticipation of', 'in contrast to', 'in place of', 'in spite of'], 0, '"In anticipation of" means expecting and preparing for something.'],
  ['Only applicants who meet all _______ qualifications will be invited for an interview.', ['require', 'requires', 'required', 'requiring'], 2, 'Past participle as adjective: "required qualifications."'],
  ['The new fiber-optic cable will allow employees to upload large video files _______.', ['effortless', 'effortlessly', 'effort', 'efforts'], 1, 'An adverb ("effortlessly") modifies the verb "upload."'],
  ['_______ of the two proposed catering menus includes gluten-free options.', ['Each', 'Every', 'All', 'Both'], 0, '"Each of the two..." takes the singular verb "includes" ("Both" requires plural).'],
  ['The airline offered meal vouchers to passengers _______ flights were delayed overnight.', ['who', 'whom', 'whose', 'which'], 2, 'Possessive relative pronoun "whose + noun (flights)" refers to the passengers’ flights.'],
  ['Management is committed to maintaining a safe and _______ work environment.', ['collaborate', 'collaboration', 'collaborative', 'collaboratively'], 2, 'Parallel adjectives: "safe and collaborative."'],
  ['The invoice total was incorrect because the 10% loyalty discount had been _______.', ['omitted', 'admitted', 'committed', 'submitted'], 0, '"Omitted" (left out) fits the context of a missing discount.'],
  ['Before launching the app globally, developers conducted _______ beta testing in three markets.', ['extend', 'extensive', 'extensively', 'extension'], 1, 'An adjective ("extensive") modifies the noun phrase "beta testing."'],
  ['The quarterly newsletter is distributed _______ to all subscribers via email.', ['electronic', 'electronics', 'electronically', 'electric'], 2, 'An adverb ("electronically") modifies the verb "distributed."'],
  ['_______ the project manager returns from Seoul, Ms. Davis will oversee daily operations.', ['Until', 'During', 'Since', 'By'], 0, 'Conjunction "Until" connects to a present-simple clause referring to future time.'],
  ['Our logistics partners operate distribution hubs _______ Southeast Asia.', ['throughout', 'between', 'among', 'within'], 0, '"Throughout" means across every part of a geographical region.'],
  ['The company’s latest wearable device is both lightweight and remarkably _______.', ['durability', 'durable', 'durably', 'endure'], 1, 'Parallel adjectives: "both lightweight and remarkably durable."'],
  ['Please check the attached itinerary to confirm that all departure times are _______.', ['accuracy', 'accurate', 'accurately', 'accuracies'], 1, 'An adjective ("accurate") is needed after the linking verb "are."'],
  ['Mr. Morales stepped down as chair after ten years of _______ service to the board.', ['dedicate', 'dedicated', 'dedication', 'dedicating'], 1, 'An adjective ("dedicated") modifies the noun "service."'],
  ['The pharmacy chain plans to open twelve new outlets _______ the coming fiscal year.', ['over', 'along', 'into', 'onto'], 0, '"Over the coming fiscal year" means during the course of that year.'],
  ['Any damaged merchandise must be reported to customer support within 48 hours of _______.', ['deliver', 'delivered', 'delivery', 'delivering'], 2, 'A noun ("delivery") is required after the preposition "of."'],
  ['The keynote speaker spoke so _______ that the entire auditorium remained captivated.', ['persuade', 'persuasion', 'persuasive', 'persuasively'], 3, 'Structure: "so + adverb + that" modifying the verb "spoke" → "persuasively."'],
  ['We appreciate your patience while the lobby elevators are undergoing _______ maintenance.', ['routine', 'routinely', 'routines', 'route'], 0, 'Standard collocation: "routine maintenance."'],
  ['The finance team is currently _______ the annual tax documents for external auditors.', ['compile', 'compiles', 'compiling', 'compilation'], 2, 'Present continuous ("is currently + -ing") → "compiling."'],
  ['Employees are advised to back up essential project files _______ a weekly basis.', ['in', 'on', 'at', 'by'], 1, 'Fixed prepositional phrase: "on a weekly basis."'],
  ['The newly hired chef introduced a menu that blends local ingredients _______ modern techniques.', ['with', 'from', 'to', 'about'], 0, 'Verb-preposition collocation: "blend A with B."'],
  ['Sales of the compact espresso machine far _______ initial projections.', ['exceeded', 'succeeded', 'proceeded', 'conceded'], 0, 'Standard business collocation: "exceed projections/expectations."'],
  ['All conference speakers will receive complimentary _______ at the Harborview Hotel.', ['accommodate', 'accommodating', 'accommodations', 'accommodated'], 2, 'A noun ("accommodations") is needed after the adjective "complimentary."'],
  ['The courier service guarantees next-day delivery _______ packages are dropped off before 4 P.M.', ['as long as', 'regardless of', 'even if', 'due to'], 0, '"As long as" introduces a necessary condition.'],
  ['Because of the sudden _______ in raw cotton prices, garment manufacturers adjusted their quotes.', ['fluctuate', 'fluctuating', 'fluctuation', 'fluctuated'], 2, 'A noun ("fluctuation") follows "the sudden."'],
  ['The marketing agency was praised for its _______ approach to digital storytelling.', ['innovate', 'innovation', 'innovative', 'innovatively'], 2, 'An adjective ("innovative") modifies the noun "approach."'],
  ['Passengers traveling internationally should arrive at the terminal at least three hours _______ departure.', ['prior to', 'because of', 'instead of', 'according to'], 0, '"Prior to departure" means before departure.'],
  ['Ms. Rivera has been appointed to _______ the company’s newly formed sustainability committee.', ['oversee', 'overseen', 'overseeing', 'overseer'], 0, 'Pattern: "be appointed to + base verb" ("oversee").']
];

(function () {
  const core = window.TOEIC_PART5_CORE;
  const swaps1 = [
    ['Friday', 'Thursday'], ['Ms. Chen', 'Mr. Park'], ['Asia', 'European'], ['1,200', '2,500'],
    ['15%', '20%'], ['Tuesday', 'Wednesday'], ['Tokyo', 'Seoul'], ['400', '600'],
    ['4 P.M.', '5 P.M.'], ['April 15', 'March 31'], ['Da Nang', 'Hanoi'], ['three decades', 'two decades'],
    ['$250', '$500'], ['$50', '$75'], ['twelve', 'fifteen'], ['48 hours', '72 hours'],
    ['Seoul', 'Singapore'], ['Harborview Hotel', 'Grand Plaza Hotel'], ['Q2', 'Q3'], ['Ms. Rivera', 'Mr. Lin']
  ];
  const swaps2 = [
    ['Friday', 'Monday'], ['Ms. Chen', 'Ms. Gomez'], ['Asia', 'Pacific'], ['1,200', '900'],
    ['15%', '10%'], ['Tuesday', 'Thursday'], ['Tokyo', 'Osaka'], ['400', '350'],
    ['4 P.M.', '3 P.M.'], ['April 15', 'May 1'], ['Da Nang', 'Ho Chi Minh City'], ['three decades', 'fifteen years'],
    ['$250', '$300'], ['$50', '$100'], ['twelve', 'eight'], ['48 hours', '24 hours'],
    ['Seoul', 'Tokyo'], ['Harborview Hotel', 'Summit Inn'], ['Q2', 'Q4'], ['Ms. Rivera', 'Ms. Tanaka']
  ];

  function applySwaps(text, pairs) {
    let out = text;
    pairs.forEach(([a, b]) => { out = out.replace(a, b); });
    return out;
  }

  const all300 = [];
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < 100; i++) {
      const [sent, opts, ans, exp] = core[i];
      const modSent = pass === 0 ? sent : pass === 1 ? applySwaps(sent, swaps1) : applySwaps(sent, swaps2);
      const idx = all300.length;
      const targetPos = (idx * 3 + pass) % 4;
      const shuffled = opts.slice();
      const correctText = shuffled[ans];
      shuffled.splice(ans, 1);
      shuffled.splice(targetPos, 0, correctText);
      all300.push({
        question: modSent,
        options: shuffled,
        answer: targetPos,
        explanation: exp
      });
    }
  }
  window.TOEIC_PART5_BANK = all300;
})();
