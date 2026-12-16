// Guide data (rendered by features/guide.js): Game Plan tab header, Part 0 Overview, Part 1 Preset Tactics.
window.GD_DATA = window.GD_DATA || {};

GD_DATA.gameplan = {
  icon: "🧩",
  tab: "Game Plan",
  kicker: { vi: "Chuyên sâu", en: "Deep dive" },
  title: { vi: "Giải thích chi tiết menu Game Plan", en: "The Game Plan menu, item by item" },
  lead: { vi: "Từng mục theo đúng thứ tự trong game: ý nghĩa, cách hoạt động, khi nào nên dùng và rủi ro.", en: "Every item in in-game order: what it means, how it works, when to use it and the risks." },
  intro: [
    { t: "info", title: { vi: "Về nguồn", en: "About the sources" }, text: {
      vi: "Konami không phát hành sách hướng dẫn riêng cho PES 2021, nhưng PES 2021 giữ nguyên cấu trúc Game Plan của PES 2019 và PES 2020. Nội dung dựa trên [sách hướng dẫn Konami (PES 2019)](https://dds.konami.com/games/manual/pes2019/PC/en-us/plan.html), [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical) và [PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/). Các gợi ý “nên dùng khi nào” là kinh nghiệm cộng đồng, không phải quy tắc của Konami.",
      en: "Konami didn’t publish a separate manual for PES 2021, but it keeps the Game Plan structure of PES 2019 and PES 2020. This is based on the [Konami manual (PES 2019)](https://dds.konami.com/games/manual/pes2019/PC/en-us/plan.html), [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical) and [PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/). “When to use” tips are community advice, not Konami rules."
    } }
  ],
  subs: ["gp0", "gp1", "gp2", "gp3", "gp4", "gp5", "gp6", "gp7", "gp8", "gp9"]
};

GD_DATA.gp0 = {
  icon: "🧭", num: 0,
  short: { vi: "Tổng quan", en: "Overview" },
  title: { vi: "Tổng quan & sơ đồ menu", en: "Overview & menu map" },
  lead: { vi: "Cách vào Game Plan, đọc màn hình và bản đồ toàn bộ menu.", en: "How to open the Game Plan, read the screen and the full menu map." },
  secs: [
    {
      num: "0.1", icon: "🚪", title: { vi: "Cách vào Game Plan", en: "Opening the Game Plan" },
      blocks: [
        { t: "cards", cols: 3, items: [
          { icon: "⏱️", title: { vi: "Trước & trong trận", en: "Before & during a match" }, text: { vi: "Trước trận, giờ nghỉ giữa hiệp, hoặc từ Pause Menu trong trận.", en: "Before kick-off, at half-time, or from the Pause Menu." } },
          { icon: "🛠️", title: "Edit Mode", text: "`Edit` → `Teams` → … → `Game Plan`" },
          { icon: "🎮", title: "Side Leader", text: { vi: "Tay cầm có số thấp nhất mỗi bên được chỉnh Game Plan. Tay cầm còn lại chỉ vào được qua Pause Menu.", en: "The lowest-numbered controller on each side can edit the Game Plan. Others only get in via the Pause Menu." } }
        ] }
      ],
      src: ["manual", "rigged"]
    },
    {
      num: "0.2", icon: "🖥️", title: { vi: "Màn hình Game Plan", en: "The Game Plan screen" },
      blocks: [
        { t: "p", text: { vi: "Màn hình có 3 vùng: **sân** (đội hình đang đá), **menu Game Plan** và **ghế dự bị**. Có 2 kiểu hiển thị cầu thủ:", en: "The screen has 3 areas: the **pitch** (current line-up), the **Game Plan menu** and the **bench**. There are 2 player display modes:" } },
        { t: "cards", cols: 2, items: [
          { icon: "📈", title: "Form / Stamina", text: { vi: "Mũi tên phong độ (rất tốt → rất kém) và thanh thể lực.", en: "Form arrow (excellent → very poor) and stamina bar." } },
          { icon: "🎯", title: "Position and Overall Rating", text: { vi: "Vai trò và mức phù hợp với vị trí. Chỉ số của dự bị được tính như khi đá ở vị trí mặc định.", en: "Role and position fit. Bench ratings are shown for their default position." } }
        ] },
        { t: "list", items: [
          { icon: "🟨", text: { vi: "Các biểu tượng: thẻ vàng, thẻ đỏ, chấn thương, không khả dụng.", en: "Icons: yellow card, red card, injury, unavailable." } },
          { icon: "🏟️", text: { vi: "Master League hiển thị thêm Team Spirit; myClub hiển thị Team Spirit và level cầu thủ.", en: "Master League also shows Team Spirit; myClub shows Team Spirit and player level." } }
        ] },
        { t: "tip", title: { vi: "Chọn đội hình xuất phát", en: "Picking the starting XI" }, text: { vi: "Ưu tiên **phong độ** → **thể lực** → **chỉ số tổng**. Cầu thủ thể lực dưới 60% không nên đá chính vì sẽ hết sức quanh phút 60.", en: "Prioritise **form** → **stamina** → **overall**. Players under 60% stamina shouldn’t start: they run out of energy around minute 60." } }
      ],
      src: ["pmTac"]
    },
    {
      num: "0.3", icon: "🌳", title: { vi: "Sơ đồ cây menu", en: "Menu tree" },
      blocks: [
        { t: "p", text: { vi: "Bấm vào mục có mũi tên ↗ để mở phần giải thích tương ứng.", en: "Click an item with ↗ to open its explanation." } },
        { t: "tree", root: "Game Plan", nodes: [
          ["Preset Tactics", "gameplan:1", [
            ["Fluid Formation"],
            ["Change Formation (Kick-off)"],
            [{ vi: "Team Instructions (khi có bóng)", en: "Team Instructions (in possession)" }, null, [["Attacking Style"], ["Build Up"], ["Attacking Area"], ["Positioning"], ["Support Range"]]],
            [{ vi: "Team Instructions (khi mất bóng)", en: "Team Instructions (out of possession)" }, null, [["Defensive Style"], ["Containment Area"], ["Pressuring"], ["Defensive Line"], ["Compactness"]]],
            [{ vi: "Advanced Instructions (tấn công 1, 2 · phòng ngự 1, 2)", en: "Advanced Instructions (attack 1, 2 · defence 1, 2)" }],
            ["Mark Settings"],
            ["Copy Preset Tactics"]
          ]],
          ["Lineup / Edit Position", "gameplan:2"],
          ["Player Settings", "gameplan:3", [["Captain"], ["Long FK · Short FK · FK Taker 2"], ["Left CK · Right CK"], ["PK Taker"], ["Players to Join Attack"]]],
          ["Support Settings", "gameplan:4", [["Simple Settings · Auto Lineup · Choose Manually"], ["Switch Preset Tactics"], ["Auto Offside Trap"], ["Auto Substitution"], ["Auto Change Preset Tactics"]]],
          ["Data Management", "gameplan:5"]
        ] },
        { t: "note", text: { vi: "Khi bật Fluid Formation, một số mục đổi tên: “Kick-off”, “When in Possession”, “When out of Possession”.", en: "With Fluid Formation on, some items are renamed: “Kick-off”, “When in Possession”, “When out of Possession”." } }
      ],
      src: ["rigged"]
    },
    {
      num: "0.4", icon: "📍", title: { vi: "Từ vựng vị trí", en: "Position glossary" },
      blocks: [
        { t: "posCards", items: [
          [{ vi: "Thủ môn", en: "Goalkeeper" }, "GK"],
          [{ vi: "Trung vệ", en: "Centre-back" }, "CB"],
          [{ vi: "Hậu vệ trái / phải", en: "Left / right back" }, "LB,RB"],
          [{ vi: "Tiền vệ phòng ngự", en: "Defensive midfielder" }, "DMF"],
          [{ vi: "Tiền vệ trung tâm", en: "Central midfielder" }, "CMF"],
          [{ vi: "Tiền vệ cánh trái / phải", en: "Left / right midfielder" }, "LMF,RMF"],
          [{ vi: "Tiền vệ công", en: "Attacking midfielder" }, "AMF"],
          [{ vi: "Tiền đạo cánh (winger)", en: "Wingers" }, "LWF,RWF"],
          [{ vi: "Tiền đạo hộ công", en: "Second striker" }, "SS"],
          [{ vi: "Tiền đạo cắm", en: "Centre-forward" }, "CF"]
        ] }
      ]
    }
  ]
};

GD_DATA.gp1 = {
  icon: "📋", num: 1,
  short: "Preset Tactics",
  title: "Preset Tactics",
  lead: { vi: "Mục quan trọng nhất: sơ đồ, cách chơi khi có / mất bóng, Advanced Instructions và kèm người. Lưu được 3 bộ và đổi trong trận.", en: "The most important item: formation, in / out of possession play, Advanced Instructions and marking. Save 3 sets and switch in-match." },
  secs: [
    {
      num: "1.1", icon: "🌊", title: { vi: "Fluid Formation (sơ đồ linh hoạt)", en: "Fluid Formation" },
      blocks: [
        { t: "list", items: [
          { icon: "🔀", text: { vi: "Đội dùng **3 sơ đồ** tự đổi trong trận: `Kick-off`, `When in Possession`, `When out of Possession`.", en: "The team uses **3 shapes** that switch automatically: `Kick-off`, `When in Possession`, `When out of Possession`." } },
          { icon: "🗂️", text: { vi: "Bật / tắt riêng cho từng Preset. Khi bật, Team Instructions tách thành “khi có bóng” và “khi mất bóng”.", en: "On / off per Preset. When on, Team Instructions split into “in possession” and “out of possession”." } },
          { icon: "🎯", text: { vi: "Mark Settings dùng sơ đồ lúc mất bóng. Một số đội có Fluid Formation mặc định (biểu tượng riêng).", en: "Mark Settings use the out-of-possession shape. Some teams have Fluid Formation by default (special icon)." } }
        ] },
        { t: "formations", items: [
          { f: "4-5-1", tag: { vi: "Mất bóng", en: "Out of possession" }, text: { vi: "Khối phòng ngự chắc chắn.", en: "A solid defensive block." } },
          { f: "2-3-5", tag: { vi: "Có bóng", en: "In possession" }, text: { vi: "Đẩy cao, đội tự biến hình mà bạn không cần can thiệp.", en: "Pushes high; the team transforms without your input." } }
        ] },
        { t: "options", title: { vi: "Nên bật hay tắt?", en: "On or off?" }, icon: "🤔", items: [
          { icon: "⛔", name: { vi: "Tắt (Off)", en: "Off" }, text: { vi: "PES Mastery khuyên tắt để kiểm soát hoàn toàn; AI vẫn tự điều chỉnh vị trí theo việc có bóng hay không.", en: "PES Mastery recommends off for full control; the AI still adjusts positions in and out of possession." }, fit: { vi: "Người mới, muốn đơn giản", en: "Beginners, keeping it simple" } },
          { icon: "✅", name: { vi: "Bật có chủ đích", en: "On, deliberately" }, text: { vi: "Ví dụ Evo-Web: khi mất bóng kéo tiền vệ sát hàng thủ với 4 trung vệ; khi có bóng đẩy hai hậu vệ cánh ra biên, kèm Defensive Line và Compactness cao.", en: "Evo-Web example: out of possession pull mids close to 4 CBs; in possession push both full-backs wide, with high Defensive Line and Compactness." }, risk: { vi: "Tốn công cài cho từng trận; cầu thủ ra ngoài vị trí gốc có thể bị tụt chỉ số.", en: "Setup work every match; players outside their base position may lose rating." } }
        ] },
        { t: "note", text: { vi: "Bàn phím: cần gán phím cho cần analog phải (R-stick) trong Settings.exe để chuyển Fluid Formation.", en: "Keyboard: bind the right stick (R-stick) in Settings.exe to switch Fluid Formation." } },
        { t: "warn", text: { vi: "Đổi đội hình xuất phát (Lineup) ảnh hưởng **tất cả** Preset và mọi Fluid Formation.", en: "Changing the Lineup affects **all** Presets and every Fluid Formation." } }
      ],
      src: ["pmTac", "evo", "rigged"]
    },
    {
      num: "1.2", icon: "📐", title: { vi: "Change Formation · 14 sơ đồ", en: "Change Formation · 14 shapes" },
      blocks: [
        { t: "formations", items: [
          { f: "4-2-3-1", text: { vi: "Linh hoạt, đông người giữa sân, giữ bóng hoặc đi biên.", en: "Flexible, crowded midfield, possession or wide play." } },
          { f: "4-1-4-1", text: { vi: "Nhiều người tấn công ở tuyến giữa.", en: "Lots of attacking players in midfield." }, fit: { vi: "Cần một tiền vệ trụ thật giỏi", en: "Needs a great DMF" } },
          { f: "4-3-2-1", tag: { vi: "Phản công", en: "Counter" }, text: { vi: "Chiều sâu ở giữa sân.", en: "Depth in midfield." }, fit: { vi: "Cần hai AMF chất lượng", en: "Needs two quality AMFs" } },
          { f: "4-2-2-2", text: { vi: "Cân bằng, tấn công cả trung lộ lẫn biên.", en: "Balanced, attacks centrally and wide." } },
          { f: "4-3-1-2", text: { vi: "Tấn công trung lộ, nhiều tiền vệ ở giữa.", en: "Central attacks, many central mids." } },
          { f: "4-2-1-3", text: { vi: "Phòng ngự tốt hơn 4-1-2-3.", en: "More defensive than 4-1-2-3." }, fit: { vi: "Cần AMF chất lượng", en: "Needs a quality AMF" } },
          { f: "4-1-2-3", tag: { vi: "Tấn công", en: "Attacking" }, text: { vi: "Hy sinh sức mạnh giữa sân.", en: "Sacrifices midfield strength." } },
          { f: "3-2-4-1", text: { vi: "Chiều sâu ở giữa sân.", en: "Midfield depth." }, fit: { vi: "Giữ bóng, đi biên", en: "Possession, wide play" } },
          { f: "3-2-3-2", text: { vi: "Cân bằng.", en: "Balanced." }, fit: { vi: "Tấn công biên", en: "Wide attacks" } },
          { f: "3-3-2-2", text: { vi: "Đông trung lộ, biên dễ trống khi bị phản công.", en: "Packed centre; flanks open on the counter." }, fit: { vi: "Cần playmaker giỏi", en: "Needs a good playmaker" } },
          { f: "3-2-2-3", text: { vi: "Cầu thủ phân bố đều trên sân.", en: "Players spread evenly." }, fit: { vi: "Tấn công biên", en: "Wide attacks" } },
          { f: "5-2-2-1", tag: { vi: "Phòng ngự", en: "Defensive" }, text: { vi: "Một số cầu thủ đứng sẵn phía trên để phản công.", en: "Some players stay high for counters." }, fit: { vi: "Phản công biên", en: "Wide counters" } },
          { f: "5-2-1-2", tag: { vi: "Phòng ngự", en: "Defensive" }, text: { vi: "Phản công qua trung lộ.", en: "Counters through the middle." } },
          { f: "5-3-2", tag: { vi: "Phòng ngự", en: "Defensive" }, text: { vi: "Nặng trung lộ hơn 5-2-1-2.", en: "Heavier in the centre than 5-2-1-2." }, fit: { vi: "Đòi hỏi playmaker và hàng công tốt", en: "Demands a playmaker and good forwards" } }
        ] },
        { t: "info", title: { vi: "Tên sơ đồ", en: "Formation names" }, text: { vi: "PES đặt tên theo loại vị trí (DMF, CMF, AMF, SS…), nên 4-3-3 có thể hiện là **4-1-2-3**, còn 4-4-2 là **4-2-2-2**. Hãy mở danh sách trong game để xác nhận.", en: "PES names shapes by position type (DMF, CMF, AMF, SS…), so 4-3-3 may appear as **4-1-2-3** and 4-4-2 as **4-2-2-2**. Check the in-game list to confirm." } },
        { t: "tip", title: { vi: "Tùy chỉnh sơ đồ", en: "Customising" }, text: { vi: "Chọn **sơ đồ gốc gần nhất** rồi mới chỉnh: muốn 3-4-3 thì chọn 3-4-3 có sẵn, đừng kéo tay từ 4-4-2. Sau đó kéo cầu thủ để chỉnh chi tiết (đẩy tiền đạo sát vòng cấm, kéo hậu vệ cánh sát biên).", en: "Start from the **closest base shape**: for 3-4-3 pick the built-in 3-4-3, don’t drag from 4-4-2. Then drag players for fine-tuning (striker near the box, full-backs near the line)." } }
      ],
      src: ["fifplay", "pmTac", "rigged"]
    },
    {
      num: "1.3", icon: "⚔️", title: { vi: "Team Instructions khi có bóng", en: "Team Instructions in possession" },
      blocks: [
        { t: "options", icon: "🎨", title: "1.3.1 Attacking Style", items: [
          { name: "Possession Game", text: { vi: "Cầu thủ cố giữ bóng khi ít không gian, đồng đội áp sát hỗ trợ.", en: "Players keep the ball in tight spaces, teammates come close to help." }, fit: { vi: "Có nhiều cầu thủ chuyền và kiểm soát bóng tốt", en: "Lots of good passers and ball-controllers" }, risk: { vi: "Tấn công chậm, đối thủ kịp lùi; mất bóng dễ bị phản công vì cả đội dâng cao.", en: "Slow attacks let opponents recover; losing the ball invites counters as the team is high." } },
          { name: "Counter Attack", text: { vi: "Khi có bóng, cầu thủ lao nhanh lên tìm khu vực nguy hiểm.", en: "On winning the ball, players surge forward into dangerous areas." }, fit: { vi: "Có winger hoặc tiền đạo nhanh; chơi sau khi cướp bóng", en: "Fast wingers or strikers; play after winning the ball" }, risk: { vi: "Phụ thuộc vài cầu thủ tấn công; kém hiệu quả nếu không nhanh hơn hậu vệ đối phương.", en: "Relies on a few attackers; poor if they aren’t faster than the defenders." } }
        ] },
        { t: "tip", text: { vi: "Với Counter Attack: cướp được bóng là chuyền ngay cho cầu thủ chạy cánh, tự kích hoạt chạy chỗ và chơi chuyền xuyên tuyến / xuyên tuyến bổng.", en: "With Counter Attack: once you win the ball, pass straight to a winger, trigger runs and play through / lofted through balls." } },
        { t: "options", icon: "🧱", title: "1.3.2 Build Up", items: [
          { name: "Short Pass", text: { vi: "Chuyền ngắn kiên nhẫn từ hàng sau; cầu thủ giữ cự ly để tạo đường chuyền.", en: "Patient short passing from the back; players keep distances to open lanes." }, fit: { vi: "Possession Game hoặc phản công chuyền nhanh; chuyền chính xác hơn", en: "Possession Game or quick-passing counters; more accurate passing" } },
          { name: "Long Pass", text: { vi: "Bóng dài lên hàng công; cầu thủ kéo giãn rồi hỗ trợ tiền đạo khi bóng tới.", en: "Long balls forward; players stretch the opponent, then support the striker." }, fit: { vi: "Tiền đạo cao to đánh đầu tốt + người chuyền bổng chính xác; ghép Counter Attack", en: "Tall, strong header + accurate lofted passer; pair with Counter Attack" }, risk: { vi: "Kém hiệu quả khi đối thủ có nhiều hậu vệ cao to.", en: "Weak against many tall defenders." } }
        ] },
        { t: "options", icon: "🗺️", title: "1.3.3 Attacking Area", items: [
          { name: "Wide", fig: "wide", text: { vi: "Tấn công chủ yếu từ hai biên.", en: "Attack mainly down the flanks." }, fit: { vi: "Winger nhanh, hậu vệ cánh tốt; hợp Counter Attack", en: "Fast wingers, good full-backs; suits Counter Attack" } },
          { name: "Center", fig: "center", text: { vi: "Tấn công chủ yếu qua trung lộ.", en: "Attack mainly through the middle." }, fit: { vi: "Có AMF xuất sắc, ít winger", en: "An excellent AMF, few wingers" }, risk: { vi: "Trung lộ thường đông người, ít khoảng trống.", en: "The middle is usually crowded with little space." } }
        ] },
        { t: "options", icon: "🧩", title: "1.3.4 Positioning", items: [
          { name: "Maintain Formation", text: { vi: "Giữ hình dạng; người bạn kéo đi sẽ chạy về chỗ cũ sau khi chuyền.", en: "Keeps the shape; a player you move returns after passing." }, fit: { vi: "Gặp đối thủ mạnh, muốn giữ khung phòng ngự", en: "Strong opponents, protecting the defensive frame" }, risk: { vi: "Ít bất ngờ.", en: "Less unpredictable." } },
          { name: "Flexible", text: { vi: "Cầu thủ hoán đổi, lấp chỗ cho nhau.", en: "Players rotate and cover for each other." }, fit: { vi: "Muốn tấn công khó đoán", en: "Unpredictable attacks" }, risk: { vi: "Có thể làm lệch hàng thủ.", en: "Can unbalance the defence." } }
        ] },
        { t: "h", icon: "🎚️", text: "1.3.5 Support Range" },
        { t: "slider", name: "Support Range", text: { vi: "Cao = giãn xa người cầm bóng · Thấp = áp sát người cầm bóng", en: "High = further from the ball carrier · Low = closer" },
          zones: [{ a: 1, b: 3, label: { vi: "Chuyền ngắn", en: "Short" } }, { a: 4, b: 6, label: { vi: "Cân bằng", en: "Balanced" } }, { a: 7, b: 10, label: { vi: "Bóng dài · phản công", en: "Long · counter" } }],
          lo: [{ vi: "Thấp (1–3)", en: "Low (1–3)" }, { vi: "Nhiều lựa chọn chuyền ngắn, phối hợp nhanh; hợp Short Pass và Possession Game.", en: "Many short options, quick combinations; suits Short Pass and Possession Game." }],
          hi: [{ vi: "Cao (7–10)", en: "High (7–10)" }, { vi: "Đồng đội ở xa, tạo khoảng trống chạy chỗ; hợp Long Pass và phản công.", en: "Teammates far away, space for runs; suits Long Pass and counters." }],
          risk: { vi: "Thấp quá: cả nhóm dễ bị ép cùng lúc, mất bóng bị phản công gần. Cao quá: khó phối hợp ngắn. Các mốc số là gợi ý từ blog, không phải con số chính thức.", en: "Too low: the group gets pressed together, losing the ball invites close counters. Too high: hard to combine. Numbers are blog suggestions, not official." } },
        { t: "note", title: { vi: "1.3.6 Sơ đồ khi có bóng", en: "1.3.6 In-possession formation" }, text: { vi: "Chỉ khi bật Fluid Formation: chọn sơ đồ đội biến thành khi có bóng (đẩy hậu vệ cánh lên, đưa tiền vệ lên hỗ trợ…).", en: "Fluid Formation only: the shape the team switches to in possession (full-backs up, mids forward…)." } }
      ],
      src: ["rigged", "pmTac", "kazeTiki", "kazeCounter"]
    },
    {
      num: "1.4", icon: "🛡️", title: { vi: "Team Instructions khi mất bóng", en: "Team Instructions out of possession" },
      blocks: [
        { t: "options", icon: "🧱", title: "1.4.1 Defensive Style", items: [
          { name: "Frontline Pressure", text: { vi: "Mất bóng là nhóm gần bóng nhất ép ngay từ phía trên để cướp bóng cao.", en: "On losing the ball, the nearest group presses high to win it back." }, fit: { vi: "Cần bàn thắng, đối thủ câu giờ", en: "Chasing a goal, opponent time-wasting" }, risk: { vi: "Rất tốn thể lực, dễ hở sau lưng.", en: "Very tiring, space opens behind." } },
          { name: "All-out Defence", text: { vi: "Cả đội lùi về sân nhà tạo khối, không ép ngay.", en: "The whole team drops into a block, no immediate press." }, fit: { vi: "Đối thủ hay chọc khe, hoặc bạn chơi phản công", en: "Opponent plays through balls, or you counter" }, risk: { vi: "Cho đối thủ nhiều không gian ở sân bạn.", en: "Gives the opponent lots of room in your half." } }
        ] },
        { t: "options", icon: "🗺️", title: "1.4.2 Containment Area", items: [
          { name: "Center", fig: "center", text: { vi: "Chặn đường chuyền lên, ép đối phương vào trung lộ rồi phòng ngự số đông.", en: "Blocks forward passes, funnels the opponent inside, then defends in numbers." }, risk: { vi: "PES Mastery cho là rủi ro; chỉ dùng khi có DMF và trung vệ mạnh.", en: "PES Mastery calls it risky; only with a strong DMF and CBs." } },
          { name: "Wide", fig: "wide", text: { vi: "Dồn đối phương ra biên rồi phòng ngự số đông khi họ chuyền lên.", en: "Pushes the opponent wide, then defends in numbers as they pass forward." }, fit: { vi: "PES Mastery khuyên chọn: đối thủ phải đi đường dài hơn từ biên vào khung thành", en: "PES Mastery’s pick: the opponent has a longer path from the flank to goal" } }
        ] },
        { t: "options", icon: "💪", title: "1.4.3 Pressuring", items: [
          { name: "Aggressive", text: { vi: "Người phòng ngự đầu tiên lao vào áp sát cướp bóng.", en: "The first defender closes in to win the ball." }, fit: { vi: "Cần bàn, chơi cường độ cao", en: "Chasing a goal, high intensity" }, risk: { vi: "Tốn thể lực.", en: "Tiring." } },
          { name: "Conservative", text: { vi: "Giữ khoảng cách vừa tầm thay vì lao vào mạo hiểm bị qua người.", en: "Keeps arm’s length instead of diving in and getting beaten." }, fit: { vi: "Giữ hình dạng, tiết kiệm thể lực", en: "Keeping shape, saving stamina" } }
        ] },
        { t: "h", icon: "🎚️", text: "1.4.4 Defensive Line" },
        { t: "slider", name: "Defensive Line", text: { vi: "Số càng cao, hàng thủ đứng càng cao trên sân", en: "Higher number = higher back line" },
          zones: [{ a: 3, b: 5, label: { vi: "Phản công", en: "Counter" } }, { a: 7, b: 9, label: { vi: "Giữ bóng ép cao", en: "High press" } }],
          lo: [{ vi: "Thấp", en: "Low" }, { vi: "Bảo vệ thủ môn khỏi chọc khe; nhưng đối thủ có nhiều không gian ở sân bạn. Hạ thấp khi bảo toàn tỷ số.", en: "Protects the keeper from through balls, but gives room in your half. Drop it to protect a lead." }],
          hi: [{ vi: "Cao", en: "High" }, { vi: "Thu hẹp không gian, cướp bóng cao. Tăng khi cần bàn thắng.", en: "Squeezes space, wins the ball high. Raise it when chasing a goal." }],
          risk: { vi: "Hàng thủ cao dễ bị bóng bổng xuyên tuyến, nhất là gặp tiền đạo nhanh.", en: "A high line is vulnerable to lofted through balls, especially against fast strikers." } },
        { t: "h", icon: "🎚️", text: "1.4.5 Compactness" },
        { t: "slider", name: "Compactness", text: { vi: "Số càng cao, cầu thủ phòng ngự càng đứng chặt", en: "Higher number = tighter defensive shape" },
          zones: [{ a: 1, b: 4, label: { vi: "Giãn rộng", en: "Spread" } }, { a: 5, b: 7, label: { vi: "Cân bằng", en: "Balanced" } }, { a: 8, b: 10, label: { vi: "Dồn chặt", en: "Tight" } }],
          lo: [{ vi: "Thấp", en: "Low" }, { vi: "Phủ nhiều khu vực hơn nhưng khó dồn ép một khu vực.", en: "Covers more ground but can’t squeeze one area." }],
          hi: [{ vi: "Cao", en: "High" }, { vi: "Dồn không gian trung lộ, khó chọc khe.", en: "Squeezes the middle, hard to play through." }],
          risk: { vi: "Cao: hai biên bỏ trống. Kết hợp: `Wide` + Compactness thấp để dẫn ra biên; `Center` + Compactness cao để dồn vào giữa.", en: "High: flanks left open. Combine `Wide` + low Compactness to steer wide; `Center` + high Compactness to squeeze the middle." } },
        { t: "note", text: { vi: "Một blog tiếng Indonesia mô tả ngược (số cao là giãn hơn), nhưng PES Mastery, myClub Guide và Rigged Wiki đều thống nhất số cao là chặt hơn. Hãy tự thử trong game.", en: "One Indonesian blog says the opposite (higher = looser), but PES Mastery, myClub Guide and Rigged Wiki agree higher = tighter. Test it in-game." } },
        { t: "note", title: { vi: "1.4.6 Sơ đồ khi mất bóng", en: "1.4.6 Out-of-possession formation" }, text: { vi: "Chỉ khi bật Fluid Formation. Ví dụ: hậu vệ cánh lùi sâu, winger hạ xuống làm tiền vệ cánh để tạo hàng 5 tiền vệ.", en: "Fluid Formation only. E.g. full-backs drop, wingers become wide mids to form a five-man midfield." } }
      ],
      src: ["rigged", "pmTac", "mcMgr"]
    },
    {
      num: "1.5", icon: "🧠", title: "Advanced Instructions",
      blocks: [
        { t: "cards", cols: 4, items: [
          { icon: "4️⃣", title: { vi: "Tối đa 4", en: "Max 4" }, text: { vi: "2 ô tấn công, 2 ô phòng ngự.", en: "2 attacking slots, 2 defensive slots." } },
          { icon: "✅", title: { vi: "Mặc định BẬT", en: "ON by default" }, text: { vi: "Muốn dùng theo tình huống thì tắt sau giao bóng.", en: "To use them situationally, turn them off after kick-off." } },
          { icon: "🎮", title: { vi: "Bật / tắt", en: "Toggle" }, text: { vi: "Giữ {{L2|LT}} + D-pad: ↑↓ tấn công, ←→ phòng ngự.", en: "Hold {{L2|LT}} + D-pad: ↑↓ attack, ←→ defence." } },
          { icon: "⚖️", title: { vi: "Khi nào có hiệu lực", en: "When active" }, text: { vi: "Chỉ đạo tấn công chỉ chạy khi có bóng, phòng ngự chỉ khi mất bóng.", en: "Attacking ones work only in possession, defensive ones only out of it." } }
        ] },
        { t: "instr", side: "att", items: [
          { icon: "⚓", name: "Anchoring", how: { vi: "Cầu thủ được chọn không trôi ngang: CF luôn ở giữa, winger không bó vào.", en: "The chosen player doesn’t drift: CF stays central, winger stays wide." }, when: { vi: "Giữ CF / tiền vệ ở trung lộ; đặt cho DMF để che hàng thủ khi phản công.", en: "Keep a CF / mid central; on a DMF to shield the defence on counters." }, note: { vi: "Có từ PES 2020. Giảm tính khó đoán.", en: "Since PES 2020. Less unpredictable." } },
          { icon: "🎭", name: "False Winger", how: { vi: "Winger cắt vào trung lộ, hậu vệ cánh cùng bên dâng lên.", en: "The winger cuts inside, the same-side full-back pushes up." }, when: { vi: "Hợp `Center`; tạo đường chạy cho hậu vệ cánh.", en: "Suits `Center`; opens runs for the full-back." }, note: { vi: "Cẩn thận phản công qua biên.", en: "Beware counters down that flank." } },
          { icon: "🛡️", name: "Defensive", how: { vi: "Cầu thủ được chọn không dâng lên tấn công.", en: "The chosen player doesn’t join attacks." }, when: { vi: "DMF, tiền vệ trung tâm hoặc hậu vệ cánh khi đối thủ có winger nguy hiểm. Dùng ô tấn công nên không tốn ô phòng ngự.", en: "DMF, central mid or full-back vs dangerous wingers. Uses an attacking slot, so defensive slots stay free." }, note: { vi: "Ít người hỗ trợ tấn công.", en: "Fewer attackers." } },
          { icon: "📏", name: "Hug the Touchline", how: { vi: "Hai cầu thủ biên luôn bám đường biên, kể cả khi bóng ở bên kia.", en: "Both wide players hug the line, even when the ball is on the other side." }, when: { vi: "Kéo giãn hàng thủ, mở khe chọc; hợp `Wide`.", en: "Stretch the defence, open through-ball gaps; suits `Wide`." }, note: { vi: "Mâu thuẫn False Winger và Attacking Full-backs.", en: "Conflicts with False Winger and Attacking Full-backs." } },
          { icon: "🏃", name: "Attacking Full-backs", how: { vi: "Hai hậu vệ cánh dâng cao, tiền vệ lùi bọc lót, winger dịch vào trong.", en: "Both full-backs push up, mids cover, wingers move inside." }, when: { vi: "Winger cần hỗ trợ trên biên; hậu vệ cánh là Offensive Full-back.", en: "Wingers need support; full-backs are Offensive Full-backs." }, note: { vi: "Rất tốn thể lực, dễ bị phản công hai biên.", en: "Very tiring; both flanks exposed to counters." } },
          { icon: "🔄", name: "Wing Rotation", how: { vi: "Cầu thủ có bóng ở biên: đồng đội ra sát biên làm điểm tựa, người khác chạy vào khoảng trống.", en: "With the ball wide: a teammate goes to the line as an outlet, another runs into the space." }, when: { vi: "Chơi biên bằng phối hợp ngắn; hợp 4-3-3, 3-5-2.", en: "Wide short combinations; suits 4-3-3, 3-5-2." }, note: { vi: "Đẩy tiền vệ lên cao, trống giữa sân khi mất bóng.", en: "Pushes mids high, leaving the middle open." } },
          { icon: "🔺", name: "Tiki-Taka", how: { vi: "Giữ bóng bằng chuyền liên tục, ít chạy vượt hàng thủ.", en: "Keep the ball with constant passing, few runs in behind." }, when: { vi: "Possession Game + Short Pass + Support Range thấp; có người chuyền một chạm tốt.", en: "Possession Game + Short Pass + low Support Range; good one-touch passers." }, note: { vi: "Chậm nhịp, dễ bị ép; phải tự kích hoạt chạy chỗ.", en: "Slow, easy to press; trigger runs yourself." } },
          { icon: "9️⃣", name: "False No. 9", how: { vi: "Tiền đạo lùi về nhận bóng, đồng đội dâng lên lấp chỗ.", en: "The striker drops to receive; teammates fill in." }, when: { vi: "CF kỹ thuật tốt, trung vệ đối thủ hay theo kèm.", en: "Technical CF, opposing CBs who follow." }, note: { vi: "Ít người trong vòng cấm.", en: "Fewer bodies in the box." } },
          { icon: "🎯", name: "Centring Targets", how: { vi: "Khi cầu thủ biên có bóng, tiền đạo vào trước khung thành chờ tạt.", en: "When a wide player has the ball, forwards move in front of goal for crosses." }, when: { vi: "Tiền đạo cao, đánh đầu tốt; hợp `Wide`.", en: "Tall striker, good header; suits `Wide`." }, note: { vi: "Dễ đoán; trung vệ cao to vẫn chặn được.", en: "Predictable; tall CBs can still stop it." } },
          { icon: "↔️", name: "False Full-backs", how: { vi: "Hậu vệ cánh vào trung lộ, tăng quân số giữa sân.", en: "Full-backs move inside to add numbers in midfield." }, when: { vi: "Chỉ có 3 tiền vệ mà muốn 5 người giữa sân.", en: "Only 3 mids but you want 5 in midfield." }, note: { vi: "Khác Attacking Full-backs: vào giữa chứ không dâng sát biên; biên bỏ ngỏ khi mất bóng.", en: "Unlike Attacking Full-backs: they go inside, not up the line; flanks open when you lose it." } }
        ] },
        { t: "instr", side: "def", items: [
          { icon: "🪽", name: "Wing Back", how: { vi: "Tiền vệ cánh / winger lùi về hỗ trợ phòng ngự.", en: "Wide mids / wingers track back to help defend." }, when: { vi: "Đối thủ có winger nhanh, hoặc vừa tung winger mới vào khai thác hậu vệ mệt.", en: "Fast opposing wingers, or a fresh winger targeting a tired full-back." }, note: { vi: "Winger ít tham gia phản công.", en: "Wingers join counters less." } },
          { icon: "🔒", name: "Tight Marking", how: { vi: "Một cầu thủ đối phương bị kèm sát hơn; chỉ đặt được trong trận.", en: "One opponent is marked tighter; set in-match only." }, when: { vi: "Chặn playmaker hoặc chân sút chính.", en: "Stop the playmaker or main scorer." }, note: { vi: "Người kèm bị kéo đi, mở khoảng trống.", en: "The marker gets dragged away, opening space." } },
          { icon: "⬇️", name: "Deep Defensive Line", how: { vi: "Lùi sâu chống chọc khe, giãn khoảng cách kèm.", en: "Drops deep against through balls, looser marking." }, when: { vi: "Đối thủ liên tục chọc khe / chuyền bổng xuyên tuyến.", en: "Opponent keeps playing through / lofted through balls." }, note: { vi: "Kèm lỏng, mở đường sút xa.", en: "Looser marking, opens long shots." } },
          { icon: "🐝", name: "Swarm the Box", how: { vi: "Khi đối phương lên biên, cầu thủ tụ trước khung thành.", en: "When the opponent goes wide, players crowd in front of goal." }, when: { vi: "Bảo toàn tỷ số, chặn tạt và cắt lùi.", en: "Protect a lead, stop crosses and cut-backs." }, note: { vi: "Dễ bị sút xa.", en: "Vulnerable to long shots." } },
          { icon: "⚡", name: "Counter Target", how: { vi: "Tiền đạo được chọn ở lại gần vòng cấm đối phương.", en: "The chosen forward stays near the opposing box." }, when: { vi: "Có tiền đạo nhanh làm điểm phản công; tiết kiệm thể lực cho anh ấy.", en: "A fast striker as the counter outlet; saves his stamina." }, note: { vi: "Thiếu một người khi phòng ngự.", en: "One man short in defence." } },
          { icon: "🔥", name: "Gegenpress", how: { vi: "Mất bóng là nhiều cầu thủ ép ngay người cầm bóng.", en: "On losing the ball, several players press the carrier at once." }, when: { vi: "Cần bàn thắng, muốn cướp bóng cao.", en: "Chasing a goal, winning the ball high." }, note: { vi: "Cực tốn thể lực; dùng từ đầu sẽ kiệt sức trước phút 70.", en: "Extremely tiring; used from the start, the team is exhausted before minute 70." } }
        ] },
        { t: "h", icon: "🔗", text: { vi: "1.5.3 Quy tắc phối hợp", en: "1.5.3 Combination rules" } },
        { t: "qa", items: [
          { icon: "❌", q: "Hug the Touchline + Attacking Full-backs / False Winger", a: { vi: "Mâu thuẫn, không dùng chung.", en: "They conflict; don’t combine." } },
          { icon: "✅", q: "Counter Target + Defensive", a: { vi: "Bộ đôi phản công phổ biến: một tiền đạo nhanh đứng cao, một tiền vệ trụ ở lại.", en: "Classic counter pair: a fast striker stays high, a holding mid stays back." } },
          { icon: "⚠️", q: "Gegenpress + Attacking Full-backs", a: { vi: "Thể lực cạn rất nhanh.", en: "Stamina drains very fast." } },
          { icon: "💡", q: { vi: "Defensive cho DMF / hậu vệ cánh", en: "Defensive on DMF / full-back" }, a: { vi: "Đá thận trọng bằng ô tấn công, để hai ô phòng ngự cho chiến lược khác.", en: "Play cautiously with an attacking slot and keep both defensive slots for other plans." } }
        ] }
      ],
      src: ["manual", "pmAdv", "rigged", "mcAdv", "opsports", "kazeCounter"]
    },
    {
      num: "1.6", icon: "🎯", title: "Mark Settings",
      blocks: [
        { t: "p", text: { vi: "Chỉ định cầu thủ của bạn kèm cầu thủ nào của đối phương. **Bị tắt ở Edit Mode**, chỉ cài trong trận (Pause Menu → Game Plan). Với Fluid Formation, game dùng sơ đồ lúc mất bóng.", en: "Assign which of your players marks which opponent. **Disabled in Edit Mode**, set in-match only (Pause Menu → Game Plan). With Fluid Formation, the out-of-possession shape is used." } },
        { t: "cards", cols: 2, items: [
          { icon: "⭐", title: { vi: "Kèm ngôi sao", en: "Mark the star" }, text: { vi: "Dùng cầu thủ gần nhất và hợp thể chất: tiền đạo mạnh ↔ trung vệ mạnh, tiền đạo nhanh ↔ trung vệ nhanh.", en: "Use the nearest, physically suited player: strong striker ↔ strong CB, fast striker ↔ fast CB." } },
          { icon: "🔁", title: { vi: "Tiền vệ kèm tiền đạo", en: "Mids mark forwards" }, text: { vi: "DMF kèm CF, tiền vệ cánh kèm winger; hàng thủ được rảnh làm người cuối.", en: "DMF on CF, wide mids on wingers; defenders stay free as the last line." } },
          { icon: "👥", title: { vi: "Kèm toàn bộ", en: "Mark everyone" }, text: { vi: "Áp lực liên tục, hữu ích khi đối thủ câu giờ; cài tốn thời gian.", en: "Constant pressure, useful vs time-wasting; takes time to set up." } },
          { icon: "✌️", title: { vi: "2 người kèm 1", en: "Two on one" }, text: { vi: "Dùng 2 người kèm một ngôi sao nếu cần, để trung vệ rảnh.", en: "Put two markers on a star if needed, keeping CBs free." } }
        ] },
        { t: "warn", text: { vi: "Người kèm bị kéo khỏi vị trí, tạo khoảng trống cho cầu thủ khác.", en: "Markers get dragged out of position, opening space for others." } },
        { t: "note", text: { vi: "Ý kiến cộng đồng (Evo-Web): cho winger kèm hậu vệ cánh đối phương để họ kịp chạy về phía sau bóng.", en: "Community view (Evo-Web): have wingers mark the opposing full-backs so they track back behind the ball." } }
      ],
      src: ["pmTac", "evo"]
    },
    {
      num: "1.7", icon: "📄", title: "Copy Preset Tactics",
      blocks: [
        { t: "p", text: { vi: "Sao chép toàn bộ một Preset sang Preset hiện tại. Dùng khi muốn tạo Preset 2 / 3 chỉ khác bản gốc vài chi tiết: sao chép trước, rồi chỉnh chỗ cần đổi.", en: "Copies a whole Preset into the current one. Use it to build Preset 2 / 3 that differ slightly: copy first, then tweak." } }
      ]
    }
  ]
};
