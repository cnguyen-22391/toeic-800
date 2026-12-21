// TOEIC Part 3 — Short Conversations (4 conversations x 3 Qs = 12 Qs per test x 30 tests)
window.TOEIC_PART3_TEMPLATES = [
  {
    title: 'Rescheduling a Client Presentation',
    turns: [
      { s: 'W', t: 'Hi {nameM}, did you hear from {company} about {day1}’s product demo?' },
      { s: 'M', t: 'Yes, their VP of Marketing called an hour ago. Her flight into {city} was delayed, so she asked if we could move the presentation to {day2} at {time}.' },
      { s: 'W', t: 'That actually gives our design team extra time to polish the pricing slides. Should I reserve {room} instead?' },
      { s: 'M', t: 'Good idea. Please book the room and email the updated calendar invite to the sales team.' }
    ],
    questions: [
      {
        q: 'Why is the presentation being rescheduled?',
        opts: ['A client’s flight was delayed.', 'The projector is out of order.', 'The pricing slides were lost.', 'The hotel canceled the booking.'],
        ans: 0,
        exp: 'Người đàn ông nói chuyến bay của Phó Chủ tịch Marketing phía khách hàng bị trễ ("Her flight ... was delayed").'
      },
      {
        q: 'What benefit does the woman mention about the delay?',
        opts: ['Lower travel expenses.', 'More time to improve the slides.', 'A larger conference room.', 'Extra catering options.'],
        ans: 1,
        exp: 'Người phụ nữ nói điều này cho nhóm thiết kế thêm thời gian trau chuốt các slide báo giá.'
      },
      {
        q: 'What will the woman probably do next?',
        opts: ['Call the airline.', 'Cancel the catering order.', 'Reserve a meeting room and update the invite.', 'Fly to {city} tonight.'],
        ans: 2,
        exp: 'Người đàn ông nhờ cô ấy đặt phòng và gửi lời mời lịch cập nhật cho đội kinh doanh.'
      }
    ]
  },
  {
    title: 'Warehouse Shipment Issue',
    turns: [
      { s: 'M', t: 'Excuse me, {nameW}. The shipment of {item} for {company} was supposed to leave at {time}, right?' },
      { s: 'W', t: 'It was, but our barcode scanner went down during loading. We had to verify forty crates manually.' },
      { s: 'M', t: 'That explains the hold-up. Did you let the client know about the delay?' },
      { s: 'W', t: 'Not yet. I’m going to call their receiving manager as soon as the truck pulls out in ten minutes.' }
    ],
    questions: [
      {
        q: 'What caused the shipping delay?',
        opts: ['A truck broke down on the highway.', 'A barcode scanner stopped working.', 'The wrong items were ordered.', 'Heavy rain flooded the dock.'],
        ans: 1,
        exp: 'Người phụ nữ giải thích máy quét mã vạch bị hỏng ("barcode scanner went down") nên phải kiểm tra thủ công.'
      },
      {
        q: 'How many crates had to be checked manually?',
        opts: ['Fourteen', 'Twenty', 'Forty', 'Sixty'],
        ans: 2,
        exp: 'Cô ấy nói rõ: "We had to verify forty crates manually" (40 thùng hàng).'
      },
      {
        q: 'What will the woman do in ten minutes?',
        opts: ['Repair the scanner.', 'Phone the client’s receiving manager.', 'Order replacement {item}.', 'Drive the delivery truck.'],
        ans: 1,
        exp: 'Cô ấy sẽ gọi cho quản lý nhận hàng của khách ngay khi xe tải rời bến sau 10 phút.'
      }
    ]
  },
  {
    title: 'IT Network Upgrade',
    turns: [
      { s: 'W', t: 'Hi {nameM}, I saw the memo about upgrading the office Wi-Fi routers on {day1}. Will that interrupt our client video calls?' },
      { s: 'M', t: 'Don’t worry—we scheduled the installation for {time} after most staff have gone home. Everything will be back online by {day2} morning.' },
      { s: 'W', t: 'Great. Our accounting team does run automated payroll backups overnight, though.' },
      { s: 'M', t: 'Thanks for telling me! I’ll coordinate with Accounting to pause the backup until the new routers are tested.' }
    ],
    questions: [
      {
        q: 'What is the woman concerned about?',
        opts: ['Slow desktop computers.', 'Interruptions to client video calls.', 'The cost of new routers.', 'Lost employee passwords.'],
        ans: 1,
        exp: 'Cô ấy hỏi liệu việc nâng cấp Wi-Fi có làm gián đoạn các cuộc gọi video với khách hàng không.'
      },
      {
        q: 'When will the IT team install the new routers?',
        opts: ['During lunch break.', 'After most employees leave for the day.', 'Early Monday morning.', 'Over the holiday weekend.'],
        ans: 1,
        exp: 'Người đàn ông nói việc lắp đặt được xếp sau giờ hầu hết nhân viên đã về nhà.'
      },
      {
        q: 'What does the man offer to do?',
        opts: ['Coordinate with Accounting about backups.', 'Cancel the router upgrade.', 'Install software on the woman’s laptop.', 'Move the video calls to {room}.'],
        ans: 0,
        exp: 'Anh ấy nói sẽ phối hợp với phòng Kế toán để tạm dừng sao lưu cho đến khi kiểm tra xong bộ định tuyến.'
      }
    ]
  },
  {
    title: 'Hotel Conference Booking',
    turns: [
      { s: 'M', t: 'Good afternoon, {company} Events Desk. How can I help you?' },
      { s: 'W', t: 'Hi, I’m organizing a regional workshop in {city} on {day1} for about eighty attendees. Do you have a ballroom available?' },
      { s: 'M', t: 'Yes, our Grand Ballroom fits up to a hundred guests and includes projectors and wireless microphones at no extra charge.' },
      { s: 'W', t: 'Wonderful. Could you email me the catering menu and a formal quote by {time} today?' }
    ],
    questions: [
      {
        q: 'Why is the woman calling?',
        opts: ['To cancel a hotel room.', 'To inquire about a workshop venue.', 'To complain about catering.', 'To apply for an event coordinator job.'],
        ans: 1,
        exp: 'Cô ấy gọi để hỏi đặt phòng tổ chức hội thảo khu vực cho khoảng 80 người.'
      },
      {
        q: 'What is included free of charge with the ballroom?',
        opts: ['Airport shuttle service.', 'Overnight guest rooms.', 'Audio-visual equipment.', 'Printed name badges.'],
        ans: 2,
        exp: 'Máy chiếu và micro không dây (thiết bị nghe nhìn) được bao gồm miễn phí ("at no extra charge").'
      },
      {
        q: 'What does the woman ask the man to send?',
        opts: ['A seating chart.', 'A catering menu and price quote.', 'Directions from the airport.', 'A list of keynote speakers.'],
        ans: 1,
        exp: 'Cô ấy yêu cầu gửi email thực đơn tiệc và bảng báo giá chính thức.'
      }
    ]
  },
  {
    title: 'Hiring a New Marketing Analyst',
    turns: [
      { s: 'W', t: '{nameM}, have you reviewed the top three candidates for the marketing analyst opening?' },
      { s: 'M', t: 'Yes, I was especially impressed by the applicant from {city}. She has five years of experience with campaign analytics and speaks fluent Japanese.' },
      { s: 'W', t: 'Agreed, and her references gave glowing feedback. Should we invite her for a final interview on {day1}?' },
      { s: 'M', t: 'Definitely. Let’s also ask the regional director to join us at {time} so we can make an offer quickly.' }
    ],
    questions: [
      {
        q: 'What position are the speakers discussing?',
        opts: ['Regional director', 'Marketing analyst', 'Sales representative', 'Software engineer'],
        ans: 1,
        exp: 'Họ đang thảo luận về vị trí đang tuyển là chuyên viên phân tích tiếp thị (marketing analyst).'
      },
      {
        q: 'What impressed the man about the candidate from {city}?',
        opts: ['Her degree in accounting.', 'Her analytics experience and language skills.', 'Her willingness to work weekends.', 'Her graphic design portfolio.'],
        ans: 1,
        exp: 'Anh ấy ấn tượng bởi 5 năm kinh nghiệm phân tích chiến dịch và khả năng nói tiếng Nhật thành thạo.'
      },
      {
        q: 'Who else will the speakers invite to the final interview?',
        opts: ['An external recruiter.', 'The regional director.', 'The IT manager.', 'A client from {company}.'],
        ans: 1,
        exp: 'Người đàn ông đề nghị mời thêm giám đốc khu vực cùng tham dự buổi phỏng vấn cuối.'
      }
    ]
  },
  {
    title: 'Office Renovation & Workspace',
    turns: [
      { s: 'M', t: 'Did you see the email from Facilities? They’re repainting the third-floor lounge and replacing the carpet starting {day1}.' },
      { s: 'W', t: 'Yes, I’m glad they’re finally updating it. Where will our team hold the {time} brainstorming session on {day2}?' },
      { s: 'M', t: 'They opened up {room} on the fifth floor for temporary team meetings. It even has a brand-new smart whiteboard.' },
      { s: 'W', t: 'That sounds great. I’ll post a quick reminder in our team chat so nobody goes to the third floor by mistake.' }
    ],
    questions: [
      {
        q: 'What work is being done on the third floor?',
        opts: ['Installing new elevators.', 'Repainting and replacing carpet.', 'Expanding the cafeteria.', 'Upgrading the security badges.'],
        ans: 1,
        exp: 'Bộ phận cơ sở vật chất đang sơn lại phòng sinh hoạt chung và thay thảm tầng 3.'
      },
      {
        q: 'What feature does {room} have?',
        opts: ['A coffee bar.', 'A balcony view.', 'A new smart whiteboard.', 'Soundproof phone booths.'],
        ans: 2,
        exp: 'Người đàn ông nói phòng đó có bảng trắng thông minh hoàn toàn mới ("brand-new smart whiteboard").'
      },
      {
        q: 'What will the woman do next?',
        opts: ['Notify her colleagues in the team chat.', 'Help move office furniture.', 'Cancel the brainstorming session.', 'Call the painting contractor.'],
        ans: 0,
        exp: 'Cô ấy sẽ nhắn nhắc nhở trong nhóm chat để mọi người không đi nhầm lên tầng 3.'
      }
    ]
  },
  {
    title: 'Supplier Invoice Discrepancy',
    turns: [
      { s: 'W', t: 'Hi {nameM}, I’m reconciling last month’s invoices from {company}, and there’s a $450 overcharge on our {item} order.' },
      { s: 'M', t: 'Really? We’re supposed to get a 10% bulk discount on orders over fifty units.' },
      { s: 'W', t: 'Right—it looks like their billing system forgot to apply the discount code. I already attached the original quotation to an email.' },
      { s: 'M', t: 'Send it over to their account manager and hold the payment until they issue a corrected invoice.' }
    ],
    questions: [
      {
        q: 'What problem did the woman discover?',
        opts: ['A missing shipment of {item}.', 'An overcharge on a supplier invoice.', 'A damaged warehouse pallet.', 'An expired company credit card.'],
        ans: 1,
        exp: 'Cô ấy phát hiện hóa đơn từ nhà cung cấp bị tính thừa 450 đô la ("$450 overcharge").'
      },
      {
        q: 'Why did the error probably happen?',
        opts: ['The tax rate increased.', 'A bulk discount was not applied.', 'Express shipping was selected.', 'The quantity was doubled.'],
        ans: 1,
        exp: 'Hệ thống tính tiền quên áp dụng mã chiết khấu 10% cho đơn số lượng lớn.'
      },
      {
        q: 'What does the man advise the woman to do?',
        opts: ['Pay the full amount immediately.', 'Switch to a different vendor today.', 'Wait for a corrected invoice before paying.', 'Order fifty additional units.'],
        ans: 2,
        exp: 'Anh ấy khuyên giữ lại thanh toán cho đến khi họ xuất hóa đơn đã chỉnh sửa.'
      }
    ]
  },
  {
    title: 'Business Travel Rebooking',
    turns: [
      { s: 'M', t: 'Hello, I’m booked on the {time} nonstop flight to {city}, but I just got an alert that it’s canceled due to weather.' },
      { s: 'W', t: 'I’m very sorry for the inconvenience, sir. Let me check our partner airlines. I can put you on a flight departing at 2:15 P.M. with a short layover.' },
      { s: 'M', t: 'Will I still make it in time for my {day2} morning keynote at {company}?' },
      { s: 'W', t: 'Yes, you’ll land at 7:30 tonight, and I’ll also give you a complimentary lounge pass while you wait.' }
    ],
    questions: [
      {
        q: 'Why was the man’s original flight canceled?',
        opts: ['Mechanical maintenance.', 'Bad weather.', 'Crew shortage.', 'Airport security closure.'],
        ans: 1,
        exp: 'Chuyến bay bị hủy do thời tiết ("canceled due to weather").'
      },
      {
        q: 'Why is the man traveling to {city}?',
        opts: ['To attend a family wedding.', 'To deliver a keynote speech.', 'To inspect a factory.', 'To open a retail store.'],
        ans: 1,
        exp: 'Anh ấy cần đến kịp bài phát biểu chính ("keynote") sáng hôm sau.'
      },
      {
        q: 'What does the airline agent offer the man?',
        opts: ['A free hotel stay.', 'A cash refund.', 'A complimentary lounge pass.', 'A rental car upgrade.'],
        ans: 2,
        exp: 'Nhân viên hàng không tặng anh ấy vé vào phòng chờ miễn phí trong lúc đợi.'
      }
    ]
  },
  {
    title: 'Retail Store Promotion',
    turns: [
      { s: 'W', t: '{nameM}, our weekend clearance sale on {item} brought in twice as many shoppers as last month!' },
      { s: 'M', t: 'That’s fantastic news. Are we running low on stock in the downtown store?' },
      { s: 'W', t: 'We’re almost sold out of the medium and large sizes. Could the warehouse transfer thirty boxes before {day1}?' },
      { s: 'M', t: 'I’ll dispatch a van first thing tomorrow morning so your shelves are fully stocked by {time}.' }
    ],
    questions: [
      {
        q: 'What are the speakers pleased about?',
        opts: ['A successful weekend clearance sale.', 'A newly hired store manager.', 'Lower store rent.', 'A redesigned company website.'],
        ans: 0,
        exp: 'Đợt giảm giá cuối tuần đã thu hút lượng khách gấp đôi tháng trước.'
      },
      {
        q: 'What problem does the woman mention?',
        opts: ['The checkout registers are slow.', 'Certain sizes are nearly sold out.', 'The window display is broken.', 'Two cashiers called in sick.'],
        ans: 1,
        exp: 'Cỡ trung bình và cỡ lớn gần như đã bán hết ("almost sold out of the medium and large sizes").'
      },
      {
        q: 'What will the man do tomorrow morning?',
        opts: ['Print more discount coupons.', 'Send a delivery van with extra stock.', 'Extend store hours.', 'Interview part-time clerks.'],
        ans: 1,
        exp: 'Anh ấy sẽ điều xe tải chở thêm hàng đến ngay sáng mai.'
      }
    ]
  },
  {
    title: 'Annual Employee Training Program',
    turns: [
      { s: 'M', t: 'Hi {nameW}, have you finalized the schedule for next month’s leadership seminar?' },
      { s: 'W', t: 'Almost. Over sixty managers signed up, which is more than {room} can safely hold.' },
      { s: 'M', t: 'Why don’t we split the group into two sessions—one on {day1} and another on {day2}?' },
      { s: 'W', t: 'Smart solution! That will also make the hands-on workshops much more interactive. I’ll email participants to choose their preferred date.' }
    ],
    questions: [
      {
        q: 'What issue arose with the leadership seminar?',
        opts: ['The guest speaker canceled.', 'Too many managers registered for one room.', 'The training manuals were misprinted.', 'The budget was cut in half.'],
        ans: 1,
        exp: 'Hơn 60 quản lý đăng ký, vượt quá sức chứa của phòng dự kiến.'
      },
      {
        q: 'What solution does the man suggest?',
        opts: ['Moving the seminar online.', 'Dividing participants into two sessions.', 'Canceling the hands-on workshops.', 'Limiting attendance to directors only.'],
        ans: 1,
        exp: 'Anh ấy đề xuất chia nhóm thành hai buổi vào hai ngày khác nhau.'
      },
      {
        q: 'What will the woman do next?',
        opts: ['Rent an auditorium downtown.', 'Ask attendees to pick a session date.', 'Order additional laptops.', 'Shorten the seminar to one hour.'],
        ans: 1,
        exp: 'Cô ấy sẽ gửi email để người tham dự chọn ngày phù hợp.'
      }
    ]
  },
  {
    title: 'Product Packaging Redesign',
    turns: [
      { s: 'W', t: 'Thanks for coming in, {nameM}. Have you had a chance to examine the eco-friendly packaging prototypes for our {item}?' },
      { s: 'M', t: 'Yes, the recycled cardboard looks sleek, and it cuts shipping weight by fifteen percent. My only concern is whether the ink resists moisture.' },
      { s: 'W', t: 'Our quality control lab tested that yesterday—the new soy-based coating repels water completely.' },
      { s: 'M', t: 'Excellent. Let’s present the samples to the executive board on {day1} for final sign-off.' }
    ],
    questions: [
      {
        q: 'What is one advantage of the new packaging?',
        opts: ['It is fifteen percent lighter to ship.', 'It doubles the shelf life.', 'It comes in five bright colors.', 'It requires no printing.'],
        ans: 0,
        exp: 'Bao bì bìa tái chế giúp giảm 15% trọng lượng vận chuyển ("cuts shipping weight by fifteen percent").'
      },
      {
        q: 'What was the man worried about?',
        opts: ['Production speed.', 'Moisture resistance of the ink.', 'Warehouse shelf space.', 'Supplier reliability.'],
        ans: 1,
        exp: 'Anh ấy lo liệu mực in có chống ẩm được không.'
      },
      {
        q: 'What will happen on {day1}?',
        opts: ['The lab will run another test.', 'The samples will be shown to the board.', 'The old packaging will be recycled.', 'The product will launch in {city}.'],
        ans: 1,
        exp: 'Họ sẽ trình các mẫu thử lên ban điều hành để ký duyệt cuối cùng.'
      }
    ]
  },
  {
    title: 'Catering for Company Anniversary',
    turns: [
      { s: 'M', t: 'Hi {nameW}, I’m calling from {company} Catering to confirm the menu for your anniversary banquet on {day1}.' },
      { s: 'W', t: 'Hi! Everything looks wonderful, except ten more guests RSVP’d this morning, bringing our headcount to 130.' },
      { s: 'M', t: 'No problem at all—we have plenty of time to adjust the quantities. Are there any new dietary requests?' },
      { s: 'W', t: 'Yes, four of the new guests requested gluten-free entrees. I’ll send over the updated guest list by {time}.' }
    ],
    questions: [
      {
        q: 'Why is the woman updating the catering order?',
        opts: ['The banquet date moved.', 'Ten additional guests are attending.', 'The venue changed to a hotel.', 'She wants to remove dessert.'],
        ans: 1,
        exp: 'Có thêm 10 khách mới xác nhận tham dự, nâng tổng số lên 130 người.'
      },
      {
        q: 'What special dietary option is needed for four guests?',
        opts: ['Nut-free snacks', 'Vegan appetizers', 'Gluten-free entrees', 'Low-sodium soup'],
        ans: 2,
        exp: 'Bốn vị khách mới yêu cầu món chính không chứa gluten ("gluten-free entrees").'
      },
      {
        q: 'What will the woman send by {time}?',
        opts: ['A deposit check.', 'The updated guest list.', 'A floor plan of the hall.', 'Parking permits for the staff.'],
        ans: 1,
        exp: 'Cô ấy sẽ gửi danh sách khách mời cập nhật.'
      }
    ]
  }
];

// Generate 120 distinct Part 3 conversations (4 per test x 30 tests = 360 questions)
(function () {
  const namesM = ['Daniel', 'Kevin', 'Marcus', 'David', 'Brian', 'Jason', 'Eric', 'Thomas', 'Ryan', 'Andrew'];
  const namesW = ['Sarah', 'Hannah', 'Rachel', 'Emily', 'Grace', 'Claire', 'Megan', 'Sophia', 'Lauren', 'Olivia'];
  const companies = ['Apex Tech', 'Horizon Logistics', 'BrightStar Media', 'Pacific Retail', 'Vertex Solutions', 'GreenLeaf Corp', 'Summit Foods', 'Nova Electronics', 'Harbor Group', 'Crestline Co.'];
  const cities = ['Tokyo', 'Seoul', 'Singapore', 'Chicago', 'Seattle', 'Boston', 'London', 'Toronto', 'Sydney', 'Osaka'];
  const items = ['wireless headphones', 'ergonomic chairs', 'solar chargers', 'organic tea boxes', 'smart thermostats', 'portable projectors', 'coffee makers', 'office monitors', 'travel backpacks', 'laser printers'];
  const rooms = ['Conference Room B', 'Boardroom A', 'Meeting Room 304', 'the Oak Suite', 'Training Room C', 'the Executive Lounge'];
  const days = [['Tuesday', 'Thursday'], ['Monday', 'Wednesday'], ['Wednesday', 'Friday'], ['Thursday', 'Monday']];
  const times = ['10:00 A.M.', '2:30 P.M.', '4:00 P.M.', '11:15 A.M.', '3:00 P.M.', '6:30 P.M.'];

  function fill(str, vars) {
    return str
      .replace(/\{nameM\}/g, vars.nameM)
      .replace(/\{nameW\}/g, vars.nameW)
      .replace(/\{company\}/g, vars.company)
      .replace(/\{city\}/g, vars.city)
      .replace(/\{item\}/g, vars.item)
      .replace(/\{room\}/g, vars.room)
      .replace(/\{day1\}/g, vars.day1)
      .replace(/\{day2\}/g, vars.day2)
      .replace(/\{time\}/g, vars.time);
  }

  const bank = [];
  for (let i = 0; i < 120; i++) {
    const tpl = window.TOEIC_PART3_TEMPLATES[i % window.TOEIC_PART3_TEMPLATES.length];
    const vars = {
      nameM: namesM[i % namesM.length],
      nameW: namesW[(i * 3) % namesW.length],
      company: companies[(i * 7) % companies.length],
      city: cities[(i * 5) % cities.length],
      item: items[(i * 3 + 1) % items.length],
      room: rooms[i % rooms.length],
      day1: days[i % days.length][0],
      day2: days[i % days.length][1],
      time: times[i % times.length]
    };

    const turns = tpl.turns.map((t) => ({ s: t.s, t: fill(t.t, vars) }));
    const questions = tpl.questions.map((qObj, qIdx) => {
      const opts = qObj.opts.map((o) => fill(o, vars));
      const targetPos = (i + qIdx * 2) % 4;
      const correctText = opts[qObj.ans];
      opts.splice(qObj.ans, 1);
      opts.splice(targetPos, 0, correctText);
      return {
        question: fill(qObj.q, vars),
        options: opts,
        answer: targetPos,
        explanation: fill(qObj.exp, vars)
      };
    });

    bank.push({
      title: tpl.title,
      turns,
      transcript: turns.map((t) => `${t.s === 'M' ? 'Man' : 'Woman'}: ${t.t}`).join('\n'),
      questions
    });
  }
  window.TOEIC_PART3_BANK = bank;
})();
