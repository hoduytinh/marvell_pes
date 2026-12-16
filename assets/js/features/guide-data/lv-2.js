// Guide data: Attack / Defence Level tab (parts 6–9 and sources). Source: "Mức độ dâng cao đội hình PES 2021".
window.GD_DATA = window.GD_DATA || {};

GD_DATA.lv6 = {
  icon: "🤖", short: { vi: "Máy (AI)", en: "The AI" },
  title: { vi: "Máy (AI) cũng đổi mức", en: "The AI changes level too" },
  lead: { vi: "Máy tự đổi mức theo trận; nhận ra điều đó giúp bạn phản ứng đúng.", en: "The AI changes level by itself; spotting it helps you react." },
  secs: [
    { icon: "🏆", title: { vi: "AI trong các trận cup", en: "The AI in cup matches" }, blocks: [
      { t: "flow", items: [
        { icon: "🔴", title: { vi: "Đầu trận", en: "Kick-off" }, text: { vi: "Ở các trận cup (loại trực tiếp), AI bắt đầu bằng mức đỏ.", en: "In cup (knockout) matches the AI starts on red." } },
        { icon: "⏱️", title: { vi: "Phút 60", en: "Minute 60" }, text: { vi: "Chuyển sang tấn công tổng lực, đẩy hậu vệ lên vòng cấm của bạn, bất kể tỷ số.", en: "Switches to all-out attack and pushes defenders into your box, whatever the score." } },
        { icon: "📋", title: { vi: "Vòng bảng", en: "Group stage" }, text: { vi: "Các trận vòng bảng thì bình thường.", en: "Group matches behave normally." } }
      ] },
      { t: "list", items: [
        { icon: "💬", text: { vi: "Báo cáo của một người chơi PES 2021 trên PC; một bình luận giải thích đây là thiết kế chứ không phải lỗi.", en: "Reported by one PES 2021 PC player; a reply says it's by design, not a bug." } },
        { icon: "🧩", text: { vi: "Mod PES 2021 cho AI mức Park the Bus và All-out Attack thay đổi theo tỷ số và phút, cho thấy bản gốc chỉ có hành vi này ở cup, từ phút 60.", en: "A PES 2021 mod that makes the AI's Park the Bus and All-out Attack depend on score and minute suggests the original only does this in cups, from minute 60." } }
      ] }
    ], src: ["wepesAi", "pfAi"] },
    { icon: "🎯", title: { vi: "Cách phản ứng", en: "How to respond" }, blocks: [
      { t: "qa", items: [
        { icon: "🟥", q: { vi: "Thanh của đối thủ chuyển sang đỏ đậm (nếu game hiển thị)", en: "The opponent's bar turns deep red (if shown)" }, a: { vi: "Chuẩn bị phản công vào khoảng trống sau lưng hậu vệ.", en: "Get ready to counter into the space behind their defenders." } },
        { icon: "🟦", q: { vi: "Đối thủ xuống xanh đậm", en: "The opponent drops to deep blue" }, a: { vi: "Họ đứng sâu và đông người trong vòng cấm: kiên nhẫn, chuyền ra biên hoặc sút xa.", en: "They sit deep with numbers in the box: be patient, go wide or shoot from distance." } },
        { icon: "🔴", q: { vi: "Đối thủ đi đỏ ngay từ đầu trận", en: "The opponent goes red from the start" }, a: { vi: "Có thể chỉnh mức của bạn cho phù hợp (myClub Guide).", en: "You can adjust your own level to match (myClub Guide)." } }
      ] }
    ], src: ["mcLvl"] },
    { icon: "🔀", title: { vi: "Không phải Auto Change Preset Tactics", en: "Not the same as Auto Change Preset Tactics" }, blocks: [
      { t: "info", text: { vi: "`Auto Change Preset Tactics` trong Support Settings tự chuyển giữa các Preset theo tỷ số, không đổi mức 5 vạch.", en: "`Auto Change Preset Tactics` in Support Settings switches between Presets by score; it does not change the 5-bar level." } },
      { t: "go", go: "gameplan:4", icon: "🛠️", text: { vi: "Game Plan › Support Settings", en: "Game Plan › Support Settings" } }
    ], src: ["rigged"] }
  ]
};

GD_DATA.lv7 = {
  icon: "🧭", short: { vi: "Khi nào dùng", en: "When to use" },
  title: { vi: "Khi nào nên dùng mức nào", en: "Which level, when" },
  lead: { vi: "Gợi ý theo tình huống, nguyên tắc chung và cách kết hợp với Advanced Instructions.", en: "Suggestions by situation, general rules and pairing with Advanced Instructions." },
  secs: [
    { icon: "📋", title: { vi: "Theo tình huống", en: "By situation" }, blocks: [
      { t: "note", text: { vi: "Gom từ myClub Guide, Magic Game World và thảo luận người chơi. Không có quy tắc chính thức; thẻ ghi “suy luận” là không có nguồn riêng.", en: "Compiled from myClub Guide, Magic Game World and player threads. There is no official rule; cards marked “inferred” have no own source." } },
      { t: "lvuse", items: [
        { icon: "⚖️", q: { vi: "Bắt đầu trận, hai đội ngang nhau", en: "Kick-off, evenly matched" }, lv: [3, 3], pick: { vi: "Xám (cân bằng)", en: "Grey (Balanced)" }, a: { vi: "Mặc định và đủ cho đa số trận.", en: "The default, and enough for most matches." }, by: "Magic Game World" },
        { icon: "1️⃣", q: { vi: "Dẫn một bàn, còn nhiều thời gian", en: "One up, plenty of time left" }, lv: [2, 3], pick: { vi: "Xám hoặc xanh nhẹ", en: "Grey or light blue" }, a: { vi: "Hạ nhẹ để giữ hình dạng, đừng lùi sâu quá sớm.", en: "Drop slightly to keep shape; don't sit deep too early." }, by: { vi: "suy luận", en: "inferred" } },
        { icon: "🚌", q: { vi: "Dẫn bàn và bị ép nặng, hoặc giữ tỷ số phút cuối", en: "Leading under heavy pressure, or seeing out the last minutes" }, lv: [1, 2], pick: { vi: "Xanh (vạch 2) rồi xanh đậm", en: "Blue (bar 2), then deep blue" }, a: { vi: "Park the Bus: cả đội về nhà khi muốn giữ lợi thế hoặc khi áp lực quá lớn.", en: "Park the Bus: everyone back to protect the lead or when the pressure is too much." }, by: "myClub Guide" },
        { icon: "😵", q: { vi: "Vừa ghi bàn nhưng đội chuyền hỏng liên tục", en: "Just scored, but passes keep going astray" }, lv: [2, 2], pick: { vi: "Xanh một lúc", en: "Blue for a while" }, a: { vi: "Hạ xuống để đội ổn định lại.", en: "Drop down so the team settles." }, by: "myClub Guide" },
        { icon: "📉", q: { vi: "Bị dẫn một bàn, còn nhiều thời gian", en: "One down, plenty of time left" }, lv: [4, 4], pick: { vi: "Đỏ (vạch 4)", en: "Red (bar 4)" }, a: { vi: "Thêm người tấn công nhưng vẫn giữ hàng thủ.", en: "More men forward while keeping the back line." }, by: { vi: "suy luận", en: "inferred" } },
        { icon: "⏰", q: { vi: "Bị dẫn và còn rất ít thời gian", en: "Behind with very little time left" }, lv: [5, 5], pick: { vi: "Đỏ đậm", en: "Deep red" }, a: { vi: "Chỉ dùng khi sắp hết giờ: một người chơi chỉ bật khi thua một bàn và còn khoảng 10 phút; myClub Guide chỉ “full red” khi không còn nhiều thời gian để gỡ hòa.", en: "Only near the end: one player uses it only when one down with about 10 minutes left; myClub Guide goes “full red” only when time to equalise is short." }, by: "r/eFootball, myClub Guide" },
        { icon: "🛡️", q: { vi: "Đội hình quá nhiều người phòng ngự, ít người tấn công", en: "Formation too defensive, too few attackers" }, lv: [4, 4], pick: { vi: "Đỏ nhẹ", en: "Light red" }, a: { vi: "Kéo thêm người lên giữ bóng.", en: "Bring more players up to keep the ball." }, by: { vi: "suy luận", en: "inferred" } },
        { icon: "🕳️", q: { vi: "Đội hình ít hậu vệ, hay bị khoét giữa sân", en: "Few defenders, often cut open through the middle" }, lv: [2, 2], pick: { vi: "Xanh nhẹ", en: "Light blue" }, a: { vi: "Giữ tiền vệ ở gần hàng thủ.", en: "Keep midfielders close to the back line." }, by: { vi: "suy luận", en: "inferred" } },
        { icon: "🔴", q: { vi: "Đối thủ đi đỏ từ đầu", en: "Opponent goes red from the start" }, lv: [3, 4], pick: { vi: "Cân nhắc khớp mức của họ", en: "Consider matching them" }, a: { vi: "Theo kinh nghiệm của tác giả myClub Guide.", en: "From the myClub Guide author's experience." }, by: "myClub Guide" },
        { icon: "🚩", q: { vi: "Phạt góc tấn công cuối trận", en: "Attacking corner late on" }, lv: [4, 5], pick: { vi: "Nâng mức tấn công", en: "Raise the level" }, a: { vi: "Nhiều người vào vòng cấm hơn. Nhớ hạ về xám ngay sau đó.", en: "More players in the box. Remember to go back to grey right after." }, by: "Konami, pes-news" },
        { icon: "🔒", q: { vi: "Phạt góc phòng ngự khi giữ tỷ số", en: "Defending a corner to protect a lead" }, lv: [1, 2], pick: { vi: "Hạ mức phòng ngự", en: "Lower the level" }, a: { vi: "Nhiều người trong vòng cấm hơn.", en: "More players in the box." }, by: "pes-news" }
      ] }
    ], src: ["mgwLvl", "mcLvl", "efbLvl", "pnCorner", "pnDef"] },
    { icon: "📏", title: { vi: "Nguyên tắc chung", en: "General rules" }, blocks: [
      { t: "list", items: [
        { icon: "⚠️", text: { vi: "Tránh để hai mức cực đoan quá lâu. Dùng mức “ultra” cả tấn công lẫn phòng ngự suốt trận thường dẫn đến thua; chỉ đáng dùng khi thua một bàn còn 10 phút hoặc thắng sát nút. Đỏ cực đoan thì lộ hàng thủ; xanh cực đoan thì không ra khỏi phần sân nhà và bị sút xa liên tục.", en: "Don't stay at an extreme too long. Using “ultra” attack or defence all match usually loses; it's only worth it one down with 10 minutes left or in a tight win. Extreme red exposes the defence; extreme blue pins you in your half and invites long shots." } },
        { icon: "↩️", text: { vi: "Dùng xong cho tình huống đặc biệt (một quả phạt góc, một pha ghi bàn) thì trả về xám để khỏi quên.", en: "After a special moment (a corner, a goal) go back to grey so you don't forget." } },
        { icon: "⏸️", text: { vi: "Đổi mức khi bóng ngoài cuộc (ném biên, phát bóng, đá phạt) để đội kịp dịch chuyển trước khi bóng vào cuộc. Lời khuyên từ hướng dẫn PES 2008; Konami xác nhận các bản sau đổi được cả khi có bóng cố định.", en: "Change level when the ball is out of play (throw-in, goal kick, free kick) so the team can shift before play restarts. Advice from the PES 2008 guide; Konami confirms later games allow it during set pieces." } }
      ] }
    ], src: ["efbLvl", "piggy", "konSp19"] },
    { icon: "🧩", title: { vi: "Kết hợp với Advanced Instructions", en: "Pairing with Advanced Instructions" }, blocks: [
      { t: "options", items: [
        { icon: "🟦", name: { vi: "Mức xanh", en: "Blue levels" }, text: "`Swarm the Box`, `Deep Defensive Line`", fit: { vi: "Giữ tỷ số, đứng sâu, đông người trong vòng cấm.", en: "Protecting a lead, sitting deep with numbers in the box." } },
        { icon: "🟥", name: { vi: "Mức đỏ", en: "Red levels" }, text: "`Attacking Full-backs`, `Gegenpress`", fit: { vi: "Cần bàn, muốn ép sân.", en: "Chasing a goal, pinning them back." }, risk: { vi: "Tốn thể lực và dễ bị phản công.", en: "Costs stamina and invites counters." } }
      ] },
      { t: "warn", text: { vi: "Gợi ý suy luận, chưa có nguồn kiểm chứng riêng.", en: "An inferred suggestion with no own source yet." } },
      { t: "go", go: "tactics", icon: "📋", text: { vi: "Advanced Instructions: Chiến thuật, mục 3", en: "Advanced Instructions: Tactics, section 3" } }
    ] }
  ]
};

GD_DATA.lv8 = {
  icon: "🧪", short: { vi: "Tự thử", en: "Test it" },
  title: { vi: "Cách tự thử trong Training", en: "Testing it in Training" },
  lead: { vi: "Chưa có số liệu chính thức, nên hãy tự đo và ghi lại.", en: "There is no official data, so measure and write it down yourself." },
  secs: [
    { icon: "🔁", title: { vi: "Các bước", en: "Steps" }, blocks: [
      { t: "steps", items: [
        { vi: "Chọn sơ đồ và Preset bạn hay dùng, vào Training hoặc trận giao hữu với máy.", en: "Pick your usual formation and Preset, go to Training or a friendly against the AI." },
        { vi: "Chuyển lần lượt qua 5 mức; mỗi mức chụp hoặc quay lại vị trí cả đội khi có bóng và khi mất bóng.", en: "Step through the 5 levels; at each, screenshot or record the team shape in and out of possession." },
        { vi: "Ghi lại: độ cao hàng thủ, vị trí tiền vệ, trung vệ nào dâng lên ở mức đỏ đậm, số người trong vòng cấm khi phạt góc.", en: "Note: back-line height, midfield position, which centre-back goes up at deep red, players in the box at corners." },
        { vi: "Thử cả hai trạng thái có bóng và mất bóng, vì có thể mức này chỉ ảnh hưởng một trạng thái.", en: "Test both in and out of possession; the level may only affect one of them." },
        { vi: "Thử khi bật và tắt Advanced Instructions để biết chỉ đạo nào mạnh hơn.", en: "Test with Advanced Instructions on and off to see which wins." },
        { vi: "Chia sẻ kết quả cho cộng đồng: đây là chỗ tài liệu còn thiếu.", en: "Share the results: this is where documentation is missing." }
      ] }
    ] },
    { icon: "📝", title: { vi: "Bảng ghi kết quả", en: "Result sheet" }, blocks: [
      { t: "table", head: [{ vi: "Mức", en: "Level" }, { vi: "Độ cao hàng thủ", en: "Back-line height" }, { vi: "Tiền vệ", en: "Midfield" }, { vi: "Trung vệ dâng lên", en: "CB pushed up" }, { vi: "Trong vòng cấm (phạt góc)", en: "In the box (corners)" }], rows: [
        ["🟦 All-out Defence", "…", "…", "…", "…"],
        ["🔵 Defensive", "…", "…", "…", "…"],
        ["⚪ Balanced", { vi: "mốc so sánh", en: "reference" }, "…", "…", "…"],
        ["🔴 Attacking", "…", "…", "…", "…"],
        ["🟥 All-out Attack", "…", "…", "…", "…"]
      ] },
      { t: "tip", text: { vi: "Đo so với mức Balanced, ví dụ bằng vạch kẻ sân hoặc vòng tròn giữa sân, để các lần thử so sánh được với nhau.", en: "Measure against Balanced, e.g. using pitch lines or the centre circle, so runs are comparable." } }
    ] }
  ]
};

GD_DATA.lv9 = {
  icon: "🔍", short: { vi: "Chưa rõ", en: "Open questions" },
  title: { vi: "Những điểm chưa rõ", en: "Open questions" },
  lead: { vi: "Nguồn chưa thống nhất hoặc chưa xác nhận cho PES 2021.", en: "Sources disagree or aren't confirmed for PES 2021." },
  secs: [
    { icon: "🔍", title: { vi: "Cần kiểm chứng thêm", en: "Needs more testing" }, blocks: [
      { t: "list", items: [
        { icon: "🎨", text: { vi: "Tên chính xác và màu từng vạch trong PES 2021 (nguồn mô tả xám, xanh, đỏ; PES 2017 là xanh dương, xanh lá, cam).", en: "Exact names and colours of each bar in PES 2021 (sources say grey, blue, red; PES 2017 was blue, green, orange)." } },
        { icon: "👥", text: { vi: "Chỉ báo hiển thị mức của cả hai đội như hướng dẫn PES 2008 mô tả, hay chỉ của bạn.", en: "Whether the indicator shows both teams' levels, as the PES 2008 guide describes, or only yours." } },
        { icon: "📏", text: { vi: "Mức dịch chuyển cụ thể của đội hình (“khoảng 5 mét” là ước lượng cá nhân).", en: "How far the shape actually moves (“about 5 metres” is a personal estimate)." } },
        { icon: "🧱", text: { vi: "Trung vệ nào dâng lên ở mức đỏ đậm: người có Offensive Awareness cao nhất, hay trung vệ giữa.", en: "Which centre-back goes up at deep red: the one with the highest Offensive Awareness, or the central one." } },
        { icon: "🧤", text: { vi: "Thủ môn lên tham gia phạt góc: Konami ghi chỉ ở hiệp phụ; một số người chơi nói thủ môn lên ở phút cuối.", en: "Keeper joining corners: Konami says extra time only; some players say he goes up in the final minutes." } },
        { icon: "🔗", text: { vi: "Quan hệ chính xác giữa mức này, Defensive Line và Advanced Instructions.", en: "The exact relation between this level, Defensive Line and Advanced Instructions." } },
        { icon: "↔️", text: { vi: "Giữ D-pad trái hoặc phải để chỉnh độ cao hàng thủ có tồn tại ở PES 2021 hay không (mục 2.2).", en: "Whether holding D-pad left or right to move the back line exists in PES 2021 (section 2.2)." } },
        { icon: "🤖", text: { vi: "Hành vi đỏ của AI trong các trận cup là thiết kế hay lỗi (mục 6.1).", en: "Whether the AI going red in cup matches is design or a bug (section 6.1)." } }
      ] },
      { t: "tip", text: { vi: "Vào Training, thử từng điểm một và ghi lại kết quả (Phần 8).", en: "Go to Training, test each point and note the result (Part 8)." } }
    ] }
  ]
};

GD_DATA.lv10 = {
  icon: "📚", ref: true, short: { vi: "Nguồn", en: "Sources" },
  title: { vi: "Nguồn tham khảo", en: "Sources" },
  lead: { vi: "Xếp theo mức tin cậy.", en: "Grouped by reliability." },
  secs: [
    { icon: "🔗", title: { vi: "Theo độ tin cậy", en: "By reliability" }, blocks: [
      { t: "links", groups: [
        { icon: "📘", title: { vi: "Chính thức hoặc gần chính thức", en: "Official or near-official" }, level: "hi", text: { vi: "Sách Konami (Attack/Defence Level, hai mức cực, ảnh hưởng phạt góc) và danh sách phím PES 2021.", en: "Konami manuals (Attack/Defence Level, the two extremes, effect at corners) and PES 2021 key lists." }, k: ["konSp19", "konSp18", "konSet", "mgwCtl", "mgwLvl", "rs101"] },
        { icon: "🎓", title: { vi: "Hướng dẫn cộng đồng", en: "Community guides" }, level: "mid", text: { vi: "pes-news và Operation Sports viết cho PES 2017; Piggyback là tài liệu PES 2008, chỉ để tham khảo tên 5 mức.", en: "pes-news and Operation Sports are for PES 2017; Piggyback is a PES 2008 guide, used only for the 5 level names." }, k: ["mcLvl", "pnCorner", "pnDef", "opsRainbow", "piggy", "rigged"] },
        { icon: "💬", title: { vi: "Diễn đàn và mod (cần kiểm chứng)", en: "Forums and mods (verify)" }, level: "lo", k: ["wepesBars20", "wepesBars", "wepesLvl", "wepesCtl", "wepesAi", "efbLvl", "efbLvl2", "pfMent", "pfAi"] }
      ] }
    ] }
  ]
};
