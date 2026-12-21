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
        exp: 'Đường dây điện thoại đóng cửa vào ngày {day1} để đào tạo nhân viên thường niên ("for annual staff training").'
      },
      {
        q: 'What can callers do on the company website?',
        opts: ['Apply for a job.', 'Track shipments or request warranty replacements.', 'Download product catalogs.', 'Pay utility bills.'],
        ans: 1,
        exp: 'Khách hàng có thể theo dõi đơn hàng hoặc yêu cầu đổi bảo hành trên website.'
      },
      {
        q: 'What should callers do if they want a callback?',
        opts: ['Visit the local branch.', 'Press one to leave a voicemail.', 'Send a registered letter.', 'Call back after 6 P.M.'],
        ans: 1,
        exp: 'Nhấn phím 1 để để lại tin nhắn thoại và nhân viên sẽ gọi lại.'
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
        exp: 'Thông báo cổng khởi hành đã đổi từ Gate 12 sang Gate {gate}.'
      },
      {
        q: 'Who will board first at {time}?',
        opts: ['Passengers in row 30 and above.', 'Priority members and families with young children.', 'Travelers with connecting flights.', 'Tour groups from {city}.'],
        ans: 1,
        exp: 'Thành viên ưu tiên và gia đình có trẻ nhỏ được lên máy bay trước.'
      },
      {
        q: 'What are passengers asked to have ready?',
        opts: ['A hotel voucher.', 'A boarding pass and photo ID.', 'A luggage receipt.', 'A customs declaration form.'],
        ans: 1,
        exp: 'Hành khách được yêu cầu chuẩn bị sẵn thẻ lên máy bay và giấy tờ tùy thân có ảnh.'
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
        exp: 'Chi nhánh {city} đã vượt mục tiêu doanh số quý 18%.'
      },
      {
        q: 'What new policy is being piloted starting {day1}?',
        opts: ['Free commuter shuttles.', 'A flexible hybrid work schedule.', 'Longer lunch breaks.', 'Extended store hours.'],
        ans: 1,
        exp: 'Công ty sẽ thí điểm lịch làm việc kết hợp linh hoạt (làm từ xa vào thứ Sáu).'
      },
      {
        q: 'What are employees asked to do by tomorrow?',
        opts: ['Complete a safety survey.', 'Submit their schedule preference to their manager.', 'Update their payroll details.', 'Attend a training workshop.'],
        ans: 1,
        exp: 'Nhân viên cần gửi lựa chọn lịch làm việc cho trưởng phòng trước {time} ngày mai.'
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
        exp: 'Quảng cáo về đợt giảm giá xả kho nội thất văn phòng tại nhà.'
      },
      {
        q: 'How can customers qualify for free next-day delivery?',
        opts: ['By signing up for a newsletter.', 'By spending more than $300.', 'By ordering before noon.', 'By purchasing a bookshelf.'],
        ans: 1,
        exp: 'Khách hàng chi tiêu trên 300 đô la sẽ được giao hàng miễn phí ngày hôm sau.'
      },
      {
        q: 'When does the promotion end?',
        opts: ['Friday evening.', 'Saturday noon.', 'Sunday at {time}.', 'At the end of the month.'],
        ans: 2,
        exp: 'Chương trình kéo dài đến Chủ nhật lúc {time}.'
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
        exp: 'Hướng dẫn viên nói chuyến tham quan kéo dài 90 phút ("for the next ninety minutes").'
      },
      {
        q: 'What rule must visitors follow in the production hall?',
        opts: ['No talking loudly.', 'No flash photography.', 'No backpacks allowed.', 'No food or water.'],
        ans: 1,
        exp: 'Vì lý do an toàn, không được chụp ảnh có đèn flash trong khu sản xuất.'
      },
      {
        q: 'What can visitors do after the tour?',
        opts: ['Test a prototype car.', 'Enjoy free coffee at the rooftop café.', 'Purchase discounted electronics.', 'Meet the company founder.'],
        ans: 1,
        exp: 'Sau chuyến tham quan, khách có thể thưởng thức cà phê miễn phí tại quán cà phê sân thượng.'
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
        exp: 'Họ đã in xong 500 tờ rơi hội nghị ("five hundred conference brochures").'
      },
      {
        q: 'Why is the speaker calling?',
        opts: ['The print order is delayed.', 'A suite number is missing from the address.', 'The invoice was not paid.', 'The color ink ran out.'],
        ans: 1,
        exp: 'Địa chỉ giao hàng bị thiếu số phòng/suite ("the suite number was missing").'
      },
      {
        q: 'What does the speaker ask the listener to do?',
        opts: ['Pick up the boxes personally.', 'Email a new brochure layout.', 'Call back before {time} today.', 'Confirm the invoice total.'],
        ans: 2,
        exp: 'Anh ấy nhờ gọi lại vào máy lẻ 214 trước {time} hôm nay.'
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
        exp: 'Sự kiện nhằm vinh danh Tiến sĩ Kenji Sato với giải thưởng Thành tựu Đổi mới Trọn đời.'
      },
      {
        q: 'What is mentioned about Dr. Sato?',
        opts: ['He founded the company in 1995.', 'He mentored over forty junior engineers.', 'He is relocating to London.', 'He wrote a bestselling book.'],
        ans: 1,
        exp: 'Ông đã dẫn dắt 3 đột phá năng lượng sạch và cố vấn hơn 40 kỹ sư trẻ.'
      },
      {
        q: 'What will happen immediately next?',
        opts: ['Dinner will be served.', 'A short tribute video will be played.', 'Guests will ask questions.', 'The CEO will give a financial report.'],
        ans: 1,
        exp: 'Ngay trước khi ông lên sân khấu, khán giả sẽ xem một đoạn video tri ân ngắn.'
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
        exp: 'Thông báo dành cho người mua sắm (shoppers), quầy thanh toán và trang phục mùa xuân → Cửa hàng bách hóa.'
      },
      {
        q: 'Where should shoppers go to pay?',
        opts: ['The customer service desk.', 'The checkout registers on the first floor.', 'The second-floor lounge.', 'The parking garage kiosk.'],
        ans: 1,
        exp: 'Khách hàng được hướng dẫn mang đồ ra quầy thanh toán ở tầng 1.'
      },
      {
        q: 'What benefit do loyalty cardholders receive today?',
        opts: ['Free gift wrapping.', 'Double reward points on spring apparel.', 'A complimentary coffee.', 'Free home delivery.'],
        ans: 1,
        exp: 'Chủ thẻ thành viên được tích điểm thưởng gấp đôi cho trang phục mùa xuân hôm nay.'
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
        exp: 'Tàu trễ khoảng 10 phút do kiểm tra đường ray định kỳ ("routine track inspections").'
      },
      {
        q: 'What reassurance is given about connecting buses?',
        opts: ['Buses will wait an extra hour.', 'Existing tickets remain valid for connecting buses.', 'Taxis are provided free of charge.', 'Passengers will receive a 50% refund.'],
        ans: 1,
        exp: 'Tất cả vé vẫn có hiệu lực cho các tuyến xe buýt kết nối tại ga trung tâm.'
      },
      {
        q: 'What are passengers asked to do?',
        opts: ['Move to the front cars.', 'Keep luggage out of the aisles.', 'Show ID at the next stop.', 'Purchase a transfer voucher.'],
        ans: 1,
        exp: 'Hành khách được yêu cầu không để hành lý chắn lối đi.'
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
