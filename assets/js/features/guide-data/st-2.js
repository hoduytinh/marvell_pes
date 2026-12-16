// Guide data (rendered by features/guide.js): Attributes tab Parts 6–11 (other stats, condition arrows, Overall, choosing players, card examples, myths) + sources.
window.GD_DATA = window.GD_DATA || {};

GD_DATA.st6 = {
  icon: "🎲", num: 6,
  short: { vi: "Chỉ số khác", en: "Other stats" },
  title: { vi: "Các chỉ số khác", en: "Other attributes" },
  lead: { vi: "Chân không thuận, Form, chống chấn thương, Inspire và thông tin thể hình, vị trí.", en: "Weak foot, Form, Injury Resistance, Inspire and physical / position info." },
  secs: [
    {
      num: "6.1–6.2", icon: "🦶", title: { vi: "Chân không thuận", en: "Weak foot" },
      blocks: [
        { t: "scale", items: [
          { icon: "🔁", name: "Weak Foot Usage", max: 4, text: { vi: "Tần suất dùng chân không thuận.", en: "How often the weaker foot is used." }, rows: [
            [1, { vi: "Không bao giờ dùng chân không thuận.", en: "Never uses the weaker foot." }],
            [2, { vi: "Chủ yếu dùng chân thuận.", en: "Mostly the stronger foot." }],
            [3, { vi: "Chân thuận được dùng nhiều hơn một chút.", en: "Stronger foot used slightly more." }],
            [4, { vi: "Hai chân dùng ngang nhau.", en: "Both feet equally." }]
          ] },
          { icon: "🎯", name: "Weak Foot Accuracy", max: 4, text: { vi: "Độ chính xác của chân không thuận.", en: "Accuracy with the weaker foot." }, rows: [
            [1, { vi: "Không thể dùng chân không thuận.", en: "Can’t use the weaker foot." }],
            [2, { vi: "Độ chính xác thấp nhất.", en: "Lowest accuracy." }],
            [3, { vi: "Kém hơn chân thuận một chút.", en: "Slightly worse than the stronger foot." }],
            [4, { vi: "Chính xác như chân thuận.", en: "As accurate as the stronger foot." }]
          ] }
        ] },
        { t: "p", text: { vi: "Usage thấp thì cầu thủ gần như luôn dùng một chân, dễ bị đoán và dễ bị chặn khi đối thủ ép phía chân thuận. Accuracy thấp thì cú chuyền hoặc sút bằng chân yếu hay lệch. Hai chỉ số này thường cách nhau không quá 3 điểm.", en: "Low Usage means the player almost always uses one foot: predictable and easy to block by closing the stronger side. Low Accuracy means weak-foot passes and shots go astray. The two values are rarely more than 3 apart." } },
        { t: "note", text: { vi: "Ý nghĩa từng giá trị lấy từ bài viết cho mobile (dựa trên mô tả của console). Mô tả chính thức chỉ nêu giá trị tối đa là 4.", en: "The value meanings come from a mobile article (based on the console text). The official description only says the maximum is 4." } }
      ],
      src: ["pmobStats", "mcAttr"]
    },
    {
      num: "6.3–6.4", icon: "📅", title: { vi: "Form và chống chấn thương", en: "Form and Injury Resistance" },
      blocks: [
        { t: "scale", items: [
          { icon: "📈", name: { vi: "Form (Condition ở bản mới)", en: "Form (Condition in newer games)" }, max: 8, text: { vi: "Khả năng giữ phong độ ổn định theo thời gian. Form càng cao càng hay có mũi tên tốt, ít “ngày đen”.", en: "How consistently the player stays in form. Higher Form means more good arrows and fewer off days." }, rows: [
            [8, { vi: "≈ 70% cơ hội nhận mũi tên tích cực.", en: "≈ 70% chance of a positive arrow." }],
            [1, { vi: "≈ 34% cơ hội nhận mũi tên tích cực.", en: "≈ 34% chance of a positive arrow." }]
          ], note: { vi: "Ở Master League, ưu tiên cầu thủ Form cao cho vị trí chủ chốt.", en: "In Master League, favour high-Form players in key positions." } },
          { icon: "🩹", name: "Injury Resistance", max: 3, text: { vi: "Chủ yếu có ý nghĩa ở Master League.", en: "Mostly matters in Master League." }, rows: [
            [1, { vi: "Hay chấn thương: từ 3 chấn thương trở lên mỗi mùa, hoặc vắng từ 3 tuần trở lên.", en: "Injury-prone: 3+ injuries a season or 3+ weeks out." }],
            [2, { vi: "Bình thường.", en: "Normal." }],
            [3, { vi: "Gần như không bao giờ lỡ trận trong cả mùa.", en: "Practically never misses a match all season." }]
          ] }
        ] },
        { t: "info", title: { vi: "Online dùng Condition A–E", en: "Online uses Condition A–E" }, text: { vi: "Ở chế độ online (myClub), mũi tên do dữ liệu thực tế (Live Update) quyết định và cầu thủ được xếp Condition từ A đến E thay vì dùng Form. Điều này không còn áp dụng sau khi máy chủ đóng.", en: "Online (myClub), arrows came from real-life data (Live Update) and players were graded Condition A–E instead of using Form. That no longer applies now the servers are closed." } },
        { t: "note", text: { vi: "Tỉ lệ 70% / 34% là ước tính của Neoseeker (nguồn viết thiếu chữ), chỉ nên coi là xấp xỉ.", en: "The 70% / 34% figures are Neoseeker estimates (the source text is incomplete), so treat them as approximate." } }
      ],
      src: ["mcAttr", "neoForm", "pmobStats"]
    },
    {
      num: "6.5", icon: "✨", title: { vi: "Inspire (truyền cảm hứng)", en: "Inspire" },
      blocks: [
        { t: "p", text: { vi: "Có từ PES 2020. Khi cầu thủ có Inspire cầm bóng, đồng đội xung quanh di chuyển phù hợp với lối chơi của họ. Có 3 loại, mỗi loại tối đa **2 sao** ⭐⭐.", en: "Since PES 2020. When a player with Inspire has the ball, teammates move to suit their style. There are 3 types, each up to **2 stars** ⭐⭐." } },
        { t: "cards", cols: 3, items: [
          { icon: "🏃", title: "Dribble on the Break", text: { vi: "Cho người rê bóng xuyên tuyến giỏi: đồng đội chạy như thể người đó đang rê thẳng về khung thành.", en: "For strong ball carriers: teammates run as if the player is driving straight at goal." } },
          { icon: "➡️", title: "Low Pass", text: { vi: "Cho người chuyền sát đất giỏi: đồng đội di chuyển như thể anh ta sắp chuyền sát đất.", en: "For good ground passers: teammates move as if a ground pass is coming." } },
          { icon: "🌈", title: "Lofted Pass", text: { vi: "Cho người chuyền bổng giỏi: đồng đội di chuyển tương tự.", en: "For good lofted passers: teammates move in a similar way." }, tip: { vi: "Mô tả gốc trùng với Low Pass, có thể là lỗi in.", en: "The source text duplicates Low Pass, probably a typo." } }
        ] }
      ],
      src: ["mcAttr"]
    },
    {
      num: "6.6", icon: "📐", title: { vi: "Thông tin thể chất và vị trí", en: "Physical and position info" },
      blocks: [
        { t: "cards", cols: 3, items: [
          { icon: "🦶", title: "Stronger Foot", text: { vi: "Chân thuận. Quyết định hướng cong khi đá phạt góc và đường cắt vào của winger (ví dụ chân phải đá cánh trái để cắt vào sút cong về cột xa).", en: "Stronger foot. Decides corner swing and how wingers cut in (e.g. a right-footer on the left cutting in to curl at the far post)." } },
          { icon: "📏", title: "Height", text: { vi: "Chiều cao. Ảnh hưởng đánh đầu, tranh bóng bổng, độ phủ của thủ môn.", en: "Height. Affects headers, aerial duels and the keeper’s reach." } },
          { icon: "⚖️", title: "Weight", text: { vi: "Cân nặng. Góp phần vào Physical Contact và quán tính, ảnh hưởng độ “mượt” khi đổi hướng.", en: "Weight. Adds to Physical Contact and inertia, affecting how smoothly the player turns." } },
          { icon: "📌", title: "Registered Position", text: { vi: "Vị trí đăng ký. Overall được tính theo vị trí này.", en: "Registered position. Overall is calculated for this position." } },
          { icon: "🔄", title: "Position proficiency", text: { vi: "Mức quen với vị trí khác (đầy đủ hoặc một phần). Đặt sai vị trí sẽ giảm Overall.", en: "Familiarity with other positions (full or partial). Playing out of position lowers Overall." } },
          { icon: "🎭", title: "Playing Style", text: { vi: "Lối chơi của cầu thủ (xem tab Kỹ năng).", en: "The player’s style (see the Skills tab)." } }
        ] }
      ],
      src: ["pmTac"]
    }
  ]
};

GD_DATA.st7 = {
  icon: "📈", num: 7,
  short: { vi: "Mũi tên phong độ", en: "Condition arrows" },
  title: { vi: "Mũi tên phong độ (Condition)", en: "Condition arrows" },
  lead: { vi: "Năm mức phong độ và chúng cộng, trừ chỉ số bao nhiêu.", en: "The five form levels and how much they add to or take from stats." },
  secs: [
    {
      num: "7.1", icon: "🏹", title: { vi: "Năm mũi tên", en: "The five arrows" },
      blocks: [
        { t: "arrows", items: [
          { lv: 5, name: "Top", text: { vi: "Rất tốt", en: "Excellent" } },
          { lv: 4, name: "Good", text: { vi: "Tốt", en: "Good" } },
          { lv: 3, name: "Normal", text: { vi: "Bình thường", en: "Normal" } },
          { lv: 2, name: "Poor", text: { vi: "Kém", en: "Poor" } },
          { lv: 1, name: "Terrible", text: { vi: "Rất kém", en: "Very poor" } }
        ] },
        { t: "list", items: [
          { icon: "🎲", text: { vi: "Khi chơi offline, mũi tên được tính theo xác suất từ chỉ số **Form**.", en: "Offline, arrows are rolled with probabilities based on **Form**." } },
          { icon: "🏆", text: { vi: "Thắng nhiều trận liên tiếp có thể tăng khả năng nhận mũi tên tốt.", en: "A winning run can improve the chance of good arrows." } },
          { icon: "👔", text: { vi: "Ở Master League, một số Team Role có thể cải thiện phong độ cầu thủ.", en: "In Master League some Team Roles can boost a player’s condition." } }
        ] }
      ],
      src: ["neoForm"]
    },
    {
      num: "7.2", icon: "➕", title: { vi: "Mũi tên cộng chỉ số bao nhiêu", en: "How much the arrows add" },
      blocks: [
        { t: "p", text: { vi: "Mũi tên điều chỉnh chỉ số theo phần trăm. Hướng dẫn PES 6 (Neoseeker cho rằng các bản sau tương tự) ghi ở mức Top và Good:", en: "Arrows change stats by a percentage. The PES 6 guide (Neoseeker assumes later games are similar) lists for Top and Good:" } },
        { t: "table", head: [{ vi: "Nhóm chỉ số", en: "Attribute group" }, "⬆️ Top", "↗️ Good"], rows: [
          ["Offensive Awareness, Defensive Awareness, Acceleration, Kicking Power, Jump, Stamina", "**+12%**", { vi: "≈ +6%", en: "≈ +6%" }],
          ["Ball Control, Dribbling, Passes, Finishing, Heading, Set Piece Taking, Curl, Speed", "**+9%**", { vi: "≈ +4,8%", en: "≈ +4.8%" }],
          ["Balance, Physical Contact", "**+6%**", { vi: "≈ +3%", en: "≈ +3%" }]
        ] },
        { t: "warn", text: { vi: "Đây là số liệu PES 6, không phải công bố chính thức. Nghiên cứu engine PES 2021 (Aoba) cho số gần tương tự, có giới hạn 99 và có cả mức giảm của Poor (đến −8%), Terrible (đến −16%).", en: "These are PES 6 figures, not official. The PES 2021 engine research (Aoba) gives similar numbers, a 99 cap, and the Poor (down to −8%) and Terrible (down to −16%) cuts too." } },
        { t: "tip", title: { vi: "Mẹo thực dụng", en: "Practical tip" }, text: { vi: "Ưu tiên mũi tên khi chọn đội hình: một cầu thủ trung bình đang có phong độ tốt thường chơi hay hơn một ngôi sao đang phong độ kém.", en: "Prioritise arrows when picking your XI: an average player in good form usually beats a star in poor form." } },
        { t: "go", go: "form:3", icon: "🔥", text: { vi: "Bảng hệ số đầy đủ (cả mũi tên xấu) ở tab Phong độ", en: "Full multiplier table (bad arrows included) in the Form tab" } }
      ],
      src: ["neoForm", "aoba", "wepesTop", "pmTac"]
    }
  ]
};

GD_DATA.st8 = {
  icon: "🧮", num: 8,
  short: "Overall",
  title: { vi: "Chỉ số Overall được tính thế nào", en: "How Overall is calculated" },
  lead: { vi: "Overall là tổng có trọng số theo vị trí, không phải thước đo “giỏi” tuyệt đối.", en: "Overall is a position-weighted sum, not an absolute measure of quality." },
  secs: [
    {
      num: "8.1", icon: "⚙️", title: { vi: "Nguyên tắc", en: "The principle" },
      blocks: [
        { t: "cards", cols: 3, items: [
          { icon: "⏱️", title: { vi: "Tính theo thời gian thực", en: "Calculated live" }, text: { vi: "Overall không lưu sẵn mà được tính từ các chỉ số, với trọng số thay đổi theo vị trí đăng ký.", en: "Overall isn’t stored: it’s computed from the stats, with weights that depend on the registered position." } },
          { icon: "🔄", title: { vi: "Đổi vị trí, đổi Overall", en: "New position, new Overall" }, text: { vi: "Messi: 94 ở RWF và 95 ở AMF trong PES 2020; ở PES 2021 là 94 ở AMF.", en: "Messi: 94 at RWF and 95 at AMF in PES 2020; 94 at AMF in PES 2021." } },
          { icon: "🧪", title: { vi: "Tự thử", en: "Try it yourself" }, text: { vi: "Vào Edit Mode, chỉnh vài chỉ số của một cầu thủ và xem Overall thay đổi thế nào.", en: "In Edit Mode, tweak a few stats on a player and watch the Overall change." } }
        ] }
      ],
      src: ["wepesOvr", "pmRatings"]
    },
    {
      num: "8.2", icon: "⚖️", title: { vi: "Trọng số theo vị trí", en: "Weights by position" },
      blocks: [
        { t: "p", text: { vi: "Ước tính của cộng đồng (hồi quy trên dữ liệu pesdb, sai số trung bình ≈ 0,5 điểm). Mỗi chỉ số còn lại chỉ đóng góp ≈ 2–3%, nên tổng không bằng 100%.", en: "Community estimate (regression on pesdb data, mean error ≈ 0.5 points). Every other stat adds only ≈ 2–3%, so the totals don’t reach 100%." } },
        { t: "weights", items: [
          { pos: "GK", w: [["GK Reach", 21], ["GK Awareness", 21], ["GK Reflexes", 14], ["GK Catching", 13], ["GK Clearing", 13], ["Jump", 9], ["Physical Contact", 9]] },
          { pos: "CB", w: [["Defensive Awareness", 12], ["Physical Contact", 10], ["Jump", 10], ["Heading", 10], ["Ball Winning", 9], ["Stamina", 7], ["Aggression", 5], ["Speed", 5]] },
          { pos: "LB,RB", w: [["Defensive Awareness", 7, "≈6–8%"], ["Stamina", 7, "≈6–8%"], ["Speed", 7, "≈6–8%"], ["Acceleration", 7, "≈6–8%"], ["Lofted Pass", 7, "≈6–8%"], ["Jump", 7, "≈6–8%"]] },
          { pos: "CMF", w: [["Ball Control", 11], ["Low Pass", 11], ["Lofted Pass", 10], ["Stamina", 9], ["Dribbling", 7], ["Offensive Awareness", 5]] },
          { pos: "LMF,RMF", w: [["Speed", 10, "≈10%"], ["Acceleration", 10, "≈10%"]], more: "Ball Control, Dribbling, Stamina, Lofted Pass" },
          { pos: "AMF", w: [["Ball Control", 11], ["Low Pass", 10], ["Finishing", 8], ["Dribbling", 8], ["Lofted Pass", 8], ["Offensive Awareness", 7]] },
          { pos: "LWF,RWF", w: [["Ball Control", 8, "≈7–9%"], ["Speed", 8, "≈7–9%"], ["Dribbling", 8, "≈7–9%"], ["Offensive Awareness", 8, "≈7–9%"], ["Acceleration", 8, "≈7–9%"], ["Finishing", 8, "≈7–9%"]] },
          { pos: "SS", w: [["Acceleration", 9], ["Low Pass", 8], ["Ball Control", 8], ["Finishing", 7], ["Dribbling", 7], ["Offensive Awareness", 7], ["Speed", 7]] },
          { pos: "CF", w: [["Finishing", 14], ["Offensive Awareness", 14], ["Ball Control", 10], ["Physical Contact", 6], ["Tight Possession", 5], ["Dribbling", 5], ["Heading", 4]] }
        ] },
        { t: "warn", text: { vi: "Đây là ước tính hồi quy, không phải hằng số nội bộ của Konami.", en: "These are regression estimates, not Konami’s internal constants." } },
        { t: "key", title: { vi: "Ý nghĩa thực tế", en: "What it means in practice" }, text: { vi: "Hai cầu thủ cùng Overall có thể rất khác nhau. Overall chỉ là “tổng điểm theo công thức của vị trí”, không cho biết cầu thủ có hợp chiến thuật của bạn hay không. Hãy nhìn thẳng vào các chỉ số cốt lõi của vai trò bạn cần.", en: "Two players with the same Overall can be very different. Overall is just the position formula’s total; it says nothing about fit with your tactics. Look straight at the core stats for the role you need." } }
      ],
      src: ["wepesOvr"]
    }
  ]
};

GD_DATA.st9 = {
  icon: "🎯", num: 9,
  short: { vi: "Chọn cầu thủ", en: "Choosing players" },
  title: { vi: "Chọn cầu thủ theo vị trí và theo nhu cầu", en: "Choosing players by position and by need" },
  lead: { vi: "Những chỉ số nên nhìn đầu tiên cho từng vai trò.", en: "The stats to check first for each role." },
  secs: [
    {
      num: "9.1", icon: "🗺️", title: { vi: "Theo vị trí", en: "By position" },
      blocks: [
        { t: "p", text: { vi: "Tổng hợp từ PES Mastery (đã đổi tên chỉ số cũ sang tên PES 2021) và trọng số Overall ở Phần 8. Các ô xám là chỉ số nên ưu tiên.", en: "Compiled from PES Mastery (old stat names converted to PES 2021) and the Overall weights in Part 8. The grey chips are the stats to prioritise." } },
        { t: "posCards", items: [
          ["GK", "GK", { vi: "Chiều cao là điểm cộng lớn.", en: "Height is a big plus." }, { vi: "GK Reach, GK Awareness, GK Reflexes, GK Catching, GK Clearing", en: "GK Reach, GK Awareness, GK Reflexes, GK Catching, GK Clearing" }],
          [{ vi: "Hậu vệ cánh", en: "Full-back" }, "LB,RB", { vi: "Dâng cao cần tốc độ và thể lực. Offensive Full-back và skill Early Cross hữu ích.", en: "Attacking full-backs need pace and stamina. Offensive Full-back and Early Cross help." }, "Speed, Acceleration, Stamina, Lofted Pass, Defensive Awareness"],
          [{ vi: "Trung vệ (người mạnh)", en: "CB (the strong one)" }, "CB", { vi: "Ở lại trong vòng cấm, thắng bóng bổng.", en: "Stays in the box and wins the aerial duels." }, "Physical Contact, Heading, Ball Winning, Jump, Defensive Awareness"],
          [{ vi: "Trung vệ (người nhanh)", en: "CB (the quick one)" }, "CB", { vi: "Đuổi tiền đạo, ép ra biên.", en: "Chases strikers and shepherds them wide." }, "Speed, Acceleration, Defensive Awareness, Aggression"],
          ["DMF", "DMF", { vi: "The Destroyer hoặc Anchor Man. Không cần quá nhanh vì có hậu vệ phía sau.", en: "The Destroyer or Anchor Man. Doesn’t need to be quick, the defence is behind." }, "Ball Winning, Physical Contact, Defensive Awareness, Aggression"],
          ["CMF", "CMF", { vi: "Box-to-Box cần Stamina cao.", en: "A Box-to-Box needs high Stamina." }, "Stamina, Ball Control, Low Pass, Lofted Pass"],
          ["AMF", "AMF", { vi: "Bộ não tấn công. Classic No. 10 và Hole Player là điểm cộng.", en: "The attacking brain. Classic No. 10 and Hole Player are a plus." }, "Ball Control, Low Pass, Lofted Pass, Tight Possession, Finishing"],
          ["Winger", "LWF,RWF", { vi: "Theo PES Mastery, tốc độ là quan trọng nhất.", en: "Per PES Mastery, pace matters most." }, "Speed, Acceleration, Dribbling, Ball Control, Lofted Pass"],
          ["SS", "SS", { vi: "Ở trung lộ, giữ bóng và chuyền xuyên tuyến cho CF.", en: "Through the middle, holds the ball and slips in the CF." }, "Acceleration, Low Pass, Ball Control, Finishing, Kicking Power"],
          ["CF", "CF", { vi: "Có winger tạt bóng thì chọn CF cao to; CF nhanh thì khai thác chuyền xuyên tuyến.", en: "With crossing wingers pick a big CF; a quick CF feeds on through balls." }, "Finishing, Offensive Awareness, Ball Control, Heading, Physical Contact"]
        ] }
      ],
      src: ["pmTac", "wepesOvr"]
    },
    {
      num: "9.2", icon: "🧰", title: { vi: "Theo nhu cầu", en: "By need" },
      blocks: [
        { t: "cards", cols: 4, items: [
          { icon: "🗼", title: { vi: "Tiền đạo mục tiêu", en: "Target man" }, text: "Heading, Jump, Physical Contact." },
          { icon: "🔪", title: { vi: "Chuyền xuyên tuyến", en: "Through balls" }, text: { vi: "Low Pass, Lofted Pass; skill Through Passing, Weighted Pass.", en: "Low Pass, Lofted Pass; Through Passing, Weighted Pass skills." } },
          { icon: "💨", title: { vi: "Qua người bằng tốc độ", en: "Beat players with pace" }, text: "Speed, Acceleration, Dribbling." },
          { icon: "🪄", title: { vi: "Qua người bằng kỹ thuật", en: "Beat players with skill" }, text: { vi: "Tight Possession, Balance, Ball Control, skill rê bóng.", en: "Tight Possession, Balance, Ball Control, dribbling skills." } },
          { icon: "🚩", title: { vi: "Đá phạt, phạt góc", en: "Free kicks & corners" }, text: { vi: "Set Piece Taking, Curl, Lofted Pass; skill Knuckle Shot, Penalty Specialist.", en: "Set Piece Taking, Curl, Lofted Pass; Knuckle Shot, Penalty Specialist skills." } },
          { icon: "🚀", title: { vi: "Sút xa", en: "Long shots" }, text: { vi: "Kicking Power, Curl; skill Long Range Shooting, Long Range Drive.", en: "Kicking Power, Curl; Long Range Shooting, Long Range Drive skills." } },
          { icon: "🧱", title: { vi: "Tường thành phòng ngự", en: "Defensive wall" }, text: "Defensive Awareness, Ball Winning, Physical Contact, Heading, Jump, Speed, Balance." },
          { icon: "🔥", title: { vi: "Ép cao (pressing)", en: "High pressing" }, text: { vi: "Aggression, Stamina, Ball Winning; skill Track Back.", en: "Aggression, Stamina, Ball Winning; Track Back skill." } }
        ] },
        { t: "tip", title: { vi: "Đá phản công?", en: "Playing on the counter?" }, text: { vi: "Nhìn thêm Speed, Acceleration, Offensive Awareness của tiền đạo nhận Counter Target; Defensive Awareness của DMF giữ vị trí; Lofted Pass hoặc Low Pass của người phát động.", en: "Also check Speed, Acceleration and Offensive Awareness of the Counter Target forward, Defensive Awareness of the holding DMF, and Lofted or Low Pass of the playmaker." } },
        { t: "go", go: "gameplan", icon: "🧩", text: { vi: "Counter Target và các chỉ thị khác → tab Game Plan", en: "Counter Target and other instructions → Game Plan tab" } }
      ],
      src: ["pmRatings", "pmAbility", "pmeStats"]
    }
  ]
};

GD_DATA.st10 = {
  icon: "🃏", num: 10,
  short: { vi: "Đọc thẻ cầu thủ", en: "Reading a card" },
  title: { vi: "Ví dụ đọc thẻ cầu thủ", en: "Reading player cards: examples" },
  lead: { vi: "Hai thẻ thật từ pesdb và quy trình 6 bước để đọc nhanh mọi thẻ.", en: "Two real cards from pesdb and a 6-step routine for reading any card." },
  secs: [
    {
      num: "10.1", icon: "�", title: "R. Lewandowski · CF 93",
      blocks: [
        { t: "pcard", name: "R. Lewandowski", pos: "CF", ovr: 93, style: "Goal Poacher",
          meta: ["185 cm", "81 kg", { vi: "🦶 Chân phải", en: "🦶 Right foot" }],
          groups: [
            { icon: "⚔️", title: "Attacking", stats: [["Offensive Awareness", 95], ["Ball Control", 91], ["Dribbling", 85], ["Tight Possession", 83], ["Low Pass", 75], ["Lofted Pass", 68], ["Finishing", 93], ["Heading", 88], ["Place Kicking", 81], ["Curl", 75]] },
            { icon: "🛡️", title: "Defending", stats: [["Defensive Awareness", 50], ["Ball Winning", 51], ["Aggression", 64]] },
            { icon: "🏃", title: "Athleticism", stats: [["Speed", 83], ["Acceleration", 79], ["Kicking Power", 89], ["Jump", 89], ["Physical Contact", 85], ["Balance", 82], ["Stamina", 79]] }
          ],
          small: [["Weak Foot Usage", 3, 4], ["Weak Foot Accuracy", 3, 4], ["Form", 8, 8], ["Injury Resistance", 2, 3]],
          good: { vi: "OA 95 và Finishing 93 (hai chỉ số nặng nhất của CF), cộng Ball Control 91, Kicking Power 89, Jump 89, Heading 88, Physical Contact 85. Tiền đạo cắm toàn diện: dứt điểm, đánh đầu, chịu va chạm.", en: "OA 95 and Finishing 93 (the two heaviest CF stats), plus Ball Control 91, Kicking Power 89, Jump 89, Heading 88, Physical Contact 85. A complete striker: finishing, heading, holding off defenders." },
          bad: { vi: "Defensive Awareness 50, Ball Winning 51 (không phải người phòng ngự); Lofted Pass 68 (đừng giao phạt góc hay chuyền dài).", en: "Defensive Awareness 50, Ball Winning 51 (not a defender); Lofted Pass 68 (don’t give him corners or long balls)." },
          notes: [
            { vi: "Chân không thuận 3/3: dùng được cả hai chân nhưng thiên về chân phải.", en: "Weak foot 3/3: uses both feet but leans on the right." },
            { vi: "Form 8: rất ổn định, ít ngày đen. Injury Resistance 2: bình thường.", en: "Form 8: very consistent, few off days. Injury Resistance 2: normal." }
          ],
          fit: { vi: "Tiền đạo cắm trong lối chơi có winger tạt bóng, hoặc phản công bằng chuyền xuyên tuyến. Goal Poacher hợp với Counter Target.", en: "Lone striker with crossing wingers, or on the counter with through balls. A Goal Poacher suits Counter Target." }
        }
      ],
      src: ["pesdbLewa"]
    },
    {
      num: "10.2", icon: "💨", title: "N. Pépé · RWF 84",
      blocks: [
        { t: "pcard", name: "N. Pépé", pos: "RWF", ovr: 84, style: "Prolific Winger",
          meta: [{ vi: "🦶 Chân trái", en: "🦶 Left foot" }],
          groups: [
            { icon: "⚔️", title: "Attacking", stats: [["Offensive Awareness", 80], ["Ball Control", 83], ["Dribbling", 88], ["Tight Possession", 87], ["Finishing", 78], ["Heading", 62]] },
            { icon: "🛡️", title: "Defending", stats: [["Defensive Awareness", 50]] },
            { icon: "🏃", title: "Athleticism", stats: [["Speed", 89], ["Acceleration", 91], ["Physical Contact", 66], ["Jump", 66]] }
          ],
          small: [["Weak Foot Usage", 1, 4], ["Weak Foot Accuracy", 2, 4], ["Form", 6, 8], ["Injury Resistance", 3, 3]],
          good: { vi: "Tốc độ, Acceleration và khả năng rê cả ở tốc độ cao lẫn thấp: mẫu winger rê bóng qua người.", en: "Speed, Acceleration and dribbling at both high and low speed: a classic take-on winger." },
          bad: { vi: "Physical Contact và Jump thấp: dễ bị đẩy ngã, không hợp tranh bóng bổng. Weak Foot 1 / 2: gần như chỉ dùng chân trái, dễ bị đoán.", en: "Low Physical Contact and Jump: easily knocked off the ball, poor in the air. Weak foot 1 / 2: almost only his left, so predictable." },
          fit: { vi: "Cánh phải cắt vào trong bằng chân trái để sút cong; phản công. Cần hậu vệ cánh hoặc tiền đạo còn lại khai thác khoảng trống.", en: "Right wing cutting in on his left to curl shots; counter-attacks. Needs a full-back or strike partner to use the space." },
          foot: { vi: "Chỉ hiển thị các chỉ số được nêu trong nguồn.", en: "Only the stats quoted in the source are shown." }
        }
      ],
      src: ["pesdbPepe"]
    },
    {
      num: "10.3", icon: "⚡", title: { vi: "Quy trình đọc nhanh một thẻ", en: "Quick card-reading routine" },
      blocks: [
        { t: "steps", items: [
          { vi: "Xem **vị trí đăng ký** và **Playing Style**: vai trò chính là gì.", en: "Check the **registered position** and **Playing Style**: what is the main role?" },
          { vi: "Xem 3–4 **chỉ số cốt lõi** của vai trò đó (Phần 9).", en: "Check the 3–4 **core stats** for that role (Part 9)." },
          { vi: "Tìm **điểm yếu chí mạng** (winger Physical Contact thấp, DMF Ball Winning thấp…).", en: "Look for a **fatal weakness** (a winger with low Physical Contact, a DMF with low Ball Winning…)." },
          { vi: "Xem **Weak Foot, Form, Injury Resistance**.", en: "Check **Weak Foot, Form, Injury Resistance**." },
          { vi: "Xem **skill** đi kèm để biết cầu thủ làm được gì ngoài chỉ số.", en: "Check the **skills** to see what the player can do beyond the numbers." },
          { vi: "Cuối cùng mới nhìn **Overall**.", en: "Only then look at the **Overall**." }
        ] },
        { t: "go", go: "skills", icon: "🎭", text: { vi: "Danh sách skill và Playing Style → tab Kỹ năng", en: "Skills and Playing Styles list → Skills tab" } }
      ]
    }
  ]
};

GD_DATA.st11 = {
  icon: "❌", num: 11,
  short: { vi: "Hiểu lầm", en: "Myths" },
  title: { vi: "Những hiểu lầm thường gặp", en: "Common myths" },
  lead: { vi: "Hiểu lầm bên trên, thực tế bên dưới.", en: "Myth on top, reality below." },
  secs: [
    {
      num: "11", icon: "🧐", title: { vi: "Hiểu lầm và thực tế", en: "Myth vs reality" },
      blocks: [
        { t: "qa", myth: true, items: [
          { q: { vi: "Overall cao thì hợp mọi chiến thuật.", en: "A high Overall fits any tactic." }, a: { vi: "Overall tính theo trọng số của vị trí. Hai cầu thủ cùng Overall có thể rất khác nhau về tốc độ, thể hình, kỹ thuật.", en: "Overall uses position weights. Two players with the same Overall can differ hugely in pace, build and technique." } },
          { q: { vi: "OA cao nghĩa là chạy chỗ nhiều.", en: "High OA means lots of runs." }, a: { vi: "Playing Style quyết định việc chạy chỗ nhiều hơn OA.", en: "Playing Style decides runs more than OA does." } },
          { q: { vi: "Dribbling là khả năng “qua người” nói chung.", en: "Dribbling is “beating players” in general." }, a: { vi: "Dribbling chỉ là giữ bóng ở tốc độ cao. Xoay trở ở tốc độ thấp là Tight Possession.", en: "Dribbling is only keeping the ball at speed. Turning at low speed is Tight Possession." } },
          { q: { vi: "Finishing cao thì sút xa cũng giỏi.", en: "High Finishing means good long shots." }, a: { vi: "Finishing chủ yếu ảnh hưởng cú sút trong và quanh vòng cấm. Sút xa cần Kicking Power, Curl, skill Long Range.", en: "Finishing mainly covers shots in and around the box. Long shots need Kicking Power, Curl and the Long Range skills." } },
          { q: { vi: "Speed là chỉ số duy nhất của tốc độ.", en: "Speed is the only pace stat." }, a: { vi: "Acceleration thường quan trọng không kém. Dribbling thấp cũng làm cầu thủ chậm hơn khi có bóng.", en: "Acceleration often matters as much. Low Dribbling also slows a player on the ball." } },
          { q: { vi: "Balance thấp thì chắc chắn “cứng”.", en: "Low Balance always means stiff." }, a: { vi: "Balance không đứng một mình. Cầu thủ nhỏ, nhẹ, Acceleration cao vẫn mượt.", en: "Balance doesn’t work alone. A small, light, quick player still feels smooth." } },
          { q: { vi: "Balance và Physical Contact giống nhau.", en: "Balance and Physical Contact are the same." }, a: { vi: "Balance là tránh tắc và giữ thăng bằng; Physical Contact là thắng tranh chấp. Hai chỉ số thường ngược nhau.", en: "Balance is riding tackles and staying upright; Physical Contact is winning duels. They are usually opposites." } },
          { q: { vi: "Jump quyết định độ cao đánh đầu.", en: "Jump decides heading height." }, a: { vi: "Chiều cao cũng quan trọng; cầu thủ thấp có thể có Jump rất cao.", en: "Height matters too; short players can have a very high Jump." } },
          { q: { vi: "GK Catching là chỉ số quan trọng nhất của thủ môn.", en: "GK Catching is the most important GK stat." }, a: { vi: "Người chơi thường xếp Awareness, Reach, Reflexes cao hơn. Catching thấp, nhưng nhiều thủ môn vẫn hiếm khi bắt dính cú sút mạnh.", en: "Players usually rank Awareness, Reach and Reflexes higher. Catching ranks last; many keepers rarely hold hard shots anyway." } },
          { q: { vi: "Form là phong độ hiện tại.", en: "Form is current form." }, a: { vi: "Form là khả năng giữ phong độ. Phong độ hiện tại là mũi tên Condition.", en: "Form is consistency. Current form is the Condition arrow." } },
          { q: { vi: "Chỉ số dừng ở 99.", en: "Stats stop at 99." }, a: { vi: "Mũi tên Top, cấp độ và tính toán nội bộ có thể đẩy giá trị vượt 99.", en: "Top arrows, levels and internal maths can push values past 99." } }
        ] }
      ],
      src: ["pmeStats", "pmRatings", "pmobGk", "neoForm"]
    }
  ]
};

GD_DATA.st12 = {
  icon: "📚", num: null,
  short: { vi: "Nguồn", en: "Sources" },
  title: { vi: "Nguồn tham khảo chỉ số", en: "Attribute sources" },
  lead: { vi: "Mô tả chính thức, dữ liệu thẻ và hướng dẫn cộng đồng, xếp theo độ tin cậy.", en: "Official descriptions, card data and community guides, by reliability." },
  secs: [
    {
      icon: "🔗", title: { vi: "Theo độ tin cậy", en: "By reliability" },
      blocks: [
        { t: "links", groups: [
          { icon: "🏛️", level: "hi", title: { vi: "Mô tả chính thức và dữ liệu cầu thủ", en: "Official descriptions and player data" }, text: { vi: "Mô tả của Konami trong game; chỉ số thẻ PES 2021.", en: "Konami’s in-game descriptions; PES 2021 card stats." }, k: ["mcAttr", "pesdbLewa", "pesdbPepe"] },
          { icon: "🎓", level: "mid", title: { vi: "Hướng dẫn và phân tích cộng đồng", en: "Community guides and analysis" }, k: ["pmeStats", "pmRatings", "pmAbility", "pmTac", "neoForm", "pmobStats", "retro"] },
          { icon: "💬", level: "lo", title: { vi: "Ý kiến và thử nghiệm (cần kiểm chứng)", en: "Opinions and tests (verify in-game)" }, k: ["wepesOvr", "wepesTop", "pmobGk", "efbGk"] }
        ] },
        { t: "list", title: { vi: "Nên tự kiểm tra trong game", en: "Worth checking in-game" }, icon: "🔎", items: [
          { vi: "Tên hiển thị chính xác trên thẻ (có trang gọi Ball Winning là Interceptions, Place Kicking là Set Piece Taking).", en: "Exact names on the card (some sites call Ball Winning “Interceptions” and Set Piece Taking “Place Kicking”)." },
          { vi: "Mũi tên xấu giảm chỉ số bao nhiêu.", en: "How much bad arrows reduce stats." },
          { vi: "Các nhận định về GK Clearing, Balance, Jump (thử trong Training với Edit Mode).", en: "Claims about GK Clearing, Balance and Jump (test in Training with Edit Mode)." }
        ] }
      ]
    }
  ]
};
