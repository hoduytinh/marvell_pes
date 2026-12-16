// Guide data (rendered by features/guide.js): Part 5 Pro players, Sources.
window.GD_DATA = window.GD_DATA || {};

GD_DATA.pro = {
  icon: "🏆",
  tab: { vi: "Game thủ pro", en: "Pro players" },
  kicker: { vi: "Phần 5", en: "Part 5" },
  title: { vi: "Học từ game thủ chuyên nghiệp", en: "Learning from pro players" },
  lead: { vi: "Giải đấu, nhà vô địch, meta chiến thuật và nguyên tắc thi đấu ở trình độ cao.", en: "Tournaments, champions, the tactical meta and high-level principles." },
  secs: [
    {
      num: "5.1", icon: "🏟️", title: { vi: "Giải đấu & nhà vô địch", en: "Tournaments & champions" },
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "🌍", title: "eFootball.Open", text: { vi: "Giải cá nhân chính thức của Konami (trước đây là PES League).", en: "Konami’s official individual tournament (formerly PES League)." } },
          { icon: "🤝", title: "eFootball.Pro", text: { vi: "Giải các CLB chuyên nghiệp thi đấu co-op 3v3.", en: "Pro clubs competing in 3v3 co-op." } }
        ] },
        { t: "h", icon: "🥇", text: { vi: "Vô địch World Finals eFootball.Open 2021 (18/07/2021)", en: "eFootball.Open 2021 World Finals champions (18 Jul 2021)" } },
        { t: "people", items: [
          { flag: "🇯🇵", name: "Ebipool", tag: "PS4 · Japan" },
          { flag: "🌏", name: "ZEUS_ELUL", tag: "PS4 · Asia" },
          { flag: "🇪🇺", name: "komario14", tag: "PS4 · Europe" },
          { flag: "🇦🇷", name: "MelianTheKing", tag: "PS4 · Americas", text: { vi: "Thắng Rey Molina 5-3 trong trận chung kết.", en: "Beat Rey Molina 5-3 in the final." } },
          { flag: "🎮", name: "rafafiel10", tag: "Xbox One" },
          { flag: "🇧🇷", name: "NÓBREGA", tag: "Steam", text: { vi: "Hòa Sebastián Cosci 1-1, thắng 3-2 trên chấm luân lưu.", en: "Drew 1-1 with Sebastián Cosci, won 3-2 on penalties." } }
        ] },
        { t: "cards", cols: 2, items: [
          { icon: "⚪⚫", title: { vi: "eFootball.Pro 2020–21: Juventus", en: "eFootball.Pro 2020–21: Juventus" }, text: "Ettorito97 · LoScandalo · IL DISTRUTTORE44" }
        ] },
        { t: "note", text: { vi: "Có rất ít dữ liệu công khai về thiết lập cá nhân của từng game thủ pro; phần dưới tổng hợp xu hướng chung.", en: "There is little public data on individual pros’ settings; the sections below summarise general trends." } }
      ],
      src: ["wiki", "konamiOpen", "tyc", "esb"]
    },
    {
      num: "5.2", icon: "📈", title: { vi: "Meta chiến thuật", en: "Tactical meta" },
      blocks: [
        { t: "formations", items: [
          { f: "4-2-1-3", tag: "Meta", text: { vi: "mednasah (top 10 myClub) dùng 4-2-1-3 với hai SS đá rộng.", en: "mednasah (top 10 myClub) used 4-2-1-3 with two wide SS." }, fit: { vi: "Phản công nhanh", en: "Fast counters" } },
          { f: "4-3-3", text: { vi: "Cân bằng, dễ chuyển sang tấn công biên.", en: "Balanced, easy to switch to wide attacks." } },
          { f: "4-2-3-1", text: { vi: "Hai trụ chắc chắn, nhiều lựa chọn sáng tạo.", en: "Two solid pivots, plenty of creative options." } }
        ] },
        { t: "list", items: [
          { icon: "⚡", text: { vi: "Phản công kiểu “pinball”: chuyền nhanh một chạm lên phía trước.", en: "“Pinball” counters: quick one-touch passes forward." } },
          { icon: "🛡️", text: { vi: "Hậu vệ biên phòng ngự (Defensive), DMF lùi sâu, `Counter Target`.", en: "Defensive full-backs, a deep DMF, `Counter Target`." } }
        ] },
        { t: "posCards", items: [
          ["Goal Poacher", "CF", { vi: "Tiền đạo săn bàn trên vai hậu vệ.", en: "Striker on the defender’s shoulder." }],
          ["Hole Player", "AMF", { vi: "Băng vào vòng cấm từ tuyến hai.", en: "Arrives in the box from deep." }],
          ["Anchor Man", "DMF", { vi: "Lá chắn trước hàng thủ.", en: "Shield in front of the defence." }],
          ["Build Up + The Destroyer", "CB", { vi: "Một trung vệ triển khai, một trung vệ đánh chặn.", en: "One ball-playing CB, one ball-winning CB." }]
        ] },
        { t: "warn", text: { vi: "Nguồn từ Reddit, nên kiểm chứng thêm.", en: "Reddit-based source; verify before relying on it." } }
      ],
      src: ["refb", "kazeCounter"]
    },
    {
      num: "5.3", icon: "🧠", title: { vi: "Nguyên tắc thi đấu", en: "Playing principles" },
      blocks: [
        { t: "cards", cols: 2, items: [
          { icon: "⚡", title: { vi: "Phản công", en: "Counter attack" }, text: { vi: "Chuyền lên ngay khi đoạt bóng, kích hoạt chạy chỗ bằng RS, dùng Manual Pass.", en: "Pass forward immediately, trigger runs with RS, use Manual Pass." } },
          { icon: "🛡️", title: { vi: "Phòng ngự", en: "Defence" }, text: { vi: "Theo dõi các pha chạy chỗ, phòng ngự khoảng trống, đổi người thủ công.", en: "Track runs, defend space, switch players manually." } },
          { icon: "🎵", title: { vi: "Nhịp độ & tâm lý", en: "Tempo & mindset" }, text: { vi: "Đừng tăng tốc liên tục; khống chế bóng trước. Chuyền về để mở ra những pha băng muộn. Quan sát cầu thủ đối thủ đang điều khiển, AI pressing ít hơn. Dùng Super Cancel để giả động tác.", en: "Don’t sprint constantly; settle the ball first. Back passes open late runs. Watch which player your opponent controls; the AI presses less. Use Super Cancel to feint." } },
          { icon: "🔄", title: { vi: "Trong trận", en: "In-match" }, text: { vi: "Thích nghi với đối thủ; các phương án dự phòng chỉ khác nhẹ so với gốc. Tắt `Gegenpress` và `Attacking Full-backs` sau phút 70.", en: "Adapt to the opponent; keep backup plans close to the base. Turn off `Gegenpress` and `Attacking Full-backs` after minute 70." } }
        ] }
      ],
      src: ["pmCounter", "refb", "pmob", "wepesDef", "wepesTips"]
    },
    {
      num: "5.4", icon: "🏋️", title: { vi: "Tự luyện tập", en: "Self-training" },
      blocks: [
        { t: "steps", items: [
          { vi: "Đá **50 trận** với cùng một hệ thống chiến thuật.", en: "Play **50 matches** with one tactical system." },
          { vi: "Ghi lại nguyên nhân của mỗi bàn thua.", en: "Log the cause of every goal conceded." },
          { vi: "Xem lại replay và các trận eFootball.Open 2021.", en: "Watch replays and eFootball.Open 2021 matches." },
          { vi: "Luyện Manual Pass và Super Cancel mỗi ngày.", en: "Drill Manual Pass and Super Cancel daily." }
        ] }
      ]
    }
  ]
};

GD_DATA.sources = {
  icon: "📚",
  tab: { vi: "Nguồn", en: "Sources" },
  kicker: { vi: "Tham khảo", en: "References" },
  title: { vi: "Nguồn tham khảo", en: "Sources" },
  lead: { vi: "Cẩm nang tổng hợp từ nguồn chính thức, hướng dẫn cộng đồng và diễn đàn.", en: "This guide is compiled from official sources, community guides and forums." },
  secs: [
    {
      icon: "🔗", title: { vi: "Theo độ tin cậy", en: "By reliability" },
      blocks: [
        { t: "links", groups: [
          { icon: "🏛️", level: "hi", title: { vi: "Chính thức / uy tín", en: "Official / reputable" }, k: ["konami", "konamiOpen", "manual", "wiki", "tyc", "gamesradar"] },
          { icon: "🎓", level: "mid", title: { vi: "Hướng dẫn cộng đồng", en: "Community guides" }, k: ["pmPass", "pmDef", "pmAdv", "pmTac", "pmCounter", "pmCorner", "pmFk", "mcHome", "mcSkills", "mcStyles", "mcAdv", "rs101", "rigged", "mgwSkills", "mgwSet", "levelw", "steam"] },
          { icon: "💬", level: "lo", title: { vi: "Diễn đàn / blog (nên kiểm chứng)", en: "Forums / blogs (verify)" }, k: ["wepesTips", "wepesDef", "wepesFk", "refb", "pmob", "pmobStyles", "pmobCorner", "kazeCounter", "kazeTiki", "evo", "opsports", "framtida", "reit", "decide", "buygames", "esb"] }
        ] },
        { t: "info", text: { vi: "Nút bấm có thể khác nhau tùy nền tảng và cấu hình. Hãy kiểm tra trong menu Pause của game.", en: "Buttons may differ by platform and configuration. Check the in-game Pause menu." } }
      ]
    }
  ]
};
