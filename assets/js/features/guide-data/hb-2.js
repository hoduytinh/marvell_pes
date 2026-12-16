// Guide data (rendered by features/guide.js): Part 3 Tactics, Part 4 Tricks.
window.GD_DATA = window.GD_DATA || {};

GD_DATA.tactics = {
  icon: "📋",
  tab: { vi: "Chiến thuật", en: "Tactics" },
  kicker: { vi: "Phần 3", en: "Part 3" },
  title: { vi: "Chiến thuật & đội hình", en: "Tactics & formations" },
  lead: { vi: "Bảng chiến thuật, Advanced Instructions, đội hình phổ biến và công thức thiết lập.", en: "The tactics board, Advanced Instructions, popular formations and ready-made setups." },
  secs: [
    {
      num: "3.1", icon: "🗂️", title: { vi: "Vào menu chiến thuật", en: "Opening the tactics menu" },
      blocks: [
        { t: "steps", items: [
          { vi: "Vào `Edit` → chọn đội → `Game Plan` (hoặc nhấn Pause trong trận).", en: "Go to `Edit` → pick the team → `Game Plan` (or Pause during a match)." },
          { vi: "`Formation`: chọn sơ đồ và kéo thả vị trí cầu thủ.", en: "`Formation`: choose the shape and drag players into position." },
          { vi: "`Preset Tactics`: thiết lập **Team Instructions** và **Advanced Instructions**.", en: "`Preset Tactics`: set **Team Instructions** and **Advanced Instructions**." },
          { vi: "`Tactical Options`: chuẩn bị tới 3 phương án để đổi nhanh trong trận.", en: "`Tactical Options`: prepare up to 3 setups to switch quickly during a match." }
        ] },
        { t: "go", go: "gameplan:0", text: { vi: "Giải thích chi tiết từng mục trong tab Game Plan", en: "Every item explained in the Game Plan tab" } }
      ],
      src: ["rigged"]
    },
    {
      num: "3.2", icon: "🧭", title: { vi: "Bảng chiến thuật (Team Instructions)", en: "Tactics board (Team Instructions)" },
      blocks: [
        { t: "board", side: "att", icon: "⚔️", title: { vi: "Khi có bóng", en: "In possession" }, rows: [
          { name: "Attacking Style", opts: [["Possession Game", { vi: "Kiểm soát bóng, triển khai chậm", en: "Keep the ball, patient build-up" }], ["Counter Attack", { vi: "Dâng nhanh ngay khi đoạt bóng", en: "Surge forward on winning the ball" }]] },
          { name: "Build Up", opts: [["Short Pass", { vi: "Phối hợp ngắn từ dưới lên", en: "Short passes from the back" }], ["Long Pass", { vi: "Kéo giãn đội hình, tìm khoảng trống bằng bóng dài", en: "Stretch the shape, long balls into space" }]] },
          { name: "Attacking Area", opts: [["Wide", { vi: "Tấn công hai biên", en: "Attack down the flanks" }], ["Center", { vi: "Tấn công trung lộ", en: "Attack through the middle" }]] },
          { name: "Positioning", opts: [["Maintain Formation", { vi: "Giữ vị trí theo sơ đồ", en: "Hold the formation" }], ["Flexible", { vi: "Tự do đổi chỗ", en: "Free to rotate" }]] },
          { name: "Support Range", range: [{ vi: "Gần nhau → chuyền ngắn", en: "Close → short passes" }, { vi: "Giãn rộng → bóng dài, chạy chỗ", en: "Spread → long balls, runs" }] }
        ] },
        { t: "board", side: "def", icon: "🛡️", title: { vi: "Khi mất bóng", en: "Out of possession" }, rows: [
          { name: "Defensive Style", opts: [["Frontline Pressure", { vi: "Pressing ngay từ tuyến trên", en: "Press from the front" }], ["All-out Defence", { vi: "Lùi về tạo khối phòng ngự", en: "Drop back into a block" }]] },
          { name: "Containment Area", opts: [["Center", { vi: "Chặn trung lộ, ép ra biên rồi phòng ngự số đông", en: "Block the middle, push wide, defend in numbers" }], ["Wide", { vi: "Ép ra biên, chặn đường chuyền lên", en: "Push wide, block forward passes" }]] },
          { name: "Pressuring", opts: [["Aggressive", { vi: "Lao vào tranh chấp", en: "Go for the ball" }], ["Conservative", { vi: "Giữ vị trí, chờ thời cơ", en: "Hold position, wait" }]] },
          { name: "Defensive Line", range: [{ vi: "Thấp: khó bị xuyên phá nhưng bị dồn ép", en: "Low: hard to break, but you get pinned" }, { vi: "Cao: ép sân nhưng hở sau lưng", en: "High: squeezes space, exposed behind" }] },
          { name: "Compactness", range: [{ vi: "Thấp: dàn rộng", en: "Low: spread out" }, { vi: "Cao: khó chọc khe qua trung lộ", en: "High: hard to play through the middle" }] }
        ] },
        { t: "go", go: "gameplan:1", text: { vi: "Phân tích từng lựa chọn và thanh trượt trong Game Plan → Preset Tactics", en: "Each option and slider analysed in Game Plan → Preset Tactics" } }
      ],
      src: ["rigged", "kazeCounter"]
    },
    {
      num: "3.3", icon: "🧠", title: "Advanced Instructions",
      blocks: [
        { t: "cards", cols: 3, items: [
          { icon: "4️⃣", title: { vi: "Tối đa 4", en: "Max 4" }, text: { vi: "2 cho tấn công, 2 cho phòng ngự.", en: "2 attacking, 2 defensive." } },
          { icon: "✅", title: { vi: "Bật sẵn", en: "On by default" }, text: { vi: "Chỉ thị đã chọn tự động bật khi vào trận.", en: "Selected instructions are active at kick-off." } },
          { icon: "🎮", title: { vi: "Bật / tắt trong trận", en: "Toggle in-match" }, text: { vi: "{{L2 + ↑|LT + ↑}} {{L2 + ↓|LT + ↓}} cho tấn công, {{L2 + ←|LT + ←}} {{L2 + →|LT + →}} cho phòng ngự.", en: "{{L2 + ↑|LT + ↑}} {{L2 + ↓|LT + ↓}} for attack, {{L2 + ←|LT + ←}} {{L2 + →|LT + →}} for defence." } }
        ] },
        { t: "instr", side: "att", items: [
          { icon: "⚓", name: "Anchoring", how: { vi: "Tiền đạo cắm luôn đứng ở trung lộ.", en: "The centre-forward stays central." } },
          { icon: "🎭", name: "False Winger", how: { vi: "Tiền đạo cánh bó vào trong, mở hành lang cho hậu vệ biên.", en: "The winger tucks inside, opening the flank for the full-back." } },
          { icon: "🛡️", name: "Defensive", how: { vi: "Một cầu thủ ở lại phòng ngự khi đội tấn công.", en: "One player stays back while the team attacks." } },
          { icon: "📏", name: "Hug the Touchline", how: { vi: "Cầu thủ chạy cánh bám sát đường biên.", en: "Wingers hug the touchline." } },
          { icon: "🏃", name: "Attacking Full-backs", how: { vi: "Hậu vệ biên dâng cao hỗ trợ tấn công.", en: "Full-backs push high to support attacks." } },
          { icon: "🔄", name: "Wing Rotation", how: { vi: "Cầu thủ chạy cánh và tiền vệ luân chuyển vị trí.", en: "Wingers and midfielders swap positions." } },
          { icon: "🔺", name: "Tiki-Taka", how: { vi: "Cầu thủ đứng gần nhau để chuyền ngắn.", en: "Players stay close for short passing." } },
          { icon: "9️⃣", name: "False No. 9", how: { vi: "Tiền đạo lùi xuống tuyến hai nhận bóng.", en: "The striker drops deep to receive." } },
          { icon: "🎯", name: "Centring Targets", how: { vi: "Tiền đạo chờ trong vòng cấm đón bóng tạt.", en: "Forwards wait in the box for crosses." } },
          { icon: "↔️", name: "False Full-backs", how: { vi: "Hậu vệ biên bó vào giữa như tiền vệ.", en: "Full-backs move inside like midfielders." } }
        ] },
        { t: "instr", side: "def", items: [
          { icon: "⬇️", name: "Deep Defensive Line", how: { vi: "Hàng thủ lùi sâu; để lại nhiều khoảng trống ngoài vòng cấm.", en: "The back line drops deep, leaving more space outside the box." } },
          { icon: "🐝", name: "Swarm the Box", how: { vi: "Dồn người về vòng cấm; dễ bị sút xa.", en: "Crowd the box; vulnerable to long shots." } },
          { icon: "⚡", name: "Counter Target", how: { vi: "Một tiền đạo ở lại chờ phản công, tiết kiệm thể lực.", en: "One forward stays up for counters, saving stamina." } },
          { icon: "🔥", name: "Gegenpress", how: { vi: "Phản pressing ngay khi mất bóng; mệt từ phút 70.", en: "Counter-press right after losing the ball; tiring by minute 70." } },
          { icon: "🪽", name: "Wing Back", how: { vi: "Cầu thủ chạy cánh lùi về hỗ trợ hậu vệ biên.", en: "Wingers track back to help the full-backs." } },
          { icon: "🔒", name: "Tight Marking", how: { vi: "Bám chặt một cầu thủ đối phương.", en: "Tightly mark one opponent." } }
        ] },
        { t: "warn", text: { vi: "`Hug the Touchline` xung đột với `Attacking Full-backs`: hậu vệ biên và cầu thủ chạy cánh tranh nhau một hành lang.", en: "`Hug the Touchline` conflicts with `Attacking Full-backs`: full-back and winger fight for the same lane." } },
        { t: "go", go: "gameplan:1", text: { vi: "Khi nào nên dùng từng chỉ thị → Game Plan, mục 1.5", en: "When to use each instruction → Game Plan, section 1.5" } }
      ],
      src: ["mcAdv", "rigged", "pmAdv"]
    },
    {
      num: "3.4", icon: "📐", title: { vi: "Đội hình phổ biến", en: "Popular formations" },
      blocks: [
        { t: "formations", items: [
          { f: "4-3-3", text: { vi: "Cân bằng, có chiều rộng. Tấn công thành 2-3-5, phòng ngự thành 4-5-1.", en: "Balanced with width. 2-3-5 in attack, 4-5-1 in defence." }, fit: { vi: "Kiểm soát bóng, có cầu thủ chạy cánh giỏi", en: "Possession with good wingers" } },
          { f: "4-2-3-1", text: { vi: "Hai tiền vệ trụ, ba tiền vệ tấn công sáng tạo.", en: "Two pivots and three creative attacking mids." }, fit: { vi: "Có playmaker, muốn kiểm soát", en: "A playmaker, control" } },
          { f: "4-2-1-3", tag: { vi: "Phản công", en: "Counter" }, text: { vi: "Hai DMF, một AMF và bộ ba tấn công; sơ đồ phản công “chuẩn”.", en: "Two DMFs, an AMF and a front three; the “standard” counter shape." }, fit: { vi: "Phản công nhanh", en: "Fast counters" } },
          { f: "4-3-1-2", text: { vi: "Hàng tiền vệ kim cương, hai tiền đạo.", en: "Midfield diamond with two strikers." }, fit: { vi: "Phản công trung lộ, phối hợp 1-2", en: "Central counters, one-twos" } },
          { f: "4-4-2", text: { vi: "Hai tuyến bốn người, đơn giản và chắc chắn.", en: "Two banks of four, simple and solid." }, fit: { vi: "Thực dụng", en: "Pragmatic play" } },
          { f: "3-5-2", text: { vi: "Đông người ở giữa, cần wing-back khỏe.", en: "Crowded midfield, needs strong wing-backs." }, fit: { vi: "Kiểm soát tuyến giữa", en: "Midfield control" } },
          { f: "5-3-2", tag: { vi: "Phòng ngự", en: "Defensive" }, text: { vi: "Rất chắc chắn, phản công bằng hai tiền đạo.", en: "Very solid, counters with two strikers." }, fit: { vi: "Phòng ngự rồi phản công", en: "Defend then counter" } }
        ] },
        { t: "tip", title: { vi: "Mẹo 3 phương án", en: "Three-plan tip" }, text: { vi: "Chuẩn bị 3 Tactical Options (cân bằng / tấn công / phòng ngự) chỉ khác nhau một chút. Trong trận giữ {{D-pad ↑}} hoặc {{D-pad ↓}} để đổi.", en: "Prepare 3 Tactical Options (balanced / attacking / defensive) that differ only slightly. Hold {{D-pad ↑}} or {{D-pad ↓}} in-match to switch." } }
      ],
      src: ["pmTac", "kazeCounter", "reit"]
    },
    {
      num: "3.5", icon: "🧪", title: { vi: "Công thức chiến thuật", en: "Tactic recipes" },
      blocks: [
        { t: "recipe", icon: "⚡", title: { vi: "Phản công 4-2-1-3", en: "4-2-1-3 counter attack" }, by: "Kazemario", groups: [
          { icon: "⚔️", title: { vi: "Tấn công", en: "Attack" }, kv: [["Attacking Style", "Counter Attack"], ["Build Up", "Long / Short"], ["Attacking Area", "Wide"], ["Positioning", "Maintain Formation"], ["Support Range", "[[6-8]]"]] },
          { icon: "🛡️", title: { vi: "Phòng ngự", en: "Defence" }, kv: [["Defensive Style", "All-out Defence"], ["Containment Area", "Center"], ["Pressuring", "Conservative"], ["Defensive Line", "[[4-5]]"], ["Compactness", "[[8-9]]"]] },
          { icon: "🧠", title: "Advanced", kv: [["Defensive", "DMF"], [{ vi: "Tấn công", en: "Attack" }, "False Winger / Anchoring"], ["Counter Target", { vi: "Tiền đạo nhanh nhất", en: "Fastest striker" }], ["Swarm the Box", { vi: "Khi giữ tỉ số", en: "When protecting a lead" }]] }
        ] },
        { t: "recipe", icon: "🔺", title: "Tiki-Taka", by: "Kazemario", groups: [
          { icon: "⚔️", title: { vi: "Tấn công", en: "Attack" }, kv: [["Attacking Style", "Possession Game"], ["Build Up", "Short Pass"], ["Attacking Area", "Center"], ["Positioning", "Flexible"], ["Support Range", "[[1-3]]"]] },
          { icon: "🛡️", title: { vi: "Phòng ngự", en: "Defence" }, kv: [["Defensive Style", "Frontline Pressure"], ["Containment Area", "Center"], ["Pressuring", "Aggressive"], ["Defensive Line", "[[7-9]]"], ["Compactness", "[[6-8]]"]] },
          { icon: "🧠", title: "Advanced", kv: [["Tiki-Taka", "✅"], ["Gegenpress", "✅"], ["Attacking Full-backs", { vi: "✅ (để ý thể lực)", en: "✅ (watch stamina)" }]] }
        ] }
      ],
      src: ["kazeCounter", "kazeTiki"]
    },
    {
      num: "3.6", icon: "👔", title: { vi: "Phong cách HLV (myClub)", en: "myClub manager playstyles" },
      blocks: [
        { t: "cards", cols: 3, items: [
          { icon: "🔵", title: "Possession Game", text: { vi: "Hỗ trợ gần, chuyền ngắn.", en: "Close support, short passing." } },
          { icon: "⚡", title: "Quick Counter", text: { vi: "Nhanh, hàng thủ dâng cao.", en: "Fast, high defensive line." } },
          { icon: "🚀", title: "Long Ball Counter", badge: { vi: "Phổ biến online", en: "Popular online" }, text: { vi: "Lùi sâu, phản công bằng bóng dài.", en: "Sits deep, counters with long balls." } },
          { icon: "↔️", title: "Out Wide", text: { vi: "Đưa bóng ra biên rồi tạt.", en: "Go wide, then cross." } },
          { icon: "📡", title: "Long Ball", text: { vi: "Phất dài cho tiền đạo cắm.", en: "Long balls to the target man." } }
        ] },
        { t: "note", text: { vi: "Một phần nguồn mô tả bản eFootball sau này; chỉ nên tham khảo.", en: "Some sources describe the later eFootball; use as reference only." } }
      ],
      src: ["pmCounter", "pmobStyles"]
    },
    {
      num: "3.7", icon: "🚦", title: { vi: "Xử lý tình huống", en: "Situations" },
      blocks: [
        { t: "qa", items: [
          { icon: "🔒", q: { vi: "Đang dẫn bàn", en: "Leading" }, a: { vi: "Bật `Defensive` cho một tiền vệ / hậu vệ biên, `Swarm the Box`, hạ Defensive Line.", en: "`Defensive` on a midfielder / full-back, `Swarm the Box`, lower the Defensive Line." } },
          { icon: "🔥", q: { vi: "Đang bị dẫn", en: "Losing" }, a: { vi: "`Attacking Full-backs` hoặc `False Winger`, nhấn đúp {{D-pad ↑}}. Chỉ “tất tay” trong 10–15 phút cuối.", en: "`Attacking Full-backs` or `False Winger`, double-tap {{D-pad ↑}}. Go “all out” only in the last 10–15 minutes." } },
          { icon: "↔️", q: { vi: "Đối thủ đánh biên", en: "Opponent attacks wide" }, a: { vi: "`Defensive` cho hậu vệ biên bên đó hoặc `Wing Back`.", en: "`Defensive` on that full-back, or `Wing Back`." } },
          { icon: "⬆️", q: { vi: "Đối thủ đánh trung lộ", en: "Opponent attacks centrally" }, a: { vi: "`Defensive` cho DMF, `Tight Marking` lên AMF đối phương.", en: "`Defensive` on the DMF, `Tight Marking` on their AMF." } },
          { icon: "🔁", q: { vi: "Đối thủ cầm bóng nhiều", en: "Opponent keeps the ball" }, a: { vi: "Bật `Gegenpress` để đoạt lại bóng nhanh.", en: "Turn on `Gegenpress` to win it back quickly." } }
        ] }
      ],
      src: ["wepesDef", "wepesTips"]
    }
  ]
};

GD_DATA.tricks = {
  icon: "🪄",
  tab: { vi: "Mẹo & thủ thuật", en: "Tips & tricks" },
  kicker: { vi: "Phần 4", en: "Part 4" },
  title: { vi: "Mẹo & thủ thuật", en: "Tips & tricks" },
  lead: { vi: "Các tổ hợp nút giúp tạo khác biệt khi tấn công, phòng ngự và đá phạt.", en: "Button combos that make the difference in attack, defence and set pieces." },
  secs: [
    {
      num: "4.1", icon: "⚔️", title: { vi: "Tấn công", en: "Attacking" },
      blocks: [
        { t: "moves", items: [
          { icon: "⛔", name: "Super Cancel", k: "R1 + R2|RB + RT", text: { vi: "Hủy lệnh chuyền, sút, phá bóng hoặc động tác kỹ thuật.", en: "Cancels a pass, shot, clearance or skill move." } },
          { icon: "🖐️", name: "Manual Pass", k: "L2 + LS|LT + LS", text: { vi: "Nhấn L2 đúng lúc động tác chuyền bắt đầu; hướng và lực theo LS.", en: "Press L2 as the pass animation starts; direction and power follow LS." } },
          { icon: "🔁", name: { vi: "Phối hợp 1-2", en: "One-two" }, k: "L1 + ✕|LB + A", text: { vi: "Chuyền rồi chạy, chờ bóng trả lại.", en: "Pass and run for the return ball." } },
          { icon: "🏃", name: "Trigger Run", k: { vi: "L1 + RS (thả)|LB + RS (thả)", en: "L1 + RS (release)|LB + RS (release)" }, text: { vi: "Ra lệnh cho đồng đội chạy chỗ theo hướng RS.", en: "Send a teammate on a run in the RS direction." } },
          { icon: "🌙", name: { vi: "Xuyên tuyến bổng", en: "Chipped through ball" }, k: "L1 + △|LB + Y", text: { vi: "Bóng bổng qua hàng thủ.", en: "Lofted ball over the defence." } },
          { icon: "〰️", name: { vi: "Tạt bóng thấp", en: "Low cross" }, k: "○ x2|B x2", text: { vi: "Tạt sệt khó phá.", en: "Low cross that’s hard to clear." } },
          { icon: "📤", name: { vi: "Tạt sớm", en: "Early cross" }, k: { vi: "L1 + nút tạt|LB + nút tạt", en: "L1 + any cross|LB + any cross" }, text: { vi: "Tạt khi hàng thủ chưa kịp lùi.", en: "Cross before the defence gets back." } },
          { icon: "🥅", name: { vi: "Khống chế & quay về khung thành", en: "Control & face goal" }, k: { vi: "đẩy rồi thả LS + giữ R2|đẩy rồi thả LS + giữ RT", en: "push then release LS + hold R2|push then release LS + hold RT" }, text: { vi: "Giữ R2 trước khi bóng tới chân.", en: "Hold R2 before the first touch." } },
          { icon: "🦶", name: "Flick / Trap", k: "R3", text: { vi: "Nhấn R3 khi nhận bóng để hất hoặc đỡ bóng đặc biệt.", en: "Click R3 when receiving to flick or trap." } },
          { icon: "🎭", name: "Through / Trap Feint", k: { vi: "thả LS + giữ R1|thả LS + giữ RB", en: "release LS + hold R1|release LS + hold RB" }, text: { vi: "Giữ R1 trước khi bóng dừng: để bóng chạy qua người.", en: "Hold R1 before the ball stops to let it run." } },
          { icon: "🃏", name: { vi: "Giả chuyền", en: "Pass feint" }, k: { vi: "lệnh chuyền + ✕|lệnh chuyền + A", en: "pass command + ✕|pass command + A" }, text: { vi: "Giả vờ chuyền để hậu vệ mất trọng tâm.", en: "Fake the pass to unbalance the defender." } },
          { icon: "🐢", name: { vi: "Đổi nhịp", en: "Change pace" }, k: "LS", text: { vi: "Xen kẽ đi bộ và chạy để đánh lừa hậu vệ.", en: "Mix walking and running to fool defenders." } },
          { icon: "🎯", name: { vi: "Khống chế bước một", en: "Settle the first touch" }, text: { vi: "Chuyền một chạm khó chính xác nếu cầu thủ không có `One-touch Pass`.", en: "One-touch passes are inaccurate without `One-touch Pass`." } }
        ] },
        { t: "tip", title: { vi: "Mẹo cộng đồng", en: "Community tip" }, text: { vi: "Thả LS + Super Cancel để quay mặt về khung thành, rồi bước ngang hoặc làm nhanh một động tác RS. Học các động tác ở `Training` → `Skill Training`.", en: "Release LS + Super Cancel to face goal, then sidestep or do a quick RS skill. Learn the moves in `Training` → `Skill Training`." } }
      ],
      src: ["rs101", "mcPass", "wepesTips"]
    },
    {
      num: "4.2", icon: "🛡️", title: { vi: "Phòng ngự", en: "Defending" },
      blocks: [
        { t: "moves", items: [
          { icon: "🧍", name: "Jockey", k: "R2 + LS|RT + LS", text: { vi: "Lùi theo người cầm bóng, không bấm tăng tốc.", en: "Shadow the ball carrier, no sprint." } },
          { icon: "🧱", name: "Stand Off", k: { vi: "giữ ✕ + LS về sân nhà|giữ A + LS về sân nhà", en: "hold ✕ + LS to own goal|hold A + LS to own goal" }, text: { vi: "Lùi giữ khoảng cách, chặn hướng.", en: "Back off, keep distance and block the angle." } },
          { icon: "👥", name: { vi: "Kèm kép", en: "Double team" }, k: { vi: "giữ □|giữ X", en: "hold □|hold X" }, text: { vi: "Gọi đồng đội áp sát; đừng giữ liên tục.", en: "Call a teammate to press; don’t hold it constantly." } },
          { icon: "🎯", name: { vi: "Chọn người thủ công", en: "Manual cursor" }, k: "RS", text: { vi: "Chọn đúng người gần bóng.", en: "Pick the right player near the ball." } },
          { icon: "🔒", name: { vi: "Kèm người nhận", en: "Mark the receiver" }, k: { vi: "giữ L1 + RS|giữ LB + RS", en: "hold L1 + RS|hold LB + RS" }, text: { vi: "Chọn trước cầu thủ sẽ nhận bóng.", en: "Pre-select the likely receiver." } },
          { icon: "⬇️", name: { vi: "Lùi hàng thủ", en: "Drop the line" }, k: { vi: "giữ ←", en: "hold ←" }, text: { vi: "Khi đội bạn tấn công từ trái sang phải.", en: "When attacking left to right." } },
          { icon: "🚩", name: { vi: "Bẫy việt vị", en: "Offside trap" }, k: "→", text: { vi: "Phím D-pad phải (bàn phím).", en: "D-pad right (keyboard)." } },
          { icon: "🟨", name: { vi: "Phạm lỗi chiến thuật", en: "Tactical foul" }, text: { vi: "Cắt phản công nhưng có nguy cơ nhận thẻ.", en: "Stops a counter but risks a card." } },
          { icon: "🛷", name: { vi: "Xoạc bóng cuối cùng", en: "Last-ditch slide" }, k: "○|B", text: { vi: "Chỉ dùng khi không còn lựa chọn.", en: "Only when there’s no other choice." } }
        ] },
        { t: "h", icon: "🏅", text: { vi: "Nguyên tắc vàng", en: "Golden rules" } },
        { t: "cards", cols: 4, items: [
          { icon: "🚧", title: { vi: "Chặn đường chuyền", en: "Block lanes" }, text: { vi: "Chặn đường chuyền và ép đối thủ ra biên.", en: "Block lanes and push the attacker wide." } },
          { icon: "🧱", title: { vi: "Giữ trung vệ", en: "Hold the CBs" }, text: { vi: "Không kéo trung vệ ra; pressing bằng tiền vệ.", en: "Don’t pull CBs out; press with midfielders." } },
          { icon: "🐢", title: { vi: "Làm chậm phản công", en: "Slow counters down" }, text: { vi: "Lùi về, chờ đồng đội hỗ trợ.", en: "Retreat and wait for support." } },
          { icon: "🚫", title: { vi: "Không tăng tốc ở giữa sân", en: "No sprinting in midfield" }, text: { vi: "Tăng tốc khiến cầu thủ dễ bị vượt qua.", en: "Sprinting makes you easy to beat." } }
        ] }
      ],
      src: ["pmDef", "steam", "wepesDef", "framtida"]
    },
    {
      num: "4.3", icon: "🧤", title: { vi: "Thủ môn & bóng chết", en: "Goalkeeper & set pieces" },
      blocks: [
        { t: "h", icon: "🧱", text: { vi: "Phòng ngự đá phạt", en: "Defending free kicks" } },
        { t: "list", items: [
          { icon: "🧤", text: { vi: "Điều khiển thủ môn bằng {{L1 + R3|LB + R3}}; chỉ di chuyển khi cầu thủ bắt đầu chạy đà.", en: "Take manual control of the keeper with {{L1 + R3|LB + R3}}; move only as the run-up starts." } },
          { icon: "🎯", text: { vi: "Đứng giữa khung thành; chọn thủ môn đúng lúc động tác sút bắt đầu.", en: "Stay central; select the keeper as the kick animation starts." } },
          { icon: "🧱", text: { vi: "Hàng rào: {{L2 + ↑|LT + ↑}} / {{L2 + ↓|LT + ↓}}, chọn “Rush Forward + Jump”.", en: "Wall: {{L2 + ↑|LT + ↑}} / {{L2 + ↓|LT + ↓}}, choose “Rush Forward + Jump”." } },
          { icon: "🦘", text: { vi: "Hàng rào nhảy: giữ {{○|B}}; đứng yên: giữ {{✕|A}}.", en: "Wall jumps: hold {{○|B}}; wall stays down: hold {{✕|A}}." } }
        ] },
        { t: "h", icon: "🚩", text: { vi: "Phạt góc", en: "Corners" } },
        { t: "list", items: [
          { icon: "👟", text: { vi: "Người đá: chỉ số Lofted Pass / Set Piece Taking / Curl cao (đổi bằng {{Select|View}}).", en: "Taker: high Lofted Pass / Set Piece Taking / Curl (change with {{Select|View}})." } },
          { icon: "👀", text: { vi: "Tìm người không bị kèm; cột gần đá thấp, cột xa đá cao.", en: "Find the unmarked man; near post low, far post high." } },
          { icon: "🔀", text: { vi: "Thay đổi: xoáy vào / xoáy ra, cao / thấp, đá ngắn.", en: "Vary it: inswing / outswing, high / low, short." } },
          { icon: "🗼", text: { vi: "Điều khiển tiền đạo cao to chạy vào khoảng trống rồi mới tạt.", en: "Move the tall striker into space, then cross." } },
          { icon: "🃏", text: { vi: "Giả đá ngắn rồi tạt thẳng.", en: "Fake the short corner, then cross." } }
        ] },
        { t: "tip", title: { vi: "Phạt đền", en: "Penalties" }, text: { vi: "Bật đường ngắm ({{R1|RB}}) khi luyện tập, quen rồi thì tắt đi.", en: "Turn on the aiming guide ({{R1|RB}}) in practice, then switch it off once comfortable." } },
        { t: "go", go: "setpiece:0", icon: "🚩", text: { vi: "Chi tiết: tab Bóng cố định", en: "In depth: Set pieces tab" } }
      ],
      src: ["wepesFk", "mcGk", "pmFk", "steam", "pmCorner", "pmobCorner", "rs101"]
    },
    {
      num: "4.4", icon: "⚙️", title: { vi: "Cài đặt khuyên dùng", en: "Recommended settings" },
      blocks: [
        { t: "cards", cols: 4, items: [
          { icon: "🎚️", title: "Passing Assistance", text: { vi: "Mức 1–2.", en: "Level 1–2." } },
          { icon: "📋", title: { vi: "2–3 chiến thuật", en: "2–3 tactics" }, text: { vi: "Chuẩn bị sẵn để đổi nhanh trong trận.", en: "Ready to switch in-match." } },
          { icon: "🖐️", title: "Manual Pass", text: { vi: "Luyện thường xuyên.", en: "Practise it regularly." } },
          { icon: "⭐", title: { vi: "Kỹ năng tiền đạo", en: "Striker skills" }, text: { vi: "Ưu tiên Fighting Spirit và Heel Trick.", en: "Prefer Fighting Spirit and Heel Trick." } }
        ] }
      ]
    }
  ]
};
