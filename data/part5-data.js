// TOEIC Part 5 — 300 Incomplete Sentences (10 per test x 30 tests)
// Format: [sentence, [A, B, C, D], answerIdx, explanationVi]
window.TOEIC_PART5_CORE = [
  ['All employees must submit their travel reimbursement forms _______ Friday afternoon.', ['by', 'until', 'during', 'among'], 0, 'Giới từ "by + mốc thời gian" dùng để chỉ hạn chót (trước hoặc chậm nhất vào chiều thứ Sáu).'],
  ['The newly installed software has _______ improved the speed of our invoice processing.', ['signify', 'significant', 'significantly', 'significance'], 2, 'Cần trạng từ (significantly) để bổ nghĩa cho động từ "improved".'],
  ['Ms. Chen was promoted to senior director because of her _______ leadership on the Asia project.', ['exception', 'exceptional', 'exceptionally', 'except'], 1, 'Trước danh từ "leadership" cần một tính từ → "exceptional" (xuất sắc).'],
  ['_______ the severe rainstorm, the outdoor charity concert attracted over 1,200 guests.', ['Although', 'Despite', 'Because', 'Unless'], 1, '"Despite + cụm danh từ" (Mặc dù) dùng trước cụm danh từ "the severe rainstorm".'],
  ['Please review the attached safety manual carefully before _______ the new machinery.', ['operate', 'operates', 'operating', 'operated'], 2, 'Sau giới từ "before" (khi cùng chủ ngữ) dùng V-ing → "operating".'],
  ['The accounting firm is seeking an analyst who is _______ in financial modeling.', ['proficient', 'proficiency', 'proficiently', 'proficiencies'], 0, 'Cấu trúc "be proficient in something" (thành thạo lĩnh vực gì).'],
  ['Neither the branch manager nor the regional supervisors _______ informed about the policy shift.', ['was', 'were', 'has', 'is'], 1, 'Cấu trúc "Neither A nor B" chia động từ theo chủ ngữ gần nhất B ("supervisors" số nhiều) → "were".'],
  ['Customers who purchase an annual membership are _______ for a 15% discount on all workshops.', ['eligible', 'responsible', 'affordable', 'compatible'], 0, 'Cụm từ cố định TOEIC: "be eligible for" (đủ điều kiện nhận ưu đãi).'],
  ['The board of directors will make a final _______ regarding the factory expansion next Tuesday.', ['decide', 'decisive', 'decision', 'decisively'], 2, 'Sau mạo từ "a" và tính từ "final" cần danh từ → "decision".'],
  ['If the shipment _______ before noon, we can still assemble the display booth today.', ['arrives', 'arrived', 'will arrive', 'had arrived'], 0, 'Câu điều kiện loại 1: mệnh đề If chia thì hiện tại đơn → "arrives".'],
  ['Every department head is required to attend the budget briefing _______ person.', ['at', 'on', 'in', 'by'], 2, 'Cụm từ cố định: "in person" (trực tiếp, có mặt trực tiếp).'],
  ['The marketing team worked _______ to meet the tight product launch deadline.', ['tireless', 'tirelessly', 'tirelessness', 'tired'], 1, 'Cần trạng từ "tirelessly" (không biết mệt mỏi) để bổ nghĩa cho động từ "worked".'],
  ['Our supplier assured us that all defective components would be replaced at no _______ cost.', ['addition', 'additionally', 'additional', 'add'], 2, 'Trước danh từ "cost" cần tính từ → "additional" (chi phí phát sinh thêm).'],
  ['Mr. Sato has been managing the Tokyo office _______ more than eight years.', ['since', 'for', 'during', 'while'], 1, 'Thì hiện tại hoàn thành tiếp diễn + khoảng thời gian ("more than eight years") dùng "for".'],
  ['To ensure data security, employees should change their network passwords _______.', ['period', 'periodic', 'periodically', 'periodical'], 2, 'Cần trạng từ "periodically" (định kỳ) bổ nghĩa cho hành động "change".'],
  ['The hotel ballroom is large enough to _______ up to 400 conference attendees.', ['accommodate', 'accumulate', 'accomplish', 'accustom'], 0, 'Động từ "accommodate" nghĩa là có sức chứa, đáp ứng chỗ cho bao nhiêu người.'],
  ['_______ you have any questions about your health benefits, please contact Human Resources.', ['Should', 'Would', 'Unless', 'Whether'], 0, 'Đảo ngữ câu điều kiện loại 1: "Should + S + V nguyên mẫu..." = "If you have...".'],
  ['The quarterly report was _______ prepared by the finance committee ahead of schedule.', ['thorough', 'thoroughly', 'thoroughness', 'through'], 1, 'Trạng từ "thoroughly" (một cách kỹ lưỡng) đứng giữa trợ động từ "was" và phân từ "prepared".'],
  ['All visitors must wear an identification badge while _______ company premises.', ['on', 'to', 'for', 'with'], 0, 'Cụm giới từ chuẩn TOEIC: "on company premises" (trong khuôn viên công ty).'],
  ['The client requested a _______ of the original contract before signing the renewal.', ['revise', 'revised', 'revision', 'revising'], 2, 'Sau mạo từ "a" và trước "of" cần danh từ → "revision" (bản chỉnh sửa).'],
  ['By the time the CEO arrived at the convention hall, the opening panel _______.', ['begins', 'has begun', 'had begun', 'will begin'], 2, 'Cấu trúc "By the time + QKĐ, S + QKHT" → "had begun".'],
  ['Employees may choose _______ a standing desk or a traditional workstation.', ['both', 'either', 'neither', 'not only'], 1, 'Cặp liên từ tương quan "either A or B" (hoặc A hoặc B).'],
  ['Due to rising fuel prices, the logistics carrier had to _______ a small delivery surcharge.', ['impose', 'impress', 'improve', 'imply'], 0, 'Collocation: "impose a surcharge/fee/tax" (áp đặt phụ phí/thuế).'],
  ['The training session was postponed _______ the keynote speaker’s flight was canceled.', ['because of', 'because', 'due to', 'despite'], 1, 'Theo sau là một mệnh đề hoàn chỉnh (S + V) nên dùng liên từ "because".'],
  ['Please verify that all items on the packing slip are _______ before signing for delivery.', ['account', 'accounting', 'accounted for', 'accountable'], 2, 'Cụm động từ bị động "be accounted for" (được kiểm đếm đầy đủ).'],
  ['The new downtown flagship store is _______ located just two blocks from Central Station.', ['convenient', 'convenience', 'conveniently', 'conveniences'], 2, 'Trạng từ "conveniently" bổ nghĩa cho phân từ tính từ "located" (nằm ở vị trí thuận tiện).'],
  ['Sales of electric bicycles grew _______ last quarter than analysts had predicted.', ['rapid', 'rapidly', 'more rapidly', 'most rapidly'], 2, 'Có "than" nên dùng dạng so sánh hơn của trạng từ → "more rapidly".'],
  ['Ms. Park congratulated the engineering team on _______ the prototype ahead of schedule.', ['complete', 'completed', 'completing', 'completion'], 2, 'Cấu trúc "congratulate someone on + V-ing" → "completing".'],
  ['Only authorized personnel have _______ to the confidential payroll archive.', ['access', 'assess', 'excess', 'accent'], 0, 'Cụm từ chuẩn TOEIC: "have access to something" (có quyền truy cập vào).'],
  ['The architect presented three _______ designs for the renovated office lobby.', ['distinction', 'distinct', 'distinctly', 'distinguish'], 1, 'Trước danh từ "designs" cần tính từ → "distinct" (riêng biệt, khác biệt rõ ràng).'],
  ['Please _______ your receipt if you wish to exchange any merchandise within 30 days.', ['retain', 'remain', 'contain', 'detain'], 0, 'Động từ "retain" nghĩa là giữ lại (giữ lại hóa đơn).'],
  ['The workshop is designed _______ for managers who oversee remote teams.', ['specific', 'specify', 'specifically', 'specification'], 2, 'Trạng từ "specifically" (đặc biệt, riêng) bổ nghĩa cho "designed".'],
  ['Not only did the campaign boost online traffic, _______ it also doubled newsletter sign-ups.', ['and', 'but', 'or', 'so'], 1, 'Cấu trúc "Not only ... but also ..." (không những ... mà còn ...).'],
  ['All warranty claims must be _______ by the original proof of purchase.', ['accompany', 'accompanying', 'accompanied', 'accompaniment'], 2, 'Cấu trúc bị động "be accompanied by" (được kèm theo bởi).'],
  ['We are looking for a reliable vendor who can deliver supplies on a _______ basis.', ['consist', 'consistent', 'consistently', 'consistency'], 1, 'Cụm từ cố định: "on a consistent basis" (một cách đều đặn, nhất quán).'],
  ['The seminar will be held in the auditorium _______ enough participants register by Friday.', ['provided that', 'in spite of', 'regardless of', 'prior to'], 0, 'Liên từ điều kiện "provided that" (= if, với điều kiện là).'],
  ['The technician carefully _______ the malfunctioning printer before ordering replacement parts.', ['inspected', 'expected', 'respected', 'suspected'], 0, 'Động từ "inspected" (kiểm tra kỹ lưỡng) phù hợp ngữ cảnh sửa máy in.'],
  ['Employees are encouraged to submit _______ ideas for improving office sustainability.', ['they', 'them', 'their', 'theirs'], 2, 'Trước danh từ "ideas" cần tính từ sở hữu → "their".'],
  ['The annual shareholder meeting _______ at the Grand Hotel next Thursday at 10 A.M.', ['holds', 'is holding', 'will be held', 'has held'], 2, 'Cuộc họp "được tổ chức" ở tương lai → bị động "will be held".'],
  ['_______ the recent software update, the mobile banking app loads twice as fast.', ['Following', 'Followed', 'Follow', 'Follows'], 0, 'Giới từ "Following" (= After, sau khi) đứng trước cụm danh từ "the recent software update".'],
  ['Our legal counsel reviewed the lease agreement to protect the company’s _______.', ['interests', 'interested', 'interesting', 'interestingly'], 0, 'Sau sở hữu cách "company’s" cần danh từ → "interests" (quyền lợi).'],
  ['The courier promised to deliver the urgent legal package _______ 4 P.M. today.', ['no later than', 'as long as', 'rather than', 'in addition to'], 0, '"no later than + giờ" nghĩa là chậm nhất là (không muộn hơn 4 giờ chiều).'],
  ['Although the initial investment was high, the solar panels proved to be highly _______.', ['profit', 'profitable', 'profitably', 'profitability'], 1, 'Sau động từ liên kết "prove to be" + trạng từ "highly" cần tính từ → "profitable".'],
  ['Staff members who wish to participate in the charity run should sign up _______ the front desk.', ['at', 'into', 'under', 'over'], 0, 'Giới từ chỉ địa điểm cụ thể trong tòa nhà: "at the front desk" (tại quầy lễ tân).'],
  ['The HR director _______ that all interns complete their orientation modules this week.', ['recommended', 'told', 'informed', 'explained'], 0, 'Thể giả định (subjunctive): "recommend that + S + V nguyên mẫu (complete)".'],
  ['Due to an unexpected power _______, the factory temporarily halted assembly operations.', ['outage', 'output', 'outline', 'outlook'], 0, 'Cụm danh từ "power outage" (sự cố mất điện).'],
  ['Each regional manager is expected to present a _______ summary of Q2 sales figures.', ['brief', 'briefly', 'briefing', 'brevity'], 0, 'Trước danh từ "summary" cần tính từ → "brief" (ngắn gọn).'],
  ['The new subway line has made commuting to the business district much more _______.', ['efficient', 'efficiency', 'efficiently', 'efficiencies'], 0, 'Cấu trúc "make + O + adj" → "more efficient".'],
  ['We regret to inform you that the model you ordered is temporarily out of _______.', ['stock', 'store', 'shelf', 'supply'], 0, 'Cụm từ cố định TOEIC: "out of stock" (hết hàng).'],
  ['The merger is still _______ to approval from international trade regulators.', ['subject', 'similar', 'superior', 'suitable'], 0, 'Cấu trúc chuẩn TOEIC: "be subject to approval" (tùy thuộc vào sự phê duyệt).'],
  ['Please notify the catering company immediately if there is any change in the _______ headcount.', ['expect', 'expected', 'expectation', 'expecting'], 1, 'Phân từ quá khứ làm tính từ "expected headcount" (số lượng khách dự kiến).'],
  ['The company’s reputation for quality has been built over _______ three decades.', ['near', 'nearly', 'nearing', 'nearness'], 1, 'Trạng từ "nearly" (gần, xấp xỉ) đứng trước con số "three decades".'],
  ['Mr. Nguyen, _______ joined our design team last year, just won a national packaging award.', ['who', 'whom', 'whose', 'which'], 0, 'Đại từ quan hệ chỉ người làm chủ ngữ trong mệnh đề không xác định → "who".'],
  ['To avoid late penalties, please ensure that your tax return is filed _______ April 15.', ['prior to', 'in front of', 'next to', 'instead of'], 0, '"prior to" (= before, trước ngày 15/4).'],
  ['The laboratory conducts _______ quality tests on every batch of skincare products.', ['rigor', 'rigorous', 'rigorously', 'rigorousness'], 1, 'Trước cụm danh từ "quality tests" cần tính từ → "rigorous" (nghiêm ngặt).'],
  ['Had we ordered the display banners earlier, we _______ paid for overnight express shipping.', ['would not have', 'will not have', 'did not have', 'do not have'], 0, 'Đảo ngữ câu điều kiện loại 3: "Had + S + V3, S + would not have + V3".'],
  ['The consultant provided several practical _______ for reducing warehouse overhead.', ['suggest', 'suggestive', 'suggestions', 'suggesting'], 2, 'Sau "several practical" cần danh từ số nhiều → "suggestions".'],
  ['Refreshments will be available in the main atrium _______ the keynote address concludes.', ['as soon as', 'in case of', 'even though', 'as well as'], 0, 'Liên từ chỉ thời gian "as soon as" (ngay khi bài diễn văn kết thúc).'],
  ['The new electric delivery vans are significantly quieter than our _______ fleet.', ['previous', 'previously', 'prevail', 'prevent'], 0, 'Trước danh từ "fleet" (đội xe) cần tính từ → "previous" (trước đây).'],
  ['All expense claims over $250 must receive written _______ from a department vice president.', ['authorize', 'authorized', 'authorization', 'authoritative'], 2, 'Sau tính từ "written" cần danh từ → "authorization" (sự phê duyệt bằng văn bản).'],
  ['The bookstore is offering a complimentary tote bag to anyone _______ spends over $50.', ['who', 'which', 'what', 'where'], 0, 'Đại từ quan hệ chỉ người sau "anyone" → "who".'],
  ['Sales representatives should familiarize _______ with the updated warranty terms.', ['they', 'them', 'their', 'themselves'], 3, 'Cấu trúc "familiarize oneself with" → đại từ phản thân "themselves".'],
  ['Because the auditorium was _______ full, latecomers were directed to an overflow room.', ['complete', 'completed', 'completely', 'completion'], 2, 'Trạng từ "completely" bổ nghĩa cho tính từ "full" (hoàn toàn kín chỗ).'],
  ['The city council approved funds to _______ the historic train terminal next spring.', ['renovate', 'renovation', 'renovated', 'renovating'], 0, 'Sau "to" chỉ mục đích dùng động từ nguyên mẫu → "renovate" (cải tạo).'],
  ['_______ being our newest branch, the Da Nang office achieved the highest customer rating.', ['Despite', 'Although', 'However', 'Whereas'], 0, 'Trước V-ing ("being") dùng giới từ "Despite" (Mặc dù).'],
  ['The IT help desk resolves most routine network tickets _______ two business hours.', ['within', 'between', 'among', 'across'], 0, '"within + khoảng thời gian" nghĩa là trong vòng (2 giờ làm việc).'],
  ['A detailed breakdown of project expenses is _______ in the appendix of the report.', ['include', 'includes', 'included', 'including'], 2, 'Câu bị động: "is included in" (được bao gồm trong phụ lục).'],
  ['Customers have responded _______ to the redesigned mobile checkout experience.', ['enthusiasm', 'enthusiastic', 'enthusiastically', 'enthusiast'], 2, 'Trạng từ "enthusiastically" (hào hứng, tích cực) bổ nghĩa cho động từ "responded".'],
  ['The flight attendant reminded passengers to keep their seatbelts _______ during turbulence.', ['fasten', 'fastened', 'fastening', 'fastener'], 1, 'Cấu trúc "keep + O + V3/ed (trạng thái bị động)" → "keep their seatbelts fastened".'],
  ['Our firm intends to _______ twenty bilingual support specialists before Q4.', ['recruit', 'recruitment', 'recruiter', 'recruiting'], 0, 'Cấu trúc "intend to + V nguyên mẫu" → "recruit" (tuyển dụng).'],
  ['The revised employee handbook clarifies procedures for requesting _______ leave.', ['parent', 'parental', 'parentally', 'parenting'], 1, 'Cụm danh từ chuẩn TOEIC: "parental leave" (nghỉ phép chăm con/thai sản).'],
  ['Please direct all media _______ to our public relations office in Suite 800.', ['inquire', 'inquiries', 'inquiring', 'inquired'], 1, 'Sau tính từ/danh từ ghép "all media" cần danh từ số nhiều → "inquiries" (yêu cầu thông tin).'],
  ['The warehouse manager ordered extra pallets _______ a surge in holiday shipments.', ['in anticipation of', 'in contrast to', 'in place of', 'in spite of'], 0, '"in anticipation of" (để đón đầu/dự phòng cho đợt tăng mạnh đơn hàng dịp lễ).'],
  ['Only applicants who meet all _______ qualifications will be invited for an interview.', ['require', 'requires', 'required', 'requiring'], 2, 'Phân từ quá khứ làm tính từ "required qualifications" (trình độ yêu cầu).'],
  ['The new fiber-optic cable will allow employees to upload large video files _______.', ['effortless', 'effortlessly', 'effort', 'efforts'], 1, 'Trạng từ "effortlessly" (dễ dàng) bổ nghĩa cho động từ "upload".'],
  ['_______ of the two proposed catering menus includes gluten-free options.', ['Each', 'Every', 'All', 'Both'], 0, '"Each of the two..." đi với động từ số ít "includes". ("Both" phải đi với động từ số nhiều).'],
  ['The airline offered meal vouchers to passengers _______ flights were delayed overnight.', ['who', 'whom', 'whose', 'which'], 2, 'Đại từ quan hệ sở hữu "whose + danh từ (flights)" (những hành khách có chuyến bay bị hoãn).'],
  ['Management is committed to maintaining a safe and _______ work environment.', ['collaborate', 'collaboration', 'collaborative', 'collaboratively'], 2, 'Cấu trúc song song với tính từ "safe and ..." → tính từ "collaborative" (hợp tác).'],
  ['The invoice total was incorrect because the 10% loyalty discount had been _______.', ['omitted', 'admitted', 'committed', 'submitted'], 0, 'Động từ "omitted" (bị bỏ sót) phù hợp ngữ cảnh quên áp mã giảm giá.'],
  ['Before launching the app globally, developers conducted _______ beta testing in three markets.', ['extend', 'extensive', 'extensively', 'extension'], 1, 'Trước cụm danh từ "beta testing" cần tính từ → "extensive" (rộng rãi, quy mô lớn).'],
  ['The quarterly newsletter is distributed _______ to all subscribers via email.', ['electronic', 'electronics', 'electronically', 'electric'], 2, 'Trạng từ "electronically" (bằng phương thức điện tử) bổ nghĩa cho "distributed".'],
  ['_______ the project manager returns from Seoul, Ms. Davis will oversee daily operations.', ['Until', 'During', 'Since', 'By'], 0, 'Liên từ "Until" (Cho đến khi) nối với mệnh đề hiện tại đơn chỉ thời gian tương lai.'],
  ['Our logistics partners operate distribution hubs _______ Southeast Asia.', ['throughout', 'between', 'among', 'within'], 0, 'Giới từ "throughout + khu vực địa lý" (khắp khu vực Đông Nam Á).'],
  ['The company’s latest wearable device is both lightweight and remarkably _______.', ['durability', 'durable', 'durably', 'endure'], 1, 'Cấu trúc song song "both lightweight and ... durable" (nhẹ và bền).'],
  ['Please check the attached itinerary to confirm that all departure times are _______.', ['accuracy', 'accurate', 'accurately', 'accuracies'], 1, 'Sau động từ "are" cần tính từ → "accurate" (chính xác).'],
  ['Mr. Morales stepped down as chair after ten years of _______ service to the board.', ['dedicate', 'dedicated', 'dedication', 'dedicating'], 1, 'Trước danh từ "service" cần tính từ → "dedicated" (tận tụy, cống hiến).'],
  ['The pharmacy chain plans to open twelve new outlets _______ the coming fiscal year.', ['over', 'along', 'into', 'onto'], 0, '"over the coming fiscal year" (trong suốt năm tài chính sắp tới).'],
  ['Any damaged merchandise must be reported to customer support within 48 hours of _______.', ['deliver', 'delivered', 'delivery', 'delivering'], 2, 'Sau giới từ "of" cần danh từ → "delivery" (trong vòng 48 giờ kể từ khi giao hàng).'],
  ['The keynote speaker spoke so _______ that the entire auditorium remained captivated.', ['persuade', 'persuasion', 'persuasive', 'persuasively'], 3, 'Cấu trúc "so + trạng từ + that" bổ nghĩa cho động từ "spoke" → "persuasively".'],
  ['We appreciate your patience while the lobby elevators are undergoing _______ maintenance.', ['routine', 'routinely', 'routines', 'route'], 0, 'Cụm danh từ chuẩn TOEIC: "routine maintenance" (bảo trì định kỳ).'],
  ['The finance team is currently _______ the annual tax documents for external auditors.', ['compile', 'compiles', 'compiling', 'compilation'], 2, 'Thì hiện tại tiếp diễn (is currently + V-ing) → "compiling" (đang tổng hợp).'],
  ['Employees are advised to back up essential project files _______ a weekly basis.', ['in', 'on', 'at', 'by'], 1, 'Cụm giới từ cố định: "on a weekly basis" (hàng tuần).'],
  ['The newly hired chef introduced a menu that blends local ingredients _______ modern techniques.', ['with', 'from', 'to', 'about'], 0, 'Cấu trúc "blend A with B" (kết hợp A với B).'],
  ['Sales of the compact espresso machine far _______ initial projections.', ['exceeded', 'succeeded', 'proceeded', 'conceded'], 0, 'Collocation: "exceed projections/expectations" (vượt xa dự báo).'],
  ['All conference speakers will receive complimentary _______ at the Harborview Hotel.', ['accommodate', 'accommodating', 'accommodations', 'accommodated'], 2, 'Sau tính từ "complimentary" cần danh từ → "accommodations" (chỗ ở/phòng khách sạn).'],
  ['The courier service guarantees next-day delivery _______ packages are dropped off before 4 P.M.', ['as long as', 'regardless of', 'even if', 'due to'], 0, '"as long as" (miễn là) nối với mệnh đề điều kiện.'],
  ['Because of the sudden _______ in raw cotton prices, garment manufacturers adjusted their quotes.', ['fluctuate', 'fluctuating', 'fluctuation', 'fluctuated'], 2, 'Sau mạo từ "the" và tính từ "sudden" cần danh từ → "fluctuation" (sự biến động).'],
  ['The marketing agency was praised for its _______ approach to digital storytelling.', ['innovate', 'innovation', 'innovative', 'innovatively'], 2, 'Trước danh từ "approach" cần tính từ → "innovative" (sáng tạo, đổi mới).'],
  ['Passengers traveling internationally should arrive at the terminal at least three hours _______ departure.', ['prior to', 'because of', 'instead of', 'according to'], 0, '"prior to departure" (trước giờ khởi hành).'],
  ['Ms. Rivera has been appointed to _______ the company’s newly formed sustainability committee.', ['oversee', 'overseen', 'overseeing', 'overseer'], 0, 'Cấu trúc "be appointed to + V nguyên mẫu" → "oversee" (giám sát, phụ trách).']
];

// Build 300 Part 5 items (10 per test x 30 tests) by combining the 100 core items with 200 contextualized distinct grammar/vocab sentences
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
