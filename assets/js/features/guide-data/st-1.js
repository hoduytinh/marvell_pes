// Guide data (rendered by features/guide.js): Attributes tab header, Parts 1–5 (overview, attacking, defending, physical, goalkeeping).
window.GD_DATA = window.GD_DATA || {};

GD_DATA.stats = {
  icon: "📊",
  tab: { vi: "Chỉ số", en: "Attributes" },
  kicker: { vi: "Thẻ cầu thủ", en: "Player card" },
  title: { vi: "Giải thích chi tiết chỉ số cầu thủ", en: "Player attributes explained" },
  lead: { vi: "Từng chỉ số trên thẻ cầu thủ PES 2021: nó là gì, tác động thế nào trong trận, quan trọng với vị trí nào và những hiểu lầm hay gặp.", en: "Every attribute on a PES 2021 player card: what it is, how it plays out, which positions need it and the common myths." },
  intro: [
    { t: "info", title: { vi: "Về nguồn và độ tin cậy", en: "About the sources" }, text: {
      vi: "Mô tả chính thức lấy từ [myClub Guide](https://pesmyclubguide.com/player-attributes/) (trích mô tả trong game). Phần tác động thực chiến lấy từ hướng dẫn cộng đồng ([r/PESMobileElite](https://www.reddit.com/r/PESMobileElite/comments/n59qko/a_detailed_guide_on_player_stats/), [PES Mastery](https://pesmastery.com/pes-player-ratings/)) và thử nghiệm của người chơi, một số viết cho PES Mobile hoặc eFootball. Konami không công bố công thức chi tiết; Pes Retro Stats cũng nhắc rằng gần như không thể xác định chính xác một chỉ số làm gì. Hãy tự thử trong Training hoặc Edit Mode.",
      en: "Official descriptions come from the [myClub Guide](https://pesmyclubguide.com/player-attributes/) (quoting the in-game text). The real-match effects come from community guides ([r/PESMobileElite](https://www.reddit.com/r/PESMobileElite/comments/n59qko/a_detailed_guide_on_player_stats/), [PES Mastery](https://pesmastery.com/pes-player-ratings/)) and player tests, some written for PES Mobile or eFootball. Konami never published the formulas, and Pes Retro Stats warns it is nearly impossible to pin down exactly what a stat does. Test things yourself in Training or Edit Mode."
    } }
  ],
  subs: ["st1", "st2", "st3", "st4", "st5", "st6", "st7", "st8", "st9", "st10", "st11", "st12"]
};

GD_DATA.st1 = {
  icon: "🗂️", num: 1,
  short: { vi: "Tổng quan", en: "Overview" },
  title: { vi: "Tổng quan về thẻ cầu thủ", en: "The player card at a glance" },
  lead: { vi: "Thang điểm, màu sắc, các nhóm chỉ số và bảng đối chiếu tên gọi giữa các nguồn.", en: "Rating scale, colours, attribute groups and a name lookup across sources." },
  secs: [
    {
      num: "1.1", icon: "🎨", title: { vi: "Thang điểm và màu sắc", en: "Scale and colours" },
      blocks: [
        { t: "p", text: { vi: "Mỗi chỉ số chính hiển thị từ **1 đến 99** (một số chỉ số khác dùng thang nhỏ hơn, xem Phần 6). Màu theo hướng dẫn cộng đồng (viết cho bản mobile, bản console tương tự):", en: "Each main attribute runs from **1 to 99** (a few others use smaller scales, see Part 6). Colours, per a community guide (written for mobile, console is similar):" } },
        { t: "tiers", items: [
          { r: "< 75", w: 35, c: "r", label: { vi: "Kém", en: "Poor" } },
          { r: "75–84", w: 10, c: "o", label: { vi: "Trung bình", en: "Average" } },
          { r: "85–94", w: 10, c: "g", label: { vi: "Trên trung bình", en: "Above average" } },
          { r: "95–99", w: 6, c: "t", label: { vi: "Xuất sắc", en: "Excellent" } }
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "🚀", title: { vi: "Có thể vượt 99", en: "Can go past 99" }, text: { vi: "Trong tính toán, chỉ số có thể vượt 99: nó tăng khi cầu thủ lên cấp hoặc có mũi tên phong độ tốt.", en: "Internally a stat can exceed 99: it rises with player level and good form arrows." } },
          { icon: "📶", title: { vi: "Cấp độ myClub", en: "myClub level" }, text: { vi: "Ở bản 2021 mọi cầu thủ bắt đầu ở level 1, tương đương level 30 của năm trước, nên gần như đã đạt tiềm năng ngay khi ký.", en: "In 2021 every player starts at level 1, equal to the previous year’s level 30, so they are near full potential on signing." } }
        ] }
      ],
      src: ["pmeStats", "pmRatings", "mcHome"]
    },
    {
      num: "1.2", icon: "🪪", title: { vi: "Thẻ cầu thủ gồm những gì", en: "What’s on the card" },
      blocks: [
        { t: "cards", cols: 3, items: [
          { icon: "🪪", title: { vi: "Thông tin chung", en: "General info" }, text: { vi: "Vị trí đăng ký, tuổi, chân thuận, chiều cao, cân nặng, Condition (A–E), Overall, mức quen với vị trí khác.", en: "Registered position, age, stronger foot, height, weight, Condition (A–E), Overall, other-position proficiency." } },
          { icon: "⚔️", title: "Attacking", badge: "10", text: "Offensive Awareness, Ball Control, Dribbling, Tight Possession, Low Pass, Lofted Pass, Finishing, Heading, Set Piece Taking, Curl." },
          { icon: "🛡️", title: "Defending", badge: "3", text: "Defensive Awareness, Ball Winning, Aggression." },
          { icon: "🏃", title: "Athleticism", badge: "7", text: "Speed, Acceleration, Kicking Power, Jump, Physical Contact, Balance, Stamina." },
          { icon: "🧤", title: "Goalkeeping", badge: "5", text: "GK Awareness, GK Catching, GK Clearing, GK Reflexes, GK Reach." },
          { icon: "🎲", title: { vi: "Khác", en: "Others" }, text: "Weak Foot Usage, Weak Foot Accuracy, Form, Injury Resistance, Inspire." }
        ] },
        { t: "list", items: [
          { icon: "🧬", text: { vi: "Phần mở rộng: Playing Style, Player Skills, COM Playing Styles (xem tab Kỹ năng).", en: "Extras: Playing Style, Player Skills, COM Playing Styles (see the Skills tab)." } },
          { icon: "🔢", text: { vi: "Cầu thủ ngoài sân thường có 5 chỉ số thủ môn bằng **40** (mặc định), ví dụ [R. Lewandowski](https://pesdb.net/pes2021/players/r-lewandowski-40002). Bỏ qua chúng khi so sánh cầu thủ ngoài sân.", en: "Outfield players usually have all 5 GK stats at **40** (default), e.g. [R. Lewandowski](https://pesdb.net/pes2021/players/r-lewandowski-40002). Ignore them when comparing outfield players." } }
        ] },
        { t: "go", go: "skills", icon: "🎭", text: { vi: "Playing Styles và Player Skills → tab Kỹ năng", en: "Playing Styles and Player Skills → Skills tab" } }
      ],
      src: ["mcAttr"]
    },
    {
      num: "1.3", icon: "🔤", title: { vi: "Tên gọi khác nhau giữa các nguồn", en: "Names differ between sources" },
      blocks: [
        { t: "p", text: { vi: "Một số chỉ số được đổi tên qua các năm hoặc mỗi trang gọi một kiểu. Bảng đối chiếu để khỏi nhầm:", en: "Some attributes were renamed over the years or are named differently by each site. A lookup table:" } },
        { t: "table", head: [{ vi: "Trên thẻ PES 2021", en: "On the PES 2021 card" }, { vi: "Tên khác có thể gặp", en: "Other names you may see" }], rows: [
          ["Offensive Awareness", { vi: "Attacking Prowess (PES cũ)", en: "Attacking Prowess (older PES)" }],
          ["Set Piece Taking", "Place Kicking"],
          ["Curl", "Controlled Spin, Swerve"],
          ["Heading", "Header"],
          ["Defensive Awareness", { vi: "Defensive Prowess (PES cũ)", en: "Defensive Prowess (older PES)" }],
          ["Physical Contact", { vi: "Physical Strength hoặc Body Balance (PES cũ, nghĩa gần)", en: "Physical Strength or Body Balance (older PES, similar meaning)" }],
          ["Balance", "Body Control"],
          ["Acceleration", { vi: "Explosive Power (PES cũ)", en: "Explosive Power (older PES)" }],
          ["Dribbling", { vi: "Dribble Speed (cùng nghĩa: rê ở tốc độ cao)", en: "Dribble Speed (same thing: dribbling at speed)" }],
          ["GK Clearing", { vi: "GK Parrying (bản mobile / eFootball)", en: "GK Parrying (mobile / eFootball)" }],
          [{ vi: "Form (1–8)", en: "Form (1–8)" }, { vi: "Condition (tên từ PES 2018); mũi tên phong độ gọi là Condition arrow", en: "Condition (name since PES 2018); the form arrow is the Condition arrow" }]
        ] },
        { t: "note", text: { vi: "Bài viết cũ hay dùng thuật ngữ PES 2014 (Final Ball, Vision, Covering…). Chúng không còn là chỉ số của PES 2021 mà đã được gộp vào chỉ số hiện tại, ví dụ Vision và Final Ball gần với Low Pass, Lofted Pass.", en: "Older articles use PES 2014 terms (Final Ball, Vision, Covering…). They are no longer PES 2021 attributes and were folded into current ones: Vision and Final Ball are close to Low Pass and Lofted Pass." } }
      ],
      src: ["mcAttr", "pmAbility", "retro"]
    }
  ]
};

GD_DATA.st2 = {
  icon: "⚔️", num: 2,
  short: { vi: "Tấn công", en: "Attacking" },
  title: { vi: "Chỉ số tấn công (10 chỉ số)", en: "Attacking attributes (10)" },
  lead: { vi: "Chạy chỗ, giữ bóng, chuyền, dứt điểm và bóng chết.", en: "Movement, ball retention, passing, finishing and set pieces." },
  secs: [
    {
      num: "2.1–2.4", icon: "🧠", title: { vi: "Chạy chỗ và giữ bóng", en: "Movement and ball retention" },
      blocks: [
        { t: "attrs", items: [
          { icon: "🧭", name: "Offensive Awareness", alias: "OA · Attacking Prowess", pos: "CF,SS,LWF,RWF,AMF", w: "CF 14%",
            off: { vi: "Cầu thủ phản ứng với bóng nhanh thế nào khi đội tấn công.", en: "How quickly the player responds to the ball when attacking." },
            real: { vi: "Chất lượng chạy chỗ, chọn vị trí khi tấn công, phản ứng với bóng bật ra và vị trí đón tạt.", en: "Quality of runs and positioning in attack, reactions to loose balls, where they wait for crosses." },
            myth: { vi: "OA cao không có nghĩa là chạy nhiều: Playing Style mới quyết định. Một Orchestrator OA 99 chạy ít hơn một Prolific Winger OA 80. OA phát huy rõ nhất ở cầu thủ không có Playing Style nào kích hoạt.", en: "High OA doesn’t mean more runs: the Playing Style decides. An Orchestrator with 99 OA makes fewer runs than a Prolific Winger with 80. OA shows most on players with no active Playing Style." } },
          { icon: "🧲", name: "Ball Control", alias: { vi: "Kiểm soát bóng", en: "First touch & tricks" }, pos: "CMF,AMF,SS,CF,LWF,RWF", w: "CMF 11% · AMF 11%",
            off: { vi: "Khả năng kiểm soát bóng nói chung, ảnh hưởng đến dừng bóng và động tác giả.", en: "General ball control, affecting traps and feints." },
            real: { vi: "Chạm bóng đầu tiên, xử lý bóng khó và độ hiệu quả của các động tác skill. Trọng số cao nhất trong Overall của CMF và AMF.", en: "First touch, handling awkward balls and how well skill moves come off. The heaviest weight in the CMF and AMF Overall." } },
          { icon: "💨", name: "Dribbling", alias: { vi: "Rê ở tốc độ cao · Dribble Speed", en: "At speed · Dribble Speed" }, pos: "LWF,RWF,LMF,RMF,SS,AMF",
            off: { vi: "Khả năng giữ bóng khi rê ở tốc độ cao.", en: "Keeping the ball while dribbling at speed." },
            real: { vi: "Dribbling thấp thì khi chạy nước rút bóng đi xa chân, dễ bị cướp. Dribbling cao giúp chuyền và sút khá chính xác ngay cả khi đang chạy nhanh.", en: "Low Dribbling means the ball runs away from you when sprinting and is easily stolen. High Dribbling keeps passes and shots accurate at full speed." } },
          { icon: "🌀", name: "Tight Possession", alias: { vi: "Xoay trở ở tốc độ thấp", en: "Close control at low speed" }, pos: "AMF,SS,LWF,RWF",
            off: { vi: "Kỹ năng xoay trở khi rê bóng ở tốc độ thấp.", en: "Turning ability when dribbling at low speed." },
            real: { vi: "Bóng như dính chân khi xoay người, lách trong khoảng hẹp. Quan trọng khi bị ép sát, khi làm skill và khi đột phá chỗ đông người (Pépé có 87).", en: "The ball sticks to the foot when turning in tight spaces. Key under close pressure, for skill moves and in crowded areas (Pépé has 87)." },
            tip: { vi: "Thích rê tinh tế? Ưu tiên Tight Possession + Balance + Ball Control (PES Mastery).", en: "Like intricate dribbling? Prioritise Tight Possession + Balance + Ball Control (PES Mastery)." } }
        ] }
      ],
      src: ["mcAttr", "pmeStats", "pmobStats", "pmRatings", "pesdbPepe"]
    },
    {
      num: "2.5–2.6", icon: "🎯", title: { vi: "Chuyền bóng", en: "Passing" },
      blocks: [
        { t: "attrs", items: [
          { icon: "➡️", name: "Low Pass", alias: { vi: "Chuyền sát đất", en: "Ground passes" }, pos: "CMF,AMF,SS,CB", w: "CMF 11%",
            off: { vi: "Độ chính xác của đường chuyền sát đất.", en: "Accuracy of ground passes." },
            real: { vi: "Chuyền ngắn, chuyền xuyên tuyến sát đất, kiến tạo. Cũng cần cho hậu vệ triển khai bóng từ sau.", en: "Short passes, ground through balls, assists. Also matters for defenders building from the back." },
            tip: { vi: "Nhiều cầu thủ chuyền hay hơn con số này: skill One-touch Pass, Through Passing, Weighted Pass, Low Lofted Pass còn quan trọng hơn.", en: "Many players pass better than this number suggests: skills like One-touch Pass, Through Passing, Weighted Pass and Low Lofted Pass matter more." } },
          { icon: "🌈", name: "Lofted Pass", alias: { vi: "Chuyền bổng", en: "Aerial passes" }, pos: "LB,RB,CMF,CB", w: "LB 7%",
            off: { vi: "Độ chính xác của đường chuyền bổng.", en: "Accuracy of lofted passes." },
            real: { vi: "Tạt bóng, chuyền dài đổi cánh, chuyền bổng xuyên tuyến, phát bóng dài từ hàng thủ. Quan trọng với Long Pass hoặc Long Ball Counter, và cho người đá phạt góc (cùng Set Piece Taking, Curl).", en: "Crosses, long switches, lofted through balls, long balls from the back. Key for Long Pass or Long Ball Counter, and for corner takers (with Set Piece Taking and Curl)." } }
        ] }
      ],
      src: ["mcAttr", "pmeStats"]
    },
    {
      num: "2.7–2.10", icon: "🥅", title: { vi: "Dứt điểm và bóng chết", en: "Finishing and set pieces" },
      blocks: [
        { t: "attrs", items: [
          { icon: "🎯", name: "Finishing", alias: { vi: "Dứt điểm", en: "Shot accuracy" }, pos: "CF,SS", w: "CF 14%",
            off: { vi: "Độ chính xác khi sút.", en: "Shooting accuracy." },
            real: { vi: "Độ chính xác của cú sút trong và quanh vòng cấm, đặt bóng vào góc, ít bỏ lỡ cơ hội dễ. Gắn chặt với Kicking Power.", en: "Accuracy of shots in and around the box, placing it in the corners, fewer sitters missed. Closely tied to Kicking Power." },
            myth: { vi: "Finishing không ảnh hưởng nhiều tới sút xa. Sút xa cần Kicking Power và skill Long Range Shooting, Long Range Drive.", en: "Finishing barely affects long shots. Those need Kicking Power plus Long Range Shooting / Long Range Drive." } },
          { icon: "🗣️", name: "Heading", alias: "Header", pos: "CF,CB", w: "CB 10%",
            off: { vi: "Độ chính xác của các cú đánh đầu.", en: "Header accuracy." },
            real: { vi: "Đánh đầu trúng đích và phá bóng bằng đầu khi phòng ngự. Kết hợp với Jump và chiều cao. Skill Heading tăng độ chính xác, giảm các cú đánh đầu vọt xà.", en: "Headers on target and defensive headed clearances. Works with Jump and height. The Heading skill adds accuracy and fewer headers over the bar." } },
          { icon: "🚩", name: "Set Piece Taking", alias: "Place Kicking", pos: "CMF,AMF,LMF,RMF",
            off: { vi: "Độ chính xác từ tình huống cố định, gồm đá phạt và penalty.", en: "Accuracy from set pieces, including free kicks and penalties." },
            real: { vi: "Chỉ số cao thì bóng bay sát đường ngắm hiển thị hơn, nên đá phạt và phạt góc chính xác hơn. Tách biệt với Overall: cầu thủ giỏi chưa chắc đá phạt giỏi.", en: "A high value puts the ball closer to the on-screen aim line, so free kicks and corners are more accurate. Independent of Overall: a great player isn’t always a good taker." },
            tip: { vi: "Kết hợp với Curl, Lofted Pass, skill Knuckle Shot, Penalty Specialist.", en: "Pairs with Curl, Lofted Pass, and the Knuckle Shot and Penalty Specialist skills." } },
          { icon: "🌙", name: "Curl", alias: "Controlled Spin · Swerve", pos: "AMF,LWF,RWF,LMF,RMF",
            off: { vi: "Lượng xoáy (độ cong) cầu thủ có thể tạo cho bóng.", en: "How much spin (curve) the player can put on the ball." },
            real: { vi: "Hữu ích cho cú sút cong trong vòng cấm, sút xa kiểu Long Range Drive, đá phạt, phạt góc và các đường chuyền cần độ cong.", en: "Useful for curled finishes, Long Range Drive shots, free kicks, corners and passes that need bend." },
            tip: { vi: "Chân thuận quyết định phạt góc cong vào (inswing) hay cong ra (outswing).", en: "The stronger foot decides whether a corner swings in or out." } }
        ] },
        { t: "go", go: "gameplan", icon: "🧩", text: { vi: "Chọn người đá phạt → tab Game Plan", en: "Choosing set-piece takers → Game Plan tab" } }
      ],
      src: ["mcAttr", "pmeStats"]
    }
  ]
};

GD_DATA.st3 = {
  icon: "🛡️", num: 3,
  short: { vi: "Phòng ngự", en: "Defending" },
  title: { vi: "Chỉ số phòng ngự (3 chỉ số)", en: "Defending attributes (3)" },
  lead: { vi: "Đọc tình huống, cướp bóng và độ quyết liệt.", en: "Reading the play, winning the ball and aggression." },
  secs: [
    {
      num: "3.1–3.3", icon: "🛡️", title: { vi: "Ba chỉ số phòng ngự", en: "The three defending stats" },
      blocks: [
        { t: "attrs", items: [
          { icon: "👁️", name: "Defensive Awareness", alias: "DA · Defensive Prowess", pos: "CB,DMF,LB,RB", w: "CB 12%",
            off: { vi: "Cầu thủ phản ứng với bóng nhanh thế nào khi đội phòng ngự.", en: "How quickly the player responds to the ball when defending." },
            real: { vi: "Chọn vị trí phòng ngự, cắt đường chuyền, phản ứng bóng bật ra. Nặng nhất với DMF và trung vệ (chỉ số nặng nhất trong Overall CB), nhẹ hơn với hậu vệ cánh.", en: "Defensive positioning, intercepting passes, reacting to loose balls. Most important for DMFs and CBs (the heaviest stat in the CB Overall), less for full-backs." } },
          { icon: "🦶", name: "Ball Winning", alias: { vi: "Đôi khi gọi là “Interceptions”", en: "Sometimes called “Interceptions”" }, pos: "DMF,CMF,CB",
            off: { vi: "Mức độ thành thạo khi cướp bóng từ đối thủ.", en: "How good the player is at taking the ball off opponents." },
            real: { vi: "Tắc bóng đứng và tắc trượt thành công mà không phạm lỗi. Mạnh hơn khi đi cùng Aggression cao.", en: "Clean standing and sliding tackles without fouling. Stronger with high Aggression." },
            tip: { vi: "Trên dữ liệu thẻ PES 2021 tên đúng là Ball Winning.", en: "On PES 2021 card data the correct name is Ball Winning." } },
          { icon: "😤", name: "Aggression", alias: { vi: "Mới từ PES 2020", en: "New since PES 2020" }, pos: "DMF,CB",
            off: { vi: "Mức độ quyết liệt khi cố cướp bóng trong các pha tranh chấp.", en: "How aggressively the player goes for the ball in challenges." },
            real: { vi: "Ép tốt hơn và cướp bóng nhiều hơn, đôi khi phải trả giá bằng quả đá phạt. Hao thể lực nhanh hơn. Hợp với DMF kiểu The Destroyer, trung vệ cần ép cao.", en: "Better pressing and more ball recoveries, sometimes at the cost of a free kick. Burns stamina faster. Suits Destroyer-type DMFs and CBs who step up." },
            myth: { vi: "Không giống “Aggression” của PES 6 (khi đó nói về việc dâng lên tấn công).", en: "Not the same as PES 6 “Aggression” (which was about pushing forward)." } }
        ] },
        { t: "warn", text: { vi: "Aggression cao trong vòng cấm dễ dẫn tới phạm lỗi và penalty.", en: "High Aggression inside your own box easily leads to fouls and penalties." } }
      ],
      src: ["mcAttr", "pmeStats", "retro"]
    }
  ]
};

GD_DATA.st4 = {
  icon: "🏃", num: 4,
  short: { vi: "Thể chất", en: "Physical" },
  title: { vi: "Chỉ số thể lực và thể chất (7 chỉ số)", en: "Athleticism attributes (7)" },
  lead: { vi: "Tốc độ, sức mạnh, thăng bằng và độ bền.", en: "Pace, power, balance and endurance." },
  secs: [
    {
      num: "4.1–4.2", icon: "⚡", title: { vi: "Tốc độ", en: "Pace" },
      blocks: [
        { t: "attrs", items: [
          { icon: "🏎️", name: "Speed", alias: { vi: "Tốc độ tối đa", en: "Top speed" }, pos: "LWF,RWF,LB,RB,LMF,RMF,CB", w: "RB 8%",
            off: { vi: "Tốc độ của cầu thủ khi không có bóng.", en: "Player speed without the ball." },
            real: { vi: "Tốc độ chạy tối đa: đuổi bóng, theo kèm, chạy chỗ sau lưng hàng thủ. Cần cho trung vệ phải đuổi tiền đạo.", en: "Top running speed: chasing balls, tracking runners, running in behind. Also for CBs who must chase strikers." } },
          { icon: "💥", name: "Acceleration", alias: "Explosive Power", pos: "SS,LMF,RMF,LWF,RWF,CB", w: "SS 9%",
            off: { vi: "Tốc độ cầu thủ đạt tới tốc độ tối đa.", en: "How fast the player reaches top speed." },
            real: { vi: "Bứt tốc quãng ngắn. Hay bị bỏ qua nhưng ảnh hưởng rất lớn: trung vệ phản ứng nhanh hơn, tiền vệ và tiền đạo dễ qua người, kể cả khi không có skill rê. Cầu thủ Acceleration cao thường chơi “mượt” hơn.", en: "Short bursts. Often overlooked but huge: CBs react faster, midfielders and forwards beat players more easily even without dribbling skills. High-Acceleration players feel “smoother”." } }
        ] },
        { t: "qa", myth: true, items: [
          { q: { vi: "Speed là chỉ số duy nhất của tốc độ.", en: "Speed is the only pace stat." }, a: { vi: "Acceleration thường quan trọng không kém, và Dribbling thấp cũng làm cầu thủ chậm hơn khi có bóng.", en: "Acceleration often matters just as much, and low Dribbling makes a player slower on the ball." } }
        ] }
      ],
      src: ["mcAttr", "pmeStats"]
    },
    {
      num: "4.3–4.6", icon: "💪", title: { vi: "Sức mạnh và thăng bằng", en: "Power and balance" },
      blocks: [
        { t: "attrs", items: [
          { icon: "🦵", name: "Kicking Power", alias: { vi: "Lực sút", en: "Shot power" }, pos: "CMF,AMF,SS,CF,GK",
            off: { vi: "Lực cầu thủ có thể tạo ra khi đá bóng.", en: "How much power the player can put into a kick." },
            real: { vi: "Lực sút, sút xa, độ mạnh và độ “chắc” của đường chuyền. Cộng đồng coi là “sống còn” từ tuyến giữa trở lên; ít quan trọng với trung vệ.", en: "Shot power, long shots, pace and crispness of passes. The community calls it vital from midfield up; less so for CBs." },
            tip: { vi: "Gợi ý (ý kiến cá nhân): 85+ cho tiền vệ, tiền đạo; thủ môn 75+ nếu bạn triển khai bóng từ thủ môn.", en: "Suggestion (personal opinion): 85+ for midfielders and forwards; GK 75+ if you build from the keeper." } },
          { icon: "🦘", name: "Jump", alias: { vi: "Bật nhảy", en: "Leap" }, pos: "CB,CF,GK", w: "CB 10%",
            off: { vi: "Độ cao cầu thủ có thể nhảy.", en: "How high the player can jump." },
            real: { vi: "Nhảy cao giúp đánh đầu chúc xuống thay vì vọt xà. Chiều cao thật cũng quan trọng; cầu thủ thấp có thể có Jump rất cao để bù.", en: "Higher jumps let you head down instead of over the bar. Real height matters too; short players can have a very high Jump to make up for it." } },
          { icon: "🧱", name: "Physical Contact", alias: "Physical Strength · Body Balance", pos: "CB,CF,DMF", w: "CB 10%",
            off: { vi: "Càng cao thì càng thắng nhiều pha tranh chấp và không mất thăng bằng khi va chạm.", en: "The higher it is, the more duels the player wins without losing balance." },
            real: { vi: "Ít bị đẩy khỏi bóng. Cần ở mọi vị trí, thiết yếu với trung vệ. Cân nặng cũng góp phần.", en: "Harder to push off the ball. Useful everywhere, essential for CBs. Weight helps too." },
            tip: { vi: "Thường tỉ lệ nghịch với Balance; ngoại lệ: Lewandowski, Totti, Beckham, Ronaldo.", en: "Usually the inverse of Balance; exceptions: Lewandowski, Totti, Beckham, Ronaldo." } },
          { icon: "🤸", name: "Balance", alias: "Body Control", pos: "AMF,SS,LWF,RWF",
            off: { vi: "Càng cao thì càng tránh được tắc bóng và giữ thăng bằng khi va chạm.", en: "The higher it is, the better the player rides tackles and keeps balance in contact." },
            real: { vi: "Cầu thủ nhạy hơn với thao tác của bạn, hồi phục nhanh khi bị đẩy. Balance thấp có thể khiến cầu thủ “cứng”, chậm phản hồi.", en: "The player responds better to your inputs and recovers quickly when pushed. Low Balance can feel stiff and sluggish." },
            myth: { vi: "Balance không đứng một mình: còn phụ thuộc chiều cao, cân nặng, Acceleration. Cầu thủ nhỏ, nhẹ, Acceleration cao vẫn mượt dù Balance thấp.", en: "Balance doesn’t work alone: height, weight and Acceleration matter. A small, light, quick player still feels smooth with low Balance." } }
        ] }
      ],
      src: ["mcAttr", "pmeStats", "efbGk"]
    },
    {
      num: "4.7", icon: "🔋", title: "Stamina",
      blocks: [
        { t: "attrs", items: [
          { icon: "🔋", name: "Stamina", alias: { vi: "Thể lực, sức bền", en: "Endurance" }, pos: "CMF,LB,RB,LMF,RMF", w: "CMF 9%",
            off: { vi: "Mức độ thể lực và sức bền.", en: "Fitness and endurance." },
            real: { vi: "Stamina cao thì lâu mệt; khi mệt mọi khả năng đều giảm. Phải xét cả “work rate”: một Box-to-Box Stamina cao vẫn có thể hết sức sớm hơn một trung vệ ít chạy.", en: "High Stamina tires later; when tired, everything drops. Consider work rate too: a high-Stamina Box-to-Box can still tire before a CB who barely runs." } }
        ] },
        { t: "cards", cols: 3, items: [
          { icon: "⏱️", title: { vi: "Dưới 60% thì ngồi dự bị", en: "Under 60%: bench them" }, text: { vi: "Cầu thủ có thanh thể lực dưới 60% sẽ cạn sức quanh phút 60.", en: "Players under 60% stamina run dry around minute 60." } },
          { icon: "🔥", title: { vi: "Ép sân tốn sức", en: "Pressing costs energy" }, bad: true, text: { vi: "Gegenpress, Frontline Pressure, ép kiểu Aggressive làm tụt thể lực rất nhanh.", en: "Gegenpress, Frontline Pressure and Aggressive pressing drain stamina fast." } },
          { icon: "🛡️", title: { vi: "Skill hỗ trợ", en: "Helpful skills" }, text: { vi: "Fighting Spirit và Captaincy giảm tác động của mệt mỏi.", en: "Fighting Spirit and Captaincy reduce the effect of fatigue." } }
        ] }
      ],
      src: ["mcAttr", "pmeStats", "pmTac"]
    }
  ]
};

GD_DATA.st5 = {
  icon: "🧤", num: 5,
  short: { vi: "Thủ môn", en: "Goalkeeping" },
  title: { vi: "Chỉ số thủ môn (5 chỉ số)", en: "Goalkeeping attributes (5)" },
  lead: { vi: "Năm chỉ số chỉ có ý nghĩa với thủ môn và chiếm gần như toàn bộ Overall của họ.", en: "Five stats that only matter for keepers and make up almost all of their Overall." },
  secs: [
    {
      num: "5.0", icon: "🧤", title: { vi: "Năm chỉ số thủ môn", en: "The five GK stats" },
      blocks: [
        { t: "attrs", items: [
          { icon: "👁️", name: "GK Awareness", pos: "GK", w: "21%",
            off: { vi: "Thủ môn phản ứng với bóng nhanh thế nào.", en: "How quickly the keeper reacts to the ball." },
            real: { vi: "Chọn vị trí, thu hẹp góc sút, tốc độ hồi vị trí. Thấp thì phản ứng chậm, thậm chí đi sai hướng, dễ thủng lưới cả sút xa lẫn sút gần. Với Offensive Goalkeeper, nó còn quyết định thời điểm lao ra.", en: "Positioning, narrowing the angle, recovery speed. Low values mean slow or even wrong-way reactions, conceding from near and far. For an Offensive Goalkeeper it also times when to rush out." } },
          { icon: "🤲", name: "GK Catching", pos: "GK", w: "13%",
            off: { vi: "Khả năng bắt bóng; cao thì bắt được cú sút mạnh hơn.", en: "Catching ability; higher values hold harder shots." },
            real: { vi: "Giữ chặt bóng thay vì làm bóng bật ra. Thấp thì dễ đánh rơi bóng, tạo cơ hội đá bồi.", en: "Holds the ball instead of spilling it. Low values give away rebounds." } },
          { icon: "👊", name: "GK Clearing", alias: "GK Parrying", pos: "GK", w: "13%",
            off: { vi: "Khả năng đẩy bóng ra khu vực an toàn.", en: "Ability to push the ball to safety." },
            real: { vi: "Theo thử nghiệm của người chơi: quyết định bóng bay xa bao nhiêu sau khi đấm hoặc đẩy. Thấp thì bóng bật lại gần khung thành. Không liên quan đến việc đá phá bóng.", en: "Per player tests: how far the ball goes after a punch or parry. Low values drop it near goal. Nothing to do with kicked clearances." } },
          { icon: "⚡", name: "GK Reflexes", pos: "GK", w: "14%",
            off: { vi: "Khả năng cản phá nhanh.", en: "Ability to make quick saves." },
            real: { vi: "Phản xạ với cú sút gần và đối mặt 1 chọi 1. Thấp thì bị trễ nhịp trước khi bay người. Ít ảnh hưởng đến sút xa.", en: "Reactions to close-range shots and one-on-ones. Low values add a delay before diving. Little effect on long shots." } },
          { icon: "🙆", name: "GK Reach", pos: "GK", w: "21%",
            off: { vi: "Độ phủ khung thành và vùng thủ môn có thể cản phá.", en: "How much of the goal the keeper can cover." },
            real: { vi: "Vươn người chạm bóng ở góc, ảnh hưởng cả sút xa lẫn sút gần.", en: "Reaching shots into the corners, near and far." } }
        ] },
        { t: "note", text: { vi: "Thử nghiệm là trên bản mobile hoặc eFootball, chỉ nên xem như tham khảo cho PES 2021. Phần trăm là trọng số Overall ước tính (xem 5.1).", en: "Tests were done on mobile or eFootball, so treat them as a guide for PES 2021. Percentages are estimated Overall weights (see 5.1)." } }
      ],
      src: ["mcAttr", "pmobGk", "efbGk"]
    },
    {
      num: "5.1", icon: "🏆", title: { vi: "Chỉ số nào quan trọng nhất", en: "Which stat matters most" },
      blocks: [
        { t: "p", text: { vi: "Ý kiến khác nhau, nhưng đa số đặt **Awareness, Reach, Reflexes** ở nhóm đầu, còn **Catching** thường thấp nhất.", en: "Opinions differ, but most put **Awareness, Reach and Reflexes** on top, with **Catching** usually last." } },
        { t: "cards", cols: 2, items: [
          { icon: "📱", title: { vi: "Thử nghiệm trên mobile", en: "Mobile tests" }, text: "1. GK Reach → 2. GK Awareness → 3. GK Reflexes → 4. GK Parrying (Clearing) → 5. GK Catching" },
          { icon: "🎮", title: { vi: "Một người chơi eFootball", en: "An eFootball player" }, text: { vi: "Hạng S: Awareness, Reflexes · Hạng A: Reach, Parrying · Catching là yếu tố kém ổn định nhất.", en: "S tier: Awareness, Reflexes · A tier: Reach, Parrying · Catching is the least reliable." } }
        ] },
        { t: "h", icon: "🧮", text: { vi: "Công thức Overall thủ môn (cộng đồng tái dựng)", en: "GK Overall formula (community estimate)" } },
        { t: "weights", items: [
          { pos: "GK", w: [["GK Reach", 21], ["GK Awareness", 21], ["GK Reflexes", 14], ["GK Catching", 13], ["GK Clearing", 13], ["Jump", 9], ["Physical Contact", 9]] }
        ] },
        { t: "warn", text: { vi: "Đây là hệ số hồi quy, không phải con số chính thức của Konami.", en: "These are regression coefficients, not official Konami numbers." } }
      ],
      src: ["pmobGk", "efbGk", "wepesOvr"]
    },
    {
      num: "5.2", icon: "📏", title: { vi: "Chiều cao, Jump và Playing Style", en: "Height, Jump and Playing Style" },
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "📏", title: { vi: "Chiều cao", en: "Height" }, text: { vi: "Ảnh hưởng mạnh tới cản phá, gần giống GK Reach. Thủ môn cao thường bù được Reach thấp.", en: "Strongly affects saves, much like GK Reach. A tall keeper often makes up for low Reach." } },
          { icon: "🦘", title: "Jump", text: { vi: "Chủ yếu giúp bắt bóng bổng và tạt, ít liên quan đến cú bay người cản phá.", en: "Mostly for high balls and crosses, not so much for diving saves." } },
          { icon: "🏃", title: "Offensive Goalkeeper", badge: { vi: "Hàng thủ cao", en: "High line" }, text: { vi: "Hay rời vòng cấm quét phía sau hàng thủ. Hợp với hàng thủ đẩy cao.", en: "Leaves the box to sweep behind the defence. Suits a high line." } },
          { icon: "🧍", title: "Defensive Goalkeeper", badge: { vi: "Đứng gôn", en: "Stays home" }, text: { vi: "Đứng sát vạch vôi.", en: "Stays close to the goal line." } }
        ] },
        { t: "tip", text: { vi: "Kicking Power quan trọng khi phát bóng; skill GK Low Punt, GK High Punt, GK Long Throw, GK Penalty Saver bổ sung cho chỉ số.", en: "Kicking Power matters for distribution; the GK Low Punt, GK High Punt, GK Long Throw and GK Penalty Saver skills add to it." } }
      ],
      src: ["pmobGk"]
    }
  ]
};
