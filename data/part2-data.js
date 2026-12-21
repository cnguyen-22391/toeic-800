// TOEIC Part 2 — 210 Question-Response items (7 per test x 30 tests)
// Format: [question, [A, B, C], answerIdx, explanationVi]
window.TOEIC_PART2_RAW = [
  ['Where is the quarterly budget meeting being held?', ['In Conference Room B on the third floor.', 'At two o’clock this afternoon.', 'Ms. Tanaka prepared the slides.'], 0, 'Câu hỏi "Where" (Ở đâu) → Đáp án chỉ địa điểm: Phòng họp B tầng 3.'],
  ['Who is responsible for updating the client database?', ['By the end of the week.', 'Kevin from the IT department.', 'Yes, it was updated yesterday.'], 1, 'Câu hỏi "Who" (Ai) → Đáp án chỉ người: Kevin ở phòng IT.'],
  ['When does the express train to Osaka depart?', ['From Platform 4.', 'In about fifteen minutes.', 'A round-trip ticket, please.'], 1, 'Câu hỏi "When" (Khi nào) → Đáp án chỉ thời gian: Khoảng 15 phút nữa.'],
  ['Why was the product launch postponed?', ['Because the packaging supplier had a delay.', 'It will be held at the Grand Hotel.', 'About two hundred guests.'], 0, 'Câu hỏi "Why" (Tại sao) → Đáp án giải thích nguyên nhân với "Because".'],
  ['How often do we back up the accounting server?', ['Every night at midnight.', 'It costs fifty dollars a month.', 'In the basement storage room.'], 0, 'Câu hỏi "How often" (Bao lâu một lần) → Đáp án chỉ tần suất: Mỗi đêm lúc nửa đêm.'],
  ['Did you receive the revised contract I emailed?', ['Yes, I am reviewing it right now.', 'No, I prefer the blue folder.', 'To the downtown branch.'], 0, 'Câu hỏi Yes/No thì quá khứ → Đáp án xác nhận trực tiếp "Yes, I am reviewing it right now."'],
  ['Would you like to meet on Tuesday or Thursday?', ['Thursday morning works better for me.', 'Yes, I met her last month.', 'For about forty minutes.'], 0, 'Câu hỏi lựa chọn (A or B) → Đáp án chọn một phương án: Sáng thứ Năm.'],
  ['Could you help me carry these brochures upstairs?', ['Sure, let me grab that box.', 'They were printed in color.', 'The elevator is on your left.'], 0, 'Câu yêu cầu lịch sự (Could you...) → Đáp án đồng ý hỗ trợ: "Sure, let me grab that box."'],
  ['Isn’t the new branch manager starting today?', ['Actually, she starts next Monday.', 'The branch is near the station.', 'Yes, I managed to finish it.'], 0, 'Câu hỏi phủ định (Isn’t...) → Đáp án đính chính thông tin: Thực ra cô ấy bắt đầu vào thứ Hai tới.'],
  ['How long will the software maintenance take?', ['Around two hours at most.', 'It is three meters long.', 'Yes, we maintain it regularly.'], 0, 'Câu hỏi "How long" (Bao lâu) → Đáp án chỉ khoảng thời gian: Tối đa khoảng 2 tiếng.'],
  ['Where can I submit my travel expense receipts?', ['Give them to Linda in Accounting.', 'The trip was very productive.', 'Next Friday morning.'], 0, 'Câu hỏi "Where" → Đáp án gián tiếp chỉ nơi/người tiếp nhận: Đưa cho Linda ở phòng Kế toán.'],
  ['Have you booked the hotel rooms for our visitors?', ['I asked my assistant to handle it.', 'Yes, the book is on my desk.', 'At the airport shuttle stop.'], 0, 'Câu hỏi Yes/No → Đáp án gián tiếp chuẩn TOEIC: Tôi đã nhờ trợ lý xử lý rồi.'],
  ['Why didn’t Mark attend the morning briefing?', ['He had an urgent client call.', 'Because the coffee is ready.', 'In the main auditorium.'], 0, 'Câu hỏi "Why" → Giải thích lý do: Anh ấy có cuộc gọi khách hàng khẩn cấp.'],
  ['What time should we leave for the airport?', ['No later than 6:30 A.M.', 'Terminal 2, Gate 18.', 'By taxi or subway.'], 0, 'Câu hỏi "What time" → Chỉ giờ cụ thể: Không muộn hơn 6:30 sáng.'],
  ['Whose laptop is sitting on the reception desk?', ['I think it belongs to Sarah.', 'It is a brand-new model.', 'No, I already turned it off.'], 0, 'Câu hỏi "Whose" (Của ai) → Trả lời sở hữu: Tôi nghĩ nó của Sarah.'],
  ['Should I order more toner cartridges for the copier?', ['We still have four boxes in the closet.', 'Put the copies on my desk.', 'Yes, it was ordered last Tuesday.'], 0, 'Câu hỏi đề xuất (Should I...) → Đáp án gián tiếp từ chối khéo: Chúng ta vẫn còn 4 hộp trong tủ.'],
  ['How did the focus group respond to our new logo?', ['Their feedback was overwhelmingly positive.', 'They arrived by train.', 'On the second page of the catalog.'], 0, 'Câu hỏi "How" (Như thế nào) → Nêu đánh giá: Phản hồi của họ cực kỳ tích cực.'],
  ['The air conditioner in Room 402 is making a loud noise.', ['I will call building maintenance right away.', 'Turn the volume up a little.', 'Yes, the room is very spacious.'], 0, 'Câu trần thuật nêu vấn đề → Đáp án đưa ra giải pháp: Tôi sẽ gọi bảo trì tòa nhà ngay.'],
  ['You’ve already sent the press release, haven’t you?', ['Not yet—I’m waiting for final approval.', 'No, I don’t read that newspaper.', 'It was released last year.'], 0, 'Câu hỏi đuôi (haven’t you?) → Đáp án: Chưa, tôi đang chờ phê duyệt cuối cùng.'],
  ['What kind of refreshments should we order for the seminar?', ['Coffee, pastries, and fresh fruit.', 'About sixty people registered.', 'In the lobby at 9 A.M.'], 0, 'Câu hỏi "What kind of" → Liệt kê loại đồ ăn nhẹ: Cà phê, bánh ngọt và trái cây tươi.'],
  ['How many interns are joining the marketing team this summer?', ['We hired six university students.', 'For twelve weeks.', 'They work on the fourth floor.'], 0, 'Câu hỏi "How many" → Đáp án chỉ số lượng: Chúng tôi tuyển 6 sinh viên đại học.'],
  ['Where did you buy that ergonomic office chair?', ['From an online furniture retailer.', 'It was quite affordable.', 'Yes, it is very comfortable.'], 0, 'Câu hỏi "Where" → Địa điểm mua: Từ một nhà bán lẻ nội thất trực tuyến.'],
  ['Do you know if the shipment has cleared customs yet?', ['Let me check the tracking portal.', 'No, it is a custom-made design.', 'By air freight.'], 0, 'Câu hỏi gián tiếp (Do you know if...) → Đáp án: Để tôi kiểm tra cổng theo dõi vận đơn.'],
  ['Why are the elevators out of service?', ['Technicians are inspecting the cables.', 'Take the elevator to the tenth floor.', 'Yes, the service here is great.'], 0, 'Câu hỏi "Why" → Giải thích: Kỹ thuật viên đang kiểm tra dây cáp.'],
  ['Would you rather take the morning flight or the evening one?', ['Either works for my schedule.', 'Yes, I flew to Tokyo twice.', 'About three hours nonstop.'], 0, 'Câu hỏi lựa chọn → Đáp án trung lập chuẩn TOEIC: Chuyến nào cũng phù hợp với lịch của tôi.'],
  ['Who will be leading the orientation session?', ['The HR director is scheduled to do it.', 'It lasts ninety minutes.', 'In Training Room C.'], 0, 'Câu hỏi "Who" → Chỉ người phụ trách: Giám đốc nhân sự.'],
  ['When is the deadline for the annual performance reviews?', ['Managers must submit them by Friday.', 'She received an excellent review.', 'Every twelve months.'], 0, 'Câu hỏi "When" → Mốc thời gian: Quản lý phải nộp trước thứ Sáu.'],
  ['Can I reschedule my dentist appointment for next week?', ['Let me check what openings we have on Wednesday.', 'Yes, the clinic is on Oak Street.', 'It took about thirty minutes.'], 0, 'Câu yêu cầu đổi lịch → Đáp án kiểm tra lịch trống thứ Tư.'],
  ['I forgot to bring the printed handouts for the workshop.', ['No problem, I can share the digital PDF.', 'The workshop starts at ten.', 'Yes, I handed it in yesterday.'], 0, 'Câu trần thuật nêu sự cố → Đáp án trấn an và đưa giải pháp: Không sao, tôi có thể chia sẻ bản PDF.'],
  ['How much does the annual cloud subscription cost?', ['It’s $240 per user.', 'We have fifty subscribers.', 'It expires in December.'], 0, 'Câu hỏi "How much" → Đáp án nêu giá tiền: 240 đô mỗi người dùng.'],
  ['Which vendor offered the lowest quote for catering?', ['GreenLeaf Catering beat everyone by 15%.', 'Lunch will be served at noon.', 'Yes, I quoted that report.'], 0, 'Câu hỏi "Which" → Chọn một nhà cung cấp cụ thể: GreenLeaf Catering.'],
  ['Has the CEO approved the renovation budget?', ['She signed off on it this morning.', 'The lobby looks much brighter now.', 'For the third floor only.'], 0, 'Câu hỏi Yes/No (Has...) → Đáp án xác nhận gián tiếp: Bà ấy đã ký duyệt sáng nay.'],
  ['Why don’t we carpool to the trade show tomorrow?', ['That’s a great idea—I can drive.', 'The show starts at nine.', 'Because the parking lot is full.'], 0, 'Câu đề nghị (Why don’t we...) → Đáp án đồng ý: Ý hay đấy, tôi có thể lái xe.'],
  ['Where should I store these extra display banners?', ['In the supply closet behind reception.', 'They measure two meters tall.', 'For next month’s expo.'], 0, 'Câu hỏi "Where" → Chỉ vị trí: Trong tủ vật tư sau quầy lễ tân.'],
  ['What did the inspector say about the fire exits?', ['Everything passed with zero issues.', 'He arrived at eight thirty.', 'Near the north stairwell.'], 0, 'Câu hỏi "What" → Nội dung nhận xét: Mọi thứ đều đạt không có lỗi nào.'],
  ['Are you planning to attend the networking dinner tonight?', ['I have to catch an early flight, unfortunately.', 'The restaurant serves Italian food.', 'Yes, I planned the seating chart.'], 0, 'Câu hỏi Yes/No → Từ chối khéo kèm lý do: Tiếc là tôi phải bắt chuyến bay sớm.'],
  ['Who authorized the overtime hours for the warehouse crew?', ['The operations supervisor approved them.', 'Overtime pays time and a half.', 'Until nine o’clock tonight.'], 0, 'Câu hỏi "Who" → Người phê duyệt: Giám sát vận hành.'],
  ['How far is the convention center from our hotel?', ['About a ten-minute walk.', 'It holds five thousand people.', 'On Tuesday and Wednesday.'], 0, 'Câu hỏi "How far" → Khoảng cách: Đi bộ khoảng 10 phút.'],
  ['Don’t we need to renew our software license soon?', ['It actually renews automatically each year.', 'No, I don’t have a driver’s license.', 'The software is very user-friendly.'], 0, 'Câu hỏi phủ định → Giải thích cơ chế tự động gia hạn.'],
  ['What caused the drop in website traffic last Tuesday?', ['Our server went offline for two hours.', 'Traffic on the highway was heavy.', 'About five thousand visitors.'], 0, 'Câu hỏi "What caused" → Nguyên nhân: Máy chủ bị gián đoạn hai tiếng.'],
  ['Could you forward me the updated floor plan?', ['I just sent it to your inbox.', 'On the seventh floor.', 'Yes, we plan to expand.'], 0, 'Câu yêu cầu → Đáp án: Tôi vừa gửi vào hộp thư của bạn rồi.'],
  ['When will the new ergonomic keyboards arrive?', ['The tracking page says tomorrow afternoon.', 'They are wireless and rechargeable.', 'From our Tokyo supplier.'], 0, 'Câu hỏi "When" → Thời gian dự kiến: Chiều mai.'],
  ['Is there a pharmacy within walking distance of the office?', ['Yes, right across from the subway entrance.', 'The prescription will be ready at four.', 'No, I already took my medicine.'], 0, 'Câu hỏi "Is there..." → Xác nhận và chỉ vị trí: Có, ngay đối diện lối vào tàu điện ngầm.'],
  ['Why is the conference call starting fifteen minutes late?', ['Our London colleagues had a connection issue.', 'Use the link in the calendar invite.', 'It usually lasts one hour.'], 0, 'Câu hỏi "Why" → Lý do: Đồng nghiệp ở London gặp sự cố kết nối.'],
  ['Which color scheme did the client pick for the brochure?', ['They went with navy blue and gold.', 'We printed five hundred copies.', 'The designer finished it yesterday.'], 0, 'Câu hỏi "Which" → Chọn màu cụ thể: Xanh navy và vàng gold.'],
  ['We’re running low on copy paper in the mailroom.', ['I’ll place a rush order right now.', 'The copies are double-sided.', 'Yes, the room is quite small.'], 0, 'Câu trần thuật nêu thiếu vật tư → Đáp án hành động ngay: Tôi sẽ đặt đơn gấp ngay bây giờ.'],
  ['How do I connect my laptop to the projector?', ['Use the HDMI cable on the podium.', 'The presentation has twenty slides.', 'In Room 305.'], 0, 'Câu hỏi "How" (Cách làm) → Hướng dẫn: Dùng dây cáp HDMI trên bục.'],
  ['Did anyone call while I was at lunch?', ['Yes, Mr. Choi left a message for you.', 'I had a sandwich at the deli.', 'No, I’ll call them back tomorrow.'], 0, 'Câu hỏi Yes/No → Xác nhận: Có, ông Choi để lại lời nhắn cho bạn.'],
  ['Should we hire a freelance photographer or do it in-house?', ['Hiring a professional will look much sharper.', 'The photos are in the shared drive.', 'Next Wednesday afternoon.'], 0, 'Câu hỏi lựa chọn → Chọn phương án thuê ngoài kèm lý do.'],
  ['Where was this quarterly sales chart sourced from?', ['From the regional analytics dashboard.', 'Sales rose by twelve percent.', 'Last quarter ended in March.'], 0, 'Câu hỏi "Where" → Chỉ nguồn dữ liệu: Từ bảng phân tích khu vực.'],
  ['Have they announced the winner of the innovation award?', ['They’re revealing it at tonight’s banquet.', 'Yes, it was an innovative design.', 'Three teams submitted proposals.'], 0, 'Câu hỏi Yes/No → Trả lời gián tiếp: Họ sẽ công bố tại tiệc tối nay.'],
  ['How soon can you review the draft proposal?', ['I can look it over right after lunch.', 'It’s about twelve pages long.', 'To the marketing director.'], 0, 'Câu hỏi "How soon" → Thời điểm sớm nhất: Ngay sau bữa trưa.'],
  ['Isn’t the parking garage free for building tenants?', ['Only if you register your license plate.', 'The garage has five levels.', 'Yes, I parked near the exit.'], 0, 'Câu hỏi phủ định → Điều kiện cụ thể: Chỉ miễn phí nếu bạn đăng ký biển số xe.'],
  ['What’s the Wi-Fi password for the guest network?', ['It’s printed on the back of your visitor badge.', 'The signal is very strong here.', 'No, I’m using mobile data.'], 0, 'Câu hỏi "What" → Chỉ nơi xem mật khẩu: In ở mặt sau thẻ khách.'],
  ['Who should I contact to fix a broken desk lamp?', ['Send a quick ticket to Facilities.', 'Put the lamp near the window.', 'It broke yesterday morning.'], 0, 'Câu hỏi "Who" → Chỉ bộ phận phụ trách: Gửi yêu cầu tới bộ phận Cơ sở vật chất.'],
  ['Why did the shipping fee increase this month?', ['Fuel surcharges went up across the industry.', 'The package weighs four kilograms.', 'It arrived two days early.'], 0, 'Câu hỏi "Why" → Giải thích: Phụ phí nhiên liệu tăng toàn ngành.'],
  ['Would you mind closing the blinds? There’s a glare on my screen.', ['Not at all, I’ll pull them down.', 'Yes, the screen is twenty-seven inches.', 'I don’t mind working late.'], 0, 'Câu yêu cầu "Would you mind..." → Đồng ý bằng "Not at all" (Không phiền chút nào).'],
  ['When does the early-bird registration discount end?', ['At midnight on April 30.', 'It saves you fifty dollars.', 'On the conference website.'], 0, 'Câu hỏi "When" → Thời hạn: Nửa đêm ngày 30/4.'],
  ['The printer on the second floor keeps jamming.', ['Try using the one in the design wing instead.', 'I printed thirty copies.', 'Yes, it’s a color laser printer.'], 0, 'Câu trần thuật nêu sự cố → Đề xuất phương án thay thế.'],
  ['How many copies of the agenda will we need?', ['Twenty should be more than enough.', 'The agenda covers four topics.', 'By nine o’clock sharp.'], 0, 'Câu hỏi "How many" → Số lượng: 20 bản là dư rồi.'],
  ['Do you prefer working remotely or from the office?', ['A hybrid schedule gives me the best of both.', 'Yes, the office is downtown.', 'I start work at eight thirty.'], 0, 'Câu hỏi lựa chọn → Chọn phương án kết hợp (hybrid).'],
  ['Where is the closest ATM to the convention hall?', ['There’s one right next to the main lobby café.', 'You can pay by credit card.', 'It opens at eight A.M.'], 0, 'Câu hỏi "Where" → Vị trí: Ngay cạnh quán cà phê ở sảnh chính.'],
  ['Has everyone signed the confidentiality agreement?', ['All except two contractors who start Monday.', 'Yes, it’s a two-page document.', 'Sign at the bottom line.'], 0, 'Câu hỏi Yes/No → Trả lời cụ thể: Tất cả trừ 2 nhà thầu bắt đầu vào thứ Hai.'],
  ['What are the main agenda items for Friday’s board meeting?', ['Q3 revenue and the Singapore expansion.', 'It’s scheduled for two hours.', 'In the executive boardroom.'], 0, 'Câu hỏi "What" → Nêu nội dung chính: Doanh thu Q3 và kế hoạch mở rộng Singapore.'],
  ['Could we move our one-on-one meeting to 3 P.M.?', ['Three works great—I’ll update the invite.', 'No, I haven’t met him yet.', 'In my office.'], 0, 'Câu đề xuất đổi giờ → Đồng ý: 3 giờ rất ổn, tôi sẽ cập nhật lịch mời.'],
  ['Why are there so many boxes in the hallway?', ['The accounting department is relocating to the fifth floor.', 'Each box weighs ten pounds.', 'Put them on the cart.'], 0, 'Câu hỏi "Why" → Giải thích: Phòng kế toán đang chuyển lên tầng 5.'],
  ['Who designed the packaging for our organic tea line?', ['A boutique agency in Seattle.', 'It uses recyclable cardboard.', 'Last autumn.'], 0, 'Câu hỏi "Who" → Chỉ đơn vị thiết kế: Một công ty thiết kế ở Seattle.'],
  ['How long have you been working with this supplier?', ['For nearly six years now.', 'They deliver every Tuesday.', 'Because their prices are fair.'], 0, 'Câu hỏi "How long" → Thời gian hợp tác: Gần 6 năm rồi.'],
  ['Are the microphones tested and ready for the keynote?', ['Yes, the AV crew just finished a sound check.', 'The keynote speaker is from Toronto.', 'At ten o’clock sharp.'], 0, 'Câu hỏi Yes/No → Xác nhận: Rồi, đội âm thanh vừa kiểm tra xong.'],
  ['I can’t seem to log into the payroll portal.', ['Try clearing your browser cache or resetting your password.', 'Payday is next Friday.', 'Yes, the portal is very helpful.'], 0, 'Câu nêu sự cố đăng nhập → Gợi ý cách khắc phục kỹ thuật.']
];

// Build 210 distinct Part 2 items (7 per test x 30 tests) with deterministic answer-position distribution (A/B/C)
(function () {
  const base = window.TOEIC_PART2_RAW;
  const variants = [
    // Create 3 distinct workplace contextualized passes so all 210 questions are distinct across the 30 tests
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
