// Guide data: Set pieces tab (header, parts 1–5). Source: "Chiến thuật bóng cố định PES 2021".
window.GD_DATA = window.GD_DATA || {};

GD_DATA.setpiece = {
  icon: "🚩", tab: { vi: "Bóng cố định", en: "Set pieces" },
  title: { vi: "Chiến thuật bóng cố định", en: "Set-piece tactics" },
  lead: { vi: "Phạt góc, đá phạt, phạt đền, ném biên, phát bóng và thủ môn phát lại: ý nghĩa, cách hoạt động trong game, cách dùng khi tấn công và phòng ngự.", en: "Corners, free kicks, penalties, throw-ins, goal kicks and keeper distribution: what they are, how they work in the game, and how to use them in attack and defence." },
  intro: [
    { t: "cards", cols: 4, items: [
      { icon: "📘", title: { vi: "Điều khiển và lựa chọn", en: "Controls and options" }, badge: { vi: "tin cậy cao", en: "high" }, text: { vi: "Sách Konami PES 2019 / 2018. Danh sách phím PES 2021 của FIFPlay và Magic Game World trùng khớp, nên dùng chung (suy ra từ bản trước).", en: "Konami PES 2019 / 2018 manuals. The PES 2021 key lists from FIFPlay and Magic Game World match, so they are shared (inferred from earlier games)." } },
      { icon: "🎓", title: { vi: "Mẹo vận dụng", en: "Practical tips" }, badge: { vi: "tham khảo", en: "guide" }, text: { vi: "PES Mastery (nhiều bài cho PES cũ hoặc eFootball), pes-news (PES 2017), Reddit.", en: "PES Mastery (many articles for older PES or eFootball), pes-news (PES 2017), Reddit." } },
      { icon: "🔎", title: { vi: "Ý nghĩa lựa chọn", en: "Option meanings" }, badge: { vi: "suy ra", en: "inferred" }, bad: true, text: { vi: "Khi nguồn chỉ có tên (Touchline, Runner From Deep…), ý nghĩa được suy ra từ tên. Hãy kiểm tra trong Training.", en: "When a source only gives the name (Touchline, Runner From Deep…), the meaning is inferred from it. Check in Training." } },
      { icon: "⚽", title: { vi: "Lý thuyết ngoài đời", en: "Real-life theory" }, badge: { vi: "lập luận", en: "reasoning" }, text: { vi: "Zonal, man-to-man, mixed ngoài đời chỉ là cơ sở lập luận, không phải bằng chứng về engine PES.", en: "Real-world zonal, man-to-man and mixed theory is only reasoning, not evidence about the PES engine." } }
    ] },
    { t: "go", go: "gameplan:3", icon: "🎽", text: { vi: "Người đá phạt và Players to Join Attack: Game Plan › Player Settings", en: "Takers and Players to Join Attack: Game Plan › Player Settings" } }
  ],
  subs: ["sp1", "sp2", "sp3", "sp4", "sp5", "sp6", "sp7", "sp8", "sp9", "sp10", "sp11", "sp12"]
};

GD_DATA.sp1 = {
  icon: "📋", num: 1, short: { vi: "Thiết lập", en: "Setup" },
  title: { vi: "Thiết lập trước trận (Game Plan)", en: "Pre-match setup (Game Plan)" },
  lead: { vi: "Người thực hiện, cầu thủ dâng lên và mức tấn công / phòng ngự.", en: "Takers, set-piece runners and the attack / defence level." },
  secs: [
    { num: "1.1", icon: "👟", title: { vi: "Người thực hiện bóng cố định", en: "Set-piece takers" }, blocks: [
      { t: "p", text: { vi: "Đặt ở Game Plan › `Player Settings`: Long FK Taker, Short FK Taker, FK Taker 2, Left CK Taker, Right CK Taker, PK Taker.", en: "Set in Game Plan › `Player Settings`: Long FK Taker, Short FK Taker, FK Taker 2, Left CK Taker, Right CK Taker, PK Taker." } },
      { t: "table", head: [{ vi: "Loại bóng cố định", en: "Set piece" }, { vi: "Chỉ số nên xem", en: "Stats to check" }, { vi: "Kỹ năng đáng có", en: "Useful skills" }, { vi: "Ghi chú", en: "Note" }], rows: [
        [{ vi: "🚩 Phạt góc", en: "🚩 Corner" }, "Lofted Pass, Set Piece Taking, Curl", "`Pinpoint Crossing`, `Weighted Pass`, `Outside Curler`", { vi: "Bóng đáp đúng khu vực phụ thuộc vào chuyền bổng.", en: "Accurate delivery depends on lofted passing." }],
        [{ vi: "🎯 Đá phạt xa", en: "🎯 Long FK" }, "Set Piece Taking, Curl, Kicking Power", "`Long Range Drive`, `Knuckle Shot`, `Dipping Shot`, `Outside Curler`", { vi: "Cần lực nhiều hơn.", en: "Needs more power." }],
        [{ vi: "🥅 Đá phạt gần", en: "🥅 Short FK" }, "Set Piece Taking, Curl, Kicking Power", "`Knuckle Shot`, `Dipping Shot`", { vi: "Độ chính xác quan trọng hơn lực.", en: "Accuracy matters more than power." }],
        [{ vi: "⚪ Phạt đền", en: "⚪ Penalty" }, "Set Piece Taking, Kicking Power", "`Penalty Specialist`", { vi: "Chọn người điềm tĩnh, chỉ số tốt.", en: "Pick a calm player with good stats." }]
      ] },
      { t: "cards", cols: 3, items: [
        { icon: "🔄", title: { vi: "Đổi người trong trận", en: "Change in-match" }, text: { vi: "Bấm {{Select|View}} trước khi đá. Chỉ số hiện ra là chỉ số bóng cố định, khác Overall; đá phạt xa và gần cũng khác nhau.", en: "Press {{Select|View}} before the kick. The stats shown are set-piece stats, not Overall; long and short FK differ too." } },
        { icon: "🦶", title: { vi: "Hai chân thuận khác nhau", en: "Two different feet" }, text: { vi: "Chân phải thường cong bóng sang trái, và ngược lại. `Outside Curler` đá được cả hai hướng.", en: "A right-footer usually curls it left, and vice versa. `Outside Curler` can do both." } },
        { icon: "↪️", title: "Inswing / outswing", text: { vi: "Chân thuận người đá phạt góc quyết định: cong ra xa thủ môn là outswing, cong vào phía thủ môn là inswing.", en: "The corner taker's foot decides: curling away from the keeper is outswing, towards him is inswing." } }
      ] }
    ], src: ["pmCorner", "pmFkE", "pmFkOld", "pmPen", "konSet"] },
    { num: "1.2", icon: "🦒", title: { vi: "Players to Join Attack (người dâng lên)", en: "Players to Join Attack" }, blocks: [
      { t: "list", items: [
        { icon: "3️⃣", text: { vi: "Tối đa **3** cầu thủ ngoài sân, tự chạy lên vòng cấm khi có phạt góc hoặc đá phạt, không cần kích hoạt.", en: "Up to **3** outfield players who run into the box automatically on corners and free kicks, no trigger needed." } },
        { icon: "🗼", text: { vi: "Chọn trung vệ hoặc cầu thủ cao, mạnh, đánh đầu tốt. Cần bàn cuối trận thì gửi nhiều hơn.", en: "Pick CBs or tall, strong, good headers. Chasing a goal late? Send more." } }
      ] },
      { t: "warn", title: { vi: "Cái giá", en: "The cost" }, text: { vi: "Những người này không còn ở vị trí phòng ngự khi mất bóng. pes-news (PES 2017) nói mỗi người dâng lên thì một người khác lùi lại để cân bằng; chưa kiểm chứng.", en: "They are out of position if you lose the ball. pes-news (PES 2017) says each player sent forward makes another drop back for balance; unverified." } }
    ], src: ["pmTac", "pnCorner"] },
    { num: "1.3", icon: "🎚️", title: { vi: "Attack/Defence Level (mức tấn công / phòng ngự)", en: "Attack/Defence Level" }, blocks: [
      { t: "key", text: { vi: "Konami: mức này ảnh hưởng số cầu thủ đứng sẵn trước khung thành khi phạt góc. Đổi bằng cách **bấm đúp** {{D-pad ↑}} hoặc {{D-pad ↓}} trong trận.", en: "Konami: this level changes how many players wait in front of goal at corners. Change it by **double-tapping** {{D-pad ↑}} or {{D-pad ↓}} in-match." } },
      { t: "options", items: [
        { icon: "⚔️", name: { vi: "Khi tấn công", en: "Attacking" }, text: { vi: "Mức càng cao, càng nhiều cầu thủ vào vòng cấm. CF, LWF, RWF luôn ở trong; trung vệ thường ở gần vạch giữa sân trừ khi đặt mức tấn công cao nhất.", en: "The higher the level, the more players in the box. CF, LWF, RWF are always in; CBs usually stay near halfway unless you pick the most attacking level." }, fit: { vi: "Cần bàn thắng.", en: "You need a goal." } },
        { icon: "🛡️", name: { vi: "Khi phòng ngự", en: "Defending" }, text: { vi: "Mức giữa: vừa phòng thủ vừa sẵn sàng phản công. Mức tấn công càng cao, càng ít người trong vòng cấm; cao nhất thì một trung vệ đứng ở vạch giữa sân. Mức thấp nhất: gần như cả đội vào vòng cấm, chỉ tiền đạo đứng ngoài.", en: "Middle: defend and stay ready to counter. More attacking means fewer in the box; at the top a CB waits at halfway. Lowest: nearly everyone in the box, only forwards outside." }, fit: { vi: "Bảo toàn tỷ số trước phạt góc đối thủ.", en: "Protecting a lead against a corner." } }
      ] },
      { t: "note", text: { vi: "Mô tả chi tiết từ pes-news (PES 2017), coi là tham khảo. Nhớ đưa về mức giữa sau pha bóng cố định để khỏi hở hàng thủ.", en: "Details from pes-news (PES 2017); treat as a reference. Reset to the middle level after the set piece so the defence isn't exposed." } },
      { t: "go", go: "level:2", icon: "🎚️", text: { vi: "Từng mức làm gì: Mức dâng cao, Phần 3", en: "What each level does: Attack Level, Part 3" } }
    ], src: ["konSet", "rs101", "pnCorner", "pnDef"] },
    { num: "1.4", icon: "✅", title: { vi: "Kiểm tra trước trận", en: "Pre-match checklist" }, blocks: [
      { t: "check", items: [
        { vi: "Đặt 2 người đá phạt xa và gần, chân thuận khác nhau nếu được.", en: "Set long and short FK takers, with different feet if possible." },
        { vi: "Đặt người đá phạt góc trái và phải để bóng cong theo hướng bạn muốn (mục 2.3).", en: "Set left and right corner takers so the ball curls the way you want (see 2.3)." },
        { vi: "Chọn người đá phạt đền.", en: "Pick the penalty taker." },
        { vi: "Chọn 1–3 cầu thủ cao, đánh đầu tốt cho Players to Join Attack.", en: "Pick 1–3 tall, good headers for Players to Join Attack." },
        { vi: "Tập các lựa chọn chiến thuật trong Training trước (bóng cố định rất khó, cần luyện).", en: "Practise the options in Training first (set pieces are hard and need practice)." }
      ] }
    ], src: ["rs101"] }
  ]
};

GD_DATA.sp2 = {
  icon: "🚩", num: 2, short: { vi: "Phạt góc tấn công", en: "Attacking corners" },
  title: { vi: "Phạt góc khi tấn công", en: "Attacking corners" },
  lead: { vi: "4 kiểu thường, 4 kiểu ngắn, cách đưa bóng và tự điều khiển người chạy.", en: "4 normal and 4 short routines, delivery, and controlling the runner yourself." },
  secs: [
    { num: "2.1", icon: "🔢", title: { vi: "Có bao nhiêu lựa chọn", en: "How many options" }, blocks: [
      { t: "cards", cols: 3, items: [
        { icon: "⚔️", title: { vi: "Phạt góc thường", en: "Normal corners" }, badge: "4", text: { vi: "Bấm {{D-pad ←}} rồi chọn hướng.", en: "Press {{D-pad ←}}, then a direction." } },
        { icon: "↘️", title: { vi: "Phạt góc ngắn", en: "Short corners" }, badge: "4", text: { vi: "Bấm {{D-pad →}} rồi chọn hướng.", en: "Press {{D-pad →}}, then a direction." } },
        { icon: "🛡️", title: { vi: "Phòng ngự", en: "Defending" }, badge: "3", text: { vi: "Mixed, Man-to-Man, Zonal (Phần 3).", en: "Mixed, Man-to-Man, Zonal (Part 3)." } }
      ] },
      { t: "tip", text: { vi: "Chọn kiểu hợp với thế mạnh cầu thủ của bạn và đặc điểm đối thủ (Konami).", en: "Pick the routine that suits your players and the opponent (Konami)." } }
    ], src: ["konSet", "konSet18"] },
    { num: "2.2", icon: "✚", title: { vi: "Chọn kiểu bằng D-pad", en: "Choosing on the D-pad" }, blocks: [
      { t: "dpad", groups: [
        { icon: "⚔️", title: { vi: "Bước 1: {{D-pad ←}} phạt góc thường", en: "Step 1: {{D-pad ←}} normal corner" }, up: "Dash", down: "6-Yard Box", left: "Train", right: "Far Post" },
        { icon: "↘️", title: { vi: "Bước 1: {{D-pad →}} phạt góc ngắn", en: "Step 1: {{D-pad →}} short corner" }, up: "Touchline", down: "Runner From Deep", left: "Two Options", right: "Runner From Edge of Box" }
      ] },
      { t: "table", head: [{ vi: "Kiểu", en: "Routine" }, { vi: "Mô tả", en: "What happens" }], rows: [
        ["⬆️ Dash", { vi: "Một số cầu thủ lao từ phía sau vòng cấm về phía khung thành.", en: "Some players dash from the back of the box towards goal." }],
        ["⬇️ 6-Yard Box", { vi: "Nhiều cầu thủ đứng sẵn quanh vạch 5m50; một người ở chấm phạt đền chờ bóng bật ra.", en: "Several players wait around the 6-yard box; one on the penalty spot for rebounds." }],
        ["⬅️ Train", { vi: "Cầu thủ xếp thành hàng giữa vòng cấm, khó bị kèm; tách ra khi bóng được đá.", en: "Players line up in the middle of the box, hard to mark; they split when the ball is kicked." }],
        ["➡️ Far Post", { vi: "Một nhóm tập trung ở cột xa; một người đứng giữa vòng cấm để đánh chuyển hướng.", en: "A group at the far post; one in the middle of the box to flick it on." }],
        ["↘️⬆️ Touchline", { vi: "Cầu thủ chạy ra đường biên nhận bóng ngắn (suy ra từ tên).", en: "A player runs to the touchline for a short ball (inferred from the name)." }],
        ["↘️⬇️ Runner From Deep", { vi: "Cầu thủ từ xa chạy lên nhận bóng ngắn (suy ra).", en: "A player runs up from deep for a short ball (inferred)." }],
        ["↘️⬅️ Two Options", { vi: "Hai cầu thủ làm điểm nhận bóng ngắn (suy ra).", en: "Two players offer for the short ball (inferred)." }],
        ["↘️➡️ Runner From Edge of Box", { vi: "Cầu thủ từ rìa vòng cấm chạy ra nhận bóng (suy ra).", en: "A player runs out from the edge of the box (inferred)." }]
      ] },
      { t: "warn", text: { vi: "Hướng bấm có thể đổi theo góc camera. Tên và phím từ Konami; mô tả 4 kiểu thường từ pes-news (PES 2017); 4 kiểu ngắn suy ra từ tên và PES Mastery (đồng đội chạy về cờ góc). Bật từng kiểu trong Training để xem đường chạy.", en: "Directions may change with the camera angle. Names and keys from Konami; the 4 normal descriptions from pes-news (PES 2017); the short ones are inferred from the names and PES Mastery (a team-mate runs to the flag). Try each in Training to see the runs." } }
    ], src: ["konSet", "pnCorner", "pmCorner"] },
    { num: "2.3", icon: "🎯", title: { vi: "Đưa bóng vào vòng cấm", en: "Delivering the ball" }, blocks: [
      { t: "p", text: { vi: "Konami: {{LS}} trái / phải chọn hướng, lên / xuống chỉnh quỹ đạo; thanh lực quyết định độ mạnh và độ cao.", en: "Konami: {{LS}} left / right picks the direction, up / down the trajectory; the power gauge sets strength and height." } },
      { t: "spots", fig: "box", from: [98, 6], items: [
        { at: [60, 10], label: { vi: "Cột gần", en: "Near post" }, text: { vi: "Đẩy cần xuống một chút cho bóng thấp, nhanh. Dùng khi vòng cấm đông hoặc thiếu người cao; nhắm vào phía người không bị kèm hoặc hơi sau lưng để anh ta tiến vài bước đón bóng.", en: "Push the stick down a little for a low, quick ball. Use it when the box is crowded or you lack height; aim at the unmarked man or just behind him so he steps onto it." } },
        { at: [38, 10], label: { vi: "Cột xa", en: "Far post" }, text: { vi: "Đẩy cần lên cho bóng cao hơn. Cột xa hay bỏ trống nhưng khó chính xác; cần độ cao để không bị hậu vệ cao to cắt.", en: "Push up for more height. Often empty but hard to hit; needs height to clear tall defenders." } },
        { at: [50, 22], label: { vi: "Giữa vòng cấm", en: "Centre of the box" }, text: { vi: "Nhắm vùng chấm phạt đền: tiền đạo và trung vệ chạy vào, góc sút rộng. Bóng ở độ cao đầu, gần khung thành nhưng thủ môn khó bắt.", en: "Aim at the penalty spot: forwards and CBs attack it with a wide angle. Head height, close to goal but hard for the keeper." } },
        { at: [64, 14], label: { vi: "Góc vạch 5m50", en: "Corner of the 6-yard box" }, text: { vi: "Điểm nhắm của mẹo Dash cột gần (mục 2.5).", en: "Target of the Dash near-post trick (see 2.5)." } },
        { at: [50, 38], label: { vi: "Ngoài vòng cấm", en: "Outside the box" }, text: { vi: "Đẩy cần xuống, lực đầy, chuyền thấp cho người đứng ngoài khi vòng cấm quá đông (không có hậu vệ ở rìa). Có người chắn đường thấp thì đá bổng cho cú vô lê.", en: "Push down, full power, low pass to a man outside when the box is packed (no defender near the edge). If the low lane is blocked, loft it for a volley." } }
      ] },
      { t: "table", head: [{ vi: "Độ cao", en: "Height" }, { vi: "Cách làm", en: "How" }, { vi: "Dùng khi", en: "Use when" }], rows: [
        [{ vi: "☁️ Bóng cao", en: "☁️ High ball" }, { vi: "Giữ {{D-pad ↓}} khi lên lực (hướng dẫn eFootball).", en: "Hold {{D-pad ↓}} while charging (eFootball guide)." }, { vi: "Vòng cấm đông, có người cao; bóng bay lâu để chọn vị trí.", en: "Crowded box with tall players; more hang time to get position." }],
        [{ vi: "⚡ Bóng thấp, mạnh", en: "⚡ Low, driven" }, { vi: "Giữ {{D-pad ↑}} khi lên lực, hoặc đẩy cần xuống hết và lên đủ lực.", en: "Hold {{D-pad ↑}} while charging, or push the stick fully down with enough power." }, { vi: "Gây bất ngờ; nhắm người không bị kèm hoặc đang rời người kèm.", en: "Surprise; aim at a free man or one moving off his marker." }]
      ] },
      { t: "note", text: { vi: "Bài PES Mastery viết cho eFootball; bản PES 2015 dùng {{R2}} để tạo bóng cao. Các nguồn mô tả chiều đẩy cần khác nhau: thử trong Training và nhìn đường chấm dẫn bóng.", en: "The PES Mastery article is for eFootball; the PES 2015 one uses {{R2}} for a high ball. Sources disagree on stick direction: test in Training and watch the dotted guide." } },
      { t: "key", title: { vi: "Nguyên tắc cốt lõi", en: "Core principle" }, text: { vi: "Gửi bóng cho người **không bị kèm** hoặc **cao nhất**. Kiên nhẫn chờ đồng đội vừa thoát người kèm rồi mới đá. Luân phiên cong vào, cong ra, cao, thấp.", en: "Find the **unmarked** or **tallest** man. Wait until a team-mate just gets ahead of his marker, then kick. Mix inswing, outswing, high and low." } }
    ], src: ["konSet", "pmCorner", "pmCornerOld"] },
    { num: "2.4", icon: "🏃", title: { vi: "Tự điều khiển người chạy (off-the-ball)", en: "Controlling the runner (off-the-ball)" }, blocks: [
      { t: "flow", items: [
        { icon: "🕹️", title: { vi: "Chuyển người", en: "Switch" }, text: { vi: "Đẩy {{RS}} về phía người cao nhất hoặc người sẽ vào vòng cấm.", en: "Flick {{RS}} to the tallest man or the one going into the box." } },
        { icon: "💨", title: { vi: "Nước rút", en: "Sprint" }, text: { vi: "Chạy vào khoảng trống trong vòng cấm.", en: "Run into space in the box." } },
        { icon: "🎯", title: { vi: "Tạt", en: "Cross" }, text: { vi: "Bấm tạt khi đã cách người kèm nhưng chưa sát thủ môn; bóng đi theo hướng bạn chạy.", en: "Cross once clear of the marker but not too close to the keeper; the ball follows your run." } },
        { icon: "🐢", title: { vi: "Mẹo", en: "Trick" }, text: { vi: "AI kèm sát khi bạn chạy về khung thành, lỏng hơn khi đi chậm ra xa. Chạy vào rồi đi chậm ra chỗ trống.", en: "AI marks tight when you run at goal, looser when you walk away. Run in, then drift out slowly." } }
      ] },
      { t: "tip", text: { vi: "Dắt người kèm va vào cầu thủ khác: sau va chạm AI mất vài giây hồi phục.", en: "Drag your marker into other players: after a bump the AI needs a few seconds to recover." } }
    ], src: ["pmCorner"] },
    { num: "2.5", icon: "🧪", title: { vi: "Mẹo cột gần của cộng đồng", en: "Community near-post trick" }, blocks: [
      { t: "steps", title: { vi: "Công thức Dash (PES 2021)", en: "Dash recipe (PES 2021)" }, items: [
        { vi: "Đưa cầu thủ đánh đầu giỏi nhất vào Players to Join Attack.", en: "Put your best header in Players to Join Attack." },
        { vi: "Chọn **Dash** ({{D-pad ←}} rồi {{↑}}).", en: "Pick **Dash** ({{D-pad ←}} then {{↑}})." },
        { vi: "Nhắm góc vạch 5m50, giữ cần lên, lực khoảng **75%**.", en: "Aim at the corner of the 6-yard box, hold the stick up, about **75%** power." },
        { vi: "Ngay khi bóng rời chân, bấm sút lực khoảng **50%** để chạm bóng.", en: "As soon as the ball leaves the foot, press shoot at about **50%** to connect." }
      ] },
      { t: "warn", text: { vi: "Người đăng nói ghi được khoảng một nửa số phạt góc: kinh nghiệm cá nhân, chưa kiểm chứng, phụ thuộc người chơi đối diện.", en: "The poster claims about half of corners scored: personal experience, unverified, depends on the opponent." } },
      { t: "p", text: { vi: "Bài khác: người chơi online hay tự chạy một cầu thủ ra cột gần ngay trước khi đá rồi đánh đầu, nơi thủ môn và hậu vệ khó với tới. Cách chống ở mục 3.4.", en: "Another thread: online players run a man to the near post just before the kick and head it in, where keeper and defenders struggle to reach. Counter in 3.4." } }
    ], src: ["wepesCorner", "wepesExploit"] },
    { num: "2.6", icon: "🧭", title: { vi: "Chọn kiểu theo tình huống", en: "Choosing by situation" }, blocks: [
      { t: "qa", items: [
        { icon: "🧱", q: { vi: "Đối thủ phòng ngự khu vực (zonal)", en: "Opponent defends zonally" }, a: { vi: "Train hoặc Dash: đường chạy xen kẽ kéo lệch khu vực. Thử Far Post hoặc bóng thấp cột gần.", en: "Train or Dash: crossing runs pull the zones apart. Try Far Post or a low near-post ball." } },
        { icon: "👥", q: { vi: "Đối thủ kèm người", en: "Opponent marks man-to-man" }, a: { vi: "Dash hoặc tự chạy off-the-ball: người kèm bị kéo theo. Dắt người kèm va vào nhau.", en: "Dash or run off-the-ball yourself: markers get dragged. Bump them into each other." } },
        { icon: "📏", q: { vi: "Đội thiếu cầu thủ cao", en: "Short on height" }, a: { vi: "Phạt góc ngắn hoặc chuyền thấp ra ngoài vòng cấm cho cú sút xa.", en: "Short corner or a low ball outside the box for a shot." } },
        { icon: "🐝", q: { vi: "Vòng cấm đông", en: "Packed box" }, a: { vi: "Bóng cao cho người cao, hoặc đưa ra ngoài vòng cấm.", en: "High ball for the tall man, or play it outside the box." } },
        { icon: "🔁", q: { vi: "Đối thủ đã quen một kiểu", en: "They've seen your routine" }, a: { vi: "Đổi kiểu. PES Mastery nhấn mạnh việc xen kẽ.", en: "Switch it. PES Mastery stresses variety." } },
        { icon: "⏰", q: { vi: "Cần bàn cuối trận", en: "Need a late goal" }, a: { vi: "Nâng Attack/Defence Level, gửi thêm người, nhưng giữ hai người ở nhà.", en: "Raise the level and send more men, but keep two at home." } },
        { icon: "🔒", q: { vi: "Đang dẫn bàn", en: "Protecting a lead" }, a: { vi: "Phạt góc ngắn giữ bóng ở cờ góc, câu giờ. Chỉ 1–2 người trong vòng cấm.", en: "Short corner to keep it by the flag and run the clock. Only 1–2 in the box." } }
      ] },
      { t: "note", text: { vi: "Tổng hợp từ nguyên tắc ngoài đời và cơ chế game, chưa kiểm chứng riêng cho PES 2021.", en: "Compiled from real-life principles and game mechanics; not verified specifically for PES 2021." } }
    ], src: ["pmCorner"] }
  ]
};

GD_DATA.sp3 = {
  icon: "🛡️", num: 3, short: { vi: "Phạt góc phòng ngự", en: "Defending corners" },
  title: { vi: "Phạt góc khi phòng ngự", en: "Defending corners" },
  lead: { vi: "Mixed, Man-to-Man, Zonal và cách tự phòng ngự bằng tay.", en: "Mixed, Man-to-Man, Zonal and defending manually." },
  secs: [
    { num: "3.1", icon: "✚", title: { vi: "Ba kiểu phòng ngự", en: "Three defensive setups" }, blocks: [
      { t: "dpad", groups: [
        { icon: "🛡️", title: { vi: "Bước 1: {{D-pad ←}}", en: "Step 1: {{D-pad ←}}" }, rows: [
          ["← ↑", { vi: "**Mixed** (hỗn hợp)", en: "**Mixed**" }],
          ["← ←", { vi: "**Man-to-Man** (kèm người)", en: "**Man-to-Man**" }],
          ["← →", { vi: "**Zonal** (khu vực)", en: "**Zonal**" }]
        ] }
      ] },
      { t: "compare", cols: [{ icon: "🔀", title: "Mixed" }, { icon: "👥", title: "Man-to-Man" }, { icon: "🧱", title: "Zonal" }], rows: [
        [{ vi: "Bố trí", en: "Setup" }, { vi: "Phần gần của vạch 5m50 phòng khu vực, phần xa kèm người.", en: "Near part of the 6-yard line zonal, far part man-marked." }, { vi: "Mỗi người kèm một cầu thủ tấn công; thêm một người dư kèm người đá phạt.", en: "Each defender marks an attacker; one extra marks the taker." }, { vi: "Hậu vệ đứng dọc vạch 5m50, hai tiền vệ cao hơn giữ khu vực phía trước.", en: "Defenders along the 6-yard line, two midfielders guard the zone ahead." }],
        [{ vi: "Khi đối phương đá ngắn", en: "Against a short corner" }, { vi: "Một hậu vệ khu vực đi theo, người khác bổ sung vào.", en: "A zonal defender follows; another fills in." }, { vi: "Hai người đi theo (một kèm người chạy, một kèm người đá).", en: "Two follow (one on the runner, one on the taker)." }, { vi: "Không ai đi theo.", en: "Nobody follows." }]
      ] },
      { t: "note", text: { vi: "Phím từ Konami; hành vi từ pes-news (PES 2017). PES 2021 có thể đã đổi chi tiết.", en: "Keys from Konami; behaviour from pes-news (PES 2017). PES 2021 details may differ." } }
    ], src: ["konSet", "pnDef"] },
    { num: "3.2", icon: "🤔", title: { vi: "Chọn kiểu nào", en: "Which one to pick" }, blocks: [
      { t: "options", items: [
        { icon: "🧱", name: "Zonal", text: { vi: "Bảo vệ chắc khu vực gần khung thành, dễ phá bóng.", en: "Solid near goal, easy to clear." }, risk: { vi: "Yếu trước người chạy lấy đà và phạt góc ngắn kéo hậu vệ ra.", en: "Weak against runners with a run-up and short corners that pull defenders out." }, note: "MBP Coaches School" },
        { icon: "👥", name: "Man-to-Man", text: { vi: "Chặn thẳng người ghi bàn.", en: "Blocks the scorer directly." }, risk: { vi: "Dễ bị chắn đường, dễ mất người sau pha chạm đầu tiên.", en: "Easy to screen, easy to lose your man after the first touch." }, note: "Total Football Analysis" },
        { icon: "🔀", name: "Mixed", text: { vi: "Vừa che khu vực vừa kèm người nguy hiểm.", en: "Covers the zone and marks the danger men." }, fit: { vi: "Khi chưa biết đối thủ.", en: "When you don't know the opponent." }, note: "Pitch Notes" }
      ] },
      { t: "table", head: [{ vi: "Tình huống", en: "Situation" }, { vi: "Chọn", en: "Pick" }, { vi: "Lý do", en: "Why" }], rows: [
        [{ vi: "Chưa biết đối thủ", en: "Unknown opponent" }, "🔀 Mixed", { vi: "An toàn: khu vực gần khung thành + kèm người xa.", en: "Safe: zone near goal + marking further out." }],
        [{ vi: "Đối thủ có 1–2 người đánh đầu rất tốt", en: "1–2 elite headers" }, "👥 Man-to-Man", { vi: "Kèm sát người nguy hiểm; chuyển cursor đúng người kèm.", en: "Tight on the danger man; switch to the right marker." }],
        [{ vi: "Đội bạn cao, kỷ luật; đối thủ hay đá bóng cao", en: "Tall, disciplined side; opponent goes high" }, "🧱 Zonal", { vi: "Phòng vùng gần khung thành.", en: "Protects the area near goal." }],
        [{ vi: "Đối thủ hay đá phạt góc ngắn", en: "Opponent likes short corners" }, "👥 / 🔀", { vi: "Zonal không đi theo người nhận bóng ngắn.", en: "Zonal doesn't follow the short receiver." }]
      ] },
      { t: "note", text: { vi: "Lập luận từ bóng đá thực tế, gợi ý tổng hợp; chưa kiểm chứng riêng cho PES 2021.", en: "Real-football reasoning, compiled suggestions; not verified for PES 2021." } }
    ], src: ["mbpCorner", "tfaCorner", "pitchNotes"] },
    { num: "3.3", icon: "✋", title: { vi: "Tự phòng ngự bằng tay", en: "Defending manually" }, blocks: [
      { t: "list", items: [
        { icon: "🗼", text: { vi: "Chọn cầu thủ cao nhất, đứng hơi gần **cột gần** giữa khung thành và người đá (khu vực hay bị nhắm nhất). Đứng trước đối thủ giúp thắng bóng bổng.", en: "Pick your tallest, stand slightly towards the **near post** between goal and taker (the most targeted area). Standing in front of an attacker wins more headers." } },
        { icon: "⏬", text: { vi: "Bấm sút khi bóng đã lên đỉnh và **bắt đầu rơi** để tăng cơ hội thắng tranh chấp.", en: "Press shoot when the ball has peaked and **starts to drop** to win the duel." } },
        { icon: "👤", text: { vi: "Trước khi đá: đưa người gần nhất đứng cạnh đối thủ đang tự do, giữa anh ta và khung thành; thêm một người ở cột gần. Đối thủ đá nhanh thì ưu tiên kèm người.", en: "Before the kick: put the nearest man beside the free attacker, between him and goal; add one at the near post. If they take it quickly, prioritise marking." } },
        { icon: "⚡", text: { vi: "Phá bóng xong là cơ hội phản công tốt: vài đường chuyền ngắn nhanh rồi dồn đội lên.", en: "After clearing, it's a great counter chance: a few quick short passes and push up." } },
        { icon: "🧤", text: { vi: "Thủ môn: PES Mastery (bản cũ) nói không chỉnh được vị trí thủ môn trong phạt góc; người chơi online lại dùng {{L1 + R3|LB + RS}} để thủ môn ra đấm bóng cột gần. Hãy thử.", en: "Keeper: PES Mastery (old) says you can't move him at corners; online players use {{L1 + R3|LB + RS}} to come out and punch at the near post. Test it." } }
      ] }
    ], src: ["pmCorner", "pmCornerDef", "pmGk"] },
    { num: "3.4", icon: "🚫", title: { vi: "Chống cú tạt sát biên và cột gần", en: "Stopping touchline and near-post plays" }, blocks: [
      { t: "qa", items: [
        { icon: "➖", q: { vi: "Bóng tạt thấp dọc biên đến thủ môn để lấy bóng bật", en: "Low ball along the byline at the keeper for a rebound" }, a: { vi: "Chọn một cầu thủ chạy về phía cờ góc dọc biên trước khi đá; thường chặn được ra ngoài, thêm một quả phạt góc.", en: "Run a player towards the flag along the byline before the kick; it usually blocks it out for another corner." } },
        { icon: "🎯", q: { vi: "Cầu thủ tự chạy ra cột gần đánh đầu", en: "Runner to the near post for a header" }, a: { vi: "Cho một hậu vệ xuống cờ góc đứng trước người đá, hoặc dùng thủ môn ra đấm bằng {{L1 + R3|LB + RS}}.", en: "Send a defender to stand in front of the taker, or bring the keeper out to punch with {{L1 + R3|LB + RS}}." } }
      ] }
    ], src: ["pmCorner", "wepesExploit"] }
  ]
};

GD_DATA.sp4 = {
  icon: "🎯", num: 4, short: { vi: "Đá phạt tấn công", en: "Attacking free kicks" },
  title: { vi: "Đá phạt khi tấn công", en: "Attacking free kicks" },
  lead: { vi: "Điều khiển, lực theo vị trí, các kiểu sút, hai người đá phạt và đường chạy của đồng đội.", en: "Controls, power by position, shot types, two takers and team-mate runs." },
  secs: [
    { num: "4.1", icon: "🗂️", title: { vi: "Phân loại", en: "Types" }, blocks: [
      { t: "cards", cols: 3, items: [
        { icon: "🥅", title: { vi: "Trực tiếp", en: "Direct" }, text: { vi: "Sút thẳng vào khung thành.", en: "Shoot straight at goal." } },
        { icon: "🔁", title: { vi: "Gián tiếp", en: "Indirect" }, text: { vi: "Phải chạm thêm một người. Có thể đá nhanh bằng nút chuyền khi hàng thủ chưa kịp tổ chức.", en: "Needs another touch. Take it quickly with a pass before the defence sets." } },
        { icon: "🚩", title: { vi: "Như phạt góc", en: "Like a corner" }, text: { vi: "Tùy vị trí, game có thể hiện các lựa chọn của phạt góc thay vì chiến thuật đá phạt.", en: "Depending on position, the game may show corner options instead." } }
      ] }
    ], src: ["pmFkE", "konSet"] },
    { num: "4.2", icon: "🎮", title: { vi: "Điều khiển cơ bản", en: "Basic controls" }, blocks: [
      { t: "dpad", groups: [
        { icon: "🕹️", title: { vi: "Theo Konami", en: "Per Konami" }, rows: [
          ["LS ← →", { vi: "Hướng sút và độ cong", en: "Direction and curl" }],
          ["LS ↑ ↓", { vi: "Quỹ đạo", en: "Trajectory" }],
          [{ vi: "Thanh lực", en: "Power gauge" }, { vi: "Độ mạnh đường chuyền, độ cao cú sút", en: "Pass strength, shot height" }],
          [{ vi: "□ □|X X", en: "□ □|X X" }, { vi: "Bấm sút lần nữa đúng lúc: knuckle / dipping (kỹ năng `Knuckle Shot`, `Dipping Shot` làm tốt hơn)", en: "Press shoot again on time: knuckle / dipping (better with `Knuckle Shot`, `Dipping Shot`)" }],
          ["R1|RB", { vi: "Khóa hướng và quỹ đạo (chỉ offline); bài cũ nói là ẩn / hiện đường dẫn", en: "Lock direction and trajectory (offline only); older guides say show / hide the guide" }],
          ["R3|RS", { vi: "Đổi camera (chỉ khi ở giữa phần sân đối phương)", en: "Change camera (only in the middle of the opponent's half)" }]
        ] }
      ] }
    ], src: ["konSet", "fifCtl"] },
    { num: "4.3", icon: "🔋", title: { vi: "Lực theo vị trí", en: "Power by position" }, blocks: [
      { t: "spots", fig: "box", items: [
        { at: [50, 36], label: { vi: "Sát vòng cấm", en: "Edge of the box" }, text: { vi: "Nhắm bên khung thành thủ môn không che.", en: "Aim at the side the keeper doesn't cover." }, pw: 0.25, pwl: { vi: "khoảng ¼ thanh", en: "about ¼ bar" } },
        { at: [50, 46], label: { vi: "Dưới 25m", en: "Under 25m" }, pw: [0.38, 0.48], pwl: { vi: "hơi dưới ½", en: "just under ½" } },
        { at: [50, 57], label: { vi: "Chính giữa", en: "Central" }, text: { vi: "Cong về phía chân thuận. Nguồn viết thiếu từ (“slightly than half”), chỉ là ước chừng.", en: "Curl to the strong foot side. The source is missing a word (“slightly than half”), so it's a rough guess." }, pw: [0.45, 0.55], pwl: { vi: "quanh ½", en: "around ½" } },
        { at: [[10, 34], [90, 34]], label: { vi: "Bên cánh", en: "Wide" }, text: { vi: "Bóng đi xa hơn nên cần lực hơn; đừng cong quá vì bóng chậm; chọn người Kicking Power cao.", en: "Longer distance needs more power; don't over-curl or it slows; pick high Kicking Power." }, pw: [0.5, 0.62], pwl: { vi: "hơi hơn ½", en: "just over ½" } }
      ] },
      { t: "list", title: { vi: "Yếu tố điều chỉnh", en: "Adjustments" }, items: [
        { icon: "📉", text: { vi: "Set Piece Taking và Kicking Power cao → cần ít lực hơn.", en: "High Set Piece Taking and Kicking Power → less power needed." } },
        { icon: "📏", text: { vi: "Càng gần khung thành → càng ít lực.", en: "Closer to goal → less power." } },
        { icon: "🎈", text: { vi: "Cần xuống + lực thấp: bóng chậm, bồng bềnh qua hàng rào. Lực cao + cần lên: nhanh hơn nhưng ít cong.", en: "Stick down + low power: slow, floats over the wall. High power + stick up: faster but less curl." } },
        { icon: "↔️", text: { vi: "Nhắm ngược phía thủ môn đứng: thủ môn gần cột trái thì nhắm cột phải.", en: "Aim away from the keeper: if he's near the left post, go right." } }
      ] },
      { t: "note", text: { vi: "Các mức lực là hướng dẫn thô của PES Mastery; mỗi cầu thủ khác nhau, hãy tự thử trong Training.", en: "PES Mastery's power levels are rough; every player differs, test in Training." } }
    ], src: ["pmFkE", "pmFkOld"] },
    { num: "4.4", icon: "🌀", title: { vi: "Các kiểu sút", en: "Shot types" }, blocks: [
      { t: "table", head: [{ vi: "Kiểu", en: "Type" }, { vi: "Cách làm", en: "How" }, { vi: "Khi dùng", en: "When" }], rows: [
        [{ vi: "↪️ Sút cong", en: "↪️ Curler" }, { vi: "Chọn hướng, giữ cần cong theo chân thuận, lực vừa phải.", en: "Pick a direction, hold curl to the strong foot, moderate power." }, { vi: "Chính giữa, cần vượt hàng rào.", en: "Central, over the wall." }],
        [{ vi: "🎲 Knuckle", en: "🎲 Knuckle" }, { vi: "Lực **¾ – ⅞**, thả {{LS}}, bấm sút lần nữa khi chân vung ra sau cao nhất. Cần kỹ năng `Knuckle Shot`.", en: "Power **¾ – ⅞**, release {{LS}}, press shoot again at the top of the back-swing. Needs `Knuckle Shot`." }, { vi: "Khó đoán; thủ môn thường chỉ cản, đồng đội đá bồi.", en: "Unpredictable; keepers often parry, team-mates follow up." }],
        [{ vi: "⬇️ Luồn dưới hàng rào", en: "⬇️ Under the wall" }, { vi: "Nhắm hàng rào, giữ cần xuống, dùng **nút chuyền** thay nút sút, lực khoảng ¾.", en: "Aim at the wall, hold down, use the **pass button** instead of shoot, about ¾ power." }, { vi: "Chỉ ăn khi hàng rào nhảy; không nhảy thì lao lên giành bóng kẹt.", en: "Only works if the wall jumps; if not, rush the loose ball." }],
        [{ vi: "👥 Hai người", en: "👥 Two takers" }, { vi: "Mục 4.5.", en: "See 4.5." }, { vi: "Đánh lạc hướng thủ môn và hàng rào.", en: "Confuse keeper and wall." }],
        [{ vi: "🔁 Gián tiếp", en: "🔁 Indirect" }, { vi: "Chuyền ngắn, hoặc cho người cao nhất đánh đầu / đánh đầu chuyền / hạ ngực.", en: "Short pass, or to the tallest man to head, flick on or chest down." }, { vi: "Hàng thủ chưa tổ chức.", en: "Defence not set yet." }]
      ] }
    ], src: ["konSet", "pmFkE"] },
    { num: "4.5", icon: "👥", title: { vi: "Hai người đá phạt", en: "Two takers" }, blocks: [
      { t: "dpad", groups: [
        { icon: "🎭", title: { vi: "Tổ hợp phím", en: "Combos" }, rows: [
          ["L1 + D-pad ↑|LB + D-pad ↑", { vi: "Gọi người thứ hai đứng cạnh bóng (Konami)", en: "Second taker beside the ball (Konami)" }],
          ["L1 + D-pad ↓|LB + D-pad ↓", { vi: "Người thứ hai đứng cạnh người thứ nhất (Konami)", en: "Second taker beside the first (Konami)" }],
          ["L2|LT", { vi: "Giữ rồi thực hiện: người thứ hai sút", en: "Hold, then take it: the second man shoots" }],
          ["L1 + L2 + ✕|LB + LT + A", { vi: "Lay-off: người thứ hai gác bóng, người thứ nhất sút / chuyền / rê", en: "Lay-off: second man rolls it, first shoots / passes / dribbles" }],
          ["L1 + ✕|LB + A", { vi: "Người thứ nhất chuyền ngắn cho người thứ hai", en: "First taker passes short to the second" }],
          ["□ ✕|X A", { vi: "Giả sút (người thứ hai: giữ L2 trước)", en: "Fake shot (second man: hold L2 first)" }],
          ["○ ✕|B A", { vi: "Trick free kick (cấu hình Standard)", en: "Trick free kick (Standard layout)" }]
        ] }
      ] },
      { t: "tip", text: { vi: "Chọn người thứ hai **khác chân thuận**: người thứ nhất thuận trái thì người thứ hai thuận phải, đứng bên trái bóng. Hướng cong khác nhau nên đối phương khó đoán.", en: "Pick a second taker with the **other foot**: left-footed first, right-footed second standing on the left of the ball. Different curl directions keep them guessing." } },
      { t: "note", text: { vi: "PES Mastery nói hướng lên / xuống quyết định bên người thứ hai đứng. Phím có thể khác giữa Standard và Alternate: xem danh sách phím trong game.", en: "PES Mastery says up / down decides which side the second man stands. Keys may differ between Standard and Alternate: check the in-game list." } }
    ], src: ["konSet", "mgwSet", "pmFkE"] },
    { num: "4.6", icon: "🏃", title: { vi: "Đường chạy của đồng đội", en: "Team-mate runs" }, blocks: [
      { t: "dpad", groups: [
        { icon: "🎯", title: { vi: "Bước 1: {{D-pad ←}}", en: "Step 1: {{D-pad ←}}" }, up: { vi: "Dash: lao vào vòng cấm", en: "Dash: run into the box" }, down: { vi: "Far Target: mục tiêu cột xa", en: "Far Target: far-post target" }, left: { vi: "Dash and Hold: lao lên rồi giữ vị trí", en: "Dash and Hold: run, then hold" }, right: { vi: "Target Man: người cao làm mục tiêu", en: "Target Man: tall target" } }
      ] },
      { t: "warn", text: { vi: "Ý nghĩa suy ra từ tên; chưa có mô tả chi tiết. Xem bằng mắt trong Training.", en: "Meanings inferred from the names; no detailed description exists. Watch them in Training." } },
      { t: "tip", text: { vi: "Đá phạt xa (cú tạt): nhắm cầu thủ cao nhất, thường là tiền đạo cắm hoặc trung vệ.", en: "Long free kick (a cross): aim for your tallest player, usually the striker or a CB." } }
    ], src: ["konSet", "pmFkE", "pmFkOld"] }
  ]
};

GD_DATA.sp5 = {
  icon: "🧱", num: 5, short: { vi: "Đá phạt phòng ngự", en: "Defending free kicks" },
  title: { vi: "Đá phạt khi phòng ngự", en: "Defending free kicks" },
  lead: { vi: "Hàng rào, thủ môn, người chặn cột gần và phạt tạt.", en: "The wall, the keeper, the near-post blocker and crossed free kicks." },
  secs: [
    { num: "5.1", icon: "🧱", title: { vi: "Hàng rào", en: "The wall" }, blocks: [
      { t: "p", text: { vi: "Konami: cầu thủ trong hàng rào có thể nhảy hoặc lao ra chắn. Nhìn độ cao của bóng trước khi quyết định.", en: "Konami: wall players can jump or charge the shot. Read the ball height before deciding." } },
      { t: "controls", rows: [
        [{ vi: "Nhảy (giữ đến khi người sút đá): cú sút bổng qua hàng rào", en: "Jump (hold until the kick): shot curled over the wall" }, "□", "X", "🦘"],
        [{ vi: "Không nhảy (giữ): đối thủ có thể sút luồn dưới", en: "Stay down (hold): opponent may go under" }, "✕", "A", "🧍"],
        [{ vi: "Lao ra chắn (đúng lúc sút)", en: "Charge down (as he shoots)" }, "○", "B", "🏃"],
        [{ vi: "Thêm / bớt người trong hàng rào (chưa xác nhận)", en: "Add / remove wall players (unconfirmed)" }, "L2 + ↑ / ↓", "LT + ↑ / ↓", "➕"]
      ] },
      { t: "warn", title: { vi: "Nguồn mâu thuẫn", en: "Sources conflict" }, text: { vi: "FIFPlay và Magic Game World ghi như bảng. Một bài Reddit nói nút nhảy là nút trượt tắc ({{○}}); hướng dẫn bàn phím Steam nói giữ {{B}} (Xbox). Hãy tự thử trong Training.", en: "FIFPlay and Magic Game World list it as above. A Reddit thread says jump is the slide-tackle button ({{○}}); the Steam keyboard guide says hold {{B}} (Xbox). Test it in Training." } },
      { t: "tip", text: { vi: "PES Mastery: chống bóng cong hiệu quả nhất là **lao ra + nhảy** cùng lúc. Không chặn được cú sát đất, nhưng cú đó ít mạnh và thủ môn xử lý được.", en: "PES Mastery: the best counter to a curler is **charge + jump** together. It can't stop a grounder, but those are weak and the keeper handles them." } }
    ], src: ["konSet", "fifCtl", "mgwSet", "wepesFkDef", "steam", "pmFk"] },
    { num: "5.2", icon: "🧤", title: { vi: "Thủ môn", en: "The keeper" }, blocks: [
      { t: "list", items: [
        { icon: "△", text: { vi: "Giữ {{△|Y}} cùng lúc cú sút: thủ môn dịch về **cột gần**, đoán bóng bay hướng đó. Giữ đến khi người sút đá.", en: "Hold {{△|Y}} as the kick comes: the keeper shifts to the **near post**, expecting it there. Hold until the kick." } },
        { icon: "🕹️", text: { vi: "Tự điều khiển: {{L1 + R3|LB + RS}}. Đứng giữa khung thành, chỉ lao ra góc khi bóng đi về hướng đó. Chuyển sang thủ môn đúng lúc người sút bắt đầu động tác.", en: "Manual: {{L1 + R3|LB + RS}}. Stay central, only dive when the ball goes that way. Switch to the keeper as the kicker starts his motion." } },
        { icon: "😄", text: { vi: "Đá phạt gần: có người đặt thủ môn vào hàng rào (mẹo vui trên diễn đàn, không rõ hiệu quả).", en: "Close free kick: some put the keeper in the wall (forum joke, effect unknown)." } },
        { icon: "🤖", text: { vi: "AI đối thủ thường nhắm cột gần, giữ {{△|Y}} thường đủ. Với người thật, tự điều khiển thủ môn.", en: "The AI usually aims near post, so holding {{△|Y}} is often enough. Against humans, control the keeper yourself." } }
      ] }
    ], src: ["konSet", "mcGk", "wepesFkDef"] },
    { num: "5.3", icon: "🚧", title: { vi: "Người chặn cột gần", en: "Near-post blocker" }, blocks: [
      { t: "p", text: { vi: "Chọn một cầu thủ chạy đến cột gần trước khi đá, giữ nút sút khi bóng bay: bóng về cột gần thì người đó đánh đầu phá.", en: "Run a player to the near post before the kick and hold shoot as the ball comes: if it goes near post he heads it clear." } },
      { t: "warn", text: { vi: "Nếu đối phương đá gián tiếp, cầu thủ của bạn đứng trên đường biên ngang khiến đối thủ không còn việt vị. Tình huống gián tiếp gần khung thành hiếm gặp.", en: "If they play it indirectly, your man on the goal line keeps everyone onside. Indirect kicks near goal are rare though." } }
    ], src: ["pmFk"] },
    { num: "5.4", icon: "🎯", title: { vi: "Phòng ngự phạt tạt", en: "Defending crossed free kicks" }, blocks: [
      { t: "p", text: { vi: "Bấm {{D-pad ←}} rồi chọn **Mixed** ({{↑}}), **Man-to-Man** ({{←}}) hoặc **Zonal** ({{→}}), giống phạt góc. Nguyên tắc ở mục 3.2 và 3.3 áp dụng tương tự.", en: "Press {{D-pad ←}}, then **Mixed** ({{↑}}), **Man-to-Man** ({{←}}) or **Zonal** ({{→}}), as for corners. The principles in 3.2 and 3.3 apply." } },
      { t: "go", go: "setpiece:2", icon: "🛡️", text: { vi: "Phần 3: Phạt góc khi phòng ngự", en: "Part 3: Defending corners" } }
    ], src: ["konSet"] }
  ]
};
