// Guide data (rendered by features/guide.js): Part 1 Gameplay, Part 2 Skills & Playing Styles.
window.GD_DATA = window.GD_DATA || {};

GD_DATA.gameplay = {
  icon: "🎮",
  tab: { vi: "Lối chơi", en: "Gameplay" },
  kicker: { vi: "Phần 1", en: "Part 1" },
  title: { vi: "Tổng quan lối chơi", en: "Gameplay basics" },
  lead: { vi: "Game là gì, có những chế độ nào, điều khiển ra sao và các nguyên tắc nền tảng.", en: "What the game is, its modes, the controls and the core principles." },
  secs: [
    {
      num: "1.1", icon: "📅", title: { vi: "Phiên bản & phát hành", en: "Version & release" },
      blocks: [
        { t: "cards", cols: 3, items: [
          { icon: "🗓️", title: "15/09/2020", text: { vi: "Phát hành trên PS4, Xbox One và PC (Steam).", en: "Released on PS4, Xbox One and PC (Steam)." } },
          { icon: "🔄", title: "Season Update", text: { vi: "Bản cập nhật mùa giải của PES 2020: cùng engine, cùng lối chơi; cập nhật đội hình, giao diện và một số chế độ.", en: "A season update of PES 2020: same engine and gameplay, with updated squads, menus and some modes." } },
          { icon: "🏆", title: "UEFA EURO 2020", text: { vi: "Có giải EURO 2020 để chơi offline.", en: "Includes UEFA EURO 2020 to play offline." } }
        ] },
        { t: "warn", text: { vi: "Konami đã đóng máy chủ online (myClub, Matchday, Online Divisions) từ **25/08/2022**. Các chế độ offline như Master League, Become a Legend, Exhibition vẫn chơi bình thường.", en: "Konami shut down the online servers (myClub, Matchday, Online Divisions) on **25 Aug 2022**. Offline modes such as Master League, Become a Legend and Exhibition still work." } },
        { t: "note", text: { vi: "Nút bấm trong cẩm nang ghi theo cấu hình **Standard** (PS4 / Xbox One / PC). Nếu dùng **Alternate** thì nút Sút và Chuyền bổng đổi chỗ cho nhau.", en: "Buttons in this guide follow the **Standard** configuration (PS4 / Xbox One / PC). With **Alternate**, Shoot and Lofted pass are swapped." } }
      ],
      src: ["konami"]
    },
    {
      num: "1.2", icon: "🕹️", title: { vi: "Các chế độ chơi", en: "Game modes" },
      blocks: [
        { t: "cards", cols: 3, items: [
          { icon: "🏟️", title: "Master League", text: { vi: "Làm HLV kiêm quản lý CLB nhiều mùa: chuyển nhượng, phát triển cầu thủ, tài chính.", en: "Manage a club over many seasons: transfers, player growth, finances." } },
          { icon: "🌟", title: "Become a Legend", text: { vi: "Điều khiển một cầu thủ duy nhất và xây dựng sự nghiệp của anh ấy.", en: "Control a single player and build his career." } },
          { icon: "🃏", title: "myClub", badge: { vi: "Online đã đóng", en: "Online closed" }, bad: true, text: { vi: "Xây đội bằng thẻ cầu thủ và HLV, thi đấu online.", en: "Build a squad with player and manager cards and play online." } },
          { icon: "📆", title: "Matchday", badge: { vi: "Online đã đóng", en: "Online closed" }, bad: true, text: { vi: "Sự kiện theo tuần, chọn phe và thi đấu đại diện.", en: "Weekly events: pick a side and play as its representative." } },
          { icon: "⚽", title: "Exhibition · Cup · League", text: { vi: "Đá giao hữu, cúp, giải đấu, chơi cùng bạn bè trên một máy.", en: "Friendlies, cups, leagues and local play with friends." } },
          { icon: "🛠️", title: "Edit Mode", text: { vi: "Chỉnh tên, áo đấu, logo; cộng đồng chia sẻ **option file** bản quyền đội bóng.", en: "Edit names, kits and logos; the community shares **option files** with licensed teams." } }
        ] }
      ],
      src: ["konami", "decide"]
    },
    {
      num: "1.3", icon: "🔁", title: { vi: "Vòng lặp một trận đấu", en: "The match loop" },
      blocks: [
        { t: "flow", items: [
          { icon: "⚽", title: { vi: "Có bóng", en: "In possession" }, text: { vi: "Triển khai, tạo khoảng trống, dứt điểm.", en: "Build up, create space, finish." } },
          { icon: "🛡️", title: { vi: "Mất bóng", en: "Out of possession" }, text: { vi: "Giữ cự ly, chặn đường chuyền, đoạt lại bóng.", en: "Stay compact, block lanes, win it back." } },
          { icon: "⚡", title: { vi: "Chuyển trạng thái", en: "Transition" }, text: { vi: "Vài giây ngay sau khi đổi quyền kiểm soát bóng.", en: "The seconds right after possession changes." } }
        ], note: { vi: "Phần lớn bàn thắng đến từ **chuyển trạng thái**: phản công nhanh khi vừa đoạt bóng, hoặc bị phản công khi vừa mất bóng.", en: "Most goals come from **transitions**: a fast counter right after winning the ball, or being countered right after losing it." } }
      ]
    },
    {
      num: "1.4", icon: "🎮", title: { vi: "Điều khiển cơ bản", en: "Basic controls" },
      blocks: [
        { t: "pad",
          left: [
            ["L1|LB", { vi: "Đổi cầu thủ · kết hợp chuyền", en: "Switch player · pass modifier" }],
            ["L2|LT", { vi: "Thủ công (chuyền, sút)", en: "Manual (pass, shot)" }],
            ["LS", { vi: "Di chuyển", en: "Move" }],
            ["D-pad", { vi: "Chiến thuật trong trận", en: "In-match tactics" }]
          ],
          right: [
            ["R1|RB", { vi: "Tăng tốc", en: "Dash" }],
            ["R2|RT", { vi: "Nút đặc biệt · jockey", en: "Special · jockey" }],
            ["△|Y", { vi: "Chuyền xuyên tuyến", en: "Through ball" }],
            ["○|B", { vi: "Chuyền bổng · tạt", en: "Lofted pass · cross" }],
            ["□|X", { vi: "Sút", en: "Shoot" }],
            ["✕|A", { vi: "Chuyền ngắn", en: "Short pass" }],
            ["RS", { vi: "Chọn người · kỹ thuật", en: "Cursor · skills" }]
          ] },
        { t: "controls", title: { vi: "⚔️ Khi có bóng", en: "⚔️ In possession" }, rows: [
          [{ vi: "Di chuyển", en: "Move" }, "LS", "LS", "🏃"],
          [{ vi: "Đổi cầu thủ", en: "Switch player" }, "L1", "LB", "🔄"],
          [{ vi: "Tăng tốc", en: "Dash" }, "R1", "RB", "💨"],
          [{ vi: "Sút", en: "Shoot" }, "□", "X", "🥅"],
          [{ vi: "Chuyền ngắn", en: "Short pass" }, "✕", "A", "➡️"],
          [{ vi: "Chuyền bổng / tạt bóng", en: "Lofted pass / cross" }, "○", "B", "🌈"],
          [{ vi: "Chuyền xuyên tuyến", en: "Through ball" }, "△", "Y", "🎯"],
          [{ vi: "Nút đặc biệt", en: "Special" }, "R2", "RT", "✨"],
          [{ vi: "Thủ công", en: "Manual" }, "L2", "LT", "🖐️"],
          ["Super Cancel", "R1 + R2", "RB + RT", "⛔"]
        ] },
        { t: "controls", title: { vi: "🛡️ Khi phòng ngự", en: "🛡️ Defending" }, rows: [
          [{ vi: "Áp sát", en: "Press" }, { vi: "giữ ✕", en: "hold ✕" }, { vi: "giữ A", en: "hold A" }, "🏃"],
          [{ vi: "Tắc bóng đứng", en: "Standing tackle" }, "✕ x2", "A x2", "🦶"],
          [{ vi: "Xoạc bóng", en: "Slide tackle" }, "○", "B", "🛷"],
          [{ vi: "Gọi đồng đội áp sát", en: "Call teammate to press" }, { vi: "giữ □", en: "hold □" }, { vi: "giữ X", en: "hold X" }, "👥"],
          [{ vi: "Thủ môn lao ra", en: "Goalkeeper rush" }, "△", "Y", "🧤"],
          ["Jockey", "R2 + LS", "RT + LS", "🧍"]
        ] }
      ],
      src: ["rs101"]
    },
    {
      num: "1.5", icon: "🥅", title: { vi: "Sút bóng", en: "Shooting" },
      blocks: [
        { t: "moves", items: [
          { icon: "💥", name: { vi: "Sút thường", en: "Normal shot" }, k: "□|X", text: { vi: "Giữ nút để nạp lực. Giữ quá lâu bóng sẽ bay vọt xà.", en: "Hold to charge power. Hold too long and it flies over the bar." } },
          { icon: "🎯", name: { vi: "Sút kiểm soát", en: "Controlled shot" }, k: "R2 + □|RT + X", text: { vi: "Bóng đi chính xác, đặt góc thay vì dùng lực.", en: "Placed, accurate finish instead of raw power." } },
          { icon: "🌙", name: { vi: "Sút bổng (chip)", en: "Chip shot" }, k: "L1 + □|LB + X", text: { vi: "Lốp qua đầu thủ môn đang lao ra.", en: "Lob over a goalkeeper who rushes out." } }
        ] },
        { t: "tip", text: { vi: "Chất lượng cú sút phụ thuộc chỉ số cầu thủ, góc sút, chân thuận và áp lực từ hậu vệ. Ưu tiên sút bằng chân thuận, khi đã có khoảng trống.", en: "Shot quality depends on the player’s stats, the angle, his stronger foot and defensive pressure. Shoot with the stronger foot once you have space." } }
      ],
      src: ["levelw", "rs101"]
    },
    {
      num: "1.6", icon: "🎯", title: { vi: "Chuyền bóng", en: "Passing" },
      blocks: [
        { t: "moves", items: [
          { icon: "➡️", name: { vi: "Chuyền ngắn", en: "Short pass" }, k: "✕|A", text: { vi: "An toàn nhất, dùng để giữ nhịp và kéo đối thủ.", en: "Safest pass, keeps the rhythm and pulls opponents around." } },
          { icon: "🎯", name: { vi: "Chuyền xuyên tuyến", en: "Through ball" }, k: "△|Y", text: { vi: "Chuyền vào **khoảng trống phía trước** người nhận, không phải vào chân.", en: "Played into the **space ahead** of the receiver, not to his feet." } },
          { icon: "🌈", name: { vi: "Xuyên tuyến bổng", en: "Lofted through ball" }, k: "L1 + △|LB + Y", text: { vi: "Vượt qua đầu hàng thủ dâng cao.", en: "Over the top of a high defensive line." } }
        ] },
        { t: "h", icon: "🎚️", text: "Passing Assistance" },
        { t: "cards", cols: 4, items: [
          { icon: "0️⃣", title: { vi: "Mức 0", en: "Level 0" }, text: { vi: "Hoàn toàn thủ công: hướng và lực do bạn quyết định.", en: "Fully manual: you decide direction and power." } },
          { icon: "1️⃣", title: { vi: "Mức 1", en: "Level 1" }, badge: { vi: "Khuyên dùng", en: "Recommended" }, text: { vi: "Hỗ trợ ít, chuyền sáng tạo hơn.", en: "Little help, more creative passing." } },
          { icon: "2️⃣", title: { vi: "Mức 2", en: "Level 2" }, badge: { vi: "Mặc định", en: "Default" }, text: { vi: "Cân bằng; phù hợp người mới.", en: "Balanced; good for beginners." } },
          { icon: "4️⃣", title: { vi: "Mức 4", en: "Level 4" }, text: { vi: "Hỗ trợ nhiều nhất nhưng hay chuyền sai ý.", en: "Most help, but often picks the wrong target." } }
        ] }
      ],
      src: ["pmPass"]
    },
    {
      num: "1.7", icon: "🏃", title: { vi: "Rê bóng", en: "Dribbling" },
      blocks: [
        { t: "moves", items: [
          { icon: "🕹️", name: { vi: "Rê bóng", en: "Dribble" }, k: "LS", text: { vi: "Dẫn bóng ở tốc độ thường, kiểm soát tốt nhất.", en: "Normal-speed dribble with the best control." } },
          { icon: "💨", name: { vi: "Rê tốc độ", en: "Sprint dribble" }, k: "LS + R1|LS + RB", text: { vi: "Nhanh nhưng bóng đi xa chân.", en: "Fast, but the ball runs further from the foot." } },
          { icon: "🦶", name: { vi: "Rê sát chân", en: "Close control" }, k: "R2 + LS|RT + LS", text: { vi: "Bước ngắn, giữ bóng sát chân trong phạm vi hẹp.", en: "Short steps, ball glued to the foot in tight spaces." } },
          { icon: "⏩", name: { vi: "Đẩy bóng dài", en: "Knock-on" }, k: "R2 + RS|RT + RS", text: { vi: "Đẩy bóng qua hậu vệ rồi đua tốc độ.", en: "Push the ball past the defender and race him." } },
          { icon: "🛑", name: { vi: "Dừng nhanh", en: "Quick stop" }, k: { vi: "thả LS + R1|thả LS + RB", en: "release LS + R1|release LS + RB" }, text: { vi: "Phanh gấp để đổi hướng.", en: "Brake hard to change direction." } },
          { icon: "🥅", name: { vi: "Dừng & hướng về khung thành", en: "Stop & face goal" }, k: { vi: "thả LS + R2|thả LS + RT", en: "release LS + R2|release LS + RT" }, text: { vi: "Dừng bóng và xoay người về phía khung thành.", en: "Stop the ball and turn towards goal." } }
        ] },
        { t: "tip", text: { vi: "Thay đổi nhịp độ mới là chìa khóa. **Đừng giữ nút tăng tốc liên tục**: cầu thủ mất kiểm soát và nhanh mệt.", en: "Changing pace is the key. **Don’t hold sprint all the time**: you lose control and tire quickly." } }
      ],
      src: ["wepesTips", "rs101"]
    },
    {
      num: "1.8", icon: "🛡️", title: { vi: "Phòng ngự cơ bản", en: "Defending basics" },
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "🧍", title: "Jockey", text: { vi: "Dùng {{R2 + LS|RT + LS}} để lùi theo người cầm bóng, giữ cự ly và chờ thời điểm.", en: "Use {{R2 + LS|RT + LS}} to shadow the ball carrier, keep distance and wait for the moment." } },
          { icon: "🚫", title: { vi: "Tránh lạm dụng tự áp sát", en: "Avoid auto-press spam" }, text: { vi: "Giữ {{R1 + ✕|RB + A}} liên tục kéo cầu thủ ra khỏi vị trí và mở khoảng trống.", en: "Holding {{R1 + ✕|RB + A}} drags players out of position and opens space." } },
          { icon: "🧱", title: { vi: "Giữ trung vệ ở vị trí", en: "Keep the centre-backs in place" }, text: { vi: "Đừng kéo trung vệ lên pressing. Hãy dùng tiền vệ để áp sát.", en: "Don’t pull centre-backs out to press. Use midfielders to press." } },
          { icon: "🎯", title: { vi: "Chọn người thủ công", en: "Manual cursor" }, text: { vi: "Dùng {{RS}} để chọn đúng cầu thủ gần đường chuyền.", en: "Use {{RS}} to pick the right player near the passing lane." } }
        ] }
      ],
      src: ["wepesDef", "pmDef"]
    },
    {
      num: "1.9", icon: "🔋", title: { vi: "Thể lực, vị trí & chỉ số", en: "Stamina, positions & stats" },
      blocks: [
        { t: "cards", cols: 3, items: [
          { icon: "🔋", title: { vi: "Thể lực", en: "Stamina" }, text: { vi: "`Gegenpress` hay `Attacking Full-backs` khiến cầu thủ kiệt sức từ khoảng phút 70.", en: "`Gegenpress` or `Attacking Full-backs` wear players out from around minute 70." } },
          { icon: "📍", title: { vi: "Vị trí", en: "Positions" }, text: { vi: "Playing Style chỉ phát huy khi cầu thủ đá **đúng vị trí tương thích**.", en: "A Playing Style only works when the player is in a **compatible position**." } },
          { icon: "📊", title: { vi: "Chỉ số", en: "Stats" }, text: { vi: "Chọn cầu thủ theo **chiến thuật**, không chỉ theo chỉ số tổng (overall).", en: "Pick players for the **tactic**, not just the overall rating." } }
        ] }
      ],
      src: ["kazeCounter", "mcStyles"]
    }
  ]
};

GD_DATA.skills = {
  icon: "⭐",
  tab: { vi: "Kỹ năng", en: "Skills" },
  kicker: { vi: "Phần 2", en: "Part 2" },
  title: { vi: "Kỹ năng & phong cách chơi", en: "Skills & playing styles" },
  lead: { vi: "Ba hệ thống quyết định cách một cầu thủ thi đấu.", en: "Three systems decide how a player plays." },
  intro: [
    { t: "cards", cols: 3, items: [
      { icon: "⭐", title: "Player Skills", badge: "41", text: { vi: "Kỹ năng cá nhân: mở khóa động tác hoặc tăng hiệu quả của một hành động.", en: "Individual skills: unlock moves or boost a specific action." } },
      { icon: "🎭", title: "Playing Styles", badge: "21", text: { vi: "Cách cầu thủ di chuyển khi bạn không điều khiển. Mỗi người tối đa 1, chỉ hiệu quả ở vị trí phù hợp.", en: "How a player moves when you don’t control him. Max 1 per player, only works in a compatible position." } },
      { icon: "🤖", title: "COM Playing Styles", badge: "7", text: { vi: "Thói quen khi AI điều khiển. Tối đa 5, không cộng chỉ số.", en: "Habits when the AI controls the player. Max 5, no stat boost." } }
    ] }
  ],
  secs: [
    {
      num: "2.1", icon: "🌀", title: { vi: "Kỹ năng rê bóng", en: "Dribbling skills" },
      blocks: [
        { t: "skills", icon: "🌀", title: { vi: "Rê bóng", en: "Dribbling" }, items: [
          ["Scissors Feint", { vi: "Đảo chân ở tốc độ cao", en: "Step-over at high speed" }, { vi: "Vượt người khi đang chạy nhanh, hợp cầu thủ chạy cánh", en: "Beat defenders at speed; ideal for wingers" }],
          ["Double Touch", { vi: "Chạm bóng hai lần thật nhanh", en: "Quick double touch" }, { vi: "Đổi hướng nhanh khi bị áp sát", en: "Quick change of direction under pressure" }],
          ["Flip Flap", { vi: "Đẩy bóng má ngoài rồi kéo vào trong", en: "Outside then inside flick" }, { vi: "Qua người trong phạm vi hẹp", en: "Beat a defender in tight space" }],
          ["Marseille Turn", { vi: "Xoay compa (roulette)", en: "Roulette turn" }, { vi: "Thoát pressing khi quay lưng về khung thành", en: "Escape the press with your back to goal" }],
          ["Sombrero", { vi: "Boomerang Trap và Sombrero Turn", en: "Boomerang Trap and Sombrero Turn" }, { vi: "Lốp bóng qua đầu hậu vệ, rủi ro cao hơn", en: "Lift the ball over the defender; riskier" }],
          ["Cross Over Turn", { vi: "Đảo bóng ngang nhanh", en: "Quick cross-over" }, { vi: "Đột ngột đổi hướng để cắt đuôi hậu vệ", en: "Sudden cut to shake off a defender" }],
          ["Cut Behind & Turn", { vi: "Kéo bóng sau chân trụ rồi xoay", en: "Drag behind the standing leg and turn" }, { vi: "Quay ngược khi hậu vệ đeo sát", en: "Reverse when the defender is tight" }],
          ["Scotch Move", { vi: "Bóng lăn quanh bàn chân", en: "Ball rolls around the foot" }, { vi: "Giữ bóng và xoay người gọn gàng", en: "Keep the ball and turn neatly" }],
          ["Step On Skill Control", { vi: "Đạp bóng để làm động tác giả và xoay", en: "Step on the ball to feint and turn" }, { vi: "Mở khóa các động tác đạp bóng", en: "Unlocks step-on moves" }]
        ] },
        { t: "note", text: { vi: "Mô tả Sombrero khác nhau giữa các nguồn; hãy thử trong Training để thấy rõ.", en: "Sources describe Sombrero differently; try it in Training to see it." } }
      ],
      src: ["mgwSkills", "rigged"]
    },
    {
      num: "2.2", icon: "🥅", title: { vi: "Kỹ năng dứt điểm", en: "Shooting skills" },
      blocks: [
        { t: "skills", icon: "🥅", title: { vi: "Dứt điểm", en: "Shooting" }, items: [
          ["Heading", { vi: "Đánh đầu chính xác, chúc xuống", en: "Accurate, downward headers" }, { vi: "Tiền đạo cắm hoặc trung vệ khi tạt và phạt góc", en: "Target man or CB on crosses and corners" }],
          ["Long Range Drive", { vi: "Sút xa xoáy rất chính xác", en: "Very accurate curling long shots" }, { vi: "Đe dọa từ ngoài vòng cấm", en: "Threat from outside the box" }],
          ["Chip Shot Control", { vi: "Sút bổng chính xác", en: "Accurate chips" }, { vi: "Đối mặt 1-1 với thủ môn", en: "1v1 with the keeper" }],
          ["Long Range Shooting", { vi: "Tăng độ chính xác sút xa", en: "Better long-shot accuracy" }, { vi: "Tiền vệ đối đầu hàng thủ lùi sâu", en: "Midfielders against a deep block" }],
          ["Knuckle Shot", { vi: "Sút không xoáy, cả khi đá phạt", en: "Knuckleball, also on free kicks" }, { vi: "Quỹ đạo khó đoán", en: "Unpredictable flight" }],
          ["Dipping Shot", { vi: "Bóng xoáy lên rồi cắm xuống", en: "Top-spin dip" }, { vi: "Sút xa rơi nhanh", en: "Long shots drop fast" }],
          ["Rising Shots", { vi: "Bóng đi thấp rồi bay vọt lên", en: "Low then rising" }, { vi: "Thủ môn khó phán đoán", en: "Hard for keepers to read" }],
          ["Acrobatic Finishing", { vi: "Dứt điểm ở tư thế khó", en: "Finishing from awkward positions" }, { vi: "Xe đạp chổng ngược, vô lê", en: "Bicycle kicks, volleys" }],
          ["Heel Trick", { vi: "Chuyền và sút bằng gót", en: "Heel passes and shots" }, { vi: "Tiền đạo nhận bóng ở góc khó", en: "Striker receiving at a bad angle" }],
          ["First-time Shot", { vi: "Dứt điểm một chạm", en: "One-touch finishing" }, { vi: "Sút ngay không cần khống chế", en: "Shoot instantly without a touch" }],
          ["Outside Curler", { vi: "Sút và chuyền bằng má ngoài", en: "Outside-of-the-foot shots and passes" }, { vi: "Đường cong bất ngờ", en: "Unexpected curves" }],
          ["Penalty Specialist", { vi: "Sút phạt đền chính xác", en: "Accurate penalties" }, { vi: "Người đá phạt đền", en: "Penalty taker" }]
        ] }
      ],
      src: ["mgwSkills", "rigged"]
    },
    {
      num: "2.3", icon: "🎯", title: { vi: "Kỹ năng chuyền bóng", en: "Passing skills" },
      blocks: [
        { t: "skills", icon: "🎯", title: { vi: "Chuyền bóng", en: "Passing" }, items: [
          ["One-touch Pass", { vi: "Chuyền một chạm chính xác", en: "Accurate one-touch passes" }, { vi: "Phối hợp tam giác, tiki-taka", en: "Quick triangles, tiki-taka" }],
          ["Through Passing", { vi: "Chuyền xuyên tuyến chính xác", en: "Accurate through balls" }, { vi: "Nhạc trưởng (playmaker)", en: "Playmakers" }],
          ["Weighted Pass", { vi: "Bóng bổng / xuyên tuyến có xoáy ngược", en: "Backspin on lofted / through balls" }, { vi: "Bóng rơi mềm, dễ khống chế", en: "Soft landing, easy to control" }],
          ["Pinpoint Crossing", { vi: "Tạt bóng xoáy chính xác", en: "Accurate curled crosses" }, { vi: "Cầu thủ chạy cánh, hậu vệ biên", en: "Wingers and full-backs" }],
          ["Rabona", { vi: "Chuyền / sút bất ngờ kiểu rabona", en: "Surprise rabona passes and shots" }, { vi: "Khi đối thủ đọc được chân thuận", en: "When the opponent reads your foot" }],
          ["No Look Pass", { vi: "Chuyền không nhìn", en: "No-look passes" }, { vi: "Đánh lừa hậu vệ", en: "Wrong-foots defenders" }],
          ["Low Lofted Pass", { vi: "Chuyền dài bóng thấp", en: "Low long balls" }, { vi: "Nhanh, khó cắt", en: "Fast, hard to intercept" }],
          ["GK Low Punt", { vi: "Thủ môn phát bóng dài thấp", en: "Low goal kicks" }, { vi: "Phản công nhanh", en: "Quick counters" }],
          ["GK High Punt", { vi: "Thủ môn phát bóng cao, sâu", en: "High, deep goal kicks" }, { vi: "Lối đá bóng dài", en: "Long-ball play" }],
          ["Long Throw", { vi: "Ném biên xa hơn", en: "Longer throw-ins" }, { vi: "Ném biên như một quả tạt", en: "Throw-ins become crosses" }],
          ["GK Long Throw", { vi: "Thủ môn ném bóng xa hơn", en: "Longer goalkeeper throws" }, { vi: "Khởi động phản công", en: "Start counter attacks" }]
        ] }
      ],
      src: ["mgwSkills", "rigged"]
    },
    {
      num: "2.4", icon: "🧠", title: { vi: "Phòng ngự, tinh thần & đặc biệt", en: "Defence, mental & special" },
      blocks: [
        { t: "skills", icon: "🧠", title: { vi: "Phòng ngự & tinh thần", en: "Defence & mental" }, items: [
          ["GK Penalty Saver", { vi: "Phản xạ tốt hơn khi đối mặt phạt đền", en: "Better reflexes on penalties" }, { vi: "Loạt sút luân lưu", en: "Shoot-outs" }],
          ["Gamesmanship", { vi: "Kiếm lỗi từ đối thủ", en: "Draws fouls" }, { vi: "Gần vòng cấm", en: "Near the box" }],
          ["Man Marking", { vi: "Bám một đối thủ", en: "Tracks one opponent" }, { vi: "Kèm cầu thủ nguy hiểm nhất", en: "Mark the danger man" }],
          ["Track Back", { vi: "Cầu thủ tấn công lùi về pressing người cầm bóng", en: "Attackers press the ball carrier" }, { vi: "Tiền đạo tham gia phòng ngự", en: "Forwards help defend" }],
          ["Interception", { vi: "Cắt bóng tốt hơn", en: "Better interceptions" }, { vi: "Hậu vệ và tiền vệ", en: "Defenders and midfielders" }],
          ["Acrobatic Clear", { vi: "Phá bóng ở tư thế khó", en: "Clears from awkward positions" }, { vi: "Giải nguy trong vòng cấm", en: "Box clearances" }],
          ["Captaincy", { vi: "Truyền cảm hứng, giảm ảnh hưởng của mệt mỏi lên toàn đội", en: "Inspires, reduces fatigue impact on the team" }, { vi: "Thể lực toàn đội", en: "Team stamina" }],
          ["Super-sub", { vi: "Chơi tốt hơn khi vào sân ở hiệp 2", en: "Better when coming on in the 2nd half" }, { vi: "Tạo đột biến cuối trận", en: "Late impact" }],
          ["Fighting Spirit", { vi: "Chơi tốt hơn khi bị áp lực, mệt hoặc bị dẫn", en: "Better under pressure, tired or behind" }, { vi: "Bản lĩnh, lì lợm", en: "Resilience" }]
        ] }
      ],
      src: ["mgwSkills", "rigged"]
    },
    {
      num: "2.5", icon: "🎭", title: { vi: "21 Playing Styles", en: "21 Playing Styles" },
      blocks: [
        { t: "info", text: { vi: "Mỗi cầu thủ tối đa **1** Playing Style và chỉ phát huy ở các vị trí được đánh dấu trên sơ đồ.", en: "Each player has at most **1** Playing Style, and it only works in the positions highlighted on the pitch." } },
        { t: "posCards", items: [
          ["Goal Poacher", "CF,SS", { vi: "Luôn đứng trên vai hậu vệ cuối cùng, chờ đường chuyền vào khoảng trống.", en: "Lives on the last defender’s shoulder, waiting for balls into space." }],
          ["Dummy Runner", "CF,SS,AMF", { vi: "Chạy chỗ nghi binh để kéo hậu vệ, mở khoảng trống cho đồng đội.", en: "Decoy runs that drag defenders and open space for teammates." }],
          ["Fox in the Box", "CF", { vi: "Lẩn khuất trong vòng cấm chờ cơ hội.", en: "Lurks in the box waiting for chances." }],
          ["Target Man", "CF", { vi: "Điểm tựa trên hàng công: tì đè, làm tường, đánh đầu.", en: "Focal point up front: holds up play, lays off, heads." }],
          ["Creative Playmaker", "SS,LWF,RWF,AMF,LMF,RMF", { vi: "Khai thác khe hở để kiến tạo.", en: "Exploits gaps to create chances." }],
          ["Prolific Winger", "LWF,RWF", { vi: "Bám biên, thỉnh thoảng cắt vào trong dứt điểm.", en: "Hugs the line, sometimes cuts in to shoot." }],
          ["Roaming Flank", "LWF,RWF,LMF,RMF", { vi: "Từ cánh cắt vào trung lộ.", en: "Drifts inside from the flank." }],
          ["Cross Specialist", "LWF,RWF,LMF,RMF", { vi: "Đứng rộng chờ thời cơ tạt bóng.", en: "Stays wide, waiting to cross." }],
          ["Classic No. 10", "SS,AMF,CMF", { vi: "Kỹ thuật, ít di chuyển, phân phối bóng.", en: "Skilful, static, distributes the ball." }],
          ["Hole Player", "SS,AMF,LMF,RMF,CMF", { vi: "Băng lên từ tuyến hai vào vòng cấm.", en: "Arrives in the box from deep." }],
          ["Box-to-Box", "AMF,LMF,RMF,CMF,DMF", { vi: "Hoạt động khắp sân, công thủ toàn diện.", en: "Covers the whole pitch, attacks and defends." }],
          ["The Destroyer", "CMF,DMF,CB", { vi: "Tranh chấp quyết liệt, tắc bóng mạnh.", en: "Aggressive ball-winner." }],
          ["Orchestrator", "CMF,DMF", { vi: "Lùi sâu để điều tiết lối chơi.", en: "Drops deep to dictate play." }],
          ["Anchor Man", "DMF", { vi: "Đứng trước hàng thủ làm lá chắn.", en: "Shields the back line." }],
          ["Offensive Full-back", "LB,RB", { vi: "Hậu vệ biên thích dâng cao tấn công.", en: "Full-back who loves to attack." }],
          ["Full-back Finisher", "LB,RB", { vi: "Băng vào khu vực trung lộ phía trên để dứt điểm.", en: "Moves into central attacking areas to finish." }],
          ["Defensive Full-back", "LB,RB", { vi: "Ưu tiên phòng ngự, ít dâng.", en: "Defends first, rarely bombs forward." }],
          ["Build Up", "CB", { vi: "Lùi sâu nhận bóng để triển khai từ dưới.", en: "Drops deep to start the build-up." }],
          ["Extra Frontman", "CB", { vi: "Trung vệ dâng lên tham gia tấn công.", en: "Centre-back who joins attacks." }],
          ["Offensive Goalkeeper", "GK", { vi: "Thủ môn quét, rời khung thành băng ra.", en: "Sweeper keeper who leaves his line." }],
          ["Defensive Goalkeeper", "GK", { vi: "Thủ môn bám vạch vôi.", en: "Stays on his line." }]
        ] }
      ],
      src: ["rigged", "mcStyles"]
    },
    {
      num: "2.6", icon: "🤖", title: { vi: "7 COM Playing Styles", en: "7 COM Playing Styles" },
      blocks: [
        { t: "cards", cols: 4, items: [
          { icon: "🪄", title: "Trickster", text: { vi: "Hay đảo chân, làm động tác kỹ thuật.", en: "Loves step-overs and tricks." } },
          { icon: "🌪️", title: "Mazing Run", text: { vi: "Rê bóng lắt léo, đi bóng sâu.", en: "Intricate dribbling deep runs." } },
          { icon: "🚀", title: "Speeding Bullet", text: { vi: "Nhanh, thích dốc bóng tốc độ.", en: "Fast, likes to surge forward." } },
          { icon: "↪️", title: "Incisive Run", text: { vi: "Từ cánh cắt vào để ghi bàn.", en: "Cuts in from the wing to score." } },
          { icon: "📡", title: "Long Ball Expert", text: { vi: "Hay chuyền dài.", en: "Plays long passes." } },
          { icon: "📤", title: "Early Cross", text: { vi: "Tạt bóng sớm.", en: "Crosses early." } },
          { icon: "🎯", title: "Long Ranger", text: { vi: "Thích sút xa.", en: "Loves long shots." } }
        ] },
        { t: "note", text: { vi: "COM Playing Styles chỉ có tác dụng khi AI điều khiển cầu thủ và **không cộng chỉ số**.", en: "COM Playing Styles only apply when the AI controls the player and give **no stat boost**." } }
      ],
      src: ["rigged", "mcSkills"]
    }
  ]
};
