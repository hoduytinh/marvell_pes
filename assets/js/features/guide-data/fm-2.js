// Guide data (rendered by features/guide.js): Player form tab (2/2): Master League, other factors, team selection, myths, open questions, sources.
window.GD_DATA = window.GD_DATA || {};

GD_DATA.fm5 = {
  icon: "🏟️", num: 5, short: "Master League",
  title: { vi: "Phong độ ở Master League", en: "Form in Master League" },
  lead: { vi: "Team Role tác động đến mũi tên, và phong độ giúp cầu thủ phát triển.", en: "Team Roles that move arrows, and how form feeds development." },
  secs: [
    { num: "5.1", icon: "🎭", title: { vi: "Team Role ảnh hưởng phong độ", en: "Team Roles that affect form" }, blocks: [
      { t: "p", text: { vi: "Một số Team Role (đời PES 2018–2019) tác động trực tiếp đến mũi tên của cầu thủ hoặc cả đội.", en: "Some Team Roles (PES 2018–2019 era) directly affect the arrows of a player or the whole team." } },
      { t: "cards", cols: 3, items: [
        { icon: "🎖️", title: "Leader", badge: { vi: "Nhỏ", en: "Small" }, text: { vi: "Tăng phong độ nhẹ ở trận lớn.", en: "Small form boost in big matches." } },
        { icon: "🪖", title: "General, Workhorse, Fighter", badge: { vi: "Trung bình", en: "Medium" }, text: { vi: "Tăng phong độ vừa ở trận lớn. Làm đội trưởng thì đồng đội ít mệt hơn (General, Workhorse).", en: "Medium form boost in big matches. As captain, teammates tire less (General, Workhorse)." } },
        { icon: "⭐", title: "Key Player, Hero, Conductor, Virtuoso, Superstar", badge: { vi: "Nhỏ → lớn", en: "Small → large" }, text: { vi: "Tăng phong độ ở mọi trận. Riêng Hero: phong độ của anh ta ảnh hưởng cả đồng đội.", en: "Form boost in every match. Hero: his form also affects teammates." } },
        { icon: "🏛️", title: "Bandiera, Legend", badge: { vi: "Lớn", en: "Large" }, text: { vi: "Tăng phong độ lớn.", en: "Large form boost." } },
        { icon: "😈", title: "Bad Boy", bad: true, badge: { vi: "Rủi ro", en: "Risky" }, text: { vi: "Điểm trận trước ảnh hưởng phong độ trận sau. Ở bản 2019 còn làm giảm phong độ đồng đội.", en: "His last match rating affects his next form. In 2019 he also lowers teammates' form." } },
        { icon: "🎲", title: "Risk-Taker", badge: "Team Spirit", text: { vi: "Phong độ tốt làm tăng Team Spirit, phong độ xấu làm giảm.", en: "Good form raises Team Spirit; bad form lowers it." } }
      ] }
    ], src: ["neoCond", "neoRole"] },
    { num: "5.2", icon: "🌱", title: { vi: "Phong độ và phát triển cầu thủ", en: "Form and player development" }, blocks: [
      { t: "list", items: [
        { icon: "📈", text: { vi: "Đang phong độ tốt và chơi tốt có thể nhận thêm điểm phát triển (PES 2017).", en: "Good form plus good play can earn extra growth points (PES 2017)." } },
        { icon: "🌱", text: { vi: "Phát triển = tập luyện + thời gian thi đấu + điểm trận tốt.", en: "Growth = training + game time + good match ratings." } }
      ] }
    ], src: ["manual17", "opsMl"] }
  ]
};

GD_DATA.fm6 = {
  icon: "⚙️", num: 6, short: { vi: "Yếu tố khác", en: "Other factors" },
  title: { vi: "Các yếu tố khác nhân cùng mũi tên", en: "Other factors that multiply with the arrow" },
  lead: { vi: "Thể lực, vị trí, Super-sub và cách chúng cộng dồn.", en: "Stamina, position, Super-sub and how they stack." },
  secs: [
    { num: "6.1", icon: "🔋", title: { vi: "Thể lực và mệt mỏi", en: "Stamina and fatigue" }, blocks: [
      { t: "p", text: { vi: "Theo nghiên cứu engine có **hai hệ thống mệt mỏi** riêng biệt:", en: "Per the engine research there are **two separate fatigue systems**:" } },
      { t: "cards", cols: 2, items: [
        { icon: "📉", title: { vi: "Hao hụt chỉ số liên tục (lớp 5)", en: "Continuous stat drain (layer 5)" }, text: { vi: "Chỉ số giảm dần theo thể lực. Physical Contact, Balance và Acceleration giảm trước trong 31 phút đầu.", en: "Stats drop with stamina. Physical Contact, Balance and Acceleration drop first, in the first 31 minutes." } },
        { icon: "⚠️", title: { vi: "Giảm chất lượng theo ngưỡng", en: "Threshold drop" }, bad: true, text: { vi: "Mất từ 60% thể lực trở lên: chất lượng quyết định và độ chính xác giảm 1 mức (rất mệt thì hơn). Không có chỉ báo nào trên màn hình.", en: "After losing 60% stamina or more, decision quality and accuracy fall one level (more when very tired). There is no on-screen indicator." } }
      ] },
      { t: "h", text: { vi: "Ngưỡng thể lực bị mất trước khi chất lượng giảm", en: "Stamina lost before quality drops" } },
      { t: "bars", items: [
        { icon: "🙂", label: { vi: "Không Captaincy, không Fighting Spirit", en: "No Captaincy, no Fighting Spirit" }, v: 60 },
        { icon: "©️", label: { vi: "Đội trưởng có Captaincy", en: "Captain has Captaincy" }, v: 70, text: { vi: "Áp dụng cho cả đội", en: "Applies to the whole team" } },
        { icon: "🔥", label: { vi: "Cầu thủ có Fighting Spirit", en: "Player has Fighting Spirit" }, v: 75 },
        { icon: "💪", label: { vi: "Cả hai", en: "Both" }, v: 85 }
      ] },
      { t: "list", items: [
        { icon: "🐞", text: { vi: "Hệ thống tinh thần đội thay đổi theo diễn biến trận có trong code nhưng bị lỗi; chỉ Captaincy và Fighting Spirit có tác dụng.", en: "A dynamic team-morale system exists in code but is bugged; only Captaincy and Fighting Spirit work." } },
        { icon: "🔋", text: { vi: "Không nên cho đá chính cầu thủ dưới **60%** thể lực: sẽ hết sức khoảng phút 60.", en: "Don't start players under **60%** stamina: they run out around the 60th minute." } },
        { icon: "📆", text: { vi: "Mệt mỏi tích lũy qua các trận.", en: "Fatigue builds up over matches." } },
        { icon: "💬", text: { vi: "Kinh nghiệm cá nhân: mũi tên xấu thì hụt hơi khoảng phút 70. Engine không xác nhận việc mất thể lực nhanh hơn.", en: "Anecdote: on a bad arrow players run out of breath around the 70th minute. The engine doesn't confirm faster drain." } }
      ] }
    ], src: ["aoba", "pmTac", "wepesBal", "mcStamina", "efbForm"] },
    { num: "6.2", icon: "📌", title: { vi: "Đá trái vị trí", en: "Playing out of position" }, blocks: [
      { t: "p", text: { vi: "Hệ số theo mức quen vị trí (A = tự nhiên). Lưu ý nhóm ở đây **khác** nhóm của mũi tên.", en: "Multipliers by position proficiency (A = natural). Note the groups here **differ** from the arrow groups." } },
      { t: "amatrix", base: 90, compact: true, first: { vi: "Chỉ số", en: "Attribute" }, cols: [
        { k: "A", c: "t", name: { vi: "Tự nhiên", en: "Natural" } }, { k: "B", c: "o", name: { vi: "Khá", en: "Fair" } }, { k: "C", c: "r", name: { vi: "Kém", en: "Poor" } }
      ], groups: [
        { n: 0, label: { vi: "Nhóm 0 · Kỹ thuật, tốc độ", en: "Group 0 · Technique, pace" }, mul: [1, 0.92, 0.80],
          stats: ["Dribbling", "Ball Control", "Finishing", "Low Pass", "Lofted Pass", "Heading", "Ball Winning", "Set Piece Taking", "Curl", "Speed", "Jump"] },
        { n: 1, label: { vi: "Nhóm 1 · Nhận thức, lực sút, tăng tốc, thủ môn", en: "Group 1 · Awareness, Kicking Power, Acceleration, GK" }, mul: [1, 0.94, 0.82],
          stats: ["Offensive Awareness", "Defensive Awareness", "Kicking Power", "Acceleration", { vi: "Chỉ số thủ môn", en: "GK stats" }] },
        { n: 2, label: { vi: "Nhóm 2 · Thể chất", en: "Group 2 · Physical" }, mul: [1, 0.96, 0.84], stats: ["Physical Contact", "Balance", "Stamina"] }
      ] },
      { t: "list", items: [
        { icon: "↔️", text: { vi: "Trái và phải tính riêng.", en: "Left and right count separately." } },
        { icon: "🧮", text: { vi: "Ví dụ: tiền đạo mức C đá trung vệ, Speed 90 còn khoảng **72**.", en: "Example: a C-level striker at centre-back, Speed 90 drops to about **72**." } },
        { icon: "📊", text: { vi: "Overall hiển thị cũng giảm.", en: "The displayed Overall drops too." } }
      ] }
    ], src: ["aoba", "pmTop"] },
    { num: "6.3", icon: "⚡", title: { vi: "Super-sub (vào sân từ hiệp 2 hoặc hiệp phụ)", en: "Super-sub (from the 2nd half or extra time)" }, blocks: [
      { t: "amatrix", base: 85, compact: true, cols: [{ k: "⚡", c: "t", name: "Super-sub" }], groups: [
        { n: 1, label: { vi: "Nhận thức, lực sút, tốc độ", en: "Awareness, power, pace" }, mul: [1.064], stats: ["Offensive Awareness", "Defensive Awareness", { vi: "Chỉ số thủ môn", en: "GK stats" }, "Kicking Power", "Speed", "Acceleration", "Jump"] },
        { n: 2, label: { vi: "Kỹ thuật", en: "Technique" }, mul: [1.048], stats: ["Dribbling", "Ball Control", "Finishing", "Low Pass", "Lofted Pass", "Heading", "Ball Winning", "Set Piece Taking", "Curl"] },
        { n: 3, label: { vi: "Thể chất", en: "Physical" }, mul: [1.03], stats: ["Physical Contact", "Balance", "Stamina"] }
      ] },
      { t: "tip", text: { vi: "Tight Possession và Aggression không được cộng. Hữu ích nhất cho cầu thủ chỉ số **75–94** (gần 99 thì bị chặn).", en: "Tight Possession and Aggression get nothing. Most useful for players rated **75–94** (near 99 it's capped)." } }
    ], src: ["aoba"] },
    { num: "6.4", icon: "🔗", title: { vi: "Cộng dồn các yếu tố", en: "Stacking the factors" }, blocks: [
      { t: "p", text: { vi: "Các hệ số nhân với nhau. Ví dụ với Finishing (nhóm 2 của mũi tên, nhóm 0 của vị trí):", en: "The multipliers multiply. Example with Finishing (arrow group 2, position group 0):" } },
      { t: "calc", items: [
        { icon: "🔴", label: { vi: "Terrible + đá vị trí mức C", en: "Terrible + C-level position" }, base: 85, parts: [["Terrible", 0.88], [{ vi: "Vị trí C", en: "Position C" }, 0.80]] },
        { icon: "🟢", label: { vi: "Top + vị trí tự nhiên", en: "Top + natural position" }, base: 85, parts: [["Top", 1.09], [{ vi: "Vị trí A", en: "Position A" }, 1]] }
      ] },
      { t: "key", text: { vi: "Cùng một cầu thủ 85: từ **≈ 59** đến **≈ 92** tùy mũi tên và vị trí.", en: "The same 85-rated player: from **≈ 59** to **≈ 92** depending on arrow and position." } }
    ], src: ["aoba"] }
  ]
};

GD_DATA.fm7 = {
  icon: "📋", num: 7, short: { vi: "Chọn đội hình", en: "Team selection" },
  title: { vi: "Chọn đội hình theo phong độ", en: "Picking the team by form" },
  lead: { vi: "Thứ tự ưu tiên, xử lý từng tình huống và cách xem phong độ.", en: "Priorities, what to do in each situation and how to check form." },
  secs: [
    { num: "7.1", icon: "🥇", title: { vi: "Thứ tự ưu tiên", en: "Priority order" }, blocks: [
      { t: "flow", items: [
        { icon: "🏹", title: { vi: "1. Mũi tên", en: "1. Arrow" }, text: { vi: "Tránh Poor, Terrible ở vị trí quan trọng", en: "Avoid Poor/Terrible in key positions" } },
        { icon: "🔋", title: { vi: "2. Thể lực", en: "2. Stamina" }, text: { vi: "Từ 60% trở lên để đá chính", en: "60%+ to start" } },
        { icon: "📊", title: { vi: "3. Chỉ số tổng", en: "3. Overall" }, text: { vi: "Chỉ để phân định cuối cùng", en: "Only as the tie-breaker" } }
      ] },
      { t: "key", text: { vi: "Cầu thủ trung bình đang phong độ cao tốt hơn cầu thủ giỏi trong ngày tồi.", en: "An average player in top form beats a great player on a bad day." } },
      { t: "p", text: { vi: "Ngoại lệ: ngôi sao có mũi tên Top có thể đá chính dù hơi mệt trong trận lớn; ghi bàn sớm rồi thay ra.", en: "Exception: a star on a Top arrow can start a big match slightly tired; score early, then sub him off." } }
    ], src: ["pmTac"] },
    { num: "7.2", icon: "🧭", title: { vi: "Từng tình huống", en: "Situation by situation" }, blocks: [
      { t: "qa", items: [
        { icon: "🔻", q: { vi: "Cầu thủ đá chính có mũi tên Poor hoặc Terrible", en: "A starter is on Poor or Terrible" }, a: { vi: "Thay bằng dự bị cùng vị trí có mũi tên Normal trở lên, đặc biệt ở hàng thủ và thủ môn.", en: "Replace him with a Normal-or-better backup in the same position, especially in defence and in goal." } },
        { icon: "⚖️", q: { vi: "Hai cầu thủ ngang nhau", en: "Two similar players" }, a: { vi: "Chọn người có mũi tên tốt hơn, rồi xét thể lực.", en: "Pick the better arrow, then look at stamina." } },
        { icon: "⏳", q: { vi: "Mũi tên Top nhưng thể lực dưới 60%", en: "Top arrow but stamina under 60%" }, a: { vi: "Cho đá chính nhưng lên kế hoạch thay ra khoảng phút 50–60.", en: "Start him, but plan to sub him around the 50–60th minute." } },
        { icon: "🪑", q: { vi: "Ghế dự bị", en: "The bench" }, a: { vi: "Đủ người cho mọi vị trí; thủ môn dự bị cũng quan trọng.", en: "Cover every position; the backup goalkeeper matters too." } },
        { icon: "✍️", q: { vi: "Mua cầu thủ ở Master League", en: "Signing players in Master League" }, a: { vi: "Ưu tiên Form 6–8 cho các vị trí then chốt.", en: "Prefer Form 6–8 for key positions." } },
        { icon: "©️", q: { vi: "Chọn đội trưởng", en: "Choosing the captain" }, a: { vi: "Chọn người có Captaincy (nâng ngưỡng mệt của cả đội lên 70%). Kiểm tra lại băng đội trưởng sau khi xoay vòng đội hình.", en: "Pick a Captaincy player (raises the whole team's fatigue threshold to 70%). Recheck the armband after rotating the squad." } },
        { icon: "🏃", q: { vi: "Vị trí phải chạy nhiều", en: "High-running roles" }, a: { vi: "Ưu tiên cầu thủ có Fighting Spirit (ngưỡng 75%).", en: "Prefer players with Fighting Spirit (75% threshold)." } }
      ] }
    ], src: ["pmTop", "aoba"] },
    { num: "7.3", icon: "👀", title: { vi: "Cách xem phong độ", en: "How to check form" }, blocks: [
      { t: "steps", items: [
        { vi: "Vào `Game Plan`, đổi chế độ hiển thị sang `Form / Stamina`.", en: "Open `Game Plan` and switch the view to `Form / Stamina`." },
        { vi: "Xem Form 1–8 trên thẻ cầu thủ hoặc trên pesdb.net.", en: "Check Form 1–8 on the player card or on pesdb.net." },
        { vi: "Để ý mũi tên sau khi ghi bàn hoặc mắc lỗi.", en: "Watch the arrows after goals or mistakes." }
      ] }
    ], src: ["manual19", "mcForm"] },
    { num: "7.4", icon: "🤝", title: { vi: "Giải đấu nội bộ và cộng đồng", en: "Local and community tournaments" }, blocks: [
      { t: "list", items: [
        { icon: "🎲", text: { vi: "Mũi tên ngẫu nhiên theo Form, nên thống nhất luật từ trước: kiểm tra mũi tên hai đội ở `Game Plan`, hoặc dùng cầu thủ Form cao.", en: "Arrows are random per Form, so agree on rules first: check both teams' arrows in `Game Plan`, or use high-Form players." } },
        { icon: "❓", text: { vi: "Chưa xác minh được có tùy chọn tắt phong độ hay không (hãy xem `Match Settings` hoặc `Edit Mode`).", en: "Unverified whether form can be turned off (check `Match Settings` or `Edit Mode`)." } }
      ] }
    ] }
  ]
};

GD_DATA.fm8 = {
  icon: "🧠", num: 8, short: { vi: "Hiểu lầm", en: "Myths" },
  title: { vi: "Những hiểu lầm thường gặp", en: "Common myths" },
  lead: { vi: "9 điều hay nghe nhưng không đúng.", en: "9 things you'll hear that aren't true." },
  secs: [
    { num: "8", icon: "🧠", title: { vi: "Hiểu lầm và thực tế", en: "Myth vs reality" }, blocks: [
      { t: "qa", myth: true, items: [
        { icon: "8️⃣", q: { vi: "Form 8 là đang phong độ tốt nhất.", en: "Form 8 means best form." }, a: { vi: "Form là độ ổn định. Mũi tên mới là phong độ trận đó.", en: "Form is consistency. The arrow is this match's form." } },
        { icon: "💯", q: { vi: "Top đẩy chỉ số vượt 99.", en: "Top pushes stats past 99." }, a: { vi: "Engine chặn ở 99.", en: "The engine caps at 99." } },
        { icon: "⚖️", q: { vi: "Lên và xuống bằng nhau.", en: "Up and down are symmetric." }, a: { vi: "Terrible −16% so với Top +12%.", en: "Terrible −16% versus Top +12%." } },
        { icon: "🤏", q: { vi: "Mũi tên ảnh hưởng không đáng kể.", en: "Arrows barely matter." }, a: { vi: "Chênh 28% (95 → 79 hoặc → 99).", en: "A 28% swing (95 → 79 or → 99)." } },
        { icon: "📊", q: { vi: "Chỉ cần nhìn Overall.", en: "Overall is enough." }, a: { vi: "Một cầu thủ 85 mũi tên Terrible có thể kém hơn cầu thủ 78 mũi tên Normal.", en: "An 85 on Terrible can be worse than a 78 on Normal." } },
        { icon: "🅰️", q: { vi: "Hạng A–E vẫn còn tác dụng.", en: "A–E grades still apply." }, a: { vi: "Máy chủ đã đóng; mũi tên tính từ Form.", en: "The servers are closed; arrows come from Form." } },
        { icon: "🔋", q: { vi: "Phong độ và thể lực là một.", en: "Form and stamina are the same." }, a: { vi: "Hai hệ thống riêng.", en: "Two separate systems." } },
        { icon: "🔒", q: { vi: "Mũi tên cố định cả trận.", en: "The arrow stays fixed all match." }, a: { vi: "Tài liệu PES 2017/2018 nói đổi được 1 mức; chưa xác nhận cho 2021.", en: "PES 2017/2018 docs say it can move 1 level; unconfirmed for 2021." } },
        { icon: "📋", q: { vi: "Mọi chỉ số đều bị ảnh hưởng.", en: "Every stat is affected." }, a: { vi: "Chỉ 23 chỉ số trong bảng; không có Tight Possession, Aggression, Weak Foot, Form, Injury Resistance.", en: "Only the 23 listed stats; not Tight Possession, Aggression, Weak Foot, Form or Injury Resistance." } }
      ] }
    ], src: ["aoba", "neoCond", "manual17"] }
  ]
};

GD_DATA.fm9 = {
  icon: "🔍", num: 9, short: { vi: "Chưa rõ", en: "Open questions" },
  title: { vi: "Những điểm chưa rõ", en: "Open questions" },
  lead: { vi: "Các câu hỏi chưa có nguồn chắc chắn cho PES 2021.", en: "Questions without a solid PES 2021 source yet." },
  secs: [
    { num: "9", icon: "🔍", title: { vi: "Cần kiểm chứng thêm", en: "Needs more testing" }, blocks: [
      { t: "list", items: [
        { icon: "🎲", text: { vi: "Thuật toán chính xác Form → mũi tên trên console.", en: "The exact Form → arrow algorithm on console." } },
        { icon: "🔄", text: { vi: "Mũi tên có đổi trong trận ở PES 2021 không.", en: "Whether arrows change during a PES 2021 match." } },
        { icon: "📐", text: { vi: "Hệ số Good: engine +6/+5/+3% hay PES 6 +6,4/+4,8/+3%.", en: "Good multipliers: engine +6/+5/+3% or PES 6 +6.4/+4.8/+3%." } },
        { icon: "🩹", text: { vi: "Hệ số khi bị thương và đang hồi phục.", en: "Injured and recovering multipliers." } },
        { icon: "🔬", text: { vi: "Độ chính xác của nghiên cứu engine (một người làm, vẫn đang hoàn thiện).", en: "How accurate the engine research is (one person, still in progress)." } },
        { icon: "🎨", text: { vi: "Màu mũi tên ở từng chế độ.", en: "Arrow colours in each mode." } }
      ] },
      { t: "tip", text: { vi: "Tự kiểm tra: ghi lại Form và mũi tên của vài cầu thủ qua nhiều trận, hoặc so chỉ số trong trận ở các mũi tên khác nhau.", en: "Test it yourself: log Form and arrows for a few players over many matches, or compare in-match stats across arrows." } }
    ] }
  ]
};

GD_DATA.fm10 = {
  icon: "📚", ref: true, short: { vi: "Nguồn", en: "Sources" },
  title: { vi: "Nguồn tham khảo", en: "Sources" },
  lead: { vi: "Xếp theo mức tin cậy.", en: "Grouped by reliability." },
  secs: [
    { icon: "🔗", title: { vi: "Theo độ tin cậy", en: "By reliability" }, blocks: [
      { t: "links", groups: [
        { icon: "📘", title: { vi: "Chính thức hoặc gần chính thức", en: "Official or near-official" }, level: "hi", text: { vi: "Sách hướng dẫn Konami và wiki tổng hợp từ sách.", en: "Konami manuals and a wiki built from them." }, k: ["manual19", "manual17", "neoCond", "neoRole", "neoMyclub"] },
        { icon: "🔬", title: { vi: "Nghiên cứu engine", en: "Engine research" }, level: "hi", text: { vi: "Cụ thể nhất, nhưng một người làm và chưa được Konami xác nhận.", en: "Most concrete, but one person's work, not confirmed by Konami." }, k: ["aoba"] },
        { icon: "👥", title: { vi: "Hướng dẫn và thử nghiệm cộng đồng", en: "Community guides and tests" }, level: "mid", text: { vi: "Một số bài cho PES Mobile hoặc PES 2018–2019.", en: "Some are for PES Mobile or PES 2018–2019." },
          k: ["mcForm", "mcStamina", "wepesHanabi", "pmobCond", "pmobGuide", "wepesLive", "wepesTop", "wepesFlash", "wepesMcForm", "wepesBal", "efbForm", "pmTac", "pmTop", "pmMyclub", "opsMl", "evoForm"] }
      ] }
    ] }
  ]
};
