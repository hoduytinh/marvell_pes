// Guide data (rendered by features/guide.js): Game Plan parts 2–9.
window.GD_DATA = window.GD_DATA || {};

GD_DATA.gp2 = {
  icon: "👥", num: 2,
  short: "Lineup",
  title: "Lineup / Edit Position",
  lead: { vi: "Đội hình xuất phát, ghế dự bị, thay người và đổi vị trí trên sân.", en: "Starting XI, bench, substitutions and positions on the pitch." },
  secs: [
    {
      num: "2.1", icon: "🧑‍🤝‍🧑", title: { vi: "Thao tác", en: "How it works" },
      blocks: [
        { t: "list", items: [
          { icon: "📊", text: { vi: "Chọn cầu thủ để xem biểu đồ năng lực.", en: "Select a player to see his ability chart." } },
          { icon: "©️", text: { vi: "Có phím đặt đội trưởng và phím **tự chọn đội hình mạnh nhất** theo chỉ số.", en: "Buttons to set the captain and to **auto-pick the strongest XI** by ratings." } },
          { icon: "✋", text: { vi: "Giữ phím hiển thị trên màn hình để kéo cầu thủ đến vị trí mới.", en: "Hold the on-screen button to drag a player to a new spot." } },
          { icon: "🔀", text: { vi: "Đổi vị trí khi cầu thủ đứng ở vùng giao giữa hai vị trí (ví dụ giữa CMF và AMF).", en: "Change role when a player sits on the border of two positions (e.g. CMF / AMF)." } }
        ] },
        { t: "cards", cols: 3, items: [
          { icon: "🛡️", title: { vi: "Hậu vệ", en: "Defenders" }, badge: "2–5" },
          { icon: "⚙️", title: { vi: "Tiền vệ", en: "Midfielders" }, badge: "1–6" },
          { icon: "⚽", title: { vi: "Tiền đạo", en: "Forwards" }, badge: "1–5" }
        ] },
        { t: "note", text: { vi: "Giới hạn của PES 2020, tương tự cho PES 2021.", en: "PES 2020 limits, same for PES 2021." } },
        { t: "warn", text: { vi: "Đổi Lineup ảnh hưởng **tất cả** Preset và Fluid Formation.", en: "Changing the Lineup affects **all** Presets and Fluid Formations." } }
      ],
      src: ["manual", "rigged"]
    },
    {
      num: "2.2", icon: "📊", title: { vi: "Chỉ số nên ưu tiên theo vị trí", en: "Key stats by position" },
      blocks: [
        { t: "posCards", items: [
          [{ vi: "Thủ môn", en: "Goalkeeper" }, "GK", "", "Saving, Goalkeeping, Jump"],
          [{ vi: "Hậu vệ cánh", en: "Full-backs" }, "LB,RB", "", "Speed, Dribble Speed, Passing"],
          [{ vi: "Trung vệ “mạnh”", en: "“Strong” centre-back" }, "CB", { vi: "Người thứ nhất trong cặp trung vệ.", en: "First CB of the pair." }, "Physical Strength, Header, Ball Winning"],
          [{ vi: "Trung vệ “nhanh”", en: "“Fast” centre-back" }, "CB", { vi: "Người còn lại bọc lót.", en: "The covering partner." }, "Speed, Covering, Interception"],
          [{ vi: "Tiền vệ phòng ngự", en: "Defensive mid" }, "DMF", "", "Ball Winning, Physical Strength, Interception"],
          [{ vi: "Tiền vệ trung tâm", en: "Central mid" }, "CMF", "", "Stamina, Work Rate, Teamwork"],
          [{ vi: "Tiền vệ công", en: "Attacking mid" }, "AMF", "", "Passing, Final Ball, Vision"],
          ["Winger", "LWF,RWF", "", "Speed, Dribble Speed, Final Ball"],
          [{ vi: "Hộ công", en: "Second striker" }, "SS", "", "Kicking Power, Ball Control, Passing"],
          [{ vi: "Tiền đạo cắm", en: "Centre-forward" }, "CF", "", "Finishing, Header, Attacking Prowess"]
        ] },
        { t: "key", title: "Playing Style", text: { vi: "Tránh quá 2 cầu thủ trùng Playing Style trong cả đội, và tránh trùng trong 11 người xuất phát (trừ hai cầu thủ ở hai biên khác nhau).", en: "Avoid more than 2 players with the same Playing Style in the squad, and no duplicates in the XI (except two players on opposite flanks)." } }
      ],
      src: ["pmTac"]
    }
  ]
};

GD_DATA.gp3 = {
  icon: "🎽", num: 3,
  short: "Player Settings",
  title: "Player Settings",
  lead: { vi: "Đội trưởng, người đá phạt, phạt góc, phạt đền và người dâng lên trong bóng chết.", en: "Captain, free-kick, corner and penalty takers, and set-piece runners." },
  secs: [
    {
      num: "3.1", icon: "📝", title: { vi: "Các vai trò", en: "Roles" },
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "©️", title: "Select Captain", text: { vi: "Chọn đội trưởng.", en: "Pick the captain." }, tip: { vi: "Kỹ năng `Captaincy` giảm tác động của mệt mỏi lên cả đội.", en: "`Captaincy` reduces the effect of fatigue on the team." } },
          { icon: "🎯", title: "Long FK Taker", text: { vi: "Đá phạt ở xa khung thành.", en: "Free kicks far from goal." }, tip: { vi: "Chuyền bổng và `Curl` tốt.", en: "Good Lofted Pass and `Curl`." } },
          { icon: "🥅", title: "Short FK Taker", text: { vi: "Đá phạt gần khung thành.", en: "Free kicks near goal." }, tip: { vi: "`Set Piece Taking`, sút xa tốt; `Knuckle Shot`, `Penalty Specialist` là điểm cộng.", en: "`Set Piece Taking`, long shots; `Knuckle Shot`, `Penalty Specialist` are a plus." } },
          { icon: "🎭", title: "FK Taker 2", text: { vi: "Người thứ hai đứng cạnh; trong trận có thể cho người này sút, người đầu làm động tác giả.", en: "Second player at the ball; in-match he can shoot while the first one dummies." }, tip: { vi: "Tạo bất ngờ.", en: "Creates surprise." } },
          { icon: "🚩", title: "Left CK Taker · Right CK Taker", text: { vi: "Người đá phạt góc bên cờ trái / phải.", en: "Corner takers from the left / right flag." }, tip: { vi: "Chân thuận quyết định bóng cong vào (inswing) hay ra (outswing).", en: "Stronger foot decides inswing or outswing." } },
          { icon: "⚪", title: "PK Taker", text: { vi: "Người đá phạt đền trong thời gian thi đấu.", en: "Penalty taker during play." }, tip: "`Penalty Specialist`" },
          { icon: "🦒", title: "Players to Join Attack", badge: "max 3", text: { vi: "Tối đa 3 cầu thủ (không riêng hậu vệ) tự dâng lên trong bóng chết.", en: "Up to 3 outfield players (not only defenders) who join set-piece attacks." }, tip: { vi: "Chọn trung vệ cao, đánh đầu tốt; cuối trận cần bàn thì chọn nhiều hơn.", en: "Tall CBs with good headers; add more late when chasing a goal." } }
        ] },
        { t: "tip", text: { vi: "Lúc đá phạt thật vẫn đổi được người sút bằng {{Select|View}}. Chỉ số `Set Piece Taking` khác chỉ số tổng: cầu thủ tổng cao chưa chắc đá phạt giỏi. Người đá phạt góc nên có Lofted Pass, Set Piece Taking, Curl cao.", en: "During a real set piece you can still change the taker with {{Select|View}}. `Set Piece Taking` is separate from overall: a high-rated player isn’t always a good taker. Corner takers want high Lofted Pass, Set Piece Taking and Curl." } }
      ],
      src: ["rigged", "pmTac", "pmCorner", "mgwSet"]
    },
    {
      num: "3.2", icon: "✚", title: { vi: "Chiến thuật bóng chết bằng D-pad", en: "Set-piece tactics on the D-pad" },
      blocks: [
        { t: "dpad", groups: [
          { icon: "⚔️", title: { vi: "Tấn công", en: "Attacking" }, up: "Dash / Touchline", down: "Far target / 6-yard box / Runner from deep", left: "Dash and hold / Two options", right: "Target man" },
          { icon: "🛡️", title: { vi: "Phòng ngự (kèm người)", en: "Defending (marking)" }, rows: [
            ["← ↑", { vi: "Mixed (hỗn hợp)", en: "Mixed" }],
            ["← ←", { vi: "Man-to-man (kèm người)", en: "Man-to-man" }],
            ["← →", { vi: "Zonal (kèm khu vực)", en: "Zonal" }]
          ] }
        ] },
        { t: "note", text: { vi: "Phòng ngự: bấm ← trước rồi bấm hướng thứ hai.", en: "Defending: press ← first, then the second direction." } }
      ],
      src: ["mgwSet"]
    }
  ]
};

GD_DATA.gp4 = {
  icon: "🛠️", num: 4,
  short: "Support Settings",
  title: "Support Settings",
  lead: { vi: "Cài đặt hỗ trợ trước trận, chuyển Preset, bẫy việt vị và thay người tự động.", en: "Pre-match helpers, Preset switching, offside trap and auto substitutions." },
  secs: [
    {
      num: "4.1", icon: "⏮️", title: { vi: "Chỉ trước trận", en: "Pre-match only" },
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "👁️", title: "Display in Game Plan", text: { vi: "Tắt thì luôn bỏ qua “One-Touch Settings”, vào thẳng bảng chiến thuật chi tiết.", en: "Off: always skip “One-Touch Settings” and go straight to the detailed board." } },
          { icon: "⚡", title: "Simple Settings", text: { vi: "Chọn nhanh theo từ khóa (Long Ball, Down Middle (Offensive)…); game tự đặt sơ đồ, Team Instructions và đội hình.", en: "Quick keyword presets (Long Ball, Down Middle (Offensive)…); sets formation, Team Instructions and line-up." }, tip: { vi: "Đổi cả sơ đồ nên có thể phải đặt lại vị trí.", en: "Changes the formation too, so you may need to re-place players." } },
          { icon: "🤖", title: "Auto Lineup Select", text: { vi: "`By Ability`: theo chỉ số gốc · `By Form`: theo phong độ · `No Preference`: cả hai.", en: "`By Ability`: base ratings · `By Form`: form · `No Preference`: both." } },
          { icon: "🔓", title: "Choose Manually", text: { vi: "Mở khóa tất cả cài đặt còn lại; chọn mục này mới thấy toàn bộ Game Plan.", en: "Unlocks all other settings; needed to see the full Game Plan." } }
        ] }
      ],
      src: ["rigged", "manual"]
    },
    {
      num: "4.2", icon: "⚙️", title: { vi: "Tự động trong trận", en: "In-match automation" },
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "🔁", title: "Switch Preset Tactics", text: { vi: "Bật để mở thêm 2 Preset (Defensive, Custom). Tắt thì chỉ dùng Preset 1 (Main / Offensive).", en: "On unlocks 2 more Presets (Defensive, Custom). Off: only Preset 1 (Main / Offensive)." }, tip: { vi: "Phải bật mới đổi chiến thuật trong trận.", en: "Required to switch tactics in-match." } },
          { icon: "🚩", title: "Auto Offside Trap", text: { vi: "Cầu thủ tự cố gắng bẫy việt vị; giúp hàng thủ không bị kéo lệch (Evo-Web).", en: "Players try to spring the offside trap; keeps the line from being dragged (Evo-Web)." }, tip: { vi: "Rủi ro: hậu vệ lên sai nhịp bị chạy chỗ.", en: "Risk: a mistimed step-up lets runners through." } },
          { icon: "🔄", title: "Auto Substitution", text: "Off · Very Early · Flexible · Very Late", tip: { vi: "Dùng nếu không muốn tự quản lý thể lực.", en: "Use it if you don’t want to manage stamina." } },
          { icon: "📊", title: "Auto Change Preset Tactics", text: { vi: "Tự đổi Preset theo tỷ số: thường chơi Offensive, dẫn bàn chuyển Defensive (không phải lúc nào cũng vậy), bị thua quay lại Offensive.", en: "Switches Presets by score: usually Offensive, Defensive when leading (not always), back to Offensive when behind." }, tip: { vi: "Chỉ chạy khi bật nhiều Preset; kém linh hoạt hơn tự đổi.", en: "Needs multiple Presets; less flexible than switching yourself." } }
        ] }
      ],
      src: ["rigged", "manual", "evo"]
    },
    {
      num: "4.3", icon: "3️⃣", title: { vi: "Ba Preset", en: "Three Presets" },
      blocks: [
        { t: "p", text: { vi: "Khi bật Switch Preset Tactics bạn có 3 bộ độc lập; trong trận **giữ D-pad ↑ / ↓** để chuyển. PES Mastery gọi là Tactical Option 1, 2, 3.", en: "With Switch Preset Tactics on you get 3 independent sets; **hold D-pad ↑ / ↓** in-match to switch. PES Mastery calls them Tactical Option 1, 2, 3." } },
        { t: "cards", cols: 3, items: [
          { icon: "⚖️", title: { vi: "Cân bằng", en: "Balanced" }, text: { vi: "Bộ gốc cho phần lớn trận đấu.", en: "Your base for most of the match." } },
          { icon: "🔥", title: { vi: "Tấn công", en: "Attack" }, text: { vi: "Khi cần bàn thắng.", en: "When you need a goal." } },
          { icon: "🧱", title: { vi: "Phòng ngự", en: "Defend" }, text: { vi: "Khi bảo toàn tỷ số.", en: "When protecting a lead." } }
        ] },
        { t: "h", icon: "📐", text: { vi: "Chỉ khác bộ gốc một chút", en: "Keep them close to the base" } },
        { t: "formations", items: [
          { f: "4-3-3", tag: { vi: "Gốc", en: "Base" }, text: { vi: "Bộ cân bằng.", en: "Balanced set." } },
          { f: "2-3-5", tag: { vi: "Tấn công", en: "Attack" }, text: { vi: "Đẩy hai hậu vệ cánh lên.", en: "Push both full-backs up." } },
          { f: "4-5-1", tag: { vi: "Phòng ngự", en: "Defend" }, text: { vi: "Kéo winger về làm tiền vệ cánh.", en: "Drop wingers into midfield." } }
        ] },
        { t: "p", text: { vi: "Ví dụ khác: 4-2-3-1 → 4-2-2-2 khi tấn công, 4-3-2-1 khi phòng ngự. Đổi sơ đồ quá nhiều phá nhịp và đặt cầu thủ vào vị trí không hợp.", en: "Another example: 4-2-3-1 → 4-2-2-2 to attack, 4-3-2-1 to defend. Big changes break rhythm and put players out of position." } },
        { t: "tip", title: { vi: "Mẹo đổi cánh", en: "Wing-swap trick" }, text: { vi: "Tạo 2 Preset giống hệt nhau, chỉ hoán đổi vị trí hai winger. Bấm D-pad ↓ để hai winger đổi cánh liên tục; hợp khi hai winger khác chân thuận.", en: "Make 2 identical Presets with the wingers swapped. Press D-pad ↓ to switch flanks on demand; great when the wingers have different strong feet." } }
      ],
      src: ["rs101", "pmTac"]
    }
  ]
};

GD_DATA.gp5 = {
  icon: "💾", num: 5,
  short: "Data Management",
  title: "Data Management",
  lead: { vi: "Lưu, nạp và đặt lại chiến thuật.", en: "Save, load and reset tactics." },
  secs: [
    {
      icon: "💾", title: { vi: "Chức năng", en: "Functions" },
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "📥", title: { vi: "Lưu / nạp sơ đồ", en: "Save / load formation" }, text: { vi: "Lưu sơ đồ hiện tại (không phải xuất đội) và nạp lại sơ đồ cũ.", en: "Save the current formation (not a team export) and load an old one." } },
          { icon: "♻️", title: "Default", text: { vi: "Đưa tất cả chiến thuật về mặc định khi cần làm lại từ đầu.", en: "Reset all team tactics to default to start over." } }
        ] }
      ],
      src: ["rigged"]
    }
  ]
};

GD_DATA.gp6 = {
  icon: "🎮", num: 6,
  short: { vi: "Trong trận", en: "In-match" },
  title: { vi: "Điều khiển chiến thuật trong trận", en: "In-match tactical controls" },
  lead: { vi: "Đổi Preset, bật / tắt chỉ đạo và chỉnh mức tấn công / phòng ngự mà không cần dừng trận.", en: "Switch Presets, toggle instructions and change the attack / defence level without pausing." },
  secs: [
    {
      icon: "✚", title: { vi: "Bảng phím", en: "Button map" },
      blocks: [
        { t: "controls", rows: [
          [{ vi: "Đổi Preset", en: "Switch Preset" }, { vi: "Giữ ↑ / ↓", en: "Hold ↑ / ↓" }, { vi: "Giữ ↑ / ↓", en: "Hold ↑ / ↓" }, "🔁"],
          [{ vi: "Chỉ đạo tấn công 1", en: "Attacking instruction 1" }, "L2 + ↑", "LT + ↑", "⚔️"],
          [{ vi: "Chỉ đạo tấn công 2", en: "Attacking instruction 2" }, "L2 + ↓", "LT + ↓", "⚔️"],
          [{ vi: "Chỉ đạo phòng ngự 1", en: "Defensive instruction 1" }, "L2 + ←", "LT + ←", "🛡️"],
          [{ vi: "Chỉ đạo phòng ngự 2", en: "Defensive instruction 2" }, "L2 + →", "LT + →", "🛡️"],
          [{ vi: "Tăng mức tấn công", en: "Raise attack level" }, { vi: "Bấm đúp ↑", en: "Double-tap ↑" }, { vi: "Bấm đúp ↑", en: "Double-tap ↑" }, "⬆️"],
          [{ vi: "Giảm mức (phòng ngự hơn)", en: "Lower level (more defensive)" }, { vi: "Bấm đúp ↓", en: "Double-tap ↓" }, { vi: "Bấm đúp ↓", en: "Double-tap ↓" }, "⬇️"],
          [{ vi: "Thay người nhanh (bóng ngoài cuộc)", en: "Quick sub (ball out of play)" }, "Select", "View", "🔄"]
        ] }
      ],
      src: ["rs101"]
    },
    {
      icon: "📝", title: { vi: "Ghi chú", en: "Notes" },
      blocks: [
        { t: "list", items: [
          { icon: "🎚️", text: { vi: "Mức càng cao, cầu thủ càng đứng ở vị trí tấn công. Đổi được cả trong lúc bóng chết.", en: "The higher the level, the more attacking the positions. Works even during set pieces." } },
          { icon: "⏳", text: { vi: "Chỉ dùng mức cực đoan (toàn tấn công / toàn phòng ngự) trong 10–15 phút cuối.", en: "Use the extremes (all-out attack / defence) only in the last 10–15 minutes." } },
          { icon: "⬅️", text: { vi: "Khi phòng ngự, giữ D-pad ← để kéo cả hàng thủ lùi về.", en: "When defending, hold D-pad ← to drop the whole back line." } }
        ] },
        { t: "warn", title: { vi: "Bẫy việt vị thủ công", en: "Manual offside trap" }, text: { vi: "Các nguồn ghi khác nhau: PES Mastery nói bấm đúp hướng phía trước, hướng dẫn bàn phím Steam ghi D-pad →. Hãy kiểm tra menu Controls trong game.", en: "Sources disagree: PES Mastery says double-tap forward, the Steam keyboard guide says D-pad →. Check the in-game Controls menu." } }
      ],
      src: ["pursuant", "wepesTips", "pmTac", "steam"]
    }
  ]
};

GD_DATA.gp7 = {
  icon: "🚫", num: 7,
  short: { vi: "Không có trong PES 2021", en: "Not in PES 2021" },
  title: { vi: "Những thứ không có trong Game Plan PES 2021", en: "What the PES 2021 Game Plan doesn’t have" },
  lead: { vi: "Người mới hay đọc bài cũ hoặc bài eFootball đời sau và đi tìm các mục không tồn tại.", en: "Beginners often read older or later eFootball guides and look for items that don’t exist." },
  secs: [
    {
      icon: "🔍", title: { vi: "Hay bị nhầm", en: "Common mix-ups" },
      blocks: [
        { t: "qa", myth: true, items: [
          { q: "Numbers on Offense / Numbers on Defense", a: { vi: "Có trong bài hướng dẫn PES cũ, không có trong menu PES 2021. Thay bằng Support Range, Defensive Line, Compactness.", en: "In older PES guides, not in the PES 2021 menu. Replaced by Support Range, Defensive Line, Compactness." } },
          { q: { vi: "Individual Instructions (“Stay Forward”, “Cut Inside”…)", en: "Individual Instructions (“Stay Forward”, “Cut Inside”…)" }, a: { vi: "Xuất hiện ở eFootball đời sau và PES Mobile. Trong PES 2021, chỉ đạo theo từng cầu thủ nằm trong Advanced Instructions: Defensive, Anchoring, Counter Target, Tight Marking.", en: "From later eFootball and PES Mobile. In PES 2021, per-player instructions live in Advanced Instructions: Defensive, Anchoring, Counter Target, Tight Marking." } },
          { q: { vi: "Team Playstyle (Quick Counter, Long Ball Counter…) như một mục chọn", en: "Team Playstyle (Quick Counter, Long Ball Counter…) as a menu option" }, a: { vi: "Là gói thiết lập gắn với HLV ở myClub và là mục chính ở eFootball đời sau. Trong PES 2021 bạn chỉnh tay các thanh Team Instructions.", en: "A bundle tied to myClub managers and the main option in later eFootball. In PES 2021 you set Team Instructions manually." } }
        ] },
        { t: "info", text: { vi: "Ở myClub, sơ đồ và các giá trị Support Range, Defensive Line, Compactness gắn với HLV bạn ký.", en: "In myClub, the formation and Support Range, Defensive Line, Compactness values come from the manager you sign." } }
      ],
      src: ["rigged", "pmEf", "pmobInd", "mcMgr"]
    }
  ]
};

GD_DATA.gp8 = {
  icon: "🧪", num: 8,
  short: { vi: "Ví dụ & checklist", en: "Examples & checklist" },
  title: { vi: "Ví dụ cấu hình hoàn chỉnh & danh sách kiểm tra", en: "Complete setups & checklist" },
  lead: { vi: "Minh họa dựa trên nguyên tắc từ các nguồn, không phải thông số chính thức. Hãy thử và điều chỉnh theo đội của bạn.", en: "Illustrations based on the sources’ principles, not official values. Test and adapt to your team." },
  secs: [
    {
      num: "8.1", icon: "⚡", title: { vi: "Đội phản công 4-2-1-3 · 3 Preset", en: "Counter-attacking 4-2-1-3 · 3 Presets" },
      blocks: [
        { t: "compare", cols: [{ icon: "⚖️", title: { vi: "Cân bằng", en: "Balanced" } }, { icon: "🧱", title: { vi: "Bảo toàn tỷ số", en: "Protect lead" } }, { icon: "🔥", title: { vi: "Đuổi tỷ số", en: "Chase game" } }], rows: [
          [{ vi: "Sơ đồ", en: "Formation" }, "4-2-1-3", { vi: "Kéo winger về làm tiền vệ cánh", en: "Wingers drop to wide mids" }, { vi: "Đẩy AMF thành SS", en: "AMF pushed to SS" }],
          ["Attacking Style", "Counter Attack", "Counter Attack", "Possession / Counter"],
          ["Build Up", { vi: "Short (hoặc Long)", en: "Short (or Long)" }, "Long Pass", "Short Pass"],
          ["Attacking Area", "Wide", "Wide", "Wide"],
          ["Positioning", "Maintain", "Maintain", "Flexible"],
          ["Support Range", "[[6-8]]", "[[6-8]]", "[[4-6]]"],
          ["Defensive Style", "All-out Defence", "All-out Defence", "Frontline Pressure"],
          ["Containment Area", "Center", "Wide", "Center"],
          ["Pressuring", "Conservative", "Conservative", "Aggressive"],
          ["Defensive Line", "[[4-5]]", "[[3-4]]", "[[7-8]]"],
          ["Compactness", "[[8-9]]", "[[8-9]]", "[[6-7]]"],
          [{ vi: "Advanced (tấn công)", en: "Advanced (attack)" }, { vi: "Defensive (DMF), False Winger hoặc Anchoring", en: "Defensive (DMF), False Winger or Anchoring" }, { vi: "Defensive (DMF và hậu vệ cánh)", en: "Defensive (DMF and full-back)" }, "Attacking Full-backs, False Winger"],
          [{ vi: "Advanced (phòng ngự)", en: "Advanced (defence)" }, { vi: "Counter Target (tiền đạo nhanh)", en: "Counter Target (fast striker)" }, "Swarm the Box / Deep Defensive Line", "Gegenpress, Counter Target"]
        ] },
        { t: "note", text: { vi: "Preset 1 dựa trên Kazemario; Preset 2 và 3 theo nguyên tắc “hạ Defensive Line để giữ tỷ số, tăng khi cần bàn” và “chỉ đổi nhẹ so với gốc” của PES Mastery.", en: "Preset 1 follows Kazemario; Presets 2 and 3 follow PES Mastery’s “drop the line to protect, raise it to chase” and “small changes from the base”." } }
      ],
      src: ["kazeCounter", "pmTac"]
    },
    {
      num: "8.2", icon: "🔺", title: { vi: "Giữ bóng kiểu Tiki-Taka", en: "Tiki-Taka possession" },
      blocks: [
        { t: "recipe", icon: "🔺", title: "Tiki-Taka", by: "Kazemario", groups: [
          { icon: "⚔️", title: { vi: "Khi có bóng", en: "In possession" }, kv: [["Attacking Style", "Possession Game"], ["Build Up", "Short Pass"], ["Attacking Area", "Center"], ["Positioning", "Flexible"], ["Support Range", "[[1-3]]"]] },
          { icon: "🛡️", title: { vi: "Khi mất bóng", en: "Out of possession" }, kv: [["Defensive Style", "Frontline Pressure"], ["Containment Area", "Center"], ["Pressuring", "Aggressive"], ["Defensive Line", "[[7-9]]"], ["Compactness", "[[6-8]]"]] },
          { icon: "🧠", title: "Advanced", kv: [[{ vi: "Tấn công", en: "Attack" }, "Tiki-Taka, Attacking Full-backs"], [{ vi: "Phòng ngự", en: "Defence" }, "Gegenpress"]] }
        ], note: { vi: "Tắt Gegenpress sau phút 70 để giữ thể lực.", en: "Turn off Gegenpress after minute 70 to save stamina." } }
      ],
      src: ["kazeTiki"]
    },
    {
      num: "8.3", icon: "🆚", title: { vi: "Đối phó chiến thuật online thường gặp", en: "Countering common online tactics" },
      blocks: [
        { t: "qa", items: [
          { icon: "🔥", q: { vi: "Đối thủ ép cực cao (Frontline Pressure, Aggressive, hàng thủ cao)", en: "Extreme high press (Frontline Pressure, Aggressive, high line)" }, a: { vi: "Chuyền ngắn nhanh cho người không bị kèm, chuyền lùi, tăng Support Range và giảm Compactness để kéo giãn. Bóng bổng cho tiền đạo nhanh. Họ sẽ mệt và không duy trì được lâu.", en: "Quick short passes to free men, back passes, raise Support Range and lower Compactness to stretch them. Lofted balls to a fast striker. They’ll tire and can’t keep it up." } },
          { icon: "🚌", q: { vi: "Đối thủ “đỗ xe buýt” (hàng thủ thấp, dồn quân)", en: "Opponent parks the bus (low line, packed)" }, a: { vi: "Sút xa để kéo hàng thủ lên, chuyền ngược về dụ họ ép, đừng dâng quá nhiều người kẻo bị phản công.", en: "Shoot from distance to draw them out, pass back to bait the press, don’t commit too many or you’ll be countered." } },
          { icon: "⏱️", q: { vi: "Đối thủ câu giờ khi dẫn bàn", en: "Opponent time-wasting with a lead" }, a: { vi: "Frontline Pressure, Aggressive, Defensive Line cao nhất, dâng nhiều người, cân nhắc kèm toàn bộ.", en: "Frontline Pressure, Aggressive, max Defensive Line, commit numbers, consider marking everyone." } },
          { icon: "🎯", q: { vi: "Đối thủ chuyên chọc khe / chuyền bổng xuyên tuyến", en: "Through-ball / lofted through-ball specialists" }, a: { vi: "All-out Defence, Defensive Line thấp nhất, kèm tiền đạo, dùng trung vệ nhanh. Cộng đồng còn dùng sơ đồ lạ đến 6–7 người phòng ngự.", en: "All-out Defence, lowest Defensive Line, mark the strikers, use fast CBs. Some players use odd shapes with 6–7 defenders." } }
        ] },
        { t: "note", text: { vi: "Online thường có các sơ đồ “phi thực tế” khai thác engine; bài của PES Mastery chỉ để tham khảo cho thời PES online còn hoạt động.", en: "Online play features “unrealistic” shapes that exploit the engine; PES Mastery’s advice reflects the era when PES online was active." } }
      ],
      src: ["pmTac"]
    },
    {
      num: "8.4", icon: "✅", title: { vi: "Danh sách kiểm tra trước mỗi trận", en: "Pre-match checklist" },
      blocks: [
        { t: "check", items: [
          { vi: "Support Settings → **Choose Manually**, bật **Switch Preset Tactics**.", en: "Support Settings → **Choose Manually**, turn on **Switch Preset Tactics**." },
          { vi: "Kiểm tra mũi tên phong độ và thể lực của đội hình xuất phát.", en: "Check form arrows and stamina of the starting XI." },
          { vi: "Chọn sơ đồ gốc phù hợp, không biến đổi quá xa.", en: "Pick a suitable base formation; don’t stray too far." },
          { vi: "Đặt Team Instructions khi có bóng (5 mục) và khi mất bóng (5 mục) khớp với lối chơi và cầu thủ.", en: "Set in-possession (5) and out-of-possession (5) Team Instructions to fit your style and players." },
          { vi: "Chọn tối đa 4 Advanced Instructions và nhớ phím bật / tắt.", en: "Pick up to 4 Advanced Instructions and remember their toggles." },
          { vi: "Tạo Preset 2 (giữ tỷ số) và Preset 3 (đuổi tỷ số) bằng Copy Preset Tactics rồi chỉnh nhẹ.", en: "Build Preset 2 (protect) and Preset 3 (chase) with Copy Preset Tactics, then tweak." },
          { vi: "Đặt người đá phạt (xa, gần, người thứ hai), phạt góc trái / phải, phạt đền.", en: "Set free-kick takers (long, short, second), left / right corners, penalties." },
          { vi: "Chọn tối đa 3 người dâng lên trong bóng chết.", en: "Pick up to 3 set-piece runners." },
          { vi: "Quyết định Auto Offside Trap, Auto Substitution, Auto Change Preset Tactics.", en: "Decide on Auto Offside Trap, Auto Substitution, Auto Change Preset Tactics." },
          { vi: "Trong trận: cài Mark Settings cho ngôi sao đối phương.", en: "In-match: set Mark Settings on the opponent’s star." }
        ] }
      ]
    }
  ]
};

GD_DATA.gp9 = {
  icon: "📚", num: null,
  short: { vi: "Nguồn", en: "Sources" },
  title: { vi: "Nguồn tham khảo Game Plan", en: "Game Plan sources" },
  lead: { vi: "Tên menu có thể khác đôi chút tùy ngôn ngữ và nền tảng.", en: "Menu names may differ slightly by language and platform." },
  secs: [
    {
      icon: "🔗", title: { vi: "Theo độ tin cậy", en: "By reliability" },
      blocks: [
        { t: "links", groups: [
          { icon: "🏛️", level: "hi", title: { vi: "Chính thức / gần chính thức", en: "Official / near-official" }, text: { vi: "Cấu trúc Game Plan, Preset Tactics, Fluid Formation, Advanced Instructions; danh sách menu PES 2021.", en: "Game Plan structure, Preset Tactics, Fluid Formation, Advanced Instructions; the PES 2021 menu list." }, k: ["manual", "rigged"] },
          { icon: "🎓", level: "mid", title: { vi: "Hướng dẫn cộng đồng", en: "Community guides" }, k: ["pmTac", "pmAdv", "mcAdv", "mcMgr", "fifplay", "opsports", "mgwSet", "rs101"] },
          { icon: "💬", level: "lo", title: { vi: "Blog / diễn đàn (cần kiểm chứng)", en: "Blogs / forums (verify in-game)" }, k: ["kazeCounter", "kazeTiki", "evo", "wepesTips", "pursuant"] }
        ] },
        { t: "list", title: { vi: "Nên tự kiểm tra trong game", en: "Worth checking in-game" }, icon: "🔎", items: [
          { vi: "Tên sơ đồ (4-3-3 hay 4-1-2-3).", en: "Formation names (4-3-3 vs 4-1-2-3)." },
          { vi: "Hướng bẫy việt vị thủ công.", en: "Manual offside trap direction." },
          { vi: "Chiều của thanh Compactness.", en: "Which way Compactness goes." },
          { vi: "Vị trí của Mark Settings trong menu.", en: "Where Mark Settings sits in the menu." }
        ] }
      ]
    }
  ]
};
