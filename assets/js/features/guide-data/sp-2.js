// Guide data: Set pieces tab (parts 6–11, sources). Source: "Chiến thuật bóng cố định PES 2021".
window.GD_DATA = window.GD_DATA || {};

GD_DATA.sp6 = {
  icon: "⚪", num: 6, short: { vi: "Phạt đền", en: "Penalties" },
  title: { vi: "Phạt đền", en: "Penalties" },
  lead: { vi: "Sút: hướng, lực, Panenka. Bắt: di chuyển, thời điểm, tâm lý.", en: "Taking: direction, power, Panenka. Saving: movement, timing, mind games." },
  secs: [
    { num: "6.1", icon: "🦶", title: { vi: "Khi sút", en: "Taking one" }, blocks: [
      { t: "steps", title: { vi: "Ba bước (PES Mastery)", en: "Three steps (PES Mastery)" }, items: [
        { vi: "Đẩy {{LS}} về hướng muốn sút (4 góc, hoặc để yên để sút giữa).", en: "Push {{LS}} where you want it (4 corners, or leave it for the middle)." },
        { vi: "Giữ cần ở hướng đó và lên lực: **½ – ¾** thanh; nhắm góc thấp có thể lên lực nhiều hơn góc cao.", en: "Hold that direction and charge: **½ – ¾** bar; low corners can take more power than high ones." },
        { vi: "Thả cần và nút, sẵn sàng đá bồi nếu thủ môn cản ra.", en: "Release stick and button, be ready for the rebound." }
      ] },
      { t: "spots", fig: "goal", items: [
        { at: [[17, 13], [83, 13]], label: { vi: "Góc cao", en: "High corners" }, pw: [0.5, 0.75], pwl: "½ – ¾" },
        { at: [[17, 34], [83, 34]], label: { vi: "Góc thấp", en: "Low corners" }, text: { vi: "Có thể lên lực nhiều hơn góc cao.", en: "Can take more power than high corners." }, pw: [0.5, 0.85], pwl: { vi: "½ – ¾, có thể hơn", en: "½ – ¾, can go higher" } },
        { at: [50, 24], label: { vi: "Giữa khung thành", en: "Middle" }, text: { vi: "Để yên cần trái.", en: "Leave the left stick neutral." } }
      ] },
      { t: "cards", cols: 3, items: [
        { icon: "⭕", title: { vi: "Vòng dẫn hướng", en: "Aiming circle" }, text: { vi: "Giữ {{R1|RB}} để hiện vòng dự đoán. Tập với nó, rồi tắt để không lộ ý định.", en: "Hold {{R1|RB}} to show the prediction circle. Practise with it, then turn it off so you don't give it away." } },
        { icon: "🪶", title: "Panenka", text: { vi: "Giữ {{L1|LB}} trước khi lên lực. Bấm giữa hoặc sang hai bên (hai bên khó cản vì quỹ đạo lạ). Konami: dễ bị cản nếu thủ môn đọc được, nhưng gây bất ngờ rất tốt.", en: "Hold {{L1|LB}} before charging. Middle or to the sides (sides are hard to save). Konami: easy to stop if read, but a great surprise." } },
        { icon: "🔄", title: { vi: "Chọn người sút", en: "Pick the taker" }, text: { vi: "{{Select|View}}, chọn người có điểm phạt đền cao nhất.", en: "{{Select|View}}, pick the best penalty rating." } }
      ] }
    ], src: ["pmPen", "rs101", "konSet"] },
    { num: "6.2", icon: "🧤", title: { vi: "Khi bắt", en: "Saving one" }, blocks: [
      { t: "list", items: [
        { icon: "↔️", text: { vi: "Trước khi sút: dùng {{LS}} di chuyển thủ môn dọc vạch gôn (Konami: chỉnh được đến khi người sút đá).", en: "Before the kick: move the keeper along the line with {{LS}} (Konami: until the ball is struck)." } },
        { icon: "⏱️", text: { vi: "Đoán cú mạnh, nhanh → đẩy cần khi cầu thủ đang chạy đà. Đoán cú nhẹ → chờ sát lúc đá. Konami: đẩy trước khi đá để chống cú mạnh, sau khi đá để phản ứng cú nhẹ.", en: "Expect a hard one → push during the run-up. Expect a soft one → wait until the kick. Konami: before the kick against power, after it to react to soft shots." } },
        { icon: "↙️", text: { vi: "Đẩy **hết cỡ** về đúng góc (ví dụ chếch xuống trái cho góc thấp trái). Chỉ đẩy ngang hoặc lên thì bóng lọt dưới người.", en: "Push **fully** into the corner (e.g. down-left for low left). Only sideways or up lets it under you." } },
        { icon: "🧠", text: { vi: "Tâm lý: dịch thủ môn lệch một bên để mời đối thủ sút sang bên kia, hoặc ngược lại.", en: "Mind games: shade to one side to invite a shot to the other, or the reverse." } }
      ] }
    ], src: ["pmPen", "konSet"] }
  ]
};

GD_DATA.sp7 = {
  icon: "🙌", num: 7, short: { vi: "Ném biên", en: "Throw-ins" },
  title: { vi: "Ném biên", en: "Throw-ins" },
  lead: { vi: "Ném ngắn, ném vào khoảng trống, ném dài và cách vận dụng.", en: "Short, into space, long, and how to use them." },
  secs: [
    { num: "7.1", icon: "🎮", title: { vi: "Ba kiểu ném", en: "Three throws" }, blocks: [
      { t: "controls", rows: [
        [{ vi: "Ném ngắn: giữ bóng, xây dựng lại từ biên", en: "Short: keep the ball, rebuild from the flank" }, "✕", "A", "👟"],
        [{ vi: "Ném vào khoảng trống: winger nhanh đứng **trước** hậu vệ cuối cùng (không phải sau lưng), bóng vào khoảng trống sau lưng hậu vệ", en: "Into space: a quick winger stands **in front of** the last defender (not behind), ball goes into the space behind him" }, "△", "Y", "💨"],
        [{ vi: "Ném dài vào vòng cấm: cho người cao đánh đầu; không quá sát thủ môn để khỏi bị đấm", en: "Long into the box: for a tall header; not too close to the keeper or he punches it" }, "○", "B", "🚀"]
      ] },
      { t: "note", text: { vi: "Phím từ PES Expert (PES 2017); PES 2021 có thể giống nhưng cần xác nhận. Từ PES 2017 có thanh lực để chọn độ xa (Neoseeker, PES đời cũ).", en: "Keys from PES Expert (PES 2017); PES 2021 is probably the same but unconfirmed. Since PES 2017 a power gauge sets the distance (Neoseeker, older PES)." } }
    ], src: ["pexThrow", "pmThrow", "neoThrow"] },
    { num: "7.2", icon: "🧭", title: { vi: "Cách vận dụng", en: "How to use them" }, blocks: [
      { t: "cards", cols: 3, items: [
        { icon: "⭐", title: "Long Throw", text: { vi: "Chọn người ném bằng {{Select|View}}. Cầu thủ có kỹ năng `Long Throw` có dấu sao, ném xa đến khoảng **20m**.", en: "Pick the thrower with {{Select|View}}. Players with `Long Throw` have a star and throw up to about **20m**." } },
        { icon: "🥅", title: { vi: "Gần vòng cấm", en: "Near the box" }, text: { vi: "Ném dài vào khu 5m50 / vòng cấm. Neoseeker: thủ môn hiếm khi ra, hậu vệ kèm không kỹ, dễ có cú đánh đầu gần.", en: "Long throw into the 6-yard area / box. Neoseeker: keepers rarely come, defenders mark loosely, so close headers happen." } },
        { icon: "⚡", title: { vi: "Ném nhanh", en: "Quick throws" }, text: { vi: "Bắt đối thủ chưa tổ chức. Người nhận tạo khoảng trống, người ném nhanh vào sân hỗ trợ. Ném vào chân hoặc dọc biên là ít rủi ro nhất.", en: "Catch them unset. Receiver makes space, thrower steps in to support. To feet or down the line is lowest risk." } },
        { icon: "🔀", title: { vi: "Đổi cánh", en: "Switch play" }, text: { vi: "Ném ngắn rồi chuyền bổng sang cánh còn lại.", en: "Short throw, then a lofted switch." } },
        { icon: "🛡️", title: { vi: "Khi phòng ngự", en: "Defending" }, text: { vi: "Kèm sát người nhận. Ném dài vào vòng cấm: đặt người cao bảo vệ khu 5m50.", en: "Mark the receiver tight. Long throw into the box: put a tall man on the 6-yard area." } }
      ] }
    ], src: ["pexThrow", "pmThrow", "neoThrow", "scwThrow"] }
  ]
};

GD_DATA.sp8 = {
  icon: "🧤", num: 8, short: { vi: "Phát bóng", en: "Goal kicks" },
  title: { vi: "Phát bóng và thủ môn phát lại", en: "Goal kicks and keeper distribution" },
  lead: { vi: "Ngắn hay dài, các cách thủ môn đưa bóng vào cuộc và khi nào dùng.", en: "Short or long, the keeper's distribution options and when to use them." },
  secs: [
    { num: "8.1", icon: "🦵", title: { vi: "Phát bóng (goal kick)", en: "Goal kick" }, blocks: [
      { t: "table", head: [{ vi: "Lựa chọn", en: "Option" }, { vi: "Cách làm", en: "How" }, { vi: "Ưu và nhược", en: "Pros and cons" }], rows: [
        [{ vi: "👟 Ngắn cho hậu vệ", en: "👟 Short to a defender" }, { vi: "{{✕|A}}; hướng bằng {{RS}}.", en: "{{✕|A}}; aim with {{RS}}." }, { vi: "Giữ bóng gần như chắc chắn, nhưng chậm, dễ đoán, mời đối thủ ép cao.", en: "Near-certain possession, but slow, predictable, invites a high press." }],
        [{ vi: "🚀 Phát dài", en: "🚀 Long" }, { vi: "{{○|B}}; độ cao bằng {{LS}}, hướng bằng {{RS}}.", en: "{{○|B}}; height with {{LS}}, direction with {{RS}}." }, { vi: "Lên nhanh nhưng dễ mất bóng nếu không ai chiếm ưu thế trên không.", en: "Fast, but easily lost without an aerial winner." }],
        [{ vi: "📡 Dài cho người tự do", en: "📡 Long to a free man" }, { vi: "Nhìn radar tìm đồng đội xa đối thủ (thường tiền vệ cánh / winger), hoặc dùng {{RS}} chuyển sang cầu thủ, chạy ra chỗ trống rồi chuyền bổng.", en: "Use the radar for a team-mate away from opponents (often a wide man), or switch with {{RS}}, move into space, then loft it." }, { vi: "Cân bằng tốc độ và an toàn.", en: "Balances speed and safety." }],
        [{ vi: "🔧 Đổi đội hình", en: "🔧 Change shape" }, { vi: "{{L1|LB}} đổi giữa đẩy người lên nhận bóng dài và gọi hậu vệ về nhận ngắn.", en: "{{L1|LB}} toggles between pushing men up for long and dropping defenders for short." }, { vi: "Chủ động bố trí trước khi phát.", en: "Set up before you kick." }]
      ] },
      { t: "tip", text: { vi: "Xen kẽ ngắn và dài, thậm chí phát dài ngay sau khi gọi hậu vệ về, để đối thủ không đoán được.", en: "Mix short and long, even go long right after dropping the defenders, so they can't read it." } }
    ], src: ["pmGoalKick", "pmGk"] },
    { num: "8.2", icon: "🧤", title: { vi: "Thủ môn phát lại sau khi bắt bóng", en: "Keeper distribution after a catch" }, blocks: [
      { t: "controls", rows: [
        [{ vi: "Ném: hậu vệ rảnh, không bị ép. An toàn nhất", en: "Throw: free defender, no press. Safest" }, "✕", "A", "🤾"],
        [{ vi: "Ném vào khoảng trống: winger / hậu vệ cánh có chỗ chạy. Đừng ném khi đối thủ đứng trên đường ném", en: "Throw into space: wide man has room. Not if an opponent is in the lane" }, "△", "Y", "💨"],
        [{ vi: "Đá bổng thấp (drop kick): thoát áp lực", en: "Drop kick: escape pressure" }, "○", "B", "🦵"],
        [{ vi: "Đá bổng cao (high punt): sâu vào sân đối phương cho tiền đạo cao", en: "High punt: deep for a tall striker" }, "R1 + ○", "RB + B", "🚀"],
        [{ vi: "Đặt bóng xuống: chơi bằng chân khi có thời gian; rủi ro nếu bị ép", en: "Put it down: play out when there's time; risky under pressure" }, { vi: "thả LS rồi R1", en: "release LS then R1" }, { vi: "thả LS rồi RB", en: "release LS then RB" }, "⬇️"],
        [{ vi: "Hủy (giả chuyền): khi bấm nhầm. Không lừa được AI", en: "Cancel (fake): after a mis-press. Doesn't fool the AI" }, { vi: "lệnh chuyền rồi ✕", en: "any pass then ✕" }, { vi: "lệnh chuyền rồi A", en: "any pass then A" }, "↩️"]
      ] }
    ], src: ["rs101", "mgwGk"] },
    { num: "8.3", icon: "📐", title: { vi: "Nguyên tắc vận dụng", en: "Principles" }, blocks: [
      { t: "list", items: [
        { icon: "⚡", text: { vi: "Phản công: phát lên ngay khi đối thủ chưa về vị trí, hoặc chuyền ngắn cho hậu vệ cánh khởi động. Kỹ năng `GK Long Throw` ném xa đến winger.", en: "Counter: release immediately before they recover, or roll it to a full-back to start it. `GK Long Throw` reaches the winger." } },
        { icon: "🐢", text: { vi: "Phòng ngự / bóng dài: giữ bóng đến khi đồng đội về vị trí, rồi phát dài cho tiền đạo cắm hoặc người cao nhất.", en: "Defensive / long-ball: hold it until team-mates are in position, then go long to the striker or tallest man." } },
        { icon: "🚫", text: { vi: "Tránh ném ngắn hoặc phát thấp xuống giữa sân khi đối thủ còn nhiều người ở sân nhà bạn. Ưu tiên khởi động từ hai cánh.", en: "Avoid short throws or low balls into midfield while many opponents are in your half. Start from the flanks." } },
        { icon: "🦒", text: { vi: "Đừng phát dài liên tục nếu tiền đạo không thắng được bóng bổng.", en: "Don't keep going long if your striker can't win headers." } },
        { icon: "⏳", text: { vi: "Đang dẫn: giữ bóng gần biên ngang hoặc dọc để lấy ném biên / phạt góc câu giờ cũng là cách chơi hợp lệ.", en: "Protecting a lead: keeping the ball near the byline or touchline to win throws / corners and run the clock is fair play." } }
      ] }
    ], src: ["pmGk", "mgwGk", "gamesradar"] }
  ]
};

GD_DATA.sp9 = {
  icon: "📒", num: 9, short: { vi: "Giáo án", en: "Routines" },
  title: { vi: "Kết hợp thành giáo án bóng cố định", en: "Building a set-piece playbook" },
  lead: { vi: "3–5 bài đã tập thuần thục: một bài chống zonal, một bài chống kèm người, một phương án phạt ngắn.", en: "3–5 well-drilled routines: one against zonal, one against man-marking, one short option." },
  secs: [
    { num: "9", icon: "📒", title: { vi: "Nguyên tắc", en: "Principle" }, blocks: [
      { t: "key", text: { vi: "Ít bài tập thật kỹ tốt hơn nhiều bài nửa vời. Cần một bài chống **zonal**, một bài chống **man-marking** và một **phương án phạt ngắn** (CoachBoard).", en: "A few drilled routines beat many half-learned ones. Have one against **zonal**, one against **man-marking** and one **short option** (CoachBoard)." } }
    ], src: ["coachBoard"] },
    { num: "9.1", icon: "🚩", title: { vi: "Giáo án phạt góc (gợi ý)", en: "Corner routines (suggested)" }, blocks: [
      { t: "spots", fig: "box", from: [98, 6], items: [
        { at: [62, 12], label: { vi: "A: Cột gần nhanh", en: "A: Quick near post" }, text: { vi: "Dash hoặc 6-Yard Box; người cao nhất vào Players to Join Attack. Bóng thấp, nhanh vào góc 5m50 / cột gần, tự điều khiển tiền đạo cao chạy vào. Khi đối thủ để trống cột gần.", en: "Dash or 6-Yard Box; tallest man in Players to Join Attack. Low, quick ball to the 6-yard corner / near post, steer the tall striker in. When the near post is open." } },
        { at: [50, 23], label: { vi: "B: Hàng dài", en: "B: The train" }, text: { vi: "Train; 3 cầu thủ cao dâng lên. Bóng cong vào (inswing) chấm phạt đền. Khi đối thủ phòng khu vực.", en: "Train; 3 tall players forward. Inswinger to the penalty spot. Against zonal." } },
        { at: [37, 11], label: { vi: "C: Cột xa", en: "C: Far post" }, text: { vi: "Far Post. Bóng cao, đẩy cần lên, nhắm cột xa. Khi đối thủ dồn ở cột gần.", en: "Far Post. High ball, stick up, far post. When they crowd the near post." } },
        { at: [88, 14], label: { vi: "D: Phạt ngắn", en: "D: Short" }, text: { vi: "Touchline / Runner From Deep / Two Options / Runner From Edge. Chuyền ngắn rồi tạt từ góc khác, hoặc ra ngoài vòng cấm cho cú sút. Khi thiếu người cao hoặc đối thủ đã quen bóng bổng.", en: "Touchline / Runner From Deep / Two Options / Runner From Edge. Short, then cross from a new angle, or out for a shot. When short on height or they've read the high balls." } }
      ] }
    ] },
    { num: "9.2", icon: "🎯", title: { vi: "Giáo án đá phạt (gợi ý)", en: "Free-kick routines (suggested)" }, blocks: [
      { t: "cards", cols: 4, items: [
        { icon: "🎯", title: { vi: "A: Sút thẳng", en: "A: Direct" }, text: { vi: "Người đá chính, cong vào góc xa thủ môn.", en: "Main taker, curl to the keeper's far corner." }, foot: { vi: "📍 Gần, chính diện", en: "📍 Close, central" } },
        { icon: "🎲", title: { vi: "B: Knuckle", en: "B: Knuckle" }, text: { vi: "Người có `Knuckle Shot`, lực ¾ – ⅞, bấm sút lần nữa; đồng đội chờ đá bồi.", en: "`Knuckle Shot` taker, ¾ – ⅞ power, press shoot again; team-mates follow up." }, foot: { vi: "📍 Xa vừa", en: "📍 Mid-range" } },
        { icon: "👥", title: { vi: "C: Hai người", en: "C: Two takers" }, text: { vi: "Gọi người thứ hai, giả sút hoặc hạ bóng cho người thứ nhất sút ngay.", en: "Bring the second man, fake or lay it off for the first to strike." }, foot: { vi: "📍 Khi hàng rào, thủ môn đã quen cú cong", en: "📍 When wall and keeper expect the curler" } },
        { icon: "🦒", title: { vi: "D: Cho người cao", en: "D: To the tall man" }, text: { vi: "Nhắm người cao nhất khi đá phạt xa, kết hợp Dash hoặc Far Target.", en: "Aim for the tallest from distance, with Dash or Far Target." }, foot: { vi: "📍 Ngoài tầm sút", en: "📍 Out of range" } }
      ] }
    ] },
    { num: "9.3", icon: "🏋️", title: { vi: "Luyện tập", en: "Practice" }, blocks: [
      { t: "check", items: [
        { vi: "Vào Training thử từng kiểu, nhìn đường chạy của đồng đội.", en: "Try each routine in Training and watch the runs." },
        { vi: "Ghi lại số pha thành công theo từng kiểu, kèm vị trí và cầu thủ.", en: "Log successes per routine, with position and player." },
        { vi: "Đổi kiểu thường xuyên trong trận: người thật sẽ học cách phòng thủ bài quen.", en: "Switch routines often: humans learn to defend the familiar one." }
      ] }
    ] }
  ]
};

GD_DATA.sp10 = {
  icon: "❌", num: 10, short: { vi: "Lỗi thường gặp", en: "Common mistakes" },
  title: { vi: "Lỗi thường gặp", en: "Common mistakes" },
  lead: { vi: "10 lỗi, hậu quả và cách tránh.", en: "10 mistakes, what they cost, and the fix." },
  secs: [
    { num: "10", icon: "❌", title: { vi: "Lỗi và cách tránh", en: "Mistakes and fixes" }, blocks: [
      { t: "table", head: [{ vi: "Lỗi", en: "Mistake" }, { vi: "Hậu quả", en: "Result" }, { vi: "Cách tránh", en: "Fix" }], rows: [
        [{ vi: "Dùng người đá phạt mặc định", en: "Using the default taker" }, { vi: "Bóng chệch, ra ngoài, dễ bị cản.", en: "Wayward, off target, easy to block." }, { vi: "{{Select|View}}, xem chỉ số bóng cố định từng người.", en: "{{Select|View}}, check each player's set-piece stats." }],
        [{ vi: "Chỉ đá một kiểu phạt góc", en: "One corner routine only" }, { vi: "Đối thủ học và phòng dễ.", en: "They learn and defend it." }, { vi: "Luân phiên cao, thấp, cong vào, cong ra, ngắn.", en: "Rotate high, low, in, out, short." }],
        [{ vi: "Đá phạt quá mạnh", en: "Too much power" }, { vi: "Bóng bay quá xà.", en: "Over the bar." }, { vi: "Lực theo khu vực (4.3), tập trong Training.", en: "Power by zone (4.3), practise in Training." }],
        [{ vi: "Dâng quá nhiều người khi đang dẫn", en: "Too many forward when leading" }, { vi: "Bị phản công mất bàn.", en: "Conceding on the counter." }, { vi: "Giữ ít nhất 2 người ở nhà; hạ Attack/Defence Level.", en: "Keep at least 2 back; lower the level." }],
        [{ vi: "Quên chuyển cursor khi phòng ngự phạt góc", en: "Not switching cursor on defensive corners" }, { vi: "Bóng đến người không bị kèm.", en: "Ball finds the free man." }, { vi: "Trước khi đá, kiểm tra kèm người, đưa cursor về người nguy hiểm nhất.", en: "Before the kick, check marking and take the most dangerous man." }],
        [{ vi: "Zonal khi đối thủ hay phạt ngắn", en: "Zonal against short corners" }, { vi: "Không ai theo người nhận bóng.", en: "Nobody follows the receiver." }, { vi: "Mixed hoặc Man-to-Man.", en: "Mixed or Man-to-Man." }],
        [{ vi: "Đá phạt xa vẫn sút thẳng", en: "Shooting from long free kicks" }, { vi: "Tốn cơ hội, dễ mất bóng.", en: "Wasted chance, lost ball." }, { vi: "Chuyền bổng cho người cao hoặc phạt hai người.", en: "Loft to the tall man or use two takers." }],
        [{ vi: "Lúc nào cũng giữ nút thủ môn cột gần", en: "Always holding the near-post keeper button" }, { vi: "Người giỏi sẽ sút cột xa.", en: "Good players go far post." }, { vi: "Tự điều khiển thủ môn khi gặp người thật.", en: "Control the keeper against humans." }],
        [{ vi: "Phạt đền cùng một hướng", en: "Same penalty side every time" }, { vi: "Thủ môn đoán dễ.", en: "Easy to read." }, { vi: "Đổi hướng; dùng đường dẫn khi luyện, tắt khi thi đấu.", en: "Vary it; use the guide in practice, off in matches." }],
        [{ vi: "Phát dài bừa bãi", en: "Aimless long kicks" }, { vi: "Mất bóng gần khung thành mình.", en: "Losing it near your own goal." }, { vi: "Nhìn radar, chọn người không bị kèm.", en: "Check the radar, find a free man." }]
      ] }
    ] }
  ]
};

GD_DATA.sp11 = {
  icon: "🔍", num: 11, short: { vi: "Chưa rõ", en: "Open questions" },
  title: { vi: "Những điểm chưa rõ", en: "Open questions" },
  lead: { vi: "Nguồn chưa thống nhất hoặc chưa xác nhận cho PES 2021.", en: "Sources disagree or aren't confirmed for PES 2021." },
  secs: [
    { num: "11", icon: "🔍", title: { vi: "Cần kiểm chứng thêm", en: "Needs more testing" }, blocks: [
      { t: "list", items: [
        { icon: "🎥", text: { vi: "Hướng D-pad có thể đổi theo góc camera (Konami ghi chú).", en: "D-pad directions may change with the camera angle (Konami note)." } },
        { icon: "🏃", text: { vi: "Các kiểu phạt góc ngắn và đá phạt (Dash, Far Target, Dash and Hold, Target Man) không có mô tả chi tiết; trong bài suy ra từ tên và nguồn PES 2017.", en: "Short-corner and free-kick routines (Dash, Far Target, Dash and Hold, Target Man) have no detailed description; inferred from names and PES 2017 sources." } },
        { icon: "🦘", text: { vi: "Nút nhảy và nút lao ra của hàng rào: nguồn mâu thuẫn (5.1).", en: "Wall jump and charge buttons: sources conflict (5.1)." } },
        { icon: "➕", text: { vi: "{{L2 + ↑ / ↓|LT + ↑ / ↓}} đổi số người trong hàng rào: từ bài PES Mastery cũ.", en: "{{L2 + ↑ / ↓|LT + ↑ / ↓}} to change the wall size: from an old PES Mastery article." } },
        { icon: "🔒", text: { vi: "{{R1|RB}} khóa hướng và quỹ đạo (offline) hay ẩn đường dẫn như bài cũ.", en: "{{R1|RB}}: lock direction and trajectory (offline) or hide the guide as older articles say." } },
        { icon: "↕️", text: { vi: "Chiều đẩy cần lên / xuống ảnh hưởng quỹ đạo bóng bổng: nguồn không thống nhất.", en: "How stick up / down changes the lofted trajectory: sources disagree." } },
        { icon: "🙌", text: { vi: "Phím ném biên lấy từ PES Expert (PES 2017) và Neoseeker (PES cũ).", en: "Throw-in keys come from PES Expert (PES 2017) and Neoseeker (older PES)." } },
        { icon: "📊", text: { vi: "“Ghi được khoảng một nửa phạt góc” trên Reddit là báo cáo cá nhân.", en: "“About half of corners scored” on Reddit is a personal report." } },
        { icon: "⚖️", text: { vi: "“Mỗi người dâng lên thì một người lùi về” (pes-news, PES 2017).", en: "“Each player sent up makes one drop back” (pes-news, PES 2017)." } },
        { icon: "🌐", text: { vi: "Máy chủ online PES 2021 đã đóng: lời khuyên khi gặp người thật chỉ còn áp dụng cho chơi local / offline.", en: "PES 2021 online servers are closed: advice for human opponents now applies to local / offline play." } }
      ] },
      { t: "tip", text: { vi: "Vào Training, thử từng điểm một và ghi lại kết quả.", en: "Go to Training, test each point and note the result." } }
    ] }
  ]
};

GD_DATA.sp12 = {
  icon: "📚", ref: true, short: { vi: "Nguồn", en: "Sources" },
  title: { vi: "Nguồn tham khảo", en: "Sources" },
  lead: { vi: "Xếp theo mức tin cậy.", en: "Grouped by reliability." },
  secs: [
    { icon: "🔗", title: { vi: "Theo độ tin cậy", en: "By reliability" }, blocks: [
      { t: "links", groups: [
        { icon: "📘", title: { vi: "Chính thức hoặc gần chính thức", en: "Official or near-official" }, level: "hi", text: { vi: "Sách Konami (phạt góc, đá phạt, phạt đền, hàng rào; 4 thường / 4 ngắn / 3 phòng ngự) và danh sách phím PES 2021.", en: "Konami manuals (corners, free kicks, penalties, wall; 4 normal / 4 short / 3 defensive) and PES 2021 key lists." }, k: ["konSet", "konSet18", "fifCtl", "mgwSet", "rs101"] },
        { icon: "🎓", title: { vi: "Hướng dẫn cộng đồng", en: "Community guides" }, level: "mid", text: { vi: "Nhiều bài cho PES cũ hoặc eFootball.", en: "Many are for older PES or eFootball." }, k: ["pmCorner", "pmCornerOld", "pmCornerDef", "pmFkE", "pmFkOld", "pmFk", "pmPen", "pmGoalKick", "pmGk", "pmThrow", "pmTac", "pnCorner", "pnDef", "mcGk", "mgwGk", "pexThrow", "neoThrow", "gamesradar"] },
        { icon: "⚽", title: { vi: "Lý thuyết bóng đá thực tế", en: "Real-football theory" }, level: "mid", text: { vi: "Nền lập luận, không phải bằng chứng về engine PES.", en: "Reasoning only, not evidence about the PES engine." }, k: ["tfaCorner", "mbpCorner", "pitchNotes", "coachBoard", "scwThrow"] },
        { icon: "💬", title: { vi: "Diễn đàn (cần kiểm chứng)", en: "Forums (verify)" }, level: "lo", k: ["wepesCorner", "wepesExploit", "wepesFkDef", "steam"] }
      ] }
    ] }
  ]
};
