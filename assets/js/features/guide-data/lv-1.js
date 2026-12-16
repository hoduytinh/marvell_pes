// Guide data: Attack / Defence Level tab (header, parts 1–5). Source: "Mức độ dâng cao đội hình PES 2021".
window.GD_DATA = window.GD_DATA || {};

GD_DATA.level = {
  icon: "🎚️", tab: { vi: "Mức dâng cao", en: "Attack Level" },
  title: { vi: "Mức dâng cao đội hình (Attack/Defence Level)", en: "Attack/Defence Level" },
  lead: { vi: "Chỉ báo 5 vạch trong trận: từng mức làm gì, khác gì các thanh trượt Game Plan, máy dùng ra sao và khi nào bạn nên đổi.", en: "The in-match 5-bar indicator: what each level does, how it differs from the Game Plan sliders, how the AI uses it and when you should change it." },
  intro: [
    { t: "cards", cols: 3, items: [
      { icon: "📘", title: { vi: "Mô tả chính thức", en: "Official description" }, badge: { vi: "tin cậy cao", en: "high" }, text: { vi: "Chỉ có trong sách Konami PES 2017, 2018, 2019. Danh sách phím PES 2021 trùng khớp, nên dùng chung.", en: "Only in the Konami PES 2017, 2018 and 2019 manuals. The PES 2021 key list matches, so they are shared." } },
      { icon: "👀", title: { vi: "Ý nghĩa từng mức", en: "What each level means" }, badge: { vi: "quan sát", en: "observed" }, text: { vi: "Konami chỉ mô tả hai đầu mút. Phần còn lại từ người chơi (Reddit, myClub Guide, pes-news); nhiều bài viết cho PES 2017 hoặc eFootball.", en: "Konami only describes the two extremes. The rest comes from players (Reddit, myClub Guide, pes-news); many posts are for PES 2017 or eFootball." } },
      { icon: "📏", title: { vi: "Con số chính xác", en: "Exact numbers" }, badge: { vi: "chưa có", en: "none" }, bad: true, text: { vi: "Không có số mét hay phần trăm chính thức cho từng mức ở PES 2021.", en: "No official metres or percentages per level for PES 2021." } }
    ] },
    { t: "go", go: "gameplan:6", icon: "🎮", text: { vi: "Toàn bộ phím chiến thuật trong trận: Game Plan › Điều khiển trong trận", en: "All in-match tactical buttons: Game Plan › In-match controls" } }
  ],
  subs: ["lv1", "lv2", "lv3", "lv4", "lv5", "lv6", "lv7", "lv8", "lv9", "lv10"]
};

GD_DATA.lv1 = {
  icon: "📶", short: { vi: "Chỉ báo 5 vạch", en: "The 5 bars" },
  title: { vi: "Chỉ báo 5 vạch là gì", en: "What the 5-bar indicator is" },
  lead: { vi: "Một núm chỉnh độ dâng cao của cả đội, đổi được ngay trong trận.", en: "One dial for how high the whole team plays, changed live in the match." },
  secs: [
    { icon: "🎚️", title: { vi: "Mức dâng cao của cả đội", en: "The whole team's mentality" }, blocks: [
      { t: "key", text: { vi: "Konami: mức càng cao thì cầu thủ càng có xu hướng đứng ở vị trí tấn công, và ngược lại. Cộng đồng gọi là **mentality** hoặc “tâm lý đội”.", en: "Konami: the higher the level, the more players tend to take attacking positions, and vice versa. The community calls it **mentality**." } },
      { t: "meter", on: 3, lo: { vi: "⬅️ Bấm đúp {{D-pad ↓}}", en: "⬅️ Double-tap {{D-pad ↓}}" }, hi: { vi: "Bấm đúp {{D-pad ↑}} ➡️", en: "Double-tap {{D-pad ↑}} ➡️" }, items: [
        { name: "All-out Defence", text: { vi: "Xanh đậm", en: "Deep blue" } },
        { name: "Defensive", text: { vi: "Xanh", en: "Blue" } },
        { name: "Balanced", text: { vi: "Xám, mặc định", en: "Grey, default" } },
        { name: "Attacking", text: { vi: "Đỏ", en: "Red" } },
        { name: "All-out Attack", text: { vi: "Đỏ đậm", en: "Deep red" } }
      ] },
      { t: "p", text: { vi: "Người chơi mô tả chỉ báo có 5 vị trí: bắt đầu ở vạch xám (trung tính), 2 vạch đỏ phía tấn công, 2 vạch xanh phía phòng ngự. Nó nằm cạnh 4 tam giác nhỏ của Advanced Instructions.", en: "Players describe 5 positions: it starts on the grey bar (neutral), with 2 red bars on the attacking side and 2 blue bars on the defensive side. It sits next to the 4 small Advanced Instructions triangles." } }
    ], src: ["konSp19", "wepesBars20"] },
    { icon: "🔀", title: { vi: "Ba thứ dễ nhầm với nhau", en: "Three things not to mix up" }, blocks: [
      { t: "table", head: [{ vi: "Chỉ báo", en: "Indicator" }, { vi: "Ý nghĩa", en: "Meaning" }, { vi: "Điều khiển", en: "Control" }], rows: [
        [{ vi: "5 vạch (xanh, xanh, xám, đỏ, đỏ)", en: "5 bars (blue, blue, grey, red, red)" }, { vi: "Mức dâng cao của cả đội (Attack/Defence Level)", en: "Whole-team mentality (Attack/Defence Level)" }, { vi: "Bấm đúp {{D-pad ↑}} hoặc {{D-pad ↓}}", en: "Double-tap {{D-pad ↑}} or {{D-pad ↓}}" }],
        [{ vi: "4 tam giác (2 đỏ, 2 xanh)", en: "4 triangles (2 red, 2 blue)" }, { vi: "Advanced Instructions đang bật hoặc tắt", en: "Advanced Instructions on or off" }, "{{L2 + D-pad|LT + D-pad}}"],
        [{ vi: "Không có chỉ báo riêng", en: "No own indicator" }, { vi: "Đổi Preset Tactics (bộ chiến thuật)", en: "Switch Preset Tactics" }, { vi: "Giữ {{D-pad ↑}} hoặc {{D-pad ↓}}", en: "Hold {{D-pad ↑}} or {{D-pad ↓}}" }]
      ] }
    ], src: ["wepesBars20", "rs101"] },
    { icon: "🏷️", title: { vi: "Tên và màu của 5 mức", en: "Names and colours of the 5 levels" }, blocks: [
      { t: "p", text: { vi: "Konami không niêm yết tên từng vạch trong sách PES 2019. Tên dưới đây lấy từ cộng đồng và tài liệu PES cũ (Piggyback PES 2008); các mod PES 2021 dùng cùng tên.", en: "Konami does not list a name per bar in the PES 2019 manual. The names below come from the community and older PES material (Piggyback PES 2008); PES 2021 mods use the same names." } },
      { t: "table", head: [{ vi: "Vạch", en: "Bar" }, { vi: "Màu", en: "Colour" }, { vi: "Tên thường gọi", en: "Common name" }, { vi: "Nghĩa", en: "Meaning" }], rows: [
        [{ vi: "1 (thấp nhất)", en: "1 (lowest)" }, { vi: "🟦 Xanh đậm", en: "🟦 Deep blue" }, "All-out Defence / Park the Bus", { vi: "Phòng ngự tuyệt đối", en: "Total defence" }],
        ["2", { vi: "🔵 Xanh", en: "🔵 Blue" }, "Defensive", { vi: "Thiên về phòng ngự", en: "Leaning defensive" }],
        ["3", { vi: "⚪ Xám", en: "⚪ Grey" }, "Balanced", { vi: "Cân bằng (mặc định)", en: "Balanced (default)" }],
        ["4", { vi: "🔴 Đỏ", en: "🔴 Red" }, "Attacking", { vi: "Thiên về tấn công", en: "Leaning attacking" }],
        [{ vi: "5 (cao nhất)", en: "5 (highest)" }, { vi: "🟥 Đỏ đậm", en: "🟥 Deep red" }, "All-out Attack", { vi: "Tấn công tổng lực", en: "All-out attack" }]
      ] },
      { t: "warn", title: { vi: "Màu đổi qua các đời", en: "Colours changed over the years" }, text: { vi: "Ở PES 2017, người chơi mô tả xanh dương, xanh lá (mặc định), cam, đôi khi xanh đậm hoặc đỏ. Mô tả xám, xanh, đỏ dành cho PES 2020 và 2021. Hãy nhìn thanh trong game để chắc chắn.", en: "In PES 2017 players describe blue, green (default), orange, sometimes dark blue or red. Grey, blue and red is for PES 2020 and 2021. Check the bar in your game." } }
    ], src: ["piggy", "pfMent", "wepesBars20", "wepesBars", "opsRainbow"] }
  ]
};

GD_DATA.lv2 = {
  icon: "✚", short: { vi: "Điều khiển", en: "Controls" },
  title: { vi: "Cách điều khiển", en: "Controls" },
  lead: { vi: "Mỗi lần bấm đúp D-pad dịch một mức.", en: "Each D-pad double-tap moves one level." },
  secs: [
    { icon: "✚", title: { vi: "Bảng phím", en: "Button map" }, blocks: [
      { t: "controls", rows: [
        [{ vi: "Tăng một mức (về phía đỏ)", en: "Up one level (towards red)" }, { vi: "Bấm đúp ↑", en: "Double-tap ↑" }, { vi: "Bấm đúp ↑", en: "Double-tap ↑" }, "⬆️"],
        [{ vi: "Giảm một mức (về phía xanh)", en: "Down one level (towards blue)" }, { vi: "Bấm đúp ↓", en: "Double-tap ↓" }, { vi: "Bấm đúp ↓", en: "Double-tap ↓" }, "⬇️"],
        [{ vi: "Camera Vertical hoặc Player", en: "Vertical or Player camera" }, { vi: "Bấm đúp ← / →", en: "Double-tap ← / →" }, { vi: "Bấm đúp ← / →", en: "Double-tap ← / →" }, "🎥"]
      ] },
      { t: "tip", text: { vi: "Đổi được cả khi đang chờ đá bóng cố định: Konami ghi rõ điều này.", en: "Works even while a set piece is waiting to be taken: Konami says so explicitly." } }
    ], src: ["konSp19", "rs101"] },
    { icon: "📝", title: { vi: "Ghi chú", en: "Notes" }, blocks: [
      { t: "list", items: [
        { icon: "2️⃣", text: { vi: "Mỗi lần bấm đúp đổi một mức, nên từ vạch xám lên mức cực cần bấm đúp **hai lần** (theo người chơi PES 2020). myClub Guide viết gọn: bấm đúp lên để all-out attack, bấm đúp xuống để all-out defence, mỗi phía 2 mức.", en: "Each double-tap is one level, so from grey to an extreme takes **two** double-taps (PES 2020 players). myClub Guide puts it simply: double-tap up for all-out attack, down for all-out defence, 2 levels per side." } },
        { icon: "✋", text: { vi: "Đừng nhầm với **giữ** D-pad để đổi Preset: chỉ có tác dụng nếu bạn đã bật `Switch Preset Tactics` trong Support Settings.", en: "Don't confuse it with **holding** the D-pad to switch Presets: that only works if `Switch Preset Tactics` is on in Support Settings." } }
      ] },
      { t: "go", go: "gameplan:4", icon: "🛠️", text: { vi: "Switch Preset Tactics: Game Plan › Support Settings", en: "Switch Preset Tactics: Game Plan › Support Settings" } },
      { t: "warn", title: { vi: "Giữ D-pad trái / phải", en: "Holding D-pad left / right" }, text: { vi: "Một số người chơi nói giữ {{D-pad ←}} hoặc {{D-pad →}} để chỉnh độ cao hàng thủ. Bài viết từ thời PES 2018; PES Mastery cũng nhắc việc kéo hàng thủ bằng D-pad. Cần kiểm chứng riêng cho PES 2021.", en: "Some players say holding {{D-pad ←}} or {{D-pad →}} moves the back line. The post dates from PES 2018; PES Mastery also mentions moving the line with the D-pad. Needs checking for PES 2021." } }
    ], src: ["mcLvl", "wepesBars20", "wepesLvl"] }
  ]
};

GD_DATA.lv3 = {
  icon: "🔬", short: { vi: "Từng mức", en: "Each level" },
  title: { vi: "Từng mức làm gì", en: "What each level does" },
  lead: { vi: "Konami chỉ nêu hai đầu mút; phần giữa là quan sát của người chơi.", en: "Konami only names the two extremes; the middle is player observation." },
  secs: [
    { icon: "📘", title: { vi: "Konami nói gì", en: "What Konami says" }, blocks: [
      { t: "cards", cols: 2, items: [
        { icon: "🟥", title: { vi: "Mức cao nhất", en: "Highest level" }, badge: "Konami", text: { vi: "Trung vệ có thể dâng lên đe dọa khung thành đối phương. Khi đá phạt góc trong **hiệp phụ**, thủ môn cũng có thể lên tham gia tấn công.", en: "Centre-backs may push up to threaten the opponent's goal. At corners in **extra time**, the goalkeeper may join the attack too." } },
        { icon: "🟦", title: { vi: "Mức thấp nhất", en: "Lowest level" }, badge: "Konami", text: { vi: "Cả đội thi đấu phòng ngự.", en: "The whole team defends." } }
      ] }
    ], src: ["konSp19"] },
    { icon: "👀", title: { vi: "Quan sát của người chơi", en: "What players observe" }, blocks: [
      { t: "p", text: { vi: "Tổng hợp từ người chơi, nên coi là mô tả định tính. Hình: sơ đồ 4-3-3 minh họa, vạch đứt là hàng thủ ở mức cân bằng, vạch vàng là hàng thủ ở mức đó.", en: "Compiled from players; treat it as qualitative. Figure: an illustrative 4-3-3, the dashed line is the back line at Balanced, the yellow line is the back line at that level." } },
      { t: "levels", items: [
        { lv: 1, name: "All-out Defence", alias: "Park the Bus", text: { vi: "Toàn bộ cầu thủ ngoài sân kéo về phần sân nhà, không còn các pha chạy lên. Tiền đạo cũng lùi về phòng ngự.", en: "Every outfield player drops into his own half; no more forward runs. Forwards drop back to defend too." }, note: { vi: "Khi phòng ngự phạt góc: hầu hết dồn vào vòng cấm, chỉ tiền đạo đứng ngoài, không ai chờ ở vạch giữa sân để phản công (pes-news).", en: "Defending a corner: almost everyone in the box, only forwards outside, nobody waiting at halfway for the counter (pes-news)." } },
        { lv: 2, name: "Defensive", text: { vi: "Một hoặc hai cầu thủ tấn công giúp phòng ngự nhiều hơn; tiền vệ cánh về cùng hậu vệ cánh. Đội bớt dâng cao, bớt hỗ trợ ép.", en: "One or two attackers help defend more; wide midfielders track back with the full-backs. The team sits a bit lower and presses less." } },
        { lv: 3, name: "Balanced", alias: { vi: "mặc định", en: "default" }, text: { vi: "Magic Game World khuyên giữ ở đây phần lớn thời gian. Streamer và người chơi giỏi thường để mức này.", en: "Magic Game World recommends staying here most of the time. Streamers and strong players usually leave it here." } },
        { lv: 4, name: "Attacking", text: { vi: "Tiền vệ tấn công tích cực hơn; đội đứng cao hơn, nhiều người ở khu vực cuối sân hơn, tạo quân số vượt trội khi tấn công. Hàng thủ có khoảng trống phía sau.", en: "Midfielders attack more; the team stands higher with more men in the final third, creating overloads. Space opens behind the back line." } },
        { lv: 5, name: "All-out Attack", text: { vi: "Cầu thủ chủ động hơn và đứng sát đối phương hơn. Thêm một cầu thủ bị đẩy lên, thường là hậu vệ có Offensive Awareness cao nhất, hoặc một trung vệ lên đá như tiền vệ công; các hậu vệ còn lại mất đội hình phòng ngự.", en: "Players are more proactive and stand closer to opponents. One more player is pushed up, usually the defender with the highest Offensive Awareness, or a centre-back plays like an attacking midfielder; the remaining defenders lose their shape." }, note: { vi: "Ở phạt góc, các trung vệ cũng lên và hàng thủ “mở toang”.", en: "At corners the centre-backs go up too and the defence is “wide open”." } }
      ] },
      { t: "warn", text: { vi: "Đây là quan sát của người chơi trên Reddit, không phải thông số Konami công bố. Một số nguồn viết cho eFootball hoặc PES 2020, nhưng cơ chế cùng nền tảng.", en: "These are Reddit player observations, not Konami specs. Some sources are for eFootball or PES 2020, but the mechanism is the same base." } }
    ], src: ["wepesCtl", "efbLvl", "efbLvl2", "wepesBars", "mgwLvl", "pnDef"] }
  ]
};

GD_DATA.lv4 = {
  icon: "⚙️", short: { vi: "Tác động", en: "Effects" },
  title: { vi: "Mức này thay đổi những gì", en: "What the level changes" },
  lead: { vi: "Năm khía cạnh bị ảnh hưởng, và những thứ không bị ảnh hưởng.", en: "Five things it affects, and what it leaves alone." },
  secs: [
    { icon: "🧭", title: { vi: "Năm tác động", en: "Five effects" }, blocks: [
      { t: "cards", cols: 3, items: [
        { icon: "📏", title: { vi: "Vị trí đứng của cả đội", en: "Team position" }, badge: { vi: "≈ 5 m / mức", en: "≈ 5 m / level" }, bad: true, text: { vi: "Mức cao thì cả đội đứng cao hơn, mức thấp thì lùi sâu hơn. Một người chơi đo trong Training: đội dịch lên hoặc xuống “khoảng 5 mét” mỗi mức; đây là ước lượng cá nhân.", en: "Higher level, higher team; lower level, deeper team. One player measured in Training: the team moves “about 5 metres” per level; a personal estimate." } },
        { icon: "🏃", title: { vi: "Thời điểm chạy lên", en: "When runs start" }, text: { vi: "Cầu thủ chạy lên sớm hơn khi mức cao, nhưng tùy vị trí và Playing Style. Các Playing Style như Hole Player ghi đè hành vi này.", en: "Players start runs earlier at higher levels, depending on position and Playing Style. Styles such as Hole Player override it." } },
        { icon: "🔄", title: { vi: "Cách phản ứng với bóng", en: "Reaction to the ball" }, text: { vi: "Mức xanh: người gần bóng hỗ trợ giữ bóng hoặc phòng thủ nhiều hơn. Mức đỏ: cầu thủ chuẩn bị cho pha chuyển sang tấn công. Ví dụ sơ đồ 3-5: để xanh thì các tiền vệ cùng lao đến nhận bóng ở chân, đường chuyền rủi ro; để đỏ thì đội có hình dạng tốt để bứt tốc.", en: "Blue: players near the ball help keep it or defend more. Red: players prepare for the transition. Example with a back three and five in midfield: on blue the midfielders all come short, making passes risky; on red the team has a good shape to break." } },
        { icon: "🚩", title: { vi: "Số người khi phạt góc", en: "Numbers at corners" }, badge: "Konami", text: { vi: "Konami ghi rõ mức này ảnh hưởng số cầu thủ đứng sẵn trước khung thành khi phạt góc (xem bảng mục 4.2).", en: "Konami states the level changes how many players wait in front of goal at corners (see the table in 4.2)." } },
        { icon: "🧱", title: { vi: "Vị trí đặc biệt", en: "Special roles" }, badge: "Konami", text: { vi: "Mức cao nhất đẩy trung vệ lên; mức cao nhất khi đá phạt góc trong hiệp phụ có thể đưa thủ môn lên.", en: "The highest level pushes centre-backs up; at the highest level on an extra-time corner the keeper may come up." } }
      ] }
    ], src: ["efbLvl", "konSet", "konSp19"] },
    { icon: "🚩", title: { vi: "Khi có phạt góc", en: "At corners" }, blocks: [
      { t: "table", head: [{ vi: "Mức", en: "Level" }, { vi: "Phạt góc tấn công", en: "Attacking corner" }, { vi: "Phạt góc phòng ngự", en: "Defending corner" }], rows: [
        [{ vi: "🟦 Thấp nhất", en: "🟦 Lowest" }, { vi: "Ít người vào vòng cấm.", en: "Few players in the box." }, { vi: "Gần như cả đội trong vòng cấm, chỉ tiền đạo đứng ngoài, không ai chờ phản công.", en: "Nearly everyone in the box, only forwards outside, nobody waiting to counter." }],
        [{ vi: "⚪ Giữa", en: "⚪ Middle" }, { vi: "CF, LWF, RWF luôn trong vòng cấm; trung vệ ở lại vạch giữa sân.", en: "CF, LWF, RWF always in the box; centre-backs stay at halfway." }, { vi: "Vừa phòng thủ vừa sẵn sàng phản công.", en: "Defend and stay ready to counter." }],
        [{ vi: "🟥 Cao nhất", en: "🟥 Highest" }, { vi: "Nhiều người vào vòng cấm nhất, trung vệ cũng lên.", en: "Most players in the box, centre-backs too." }, { vi: "Ít người trong vòng cấm nhất; một trung vệ đứng ở vạch giữa sân chờ phản công.", en: "Fewest players in the box; one centre-back waits at halfway for the counter." }]
      ] },
      { t: "note", text: { vi: "Chi tiết theo pes-news (PES 2017), coi là tham khảo.", en: "Details from pes-news (PES 2017); treat as a reference." } },
      { t: "go", go: "setpiece:0", icon: "🚩", text: { vi: "Bóng cố định › Thiết lập, mục 1.3", en: "Set pieces › Setup, section 1.3" } }
    ], src: ["konSet", "pnCorner", "pnDef"] },
    { icon: "🚫", title: { vi: "Điều mức này không làm", en: "What it does not do" }, blocks: [
      { t: "list", items: [
        { icon: "📐", text: { vi: "Không đổi sơ đồ bạn đã lập.", en: "It doesn't change your formation." } },
        { icon: "🎛️", text: { vi: "Không đổi các thanh trượt Team Instructions.", en: "It doesn't change the Team Instructions sliders." } },
        { icon: "🔺", text: { vi: "Không bật hoặc tắt Advanced Instructions.", en: "It doesn't turn Advanced Instructions on or off." } }
      ] },
      { t: "info", text: { vi: "Nhưng nó có thể “chồng” lên cách cầu thủ đứng. Tài liệu PES 2008 cảnh báo đổi mức trong trận thường ghi đè thiết lập cá nhân ở màn hình sơ đồ; đó là cách làm của đời cũ, không nên coi là cơ chế chính xác của PES 2021.", en: "It can still “stack” on how players position themselves. The PES 2008 guide warns that changing level in-match often overrides individual settings on the formation screen; that was an older game, so don't treat it as the exact PES 2021 mechanism." } }
    ], src: ["piggy"] }
  ]
};

GD_DATA.lv5 = {
  icon: "⚖️", short: { vi: "So với Game Plan", en: "vs Game Plan" },
  title: { vi: "Khác gì với các thanh trượt Game Plan", en: "How it differs from the Game Plan sliders" },
  lead: { vi: "Game Plan đặt nền trước trận; mức 5 vạch dịch nền đó lên hoặc xuống trong trận.", en: "Game Plan sets the baseline before kick-off; the 5-bar level shifts it up or down during the match." },
  secs: [
    { icon: "🧰", title: { vi: "Năm công cụ", en: "Five tools" }, blocks: [
      { t: "table", head: [{ vi: "Công cụ", en: "Tool" }, { vi: "Khi nào đặt", en: "When it's set" }, { vi: "Tác dụng", en: "Effect" }], rows: [
        [{ vi: "Defensive Line (Game Plan, 1–10)", en: "Defensive Line (Game Plan, 1–10)" }, { vi: "Trước trận", en: "Before the match" }, { vi: "Độ cao hàng thủ khi mất bóng. Mức nền của bạn.", en: "How high the line is out of possession. Your baseline." }],
        [{ vi: "Compactness, Support Range (Game Plan)", en: "Compactness, Support Range (Game Plan)" }, { vi: "Trước trận", en: "Before the match" }, { vi: "Độ dồn chặt và khoảng cách giữa các cầu thủ.", en: "How tight the shape is and how far apart players are." }],
        [{ vi: "Attack/Defence Level (5 vạch)", en: "Attack/Defence Level (5 bars)" }, { vi: "Ngay trong trận", en: "Live in the match" }, { vi: "Dịch tạm thời độ dâng cao của cả đội, đổi được từng phút.", en: "Temporarily shifts how high the whole team plays, minute by minute." }],
        [{ vi: "Preset Tactics (giữ D-pad)", en: "Preset Tactics (hold D-pad)" }, { vi: "Trong trận, nhưng phải thiết lập trước", en: "In the match, but prepared beforehand" }, { vi: "Chuyển cả bộ chiến thuật (sơ đồ, Team Instructions).", en: "Swaps the whole tactic (formation, Team Instructions)." }],
        [{ vi: "Advanced Instructions ({{L2|LT}} + D-pad)", en: "Advanced Instructions ({{L2|LT}} + D-pad)" }, { vi: "Trong trận, chọn trước", en: "In the match, chosen beforehand" }, { vi: "Bật hoặc tắt các chỉ đạo như Gegenpress, Swarm the Box.", en: "Turns instructions such as Gegenpress or Swarm the Box on or off." }]
      ] }
    ], src: ["rigged", "konSp19"] },
    { icon: "🧠", title: { vi: "Nền và núm xoay nhanh", en: "Baseline and quick dial" }, blocks: [
      { t: "flow", items: [
        { icon: "📋", title: { vi: "Game Plan", en: "Game Plan" }, text: { vi: "Các thanh trượt đặt trạng thái nền trước trận.", en: "The sliders set the baseline before the match." } },
        { icon: "🎚️", title: { vi: "5 vạch", en: "5 bars" }, text: { vi: "Dịch trạng thái nền lên hoặc xuống ngay trong trận.", en: "Shift the baseline up or down during the match." } },
        { icon: "🏟️", title: { vi: "Trên sân", en: "On the pitch" }, text: { vi: "Kết quả là tổng của cả hai.", en: "What you see is both combined." } }
      ] },
      { t: "warn", title: { vi: "Khuếch đại rủi ro", en: "Risk multiplies" }, text: { vi: "Nếu đã đặt Defensive Line cao và Frontline Pressure, dâng thêm lên mức đỏ sẽ khuếch đại độ mạo hiểm.", en: "If you already set a high Defensive Line and Frontline Pressure, going red on top multiplies the risk." } },
      { t: "note", text: { vi: "Đây là cách hiểu hợp lý nhất, suy luận từ các nguồn, chưa có tài liệu xác nhận.", en: "This is the most reasonable reading, inferred from the sources, not confirmed by any document." } },
      { t: "go", go: "gameplan:1", icon: "🎛️", text: { vi: "Các thanh trượt: Game Plan › Preset Tactics", en: "The sliders: Game Plan › Preset Tactics" } }
    ] },
    { icon: "🕰️", title: { vi: "Một chút lịch sử", en: "A bit of history" }, blocks: [
      { t: "p", text: { vi: "Ở PES 2015 và 2016, người chơi chỉnh `Numbers in Attack` và `Numbers in Defence` (Few, Medium, Many). Từ PES 2017, các mục này không còn trong menu nhưng giá trị mặc định của từng đội vẫn nằm trong dữ liệu đội và quyết định mức lúc bắt đầu trận.", en: "In PES 2015 and 2016 you set `Numbers in Attack` and `Numbers in Defence` (Few, Medium, Many). From PES 2017 they left the menu, but each team's default is still in the team data and decides the starting level." } },
      { t: "info", title: { vi: "Mẹo PES 2017, chưa kiểm chứng cho PES 2021", en: "PES 2017 trick, unverified for PES 2021" }, text: { vi: "Các lựa chọn trong `Simple Settings` (Support Settings) ứng với một mức tấn công và phòng ngự nhất định; sao chép chiến thuật giữa hai đội bằng `Data Management` sẽ chép luôn mức mặc định đó.", en: "The `Simple Settings` choices (Support Settings) map to a given attack / defence level; copying tactics between teams with `Data Management` copies that default too." } }
    ], src: ["opsRainbow"] }
  ]
};
