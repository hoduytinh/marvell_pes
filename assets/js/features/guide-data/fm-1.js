// Guide data (rendered by features/guide.js): Player form tab (1/2): tab header, summary, concepts, the five arrows, stat multipliers, how arrows are decided.
window.GD_DATA = window.GD_DATA || {};
(function(){
var MUL = [
  { n: 1, label: { vi: "Nhóm 1 · Nhận thức, lực sút, thủ môn", en: "Group 1 · Awareness, Kicking Power, GK" }, text: { vi: "biên độ lớn nhất", en: "widest swing" },
    mul: [1.12, 1.06, 1, 0.92, 0.84], stats: ["Offensive Awareness", "Defensive Awareness", "Kicking Power", "GK Awareness", "GK Catching", "GK Clearing", "GK Reflexes", "GK Reach"] },
  { n: 2, label: { vi: "Nhóm 2 · Kỹ thuật, tốc độ", en: "Group 2 · Technique, pace" }, text: { vi: "biên độ trung bình", en: "medium swing" },
    mul: [1.09, 1.05, 1, 0.94, 0.88], stats: ["Acceleration", "Dribbling", "Ball Control", "Finishing", "Low Pass", "Lofted Pass", "Heading", "Ball Winning", "Set Piece Taking", "Curl", "Speed", "Jump"] },
  { n: 3, label: { vi: "Nhóm 3 · Thể chất", en: "Group 3 · Physical" }, text: { vi: "tăng ít nhất, giảm như nhóm 2", en: "smallest gain, same loss as group 2" },
    mul: [1.06, 1.03, 1, 0.94, 0.88], stats: ["Physical Contact", "Balance", "Stamina"] }
];
var ARW = [{ lv: 5 }, { lv: 4 }, { lv: 3 }, { lv: 2 }, { lv: 1 }];

GD_DATA.form = {
  icon: "🔥",
  tab: { vi: "Phong độ", en: "Form" },
  kicker: { vi: "Phong độ cầu thủ", en: "Player form" },
  title: { vi: "Phong độ cầu thủ trong PES 2021", en: "Player form in PES 2021" },
  lead: { vi: "Mũi tên phong độ làm chỉ số thay đổi bao nhiêu, do đâu mà có, và nên chọn đội hình thế nào.", en: "How much the form arrows change stats, where they come from, and how to pick your team." },
  intro: [
    { t: "cards", cols: 3, items: [
      { icon: "🔬", title: { vi: "Dữ liệu từ engine", en: "Engine data" }, badge: { vi: "Cụ thể nhất", en: "Most concrete" },
        text: { vi: "Nghiên cứu dịch ngược bản PC PES 2021 của **Aoba** trên Rigged Wiki. Đây là nguồn cụ thể nhất cho hệ số mũi tên, nhưng là công trình của một người, Konami chưa xác nhận và tác giả vẫn đang hoàn thiện.", en: "Reverse-engineering of PES 2021 PC by **Aoba** on the Rigged Wiki. The most concrete source for arrow multipliers, but it is one person's work, not confirmed by Konami and still in progress." } },
      { icon: "📘", title: { vi: "Tài liệu chính thức cũ", en: "Older official manuals" },
        text: { vi: "Sách hướng dẫn PES 6, PES 2017 và PES 2019 (qua Neoseeker và trang Konami).", en: "The PES 6, PES 2017 and PES 2019 manuals (via Neoseeker and Konami)." } },
      { icon: "👥", title: { vi: "Cộng đồng", en: "Community" }, bad: true, badge: { vi: "Tham khảo", en: "Reference" },
        text: { vi: "Thử nghiệm và ý kiến người chơi, nhiều bài cho PES Mobile hoặc PES 2018–2019. Phần xác suất mũi tên có nguồn mâu thuẫn nhau, nên trang này trình bày cả hai phía.", en: "Player tests and opinions, many for PES Mobile or PES 2018–2019. Sources disagree on arrow probabilities, so both sides are shown here." } }
    ] },
    { t: "go", go: "stats:6", icon: "📊", text: { vi: "Bổ sung cho mục Mũi tên phong độ ở tab Chỉ số", en: "Expands the Condition arrows part of the Stats tab" } }
  ],
  subs: ["fm0", "fm1", "fm2", "fm3", "fm4", "fm5", "fm6", "fm7", "fm8", "fm9", "fm10"]
};

GD_DATA.fm0 = {
  icon: "⭐", kick: { vi: "Bắt đầu", en: "Start" }, short: { vi: "Tóm tắt", en: "Summary" },
  title: { vi: "10 điều cần nhớ", en: "10 things to remember" },
  lead: { vi: "Đọc phần này nếu chỉ có một phút.", en: "Read this if you only have a minute." },
  secs: [
    { icon: "⭐", title: { vi: "Tóm tắt", en: "Summary" }, blocks: [
      { t: "cards", cols: 2, items: [
        { icon: "🧩", badge: "#1", title: { vi: "Hai thứ khác nhau", en: "Two different things" }, text: { vi: "**Form** (1–8, cố định, là độ ổn định) khác với **mũi tên phong độ** (5 mức, đổi mỗi trận, trực tiếp làm đổi chỉ số).", en: "**Form** (1–8, fixed, a consistency rating) is not the **form arrow** (5 levels, changes every match, directly changes stats)." } },
        { icon: "⚖️", badge: "#2", title: { vi: "Form = độ ổn định", en: "Form = consistency" }, text: { vi: "Form không cho biết cầu thủ đang hay hay dở. Theo các nguồn cho console, Form cao thường ra mũi tên **Normal**, Form thấp dao động mạnh giữa tốt và xấu.", en: "Form doesn't say whether a player is playing well. Per console sources, high Form mostly gives **Normal** arrows; low Form swings between good and bad." } },
        { icon: "🏹", badge: "#3", title: { vi: "5 mức mũi tên", en: "5 arrow levels" }, text: { vi: "Top, Good, Normal, Poor, Terrible. **Normal không đổi chỉ số.**", en: "Top, Good, Normal, Poor, Terrible. **Normal changes nothing.**" } },
        { icon: "📐", badge: "#4", title: { vi: "Từ +12% đến −16%", en: "From +12% to −16%" }, text: { vi: "Theo nghiên cứu engine PES 2021: Top cộng tối đa khoảng **12%**, Terrible trừ tối đa khoảng **16%**. Mức cụ thể tùy nhóm chỉ số.", en: "Per the PES 2021 engine research: Top adds up to about **12%**, Terrible takes up to about **16%**. The exact amount depends on the stat group." } },
        { icon: "📉", badge: "#5", title: { vi: "Không đối xứng", en: "Not symmetric" }, text: { vi: "Chiều xấu mạnh hơn chiều tốt: Terrible −16% so với Top +12%.", en: "The bad side is stronger: Terrible −16% versus Top +12%." } },
        { icon: "🧱", badge: "#6", title: { vi: "Chặn 40–99", en: "Capped 40–99" }, text: { vi: "Trong trận chỉ số bị chặn trong khoảng 40–99. Cầu thủ gần 99 gần như không được lợi từ Top, nhưng mũi tên xấu vẫn trừ đủ.", en: "In match, stats are capped to 40–99. Players near 99 gain little from Top, but a bad arrow still takes the full amount." } },
        { icon: "🧤", badge: "#7", title: { vi: "Ai mất nhiều nhất", en: "Who loses most" }, text: { vi: "Nhóm Awareness (OA, DA), Kicking Power và các chỉ số thủ môn bị trừ nhiều nhất khi mũi tên xấu.", en: "Awareness (OA, DA), Kicking Power and the GK stats lose the most on a bad arrow." } },
        { icon: "📡", badge: "#8", title: { vi: "Hạng A–E đã ngừng", en: "A–E grades are gone" }, text: { vi: "myClub từng giới hạn mũi tên bằng hạng A–E cập nhật hàng tuần. Máy chủ đã đóng nên giờ mũi tên tính từ Form.", en: "myClub used weekly A–E grades to limit arrows. The servers are closed, so arrows now come from Form." } },
        { icon: "🔗", badge: "#9", title: { vi: "Hiệu ứng chồng chất", en: "Effects stack" }, text: { vi: "Mũi tên xấu + thể lực thấp + đá trái vị trí: các hệ số **nhân với nhau**.", en: "Bad arrow + low stamina + out of position: the multipliers **multiply**." } },
        { icon: "📋", badge: "#10", title: { vi: "Quy tắc chọn đội", en: "Picking rule" }, text: { vi: "Ưu tiên **mũi tên**, rồi **thể lực**, rồi mới đến **chỉ số tổng**.", en: "**Arrow** first, then **stamina**, then **overall**." } }
      ] },
      { t: "go", go: "form:3", icon: "📐", text: { vi: "Xem bảng hệ số của từng mũi tên", en: "See the multiplier table per arrow" } },
      { t: "go", go: "form:7", icon: "📋", text: { vi: "Cách chọn đội hình theo phong độ", en: "How to pick the team by form" } }
    ], src: ["aoba", "neoCond", "mcForm"] }
  ]
};

GD_DATA.fm1 = {
  icon: "🧩", num: 1, short: { vi: "Khái niệm", en: "Concepts" },
  title: { vi: "Phân biệt các khái niệm", en: "Telling the concepts apart" },
  lead: { vi: "Form, mũi tên, hạng A–E, thể lực: bốn thứ hay bị nhầm.", en: "Form, arrows, A–E grades, stamina: four things that get mixed up." },
  secs: [
    { num: "1", icon: "🧩", title: { vi: "Sáu khái niệm hay bị nhầm", en: "Six concepts that get confused" }, blocks: [
      { t: "cards", cols: 3, items: [
        { icon: "📈", title: "Form (Condition / Conditioning)", badge: { vi: "Số 1–8 trên thẻ", en: "1–8 on the card" },
          text: { vi: "Độ ổn định phong độ. Dùng để tính xác suất ra mũi tên nào.", en: "Form consistency. Used to work out the odds of each arrow." }, foot: { vi: "🔄 Gần như cố định", en: "🔄 Almost fixed" } },
        { icon: "🏹", title: { vi: "Mũi tên phong độ", en: "Form arrow" }, badge: { vi: "5 mũi tên trong Game Plan", en: "5 arrows in Game Plan" },
          text: { vi: "Trạng thái phong độ cho trận này. Làm tăng hoặc giảm chỉ số.", en: "This match's form. Raises or lowers stats." }, foot: { vi: "🔄 Tính lại mỗi trận", en: "🔄 Rerolled every match" } },
        { icon: "🅰️", title: "Condition Rating (A–E)", badge: { vi: "Chữ cái ở myClub", en: "Letter in myClub" },
          text: { vi: "Hạng phong độ hàng tuần theo thành tích ngoài đời (Live Update). Chỉ giới hạn các mũi tên có thể ra.", en: "Weekly grade from real-life performance (Live Update). Only limits which arrows can appear." }, foot: { vi: "🔄 Hàng tuần (thứ Năm), đã ngừng khi máy chủ đóng", en: "🔄 Weekly (Thursday), stopped when servers closed" } },
        { icon: "🔋", title: { vi: "Thể lực (Stamina)", en: "Stamina" }, badge: { vi: "Thanh % (Game Plan, trong trận)", en: "% bar (Game Plan, in match)" },
          text: { vi: "Mức mệt của cầu thủ.", en: "How tired the player is." }, foot: { vi: "🔄 Giảm sau mỗi trận, hồi khi nghỉ", en: "🔄 Drops after matches, recovers with rest" } },
        { icon: "🤝", title: "Team Spirit", badge: { vi: "Chỉ số đội (ML, myClub)", en: "Team stat (ML, myClub)" },
          text: { vi: "Sự gắn kết của đội hình.", en: "Squad cohesion." }, foot: { vi: "🔄 Theo cách chọn đội hình", en: "🔄 With team selection" } },
        { icon: "📌", title: { vi: "Mức quen vị trí (A/B/C)", en: "Position proficiency (A/B/C)" }, badge: { vi: "Trên thẻ cầu thủ", en: "On the card" },
          text: { vi: "Mức phù hợp với vị trí đang đá.", en: "How well the player fits the position played." }, foot: { vi: "🔄 Khi đổi vị trí", en: "🔄 When the position changes" } }
      ] },
      { t: "note", text: { vi: "Theo myClub Guide, Form độc lập với hạng Live Condition. Neoseeker cho biết “Form” được gọi là “Condition” từ PES 2018, nên cùng một chữ có thể chỉ cả chỉ số 1–8 lẫn mũi tên. Trang này dùng **Form** cho chỉ số 1–8 và **mũi tên** cho trạng thái mỗi trận.", en: "Per myClub Guide, Form is independent of the Live Condition grade. Neoseeker notes that “Form” has been called “Condition” since PES 2018, so one word can mean both the 1–8 stat and the arrow. This page uses **Form** for the 1–8 stat and **arrow** for the per-match state." } },
      { t: "go", go: "stats:5", icon: "📊", text: { vi: "Thang Form 1–8 ở tab Chỉ số", en: "The Form 1–8 scale in the Stats tab" } }
    ], src: ["mcForm", "neoCond"] }
  ]
};

GD_DATA.fm2 = {
  icon: "🏹", num: 2, short: { vi: "Năm mũi tên", en: "Five arrows" },
  title: { vi: "Năm mức mũi tên phong độ", en: "The five form arrow levels" },
  lead: { vi: "Tên, màu theo từng chế độ và các biểu tượng nhấp nháy.", en: "Names, colours per mode and the flashing icons." },
  secs: [
    { num: "2.1", icon: "🎨", title: { vi: "Tên và màu sắc", en: "Names and colours" }, blocks: [
      { t: "p", text: { vi: "Xem mũi tên ở màn hình `Game Plan`, chế độ hiển thị `Form / Stamina`. Mức % là biên độ theo nhóm chỉ số (mục 3.2).", en: "See the arrows in `Game Plan`, view mode `Form / Stamina`. The % is the range across stat groups (section 3.2)." } },
      { t: "arrowSets", items: [
        { lv: 5, name: "Top", text: { vi: "Cực tốt", en: "Excellent" }, pct: "+6% → +12%", mc: { vi: "Xanh dương, thẳng lên", en: "Blue, straight up" }, eng: { vi: "Đỏ", en: "Red" } },
        { lv: 4, name: "Good", text: { vi: "Tốt", en: "Good" }, pct: "+3% → +6%", mc: { vi: "Xanh lá, chếch lên", en: "Green, up-diagonal" }, eng: { vi: "Cam", en: "Orange" } },
        { lv: 3, name: "Normal", text: { vi: "Bình thường", en: "Normal" }, pct: { vi: "±0%, không đổi chỉ số", en: "±0%, no change" }, mc: { vi: "Vàng, nằm ngang", en: "Yellow, horizontal" }, eng: { vi: "Xanh lá", en: "Green" } },
        { lv: 2, name: "Poor", text: { vi: "Kém", en: "Poor" }, pct: "−6% → −8%", mc: { vi: "Cam, chếch xuống", en: "Orange, down-diagonal" }, eng: { vi: "Xanh dương", en: "Blue" } },
        { lv: 1, name: "Terrible", text: { vi: "Rất kém", en: "Terrible" }, pct: "−12% → −16%", mc: { vi: "Đỏ, thẳng xuống", en: "Red, straight down" }, eng: { vi: "Tím", en: "Purple" } }
      ] },
      { t: "warn", text: { vi: "Màu khác nhau giữa các chế độ: **hãy nhìn tên mức (hướng mũi tên)** thay vì chỉ nhớ màu. Cột engine là tên màu trong bảng của Aoba (Top = Red, Great = Orange, Normal = Green, Poor = Blue, Terrible = Purple); PES Mastery cũng khuyên “chọn mũi tên đỏ, tránh mũi tên tím” cho kiểu hiển thị offline.", en: "Colours differ between modes: **go by the level (arrow direction)**, not only the colour. The engine column uses the colour names in Aoba's table (Top = Red, Great = Orange, Normal = Green, Poor = Blue, Terrible = Purple); PES Mastery also says “pick red arrows, avoid purple” for the offline display." } },
      { t: "note", text: { vi: "Mũi tên trên trang này vẽ theo kiểu myClub (xanh dương → đỏ).", en: "Arrows on this page are drawn in the myClub style (blue → red)." } }
    ], src: ["manual19", "aoba", "pmobGuide", "mcForm", "pmTop"] },
    { num: "2.2", icon: "✨", title: { vi: "Biểu tượng đặc biệt (Master League, Become a Legend)", en: "Special icons (Master League, Become a Legend)" }, blocks: [
      { t: "cards", cols: 2, items: [
        { icon: "💙", title: { vi: "Mũi tên xanh nhấp nháy hướng lên", en: "Flashing blue up arrow" }, badge: { vi: "Đột phá", en: "Breakthrough" },
          text: { vi: "Cầu thủ đang có “đột phá” (breakthrough): cho đá nhiều hơn, anh ta có thể bứt lên đội hình chính.", en: "The player has a breakthrough: give him more game time and he may push into the first team." },
          tip: { vi: "Thời gian thi đấu và điểm trận từ 6,5 trở lên làm tăng khả năng này.", en: "Game time and match ratings of 6.5 or more make it more likely." } },
        { icon: "💫", title: { vi: "Mũi tên màu khác nhấp nháy", en: "Other flashing colours" }, badge: { vi: "Tạm thời", en: "Temporary" },
          text: { vi: "Phong độ đang bị thay đổi tạm thời do hiệu ứng Team Role hoặc trận derby.", en: "Form is temporarily changed by a Team Role effect or a derby." } }
      ] },
      { t: "go", go: "form:5", icon: "🏟️", text: { vi: "Team Role và phong độ", en: "Team Roles and form" } }
    ], src: ["manual19", "opsMl", "wepesFlash"] }
  ]
};

GD_DATA.fm3 = {
  icon: "📐", num: 3, short: { vi: "Hệ số chỉ số", en: "Multipliers" },
  title: { vi: "Mũi tên làm chỉ số đổi bao nhiêu", en: "How much arrows change stats" },
  lead: { vi: "Công thức, bảng hệ số từ engine PES 2021, so sánh số liệu cũ và ví dụ Lewandowski.", en: "The formula, the PES 2021 engine multipliers, older numbers and a Lewandowski example." },
  secs: [
    { num: "3.1", icon: "🧮", title: { vi: "Công thức chỉ số trong trận", en: "In-match stat formula" }, blocks: [
      { t: "formula", result: { vi: "Chỉ số hiện tại", en: "Current stat" }, base: { vi: "Chỉ số gốc", en: "Base stat" }, layers: [
        { k: "A₁", icon: "❔", name: { vi: "Lớp 1", en: "Layer 1" }, text: { vi: "Chưa rõ, chưa thấy khác 1,0", en: "Unknown, never seen other than 1.0" }, dim: true },
        { k: "A₂", icon: "🏹", name: { vi: "Mũi tên phong độ", en: "Form arrow" }, text: { vi: "Trang này", en: "This page" }, hl: true },
        { k: "A₃", icon: "📌", name: { vi: "Mức quen vị trí", en: "Position proficiency" }, text: { vi: "Mục 6.2", en: "Section 6.2" } },
        { k: "A₄", icon: "⚡", name: "Super-sub", text: { vi: "Vào sân từ hiệp 2, mục 6.3", en: "Comes on from the 2nd half, section 6.3" } },
        { k: "A₅", icon: "🔋", name: { vi: "Hao hụt thể lực", en: "Stamina drain" }, text: { vi: "Liên tục trong trận, mục 6.1", en: "Continuous in match, section 6.1" } }
      ], note: { vi: "Game tính lại mỗi khung hình; hệ số 1,0 = không đổi. Kết quả **làm tròn xuống** rồi **chặn trong khoảng 40–99**. Mũi tên được chốt ở đầu trận.", en: "Recomputed every frame; 1.0 = no change. The result is **rounded down** and **capped to 40–99**. The arrow is set at kickoff." } }
    ], src: ["aoba"] },
    { num: "3.2", icon: "📊", title: { vi: "Bảng hệ số theo mũi tên (PES 2021)", en: "Multipliers per arrow (PES 2021)" }, blocks: [
      { t: "p", text: { vi: "Engine chia chỉ số thành 3 nhóm. Số liệu được xác nhận bằng điểm dừng bộ nhớ khi chơi thật với cầu thủ tạo sẵn có toàn bộ chỉ số 88.", en: "The engine splits stats into 3 groups. Confirmed with memory breakpoints in real play, using a created player with every stat at 88." } },
      { t: "amatrix", base: 88, cols: ARW, groups: MUL },
      { t: "info", text: { vi: "Mũi tên xấu trừ **như nhau** cho nhóm 2 và 3; mũi tên tốt phân biệt cả 3 nhóm. **Nhận thức và lực sút** được lợi nhiều nhất khi tốt và mất nhiều nhất khi xấu.", en: "Bad arrows hit groups 2 and 3 **equally**; good arrows differ for all 3 groups. **Awareness and Kicking Power** gain the most when good and lose the most when bad." } },
      { t: "note", text: { vi: "Bảng chỉ có 23 chỉ số. Tight Possession và Aggression không có trong danh sách nên có vẻ không bị mũi tên tác động (suy luận từ bảng, chưa kiểm chứng).", en: "The table lists only 23 stats. Tight Possession and Aggression aren't listed, so they seem unaffected by arrows (an inference from the table, not verified)." } }
    ], src: ["aoba"] },
    { num: "3.3", icon: "📜", title: { vi: "So sánh với số liệu cũ (PES 6)", en: "Compared with older numbers (PES 6)" }, blocks: [
      { t: "table", head: [{ vi: "Nhóm chỉ số", en: "Stat group" }, "Top", "Good", "Poor", "Terrible"], rows: [
        [{ vi: "Attack, Defence, Acceleration, Stamina, Jump", en: "Attack, Defence, Acceleration, Stamina, Jump" }, "+12%", { vi: "+6 đến +6,4%", en: "+6 to +6.4%" }, { vi: "−6 đến −9% (Att/Def −8%)", en: "−6 to −9% (Att/Def −8%)" }, { vi: "−12 đến −18% (Att/Def −16%)", en: "−12 to −18% (Att/Def −16%)" }],
        ["Top Speed, Dribble, Passing, Shooting, Header", "+9%", { vi: "+4,8%", en: "+4.8%" }, { vi: "−4,8 đến −6%", en: "−4.8 to −6%" }, { vi: "−9 đến −12%", en: "−9 to −12%" }],
        ["Balance", "+6%", "+3%", "−6%", "−12%"]
      ] },
      { t: "p", text: { vi: "Khá gần với PES 2021. Khác biệt chính: PES 6 cho Acceleration, Jump, Stamina +12%, còn engine PES 2021 cho Acceleration và Jump +9%, Stamina +6%.", en: "Fairly close to PES 2021. Main difference: PES 6 gives Acceleration, Jump and Stamina +12%; the PES 2021 engine gives Acceleration and Jump +9%, Stamina +6%." } },
      { t: "list", items: [
        { icon: "🩹", text: { vi: "Sách PES 6 còn ghi cầu thủ **bị thương** khoảng −16%, **đang hồi phục** khoảng −6,4%. PES 2021 chưa có số riêng.", en: "The PES 6 manual also lists **injured** at about −16% and **recovering** at about −6.4%. No PES 2021 figure yet." } },
        { icon: "💬", text: { vi: "Ước lượng cộng đồng (r/eFootball): xanh lá, cam khoảng 5%; xanh dương, đỏ khoảng 10%.", en: "Community estimate (r/eFootball): green/orange about 5%, blue/red about 10%." } },
        { icon: "💬", text: { vi: "PES Mastery: Top +6–12%, Good +3–6%.", en: "PES Mastery: Top +6–12%, Good +3–6%." } }
      ] }
    ], src: ["neoCond", "efbForm", "pmMyclub"] },
    { num: "3.4", icon: "🧪", title: { vi: "Ví dụ: R. Lewandowski qua 5 mũi tên", en: "Example: R. Lewandowski across the 5 arrows" }, blocks: [
      { t: "p", text: { vi: "Dùng chỉ số gốc của Lewandowski và hệ số mục 3.2, làm tròn xuống, chặn ở 99. Đây là phép tính minh họa, không phải số đo trong game. Số nhỏ màu xanh cạnh tên là nhóm chỉ số.", en: "Lewandowski's base stats with the section 3.2 multipliers, rounded down, capped at 99. An illustration, not an in-game measurement. The small badge by the name is the stat group." } },
      { t: "amatrix", cols: ARW, groups: MUL, rows: [
        ["Offensive Awareness", 1, 95], ["Kicking Power", 1, 89], ["Finishing", 2, 93], ["Ball Control", 2, 91],
        ["Speed", 2, 83], ["Acceleration", 2, 79], ["Physical Contact", 3, 85], ["Stamina", 3, 79]
      ] },
      { t: "list", items: [
        { icon: "📉", text: { vi: "Normal → Terrible: Finishing **−12**, Kicking Power **−15**, Offensive Awareness **−16**.", en: "Normal → Terrible: Finishing **−12**, Kicking Power **−15**, Offensive Awareness **−16**." } },
        { icon: "📈", text: { vi: "Normal → Top: Finishing chỉ **+6**, Offensive Awareness chỉ **+4** (vì chặn ở 99).", en: "Normal → Top: Finishing only **+6**, Offensive Awareness only **+4** (capped at 99)." } },
        { icon: "🎯", text: { vi: "Lợi lớn nhất từ Top thuộc về cầu thủ có chỉ số **75–94**.", en: "The biggest Top gain goes to players rated **75–94**." } }
      ] },
      { t: "warn", text: { vi: "Một số tính toán cộng đồng cho rằng chỉ số có thể vượt 99 (105, thậm chí 109,76). Nghiên cứu engine PES 2021 cho thấy có giới hạn 99.", en: "Some community maths claims stats can pass 99 (105, even 109.76). The PES 2021 engine research shows a 99 cap." } },
      { t: "go", go: "stats:9", icon: "🃏", text: { vi: "Thẻ chỉ số của Lewandowski ở tab Chỉ số", en: "Lewandowski's stat card in the Stats tab" } }
    ], src: ["aoba", "wepesTop", "pesdbLewa"] },
    { num: "3.5", icon: "🎮", title: { vi: "Cảm giác trong game", en: "How it feels in game" }, blocks: [
      { t: "cards", cols: 2, items: [
        { icon: "🚀", title: { vi: "Mũi tên Top", en: "Top arrow" }, text: { vi: "Phản ứng nhanh hơn, thắng nhiều tranh chấp hơn, sút và chuyền chính xác hơn, chạy nhanh hơn.", en: "Faster reactions, more duels won, more accurate shots and passes, quicker runs." } },
        { icon: "🥴", title: { vi: "Mũi tên xấu", en: "Bad arrow" }, bad: true, text: { vi: "Chuyền hỏng cả đường đơn giản, chơi kém toàn diện.", en: "Misplaces even simple passes and plays worse all round." } }
      ] },
      { t: "tip", text: { vi: "**Hậu vệ và thủ môn** chịu ảnh hưởng đặc biệt: DA và chỉ số GK nằm ở nhóm biên độ lớn nhất.", en: "**Defenders and goalkeepers** are hit hardest: DA and the GK stats are in the widest-swing group." } }
    ], src: ["wepesLive", "pmobGuide", "aoba"] }
  ]
};

GD_DATA.fm4 = {
  icon: "🎲", num: 4, short: { vi: "Cách ra mũi tên", en: "How arrows roll" },
  title: { vi: "Mũi tên được quyết định thế nào", en: "How arrows are decided" },
  lead: { vi: "Offline dựa vào Form, myClub từng dựa vào hạng A–E, và lúc nào mũi tên đổi.", en: "Offline uses Form, myClub used A–E grades, and when arrows change." } ,
  secs: [
    { num: "4.1", icon: "⚖️", title: { vi: "Offline: dựa vào chỉ số Form", en: "Offline: driven by Form" }, blocks: [
      { t: "p", text: { vi: "Ở Master League, Exhibition, Cup, Local Match… không có Live Update, mũi tên được tính theo xác suất từ Form.", en: "In Master League, Exhibition, Cup, Local Match… there is no Live Update; arrows are rolled from Form." } },
      { t: "list", items: [
        { icon: "⚖️", text: { vi: "Form là **độ ổn định**: Form cao thì mũi tên thường ở giữa (Normal), Form thấp thì dao động mạnh. Messi, Ronaldo có Form **7**; cầu thủ “bóng trắng” bình thường có Form **3**.", en: "Form is **consistency**: high Form keeps arrows in the middle (Normal), low Form swings. Messi and Ronaldo have Form **7**; a regular “white ball” player has Form **3**." } },
        { icon: "🎯", text: { vi: "Neoseeker: Form 8 cho **70% Normal**; Form 1 cho **34% Poor**; Form càng cao càng ít Top. Số liệu PES 2018–2019; Evo-Web cho rằng 2020 và 2021 “gần như giống nhau”.", en: "Neoseeker: Form 8 gives **70% Normal**; Form 1 gives **34% Poor**; the higher the Form, the fewer Top arrows. PES 2018–2019 data; Evo-Web says 2020 and 2021 are “almost the same”." } }
      ] },
      { t: "h", text: { vi: "Thử nghiệm của Hanabi: 100 trận, PES 2019, Live Update tắt", en: "Hanabi's test: 100 matches, PES 2019, Live Update off" } },
      { t: "order", items: ["7", "6", "8", "5", "4 = 1", "3", "2"], top: { vi: "Nhiều mũi tên xanh dương, xanh lá nhất (Form)", en: "Most blue/green arrows (Form)" }, bot: { vi: "Ít nhất", en: "Fewest" } },
      { t: "p", text: { vi: "Người đăng diễn giải Form là “Consistency”. Một số người chưa kiểm chứng lại (Form 5 có kết quả bất thường).", en: "The poster reads Form as “Consistency”. Some haven't verified it (Form 5 looks odd)." } },
      { t: "warn", text: { vi: "Dữ liệu ngược chiều từ PES Mobile (3.903 điểm dữ liệu, 2021): Form cao thì tăng tỷ lệ xanh dương, xanh lá; mức vàng giữ 46–51%. Đây là bản mobile, có thể khác console.", en: "Contrary PES Mobile data (3,903 data points, 2021): higher Form raises blue/green rates; yellow stays at 46–51%. That is mobile and may differ from console." } },
      { t: "key", text: { vi: "Điều mọi nguồn đồng ý: **Form thấp thì bất định, Form cao thì đáng tin.** Thực dụng: Form 6–8 là an toàn; dùng Form thấp nếu chấp nhận may rủi.", en: "What every source agrees on: **low Form is unpredictable, high Form is reliable.** In practice Form 6–8 is safe; use low Form only if you accept the gamble." } }
    ], src: ["neoCond", "mcForm", "evoForm", "wepesHanabi", "pmobCond"] },
    { num: "4.2", icon: "🅰️", title: { vi: "myClub online: hạng A–E (đã ngừng)", en: "myClub online: A–E grades (discontinued)" }, blocks: [
      { t: "p", text: { vi: "Khi máy chủ còn chạy, hạng A–E (cập nhật thứ Năm theo thành tích ngoài đời) quyết định phạm vi mũi tên. Ô sáng là mũi tên có thể ra, ô viền là mức dễ ra nhất.", en: "While the servers ran, the A–E grade (updated Thursdays from real-life performance) set the arrow range. Lit boxes are possible arrows; the outlined box is the most likely." } },
      { t: "grades", items: [
        { g: "A", on: [5, 4, 3], best: 5, text: { vi: "Chỉ Normal trở lên; khả năng ra Top cao nhất.", en: "Normal or better; highest chance of Top." } },
        { g: "B", on: [5, 4, 3], text: { vi: "Chỉ Normal trở lên.", en: "Normal or better." } },
        { g: "C", on: [5, 4, 3, 2, 1], text: { vi: "Mọi mũi tên đều có thể (mặc định của đa số cầu thủ).", en: "Any arrow (the default for most players)." } },
        { g: "D", on: [3, 2, 1], text: { vi: "Chỉ Normal trở xuống.", en: "Normal or worse." } },
        { g: "E", on: [3, 2, 1], best: 1, text: { vi: "Như D nhưng khả năng ra Terrible cao nhất.", en: "Like D, with the highest chance of Terrible." } }
      ] },
      { t: "list", items: [
        { icon: "🎲", text: { vi: "Mũi tên vẫn ngẫu nhiên mỗi trận trong phạm vi đó, nên dự bị tốt vẫn quan trọng.", en: "Arrows are still rolled every match within that range, so a good bench still matters." } },
        { icon: "🎩", text: { vi: "Ngoài đời lập hat-trick → hạng A; nhận thẻ đỏ → hạng D.", en: "Real-life hat-trick → grade A; red card → grade D." } },
        { icon: "🩼", text: { vi: "Chấn thương ngoài đời thường vẫn giữ C, đôi khi tuần sau mới xuống D.", en: "A real-life injury usually keeps C, sometimes D the following week." } },
        { icon: "👑", text: { vi: "Legend được cố định ở hạng B sau bản DP4 (2/2020).", en: "Legends were fixed at grade B after DP4 (Feb 2020)." } },
        { icon: "🤷", text: { vi: "Konami chưa công bố công thức kết hợp Form với hạng; cộng đồng cho rằng hạng quan trọng hơn.", en: "Konami never published how Form and grade combine; the community thinks the grade matters more." } }
      ] },
      { t: "info", text: { vi: "**Hiện nay:** máy chủ PES 2021 đã đóng nên không còn Live Update; mũi tên tính từ Form như offline.", en: "**Now:** the PES 2021 servers are closed, so there is no Live Update; arrows come from Form, as offline." } }
    ], src: ["mcForm", "neoCond", "efbForm", "wepesMcForm", "pmobCond", "neoMyclub"] },
    { num: "4.3", icon: "⏱️", title: { vi: "Khi nào mũi tên thay đổi", en: "When arrows change" }, blocks: [
      { t: "list", items: [
        { icon: "⏱️", text: { vi: "**Trước mỗi trận:** tính lại. Ở myClub, bấm biểu tượng nhỏ hai lần để hiện mũi tên.", en: "**Before every match:** rerolled. In myClub, tap the small icon twice to show the arrows." } },
        { icon: "🔄", text: { vi: "**Trong trận:** sách PES 2017 ghi mũi tên tăng hoặc giảm 1 mức theo màn trình diễn (ghi bàn, kiến tạo thì tăng; phản lưới, sai lầm thì giảm). Neoseeker cho PES 2018: chỉ khi bật “Player Emotions”.", en: "**In match:** the PES 2017 manual says arrows move up or down 1 level with performance (goal or assist up; own goal or error down). Neoseeker for PES 2018: only with “Player Emotions” on." } },
        { icon: "🏆", text: { vi: "**Master League:** chuỗi thắng được cho là tăng cơ hội mũi tên tốt (giả thuyết cộng đồng).", en: "**Master League:** win streaks are thought to help (a community hypothesis)." } }
      ] },
      { t: "warn", text: { vi: "Chưa có xác nhận cho PES 2021: nghiên cứu engine chỉ cho biết hệ số gán từ mũi tên đầu trận. Hãy tự kiểm tra.", en: "Not confirmed for PES 2021: the engine research only says the multiplier comes from the kickoff arrow. Test it yourself." } }
    ], src: ["pmobGuide", "manual17", "neoCond", "aoba"] }
  ]
};
})();
