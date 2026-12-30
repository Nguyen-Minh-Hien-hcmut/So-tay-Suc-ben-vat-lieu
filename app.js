(function () {
  'use strict';

  var STORAGE_KEYS = {
    CHECKLIST: 'sbvl_ci2007_checklist_v1',
    TRAPS: 'sbvl_ci2007_traps_v1',
    DONE_EXERCISES: 'sbvl_ci2007_done_ex_v1',
    ACTIVE_TAB: 'sbvl_ci2007_active_tab_v1'
  };

  // =========================================================
  // DATA 1: LỘ TRÌNH 4.5 GIỜ & CHECKLIST (5 CHẶNG)
  // =========================================================
  var ROADMAP_STAGES = [
    {
      id: 'stage-1',
      time: 'Chặng 1 • 0:00 – 0:45 (45 phút)',
      title: 'Nắm Quy Ước Dấu HCMUT & Đổi Đơn Vị Chuẩn',
      target: 'Mục tiêu: Không bao giờ mất điểm oan vì vẽ ngược $M_x$ hay quên nhân $100$',
      jumpTab: 'reference',
      jumpLabel: 'Mở Tab Tra Cứu 3 Giây →',
      tasks: [
        { id: 's1-t1', text: 'Thuộc bảng đổi đơn vị hệ chuẩn $\\text{kN} - \\text{cm}$: đặc biệt $1\\text{ kNm} = 100\\text{ kN}\\cdot\\text{cm}$ và $1\\text{ m} = 100\\text{ cm}$.' },
        { id: 's1-t2', text: 'Nhớ quy ước dấu HCMUT: $Q_y$ dương vẽ LÊN; $M_x$ LUÔN vẽ về phía THỚ CĂNG ($+$ dưới, $-$ trên).' },
        { id: 's1-t3', text: 'Nắm 4 quy tắc vẽ nhanh BĐNL từ trái sang phải (bước nhảy $P$, $M_0$, parabol hứng $q$, cực trị nơi $Q_y = 0$).' },
        { id: 's1-t4', text: 'Thuộc lòng Khung 5 bước trình bày tự luận để giữ $70\\text{–}80\\%$ điểm phương pháp.' }
      ]
    },
    {
      id: 'stage-2',
      time: 'Chặng 2 • 0:45 – 2:00 (75 phút)',
      title: 'Câu 1 (Ưu tiên số 1 • 4.5–5.0đ): Uốn Phẳng & Mặt Cắt Chữ T',
      target: 'Mục tiêu: Giải trơn tru Câu 1 từ đầu đến cuối trong 35 phút',
      jumpTab: 'practice',
      jumpFilter: 'cau1',
      jumpLabel: 'Làm Bài 1 & Bài 2 ngay →',
      tasks: [
        { id: 's2-t1', text: 'Tự tay giải lại Bài 1 (Đề CK HK243 — Câu 1) ra giấy theo đủ 5 bước tự luận.' },
        { id: 's2-t2', text: 'Tự tay giải lại Bài 2 (Đề CK HK231 — Câu 1 công xôn), lưu ý bẫy phản lực $V_C$ âm.' },
        { id: 's2-t3', text: 'Thuộc thần chú Steiner: "Cạnh nào VUÔNG GÓC với trục $x$ thì mũ 3" và cách chia chữ T từ mép đáy.' },
        { id: 's2-t4', text: 'Nhớ kiểm tra ứng suất pháp ở CẢ 2 miền $M_{\\max}^+$ và $M_{\\max}^-$ khi mặt cắt chữ T không đối xứng.' },
        { id: 's2-t5', text: 'Thuộc mẹo tính nhanh $S_x^{\\max}$ tại ĐTH chữ T: lấy phần bụng dưới ĐTH ($b_{\\text{bụng}} \\cdot y_c^2 / 2$).' }
      ]
    },
    {
      id: 'stage-3',
      time: 'Chặng 3 • 2:00 – 3:30 (90 phút)',
      title: 'Câu 2 (Ưu tiên số 2 • 2.5–3.0đ): Lực Phức Tạp & Xoắn',
      target: 'Mục tiêu: Nhận diện đúng dạng và viết đúng PT đường trung hòa / thuyết bền trong 25 phút',
      jumpTab: 'practice',
      jumpFilter: 'cau2',
      jumpLabel: 'Làm Bài 3, 4, 5 ngay →',
      tasks: [
        { id: 's3-t1', text: 'Tự giải Bài 3 (Đề CK HK231 — Câu 2): Kéo + Uốn xiên, viết PT ĐTH, tìm $K_1, K_2$ và kiểm tra bền vật liệu giòn.' },
        { id: 's3-t2', text: 'Tự giải Bài 4 (Đề CK HK243 — Câu 2): Vẽ BĐNL $M_z$ từ đầu tự do, tính $\\tau_{\\max}$ và góc xoắn $\\varphi$ ($\\text{rad}$).' },
        { id: 's3-t3', text: 'Tự giải Bài 5 (Mẫu Câu 2D): Uốn + Xoắn thanh tròn theo Thuyết bền 3 ($M_z^2$) và Thuyết bền 4 ($0.75 M_z^2$).' },
        { id: 's3-t4', text: 'Phân biệt rạch ròi điều kiện bền: Vật liệu giòn (kiểm tra cả $[\\sigma]_k$ và $[\\sigma]_n$) vs Vật liệu dẻo ($[\\sigma]$).' }
      ]
    },
    {
      id: 'stage-4',
      time: 'Chặng 4 • 3:30 – 4:15 (45 phút)',
      title: 'Câu 3 (15% Dự phòng • 2.5đ): Ổn Định & Thanh Tuyệt Đối Cứng',
      target: 'Mục tiêu: Vớt chắc 1.5–2.0đ trong 15 phút chỉ với 4 công thức vàng',
      jumpTab: 'practice',
      jumpFilter: 'cau3',
      jumpLabel: 'Làm Bài 6 ngay →',
      tasks: [
        { id: 's4-t1', text: 'Tự giải Bài 6 (Đề CK HK231 — Câu 3): Cắt thanh $OH$, viết $\\sum M_B = 0$ tìm nội lực nén $N_{OH}$.' },
        { id: 's4-t2', text: 'Thuộc hệ số $\\mu$ (2 đầu khớp $\\mu = 1$) và $r_{\\min}$ (tròn $d/4$, vuông $a/\\sqrt{12}$) để tính độ mảnh $\\lambda = \\mu L / r_{\\min}$.' },
        { id: 's4-t3', text: 'Luyện bấm máy nội suy tuyến tính hệ số uốn dọc $\\varphi$ và giải bất phương trình tìm $[q]$.' },
        { id: 's4-t4', text: 'Nắm công thức biến dạng $\\Delta L = |N|L/(EA)$ và tam giác đồng dạng quanh gối cố định để ăn thêm điểm chuyển vị.' }
      ]
    },
    {
      id: 'stage-5',
      time: 'Chặng 5 • 4:15 – 4:30 (15 phút)',
      title: 'Tổng Rà Soát 10 Bẫy Chết Người Trước Khi Vào Phòng Thi',
      target: 'Mục tiêu: Không mất bất kỳ 0.25đ ngớ ngẩn nào trong 90 phút thi',
      jumpTab: 'traps',
      jumpLabel: 'Mở Tab 10 Bẫy & Khung Tự Luận →',
      tasks: [
        { id: 's5-t1', text: 'Rà soát trọn vẹn 10 Bẫy Trừ Điểm ở Tab 4 và đánh dấu đã thuộc từng bẫy.' },
        { id: 's5-t2', text: 'Nhẩm lại trình tự làm bài 90 phút: 35p Câu 1 – 25p Câu 2 – 15p Câu 3 – 15p soát bẫy &amp; kiểm tra đơn vị.' }
      ]
    }
  ];

  // =========================================================
  // DATA 2: NGÂN HÀNG 6 BÀI TẬP TRỌNG TÂM (ĐỦ 6 BÀI CORE-DATA)
  // =========================================================
  var EXERCISES = [
    {
      id: 'ex1',
      category: 'cau1',
      code: 'Bài 1 • Đề CK HK243 (2024–2025) — Câu 1',
      title: 'Uốn phẳng dầm đơn giản + Mặt cắt ngang chữ T',
      scoreTag: '5.0 điểm',
      priorityTag: 'Ưu tiên số 1',
      priorityClass: 'pill-red',
      timeTarget: '35 phút',
      statementHtml:
        '<p>Dầm đơn giản $ABC$ có gối cố định tại $A$, gối di động tại $C$, nhịp $AB = L$, $BC = L$. Đoạn $AB$ chịu tải phân bố đều $q$ hướng xuống; tại $B$ chịu lực tập trung $P = 6qL$ hướng xuống; tại $C$ chịu ngẫu lực $M_0 = qL^2$ quay cùng chiều kim đồng hồ.</p>' +
        '<p>Mặt cắt ngang hình chữ T: cánh trên rộng $8 + 2 + 8 = 18\\text{ cm}$, dày $2\\text{ cm}$; bụng dưới rộng $2\\text{ cm}$, cao $32\\text{ cm}$. Cho $q = 2\\text{ kN/m}$, $L = 4\\text{ m}$.</p>' +
        '<ul><li>a) Vẽ biểu đồ nội lực $Q_y, M_x$.</li><li>b) Tính tọa độ trọng tâm $y_c$ và moment quán tính $I_x$.</li><li>c) Tính $\\sigma_{\\max}, \\sigma_{\\min}$ và $\\tau_{\\max}$.</li></ul>',
      diagramCaption: 'Sơ đồ dầm đơn giản ABC và mặt cắt ngang chữ T (đơn vị hình học: cm, nhịp: m)',
      diagramSvg:
        '<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ Bài 1">' +
        '  <defs>' +
        '    <marker id="arrDown1" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto"><polygon points="0,0 7,0 3.5,7" fill="#dc2626"/></marker>' +
        '    <marker id="arrUp1" markerWidth="7" markerHeight="7" refX="3.5" refY="1" orient="auto"><polygon points="0,7 7,7 3.5,0" fill="#059669"/></marker>' +
        '    <marker id="arrCw1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill="#7c3aed"/></marker>' +
        '  </defs>' +
        '  <!-- Beam ABC -->' +
        '  <line x1="45" y1="120" x2="325" y2="120" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>' +
        '  <!-- Pin A -->' +
        '  <polygon points="45,123 35,142 55,142" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>' +
        '  <line x1="30" y1="142" x2="60" y2="142" stroke="#0f172a" stroke-width="2"/>' +
        '  <text x="45" y="160" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">A</text>' +
        '  <!-- Roller C -->' +
        '  <polygon points="325,123 315,140 335,140" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>' +
        '  <circle cx="319" cy="145" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>' +
        '  <circle cx="331" cy="145" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>' +
        '  <line x1="310" y1="150" x2="340" y2="150" stroke="#0f172a" stroke-width="2"/>' +
        '  <text x="325" y="166" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">C</text>' +
        '  <!-- Point B -->' +
        '  <circle cx="185" cy="120" r="3.5" fill="#0f172a"/>' +
        '  <text x="185" y="140" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">B</text>' +
        '  <!-- Distributed load q on AB -->' +
        '  <rect x="45" y="84" width="140" height="32" fill="#fee2e2" opacity="0.45"/>' +
        '  <line x1="45" y1="84" x2="185" y2="84" stroke="#dc2626" stroke-width="2"/>' +
        '  <line x1="55" y1="84" x2="55" y2="112" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrDown1)"/>' +
        '  <line x1="85" y1="84" x2="85" y2="112" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrDown1)"/>' +
        '  <line x1="115" y1="84" x2="115" y2="112" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrDown1)"/>' +
        '  <line x1="145" y1="84" x2="145" y2="112" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrDown1)"/>' +
        '  <line x1="175" y1="84" x2="175" y2="112" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrDown1)"/>' +
        '  <text x="115" y="75" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">q = 2 kN/m</text>' +
        '  <!-- Force P at B -->' +
        '  <line x1="185" y1="42" x2="185" y2="110" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arrDown1)"/>' +
        '  <text x="185" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">P = 6qL = 48 kN</text>' +
        '  <!-- Moment M0 at C (clockwise) -->' +
        '  <path d="M 307 102 A 20 20 0 1 1 341 132" fill="none" stroke="#7c3aed" stroke-width="2.3" marker-end="url(#arrCw1)"/>' +
        '  <text x="325" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#7c3aed">M₀ = qL² = 32 kNm</text>' +
        '  <!-- Dimensions -->' +
        '  <line x1="45" y1="184" x2="185" y2="184" stroke="#475569" stroke-width="1.4"/>' +
        '  <line x1="185" y1="184" x2="325" y2="184" stroke="#475569" stroke-width="1.4"/>' +
        '  <line x1="45" y1="178" x2="45" y2="190" stroke="#475569" stroke-width="1.4"/>' +
        '  <line x1="185" y1="178" x2="185" y2="190" stroke="#475569" stroke-width="1.4"/>' +
        '  <line x1="325" y1="178" x2="325" y2="190" stroke="#475569" stroke-width="1.4"/>' +
        '  <text x="115" y="202" text-anchor="middle" font-size="12" fill="#334155">L = 4 m</text>' +
        '  <text x="255" y="202" text-anchor="middle" font-size="12" fill="#334155">L = 4 m</text>' +
        '  <!-- T-section on right -->' +
        '  <line x1="378" y1="20" x2="378" y2="205" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
        '  <text x="468" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#0b4f8a">Mặt cắt chữ T</text>' +
        '  <polygon points="414,42 522,42 522,54 476,54 476,184 460,184 460,54 414,54" fill="#dbeafe" stroke="#0b4f8a" stroke-width="2"/>' +
        '  <text x="468" y="37" text-anchor="middle" font-size="11" fill="#0f172a">18 cm (8+2+8)</text>' +
        '  <text x="530" y="52" font-size="11" fill="#0f172a">2 cm</text>' +
        '  <text x="484" y="124" font-size="11" fill="#0f172a">h_bụng = 32 cm</text>' +
        '  <text x="468" y="200" text-anchor="middle" font-size="11" fill="#0f172a">b_bụng = 2 cm</text>' +
        '</svg>',
      steps: [
        {
          title: 'Bước 1: Quy đổi tải trọng & Tính phản lực liên kết',
          formula: 'Viết 3 phương trình cân bằng tĩnh học: $\\sum F_x = 0$, $\\sum M_A = 0$, $\\sum F_y = 0$.',
          convert: '$P = 6qL = 6 \\times 2 \\times 4 = 48\\text{ kN}$; $M_0 = qL^2 = 2 \\times 4^2 = 32\\text{ kNm}$; hợp lực tải phân bố $Q = qL = 2 \\times 4 = 8\\text{ kN}$.',
          substitute: 'Giả sử $V_A, V_C$ hướng lên, $H_A$ sang phải. $\\sum F_x = 0 \\implies H_A = 0$.<br>Phương trình chữ $\\sum M_A = 0$ (chiều dương cùng KĐH): $(qL)\\frac{L}{2} + PL + M_0 - V_C(2L) = 0$.<br>Thế số: $(8)\\cdot 2 + 48\\cdot 4 + 32 - V_C\\cdot 8 = 0 \\implies 240 - 8V_C = 0$.<br>$\\sum F_y = 0 \\implies V_A + 30 - 8 - 48 = 0$.',
          result: '$V_C = 30\\text{ kN}$ (hướng lên); $V_A = 26\\text{ kN}$ (hướng lên).',
          conclusion: 'Kiểm tra lại $\\sum M_C = 26\\times 8 - 8\\times 6 - 48\\times 4 + 32 = 208 - 48 - 192 + 32 = 0$ (Chính xác tuyệt đối!).',
          why: 'Nếu phản lực sai ngay từ đầu thì toàn bộ biểu đồ $Q_y, M_x$ và ứng suất phía sau đều sai theo. Vì vậy luôn dành 15 giây kiểm tra lại bằng $\\sum M_C = 0$ trước khi vẽ biểu đồ!',
          tip: 'Tính phản lực & BĐNL cứ giữ đơn vị mét (m) cho số nhỏ gọn, chỉ đổi sang cm ở bước tính ứng suất!'
        },
        {
          title: 'Bước 2: Vẽ biểu đồ nội lực $Q_y$ và $M_x$',
          formula: 'Liên hệ vi phân: $\\frac{dQ_y}{dz} = -q$, $\\frac{dM_x}{dz} = Q_y$. Vẽ $Q_y$ dương LÊN TRÊN; vẽ $M_x$ về PHÍA THỚ CĂNG ($+$ dưới, $-$ trên).',
          convert: 'Giữ đơn vị $Q_y$ là $\\text{kN}$, $M_x$ là $\\text{kNm}$.',
          substitute:
            '<strong>Biểu đồ $Q_y$:</strong><br>' +
            '• Đoạn $AB$ ($0\\le z\\le 4$): $Q_y(z) = V_A - qz = 26 - 2z$ (đường thẳng đi xuống). Tại $A^+$: $+26\\text{ kN}$; tại $B^-$: $26 - 8 = +18\\text{ kN}$.<br>' +
            '• Tại $B$: lực $P = 48\\text{ kN}$ hướng xuống $\\implies$ nhảy xuống thành $Q_B^+ = 18 - 48 = -30\\text{ kN}$.<br>' +
            '• Đoạn $BC$: $Q_y = -30\\text{ kN}$ (hằng số) đến $C^-$ gặp $V_C = +30\\text{ kN}$ khép về $0$.<br>' +
            '<strong>Biểu đồ $M_x$ (cộng diện tích $S_{Q_y}$ từ trái sang phải):</strong><br>' +
            '• $M_A = 0$. Đoạn $AB$ ($Q_y > 0$, hình thang đáy $+26$ và $+18$, cao $4$): $S_{Q_y(AB)} = \\frac{26+18}{2}\\times 4 = +88\\text{ kNm} \\implies M_B = 0 + 88 = +88\\text{ kNm}$ (căng dưới, vẽ xuống dưới; parabol bề lõm hướng lên hứng $q$).<br>' +
            '• Đoạn $BC$ (hình chữ nhật cao $-30$, rộng $4$): $S_{Q_y(BC)} = (-30)\\times 4 = -120\\text{ kNm} \\implies M_C^- = 88 - 120 = -32\\text{ kNm}$ (căng trên, vẽ lên trên). Tại $C$ gặp $M_0 = 32\\text{ kNm}$ quay cùng KĐH (làm căng thớ dưới ở mép trái sát $C$) $\\implies$ nhảy xuống $32\\text{ kNm}$ về $0$.',
          result: '$M_{\\max}^+ = +88\\text{ kNm}$ (tại $B$); $M_{\\max}^- = -32\\text{ kNm}$ (tại $C^-$); $|Q_y|_{\\max} = 30\\text{ kN}$ (trên $BC$).',
          conclusion: 'Biểu đồ khép về $0$ tại 2 đầu dầm. Điểm $M_x = 0$ trên $BC$ cách $B$ một đoạn $z_0 = \\frac{88}{30} = 2.93\\text{ m}$.',
          diagramCaption: 'Đáp án biểu đồ nội lực Q_y (kN) và M_x (kNm — vẽ về phía thớ căng) — Bài 1',
          diagramSvg:
            '<svg viewBox="0 0 520 250" xmlns="http://www.w3.org/2000/svg" aria-label="Đáp án BĐNL Bài 1">' +
            '  <!-- Guides -->' +
            '  <line x1="65" y1="20" x2="65" y2="232" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
            '  <line x1="255" y1="20" x2="255" y2="232" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
            '  <line x1="445" y1="20" x2="445" y2="232" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
            '  <text x="65" y="15" text-anchor="middle" font-size="12" font-weight="bold">A</text>' +
            '  <text x="255" y="15" text-anchor="middle" font-size="12" font-weight="bold">B</text>' +
            '  <text x="445" y="15" text-anchor="middle" font-size="12" font-weight="bold">C</text>' +
            '  <!-- Qy diagram -->' +
            '  <text x="26" y="76" font-size="12" font-weight="bold" fill="#0b4f8a">Q_y</text>' +
            '  <text x="16" y="90" font-size="10" fill="#64748b">(kN)</text>' +
            '  <line x1="55" y1="76" x2="460" y2="76" stroke="#0f172a" stroke-width="1.8"/>' +
            '  <polygon points="65,76 65,42 255,52 255,76" fill="#d1fae5" stroke="#059669" stroke-width="2"/>' +
            '  <polygon points="255,76 255,114 445,114 445,76" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
            '  <text x="72" y="38" font-size="11" font-weight="bold" fill="#059669">+26</text>' +
            '  <text x="248" y="47" text-anchor="end" font-size="11" font-weight="bold" fill="#059669">+18</text>' +
            '  <text x="262" y="126" font-size="11" font-weight="bold" fill="#dc2626">−30</text>' +
            '  <text x="438" y="126" text-anchor="end" font-size="11" font-weight="bold" fill="#dc2626">−30</text>' +
            '  <text x="155" y="67" text-anchor="middle" font-size="11" font-weight="bold" fill="#059669">+</text>' +
            '  <text x="350" y="99" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">−</text>' +
            '  <!-- Mx diagram (tension side: + below, - above) -->' +
            '  <text x="24" y="168" font-size="12" font-weight="bold" fill="#0b4f8a">M_x</text>' +
            '  <text x="14" y="182" font-size="10" fill="#64748b">(kNm)</text>' +
            '  <line x1="55" y1="168" x2="460" y2="168" stroke="#0f172a" stroke-width="1.8"/>' +
            '  <!-- AB parabola concave up from (65,168) down to (255,222): control point below chord -->' +
            '  <path d="M 65 168 Q 160 202 255 222 L 255 168 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
            '  <!-- BC straight line from (255,222) up to (445,148) crossing zero at z0=2.93m (255+139=394) -->' +
            '  <polygon points="255,168 255,222 394,168" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
            '  <polygon points="394,168 445,148 445,168" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
            '  <text x="255" y="236" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">+88 (căng dưới)</text>' +
            '  <text x="445" y="142" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#b45309">−32 (căng trên)</text>' +
            '  <text x="392" y="182" text-anchor="middle" font-size="10" fill="#334155">z₀=2.93m</text>' +
            '  <text x="454" y="159" font-size="10" font-weight="bold" fill="#7c3aed">nhảy M₀=32</text>' +
            '</svg>',
          why: 'Thống nhất dùng phương pháp cộng diện tích $S_{Q_y}$ ($M_{\\text{sau}} = M_{\\text{trước}} + S_{Q_y}$) giúp tính cực nhanh mà vẫn có thể kiểm tra chéo bằng cách mặt cắt ($M_B = V_A\\cdot 4 - q\\cdot 4\\cdot 2 = 26\\times 4 - 16 = +88\\text{ kNm}$). Ngẫu lực $M_0$ quay cùng KĐH làm căng thớ dưới ở bên trái sát $C$, nên đi từ trái sang phải biểu đồ nhảy xuống $+32$ về $0$.',
          trap: 'Ngẫu lực $M_0$ tại $C$ quay cùng chiều KĐH sẽ làm biểu đồ $M_x$ nhảy XUỐNG DƯỚI (theo chiều dương $M_x$), vừa khít đưa $-32$ về $0$. Nhiều bạn nhảy ngược lên thành $-64$ là sai!'
        },
        {
          title: 'Bước 3: Đặc trưng hình học mặt cắt chữ T ($y_c, I_x$)',
          formula: '$y_c = \\frac{\\sum A_i y_i}{\\sum A_i}$; $\\quad I_x = \\sum_{i=1}^2 \\left(\\frac{b_i h_i^3}{12} + A_i (y_i - y_c)^2\\right)$.',
          convert: 'Chọn trục chuẩn $x_0$ trùng mép đáy dưới, chiều $y$ hướng lên trên (đơn vị $\\text{cm}$):<br>• Hình 1 (cánh trên $18\\times 2$): $A_1 = 36\\text{ cm}^2$, $y_1 = 32 + 1 = 33\\text{ cm}$.<br>• Hình 2 (bụng dưới $2\\times 32$): $A_2 = 64\\text{ cm}^2$, $y_2 = \\frac{32}{2} = 16\\text{ cm}$.',
          substitute:
            '$A = 36 + 64 = 100\\text{ cm}^2$.<br>' +
            '$y_c = \\frac{36\\times 33 + 64\\times 16}{100} = \\frac{1188 + 1024}{100} = 22.12\\text{ cm}$.<br>' +
            '$y_{\\text{dưới}} = 22.12\\text{ cm}$; $\\quad y_{\\text{trên}} = 34 - 22.12 = 11.88\\text{ cm}$.<br>' +
            '$I_x = \\left(\\frac{18\\times 2^3}{12} + 36(33 - 22.12)^2\\right) + \\left(\\frac{2\\times 32^3}{12} + 64(16 - 22.12)^2\\right) = (12 + 4261.48) + (5461.33 + 2397.08)$.',
          result: '$y_c = 22.12\\text{ cm}$ (từ đáy); $\\quad I_x = 12131.89\\text{ cm}^4$.',
          conclusion: 'Trục trung hòa nằm trong phần bụng (vì $y_c = 22.12 < 32\\text{ cm}$), thớ dưới xa ĐTH hơn thớ trên ($22.12 > 11.88\\text{ cm}$).',
          why: 'Công thức Steiner dời trục quán tính của từng hình chữ nhật con về trục trung hòa chung $x$. Luôn lấy mép đáy dưới làm gốc chuẩn giúp $y_1, y_2$ toàn số dương, tránh nhầm dấu.',
          trap: 'Rất hay bấm nhầm $b_i h_i^3 / 12$ thành $h_i b_i^3 / 12$! Nhớ thần chú: "Cạnh nào VUÔNG GÓC với trục $x$ thì mũ 3!" (Cánh $18\\times 2$ thì $2^3$; bụng $2\\times 32$ thì $32^3$).'
        },
        {
          title: 'Bước 4: Tính ứng suất pháp cực trị $\\sigma_{\\max}, \\sigma_{\\min}$',
          formula: '$\\sigma = \\pm \\frac{|M_x|}{I_x} \\cdot |y|$ (dấu $+$ tại thớ căng, dấu $-$ tại thớ nén).',
          convert: '$M_B = +88\\text{ kNm} = +8800\\text{ kN}\\cdot\\text{cm}$; $\\quad M_C = -32\\text{ kNm} = -3200\\text{ kN}\\cdot\\text{cm}$.',
          substitute:
            '• <strong>Tại mặt cắt $B$</strong> ($M_B = +8800\\text{ kN}\\cdot\\text{cm}$ $\\implies$ căng dưới, nén trên):<br>' +
            '  $\\sigma_{\\text{dưới}}^{(B)} = +\\frac{8800}{12131.89}\\times 22.12 = +16.05\\text{ kN/cm}^2$ (kéo)<br>' +
            '  $\\sigma_{\\text{trên}}^{(B)} = -\\frac{8800}{12131.89}\\times 11.88 = -8.62\\text{ kN/cm}^2$ (nén)<br>' +
            '• <strong>Tại mặt cắt $C$</strong> ($M_C = -3200\\text{ kN}\\cdot\\text{cm}$ $\\implies$ căng trên, nén dưới):<br>' +
            '  $\\sigma_{\\text{trên}}^{(C)} = +\\frac{3200}{12131.89}\\times 11.88 = +3.13\\text{ kN/cm}^2$ (kéo)<br>' +
            '  $\\sigma_{\\text{dưới}}^{(C)} = -\\frac{3200}{12131.89}\\times 22.12 = -5.83\\text{ kN/cm}^2$ (nén)',
          result: '$\\sigma_{\\max} = +16.05\\text{ kN/cm}^2$ (thớ dưới tại $B$); $\\quad \\sigma_{\\min} = -8.62\\text{ kN/cm}^2$ (thớ trên tại $B$).',
          conclusion: 'So sánh cả 2 mặt cắt nguy hiểm $B$ và $C$, giá trị kéo và nén lớn nhất đều nằm tại mặt cắt $B$.',
          why: 'Với mặt cắt đối xứng (chữ nhật, chữ I đều) thì chỉ cần lấy $|M|_{\\max}$. Nhưng mặt cắt chữ T không đối xứng ($y_{\\text{dưới}} \\ne y_{\\text{trên}}$) nên $M^-$ đôi khi có thể tạo ra ứng suất kéo/nén lớn hơn ở thớ xa trục trung hòa!',
          trap: '[BẪY CHẾT NGƯỜI] Quên nhân 100 khi đổi $\\text{kNm} \\to \\text{kN}\\cdot\\text{cm}$ và bỏ qua không xét mặt cắt $C$ ($M_C = -32\\text{ kNm}$) sẽ bị trừ nặng điểm phương pháp!'
        },
        {
          title: 'Bước 5: Tính ứng suất tiếp cực đại $\\tau_{\\max}$ (Zhuravskii)',
          formula: '$\\tau_{\\max} = \\frac{|Q_y|_{\\max} \\cdot S_x^{\\max}}{I_x \\cdot b_{\\text{bụng}}}$, với $S_x^{\\max} = (b_{\\text{bụng}} \\cdot y_c) \\cdot \\frac{y_c}{2}$.',
          convert: '$|Q_y|_{\\max} = 30\\text{ kN}$ (trên $BC$), $b_{\\text{bụng}} = 2\\text{ cm}$, $y_c = 22.12\\text{ cm}$, $I_x = 12131.89\\text{ cm}^4$.',
          substitute:
            '$S_x^{\\max} = 2 \\times 22.12 \\times \\frac{22.12}{2} = 489.29\\text{ cm}^3$.<br>' +
            '$\\tau_{\\max} = \\frac{30 \\times 489.29}{12131.89 \\times 2}$.',
          result: '$\\tau_{\\max} = 0.605\\text{ kN/cm}^2$.',
          conclusion: '$\\tau_{\\max}$ xảy ra tại đường trung hòa (nằm trong phần bụng) trên đoạn $BC$.',
          why: 'Moment tĩnh $S_x^c$ đạt cực đại ngay tại đường trung hòa và bề rộng bụng $b_{\\text{bụng}} = 2\\text{ cm}$ nhỏ nhất tại đây nên $\\tau$ lớn nhất chắc chắn ở ĐTH.',
          tip: 'MẸO CỰC NHANH: Đừng tính $S_x$ bằng phần cánh phía trên (phải cộng 2 hình dễ sai). Hãy lấy phần bụng phía DƯỚI đường trung hòa chỉ có 1 hình chữ nhật $2 \\times 22.12$, kết quả luôn bằng nhau!'
        }
      ]
    },
    {
      id: 'ex2',
      category: 'cau1',
      code: 'Bài 2 • Đề CK HK231 — Câu 1',
      title: 'Uốn phẳng dầm công xôn bên trái + Mặt cắt chữ T',
      scoreTag: '5.0 điểm',
      priorityTag: 'Ưu tiên số 1',
      priorityClass: 'pill-red',
      timeTarget: '35 phút',
      statementHtml:
        '<p>Dầm $ABC$ có đoạn công xôn $AB = L$ (nằm bên trái gối cố định $B$), nhịp $BC = 2L$ (gối di động tại $C$). Đoạn $AB$ chịu tải phân bố đều $q$ hướng xuống và lực tập trung $P = 3qL$ tại $A$ hướng xuống.</p>' +
        '<p>Mặt cắt ngang chữ T: cánh trên rộng $22\\text{ cm}$ ($10 + 2 + 10$), dày $2\\text{ cm}$; bụng dưới rộng $2\\text{ cm}$, cao $26\\text{ cm}$. Cho $L = 2\\text{ m}$, $q = 5\\text{ kN/m}$.</p>' +
        '<ul><li>a) Tính phản lực &amp; vẽ biểu đồ $Q_y, M_x$.</li><li>b) Tìm trọng tâm &amp; $I_x$.</li><li>c) Tính $\\sigma_{\\max}, \\sigma_{\\min}$.</li><li>d) Tại mặt cắt có $Q_{\\max}$, tính $\\tau$ trên đường trung hòa.</li></ul>',
      diagramCaption: 'Sơ đồ dầm công xôn ABC (gối cố định B, gối di động C) và mặt cắt chữ T',
      diagramSvg:
        '<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ Bài 2">' +
        '  <defs>' +
        '    <marker id="arrDown2" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto"><polygon points="0,0 7,0 3.5,7" fill="#dc2626"/></marker>' +
        '  </defs>' +
        '  <line x1="48" y1="120" x2="338" y2="120" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>' +
        '  <circle cx="48" cy="120" r="3.5" fill="#0f172a"/>' +
        '  <text x="36" y="138" font-size="13" font-weight="bold" fill="#0f172a">A</text>' +
        '  <!-- Pin B -->' +
        '  <polygon points="145,123 135,142 155,142" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>' +
        '  <line x1="130" y1="142" x2="160" y2="142" stroke="#0f172a" stroke-width="2"/>' +
        '  <text x="145" y="160" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">B</text>' +
        '  <!-- Roller C -->' +
        '  <polygon points="338,123 328,140 348,140" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>' +
        '  <circle cx="332" cy="145" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>' +
        '  <circle cx="344" cy="145" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>' +
        '  <line x1="323" y1="150" x2="353" y2="150" stroke="#0f172a" stroke-width="2"/>' +
        '  <text x="338" y="166" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">C</text>' +
        '  <!-- Load q on AB -->' +
        '  <rect x="48" y="86" width="97" height="30" fill="#fee2e2" opacity="0.45"/>' +
        '  <line x1="48" y1="86" x2="145" y2="86" stroke="#dc2626" stroke-width="2"/>' +
        '  <line x1="65" y1="86" x2="65" y2="112" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrDown2)"/>' +
        '  <line x1="95" y1="86" x2="95" y2="112" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrDown2)"/>' +
        '  <line x1="125" y1="86" x2="125" y2="112" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrDown2)"/>' +
        '  <text x="97" y="76" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">q = 5 kN/m</text>' +
        '  <!-- P at A -->' +
        '  <line x1="48" y1="42" x2="48" y2="110" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arrDown2)"/>' +
        '  <text x="72" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">P = 3qL = 30 kN</text>' +
        '  <!-- Dimensions -->' +
        '  <line x1="48" y1="184" x2="338" y2="184" stroke="#475569" stroke-width="1.4"/>' +
        '  <line x1="48" y1="178" x2="48" y2="190" stroke="#475569" stroke-width="1.4"/>' +
        '  <line x1="145" y1="178" x2="145" y2="190" stroke="#475569" stroke-width="1.4"/>' +
        '  <line x1="338" y1="178" x2="338" y2="190" stroke="#475569" stroke-width="1.4"/>' +
        '  <text x="96" y="202" text-anchor="middle" font-size="12" fill="#334155">L = 2 m</text>' +
        '  <text x="241" y="202" text-anchor="middle" font-size="12" fill="#334155">2L = 4 m</text>' +
        '  <!-- T-section -->' +
        '  <line x1="378" y1="20" x2="378" y2="205" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
        '  <text x="468" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="#0b4f8a">Mặt cắt chữ T</text>' +
        '  <polygon points="406,46 530,46 530,58 476,58 476,182 460,182 460,58 406,58" fill="#dbeafe" stroke="#0b4f8a" stroke-width="2"/>' +
        '  <text x="468" y="40" text-anchor="middle" font-size="11" fill="#0f172a">22 cm (10+2+10)</text>' +
        '  <text x="536" y="56" font-size="11" fill="#0f172a">2 cm</text>' +
        '  <text x="484" y="124" font-size="11" fill="#0f172a">h_bụng = 26 cm</text>' +
        '  <text x="468" y="198" text-anchor="middle" font-size="11" fill="#0f172a">b_bụng = 2 cm</text>' +
        '</svg>',
      steps: [
        {
          title: 'Bước 1: Tính phản lực tại gối $B$ và $C$',
          formula: '$\\sum F_x = 0$, $\\quad \\sum M_B = 0$, $\\quad \\sum F_y = 0$.',
          convert: '$P = 3qL = 3\\times 5\\times 2 = 30\\text{ kN}$; hợp lực tải $q$ trên $AB$: $Q = qL = 5\\times 2 = 10\\text{ kN}$.',
          substitute:
            'Giả sử $V_B, V_C$ hướng lên trên. Chọn chiều dương lấy moment quanh $B$ là <strong>cùng chiều KĐH</strong>:<br>' +
            '• $P=30\\text{ kN}$ và $Q=10\\text{ kN}$ ở bên trái $B$, hướng xuống $\\implies$ làm dầm quay <strong>ngược KĐH</strong> quanh $B$ (mang dấu $-$).<br>' +
            '• $V_C$ giả sử hướng lên ở bên phải $B$ $\\implies$ cũng quay <strong>ngược KĐH</strong> quanh $B$ (mang dấu $-$).<br>' +
            '$\\sum M_B = 0 \\implies -30(2) - 10(1) - V_C(4) = 0 \\implies -70 - 4V_C = 0$.<br>' +
            '$\\sum F_y = 0 \\implies V_B + V_C - 30 - 10 = 0 \\implies V_B + (-17.5) - 40 = 0$.',
          result: '$V_C = -17.5\\text{ kN}$ (hướng <strong>XUỐNG</strong>); $\\quad V_B = 57.5\\text{ kN}$ (hướng lên).',
          conclusion: 'Gối $C$ có xu hướng bị nhấc bổng lên nên phản lực $V_C$ phải hướng xuống giữ dầm lại.',
          why: 'Khi công xôn bên trái bị đè xuống bởi $P$ và $q$, đầu bên phải $C$ bị bênh lên như bập bênh. Lấy $\\sum M_B = 0$ tại gối $B$ giúp triệt tiêu $V_B$ và tìm thẳng $V_C$ chỉ trong 1 dòng.',
          trap: '[BẪY TRỪ ĐIỂM] Rất nhiều bạn thấy ra $V_C = -17.5\\text{ kN}$ tưởng tính nhầm rồi tự ý đổi dấu thành dương, làm sai luôn đoạn $BC$!'
        },
        {
          title: 'Bước 2: Vẽ biểu đồ nội lực $Q_y$ và $M_x$',
          formula: 'Vẽ từ trái sang phải ($A \\to B \\to C$). Nhớ $M_x$ căng đâu vẽ đó.',
          convert: 'Đơn vị: $Q_y$ ($\\text{kN}$), $M_x$ ($\\text{kNm}$).',
          substitute:
            '<strong>Biểu đồ $Q_y$:</strong><br>' +
            '• Tại $A^+$: lực $P = 30\\text{ kN}$ hướng xuống $\\implies$ nhảy xuống $-30\\text{ kN}$.<br>' +
            '• Đoạn $AB$: đi thẳng xuống thêm $qL = 10\\text{ kN} \\implies Q_B^- = -30 - 10 = -40\\text{ kN}$.<br>' +
            '• Tại $B$: gặp $V_B = +57.5\\text{ kN}$ hướng lên $\\implies$ nhảy lên $Q_B^+ = -40 + 57.5 = +17.5\\text{ kN}$.<br>' +
            '• Đoạn $BC$: hằng số $+17.5\\text{ kN}$ tới $C^-$, gặp $V_C = 17.5\\text{ kN}$ hướng xuống khép về $0$.<br>' +
            '<strong>Biểu đồ $M_x$ (cộng diện tích $S_{Q_y}$ từ trái sang phải):</strong><br>' +
            '• $M_A = 0$. Đoạn $AB$ (hình thang đáy $-30$ và $-40$, cao $2$): $S_{Q_y(AB)} = \\frac{-30 + (-40)}{2}\\times 2 = -70\\text{ kNm} \\implies M_B = -70\\text{ kNm}$ (căng thớ trên, vẽ <strong>LÊN TRÊN</strong>; parabol bề lõm hướng lên hứng $q$).<br>' +
            '• Đoạn $BC$ (hình chữ nhật cao $+17.5$, rộng $4$): $S_{Q_y(BC)} = +17.5\\times 4 = +70\\text{ kNm} \\implies M_C = -70 + 70 = 0$.',
          result: '$|M_x|_{\\max} = 70\\text{ kNm}$ ($M_B = -70\\text{ kNm}$, căng thớ trên); $\\quad |Q_y|_{\\max} = 40\\text{ kN}$ (tại $B^-$).',
          conclusion: 'Toàn bộ dầm $ABC$ chỉ chịu $M_x \\le 0$ (căng thớ trên, nén thớ dưới) trên cả hai đoạn.',
          diagramCaption: 'Đáp án biểu đồ nội lực Q_y (kN) và M_x (kNm — vẽ về phía thớ căng) — Bài 2',
          diagramSvg:
            '<svg viewBox="0 0 520 240" xmlns="http://www.w3.org/2000/svg" aria-label="Đáp án BĐNL Bài 2">' +
            '  <line x1="70" y1="20" x2="70" y2="225" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
            '  <line x1="200" y1="20" x2="200" y2="225" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
            '  <line x1="460" y1="20" x2="460" y2="225" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
            '  <text x="70" y="15" text-anchor="middle" font-size="12" font-weight="bold">A</text>' +
            '  <text x="200" y="15" text-anchor="middle" font-size="12" font-weight="bold">B</text>' +
            '  <text x="460" y="15" text-anchor="middle" font-size="12" font-weight="bold">C</text>' +
            '  <!-- Qy -->' +
            '  <text x="26" y="76" font-size="12" font-weight="bold" fill="#0b4f8a">Q_y</text>' +
            '  <text x="16" y="90" font-size="10" fill="#64748b">(kN)</text>' +
            '  <line x1="60" y1="76" x2="475" y2="76" stroke="#0f172a" stroke-width="1.8"/>' +
            '  <polygon points="70,76 70,104 200,114 200,76" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
            '  <polygon points="200,76 200,56 460,56 460,76" fill="#d1fae5" stroke="#059669" stroke-width="2"/>' +
            '  <text x="76" y="117" font-size="11" font-weight="bold" fill="#dc2626">−30</text>' +
            '  <text x="194" y="128" text-anchor="end" font-size="11" font-weight="bold" fill="#dc2626">−40</text>' +
            '  <text x="206" y="51" font-size="11" font-weight="bold" fill="#059669">+17.5</text>' +
            '  <text x="454" y="51" text-anchor="end" font-size="11" font-weight="bold" fill="#059669">+17.5</text>' +
            '  <!-- Mx -->' +
            '  <text x="24" y="205" font-size="12" font-weight="bold" fill="#0b4f8a">M_x</text>' +
            '  <text x="14" y="219" font-size="10" fill="#64748b">(kNm)</text>' +
            '  <line x1="60" y1="205" x2="475" y2="205" stroke="#0f172a" stroke-width="1.8"/>' +
            '  <path d="M 70 205 Q 135 190 200 148 L 200 205 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
            '  <polygon points="200,205 200,148 460,205" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
            '  <text x="200" y="140" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#b45309">−70 (căng trên)</text>' +
            '  <text x="460" y="220" text-anchor="middle" font-size="11" fill="#334155">0</text>' +
            '</svg>',
          why: 'Thống nhất phương pháp cộng diện tích $S_{Q_y}$ (hình thang trên $AB$ + hình chữ nhật trên $BC$) và kiểm tra chéo nhanh bằng mặt cắt tại $B$: $M_B = -P\\cdot 2 - (q\\cdot 2)\\cdot 1 = -60 - 10 = -70\\text{ kNm}$. Tổng diện tích bằng $0$ nên $M_C = 0$ (khép kín!).',
          tip: 'Mẹo nhớ parabol đoạn công xôn: luôn vẽ cong lồi về phía dưới (bề lõm hướng lên đón mũi tên $q$).'
        },
        {
          title: 'Bước 3: Tìm trọng tâm $y_c$ và moment quán tính $I_x$',
          formula: '$y_c = \\frac{A_1 y_1 + A_2 y_2}{A_1 + A_2}$; $\\quad I_x = \\sum \\left(\\frac{b_i h_i^3}{12} + A_i (y_i - y_c)^2\\right)$.',
          convert: 'Trục chuẩn $x_0$ ở mép đáy:<br>• Cánh trên ($22\\times 2$): $A_1 = 44\\text{ cm}^2$, $y_1 = 26 + 1 = 27\\text{ cm}$.<br>• Bụng dưới ($2\\times 26$): $A_2 = 52\\text{ cm}^2$, $y_2 = 13\\text{ cm}$.',
          substitute:
            '$A = 44 + 52 = 96\\text{ cm}^2$.<br>' +
            '$y_c = \\frac{44\\times 27 + 52\\times 13}{96} = \\frac{1188 + 676}{96} = 19.417\\text{ cm}$ (giữ 3 số lẻ khi thế tiếp).<br>' +
            '$y_{\\text{trên}} = 28 - 19.417 = 8.583\\text{ cm}$.<br>' +
            '$I_x = \\left(\\frac{22\\times 2^3}{12} + 44(27 - 19.417)^2\\right) + \\left(\\frac{2\\times 26^3}{12} + 52(13 - 19.417)^2\\right) = (14.67 + 2530.11) + (2929.33 + 2141.22)$.',
          result: '$y_c = 19.417\\text{ cm}$ (từ đáy); $\\quad y_{\\text{trên}} = 8.583\\text{ cm}$; $\\quad I_x = 7615.33\\text{ cm}^4$.',
          conclusion: 'Đường trung hòa vẫn nằm trong phần bụng ($19.42 < 26\\text{ cm}$).',
          why: 'Giữ thêm 1 chữ số lẻ (ví dụ $19.417$) trong lúc bấm máy tính giúp $I_x$ và $\\sigma$ không bị sai số tích lũy.',
          trap: 'Chú ý tổng chiều cao mặt cắt là $26 + 2 = 28\\text{ cm}$, nên $y_{\\text{trên}} = 28 - y_c$, đừng trừ nhầm từ $26$!'
        },
        {
          title: 'Bước 4: Tính $\\sigma_{\\max}, \\sigma_{\\min}$ và $\\tau$ trên đường trung hòa tại $B^-$',
          formula: '$\\sigma = \\pm \\frac{|M_x|}{I_x}|y|$; $\\quad \\tau_{\\max} = \\frac{|Q_y|_{\\max} S_x^{\\max}}{I_x b_{\\text{bụng}}}$.',
          convert: '$M_B = -70\\text{ kNm} = -7000\\text{ kN}\\cdot\\text{cm}$; $\\quad |Q_y|_{\\max} = 40\\text{ kN}$.',
          substitute:
            'Tại $B$ ($M_B < 0 \\implies$ <strong>căng thớ trên, nén thớ dưới</strong>):<br>' +
            '• $\\sigma_{\\max} = +\\frac{7000}{7615.33}\\times 8.583 = +7.89\\text{ kN/cm}^2$ (thớ trên).<br>' +
            '• $\\sigma_{\\min} = -\\frac{7000}{7615.33}\\times 19.417 = -17.85\\text{ kN/cm}^2$ (thớ dưới).<br>' +
            'Tại mặt cắt $B^-$ có $|Q_y|_{\\max} = 40\\text{ kN}$:<br>' +
            '• $S_x^{\\max} = 2\\times 19.417\\times \\frac{19.417}{2} = 377.01\\text{ cm}^3$.<br>' +
            '• $\\tau_{\\max} = \\frac{40\\times 377.01}{7615.33\\times 2}$.',
          result: '$\\sigma_{\\max} = +7.89\\text{ kN/cm}^2$; $\\quad \\sigma_{\\min} = -17.85\\text{ kN/cm}^2$; $\\quad \\tau_{\\max} = 0.99\\text{ kN/cm}^2$.',
          conclusion: 'Do $M_B < 0$, thớ dưới bị nén rất lớn ($-17.85\\text{ kN/cm}^2$) còn thớ trên chịu kéo ($+7.89\\text{ kN/cm}^2$).',
          why: 'Ở bài này $M_x$ âm nên thớ trên chịu kéo ($\\sigma_{\\max}$) và thớ dưới chịu nén ($\\sigma_{\\min}$). Đọc kỹ chiều căng từ biểu đồ $M_x$ để gán đúng dấu $+$ và $-$.',
          trap: '[BẪY TRỪ ĐIỂM] Rất nhiều thí sinh cứ mặc định "thớ dưới là $\\sigma_{\\max}$, thớ trên là $\\sigma_{\\min}$" như dầm đơn giản, dẫn đến gán nhầm dấu khi $M_x < 0$!'
        }
      ]
    },
    {
      id: 'ex3',
      category: 'cau2',
      code: 'Bài 3 • Đề CK HK231 — Câu 2',
      title: 'Thanh chịu lực phức tạp: Kéo lệch tâm / Kéo + Uốn xiên',
      scoreTag: '2.5 điểm',
      priorityTag: 'Ưu tiên số 2',
      priorityClass: 'pill-amber',
      timeTarget: '25 phút',
      statementHtml:
        '<p>Mặt cắt ngang hình chữ nhật $b = 15\\text{ cm}, h = 30\\text{ cm}$ chịu đồng thời lực dọc $N_z = 500\\text{ kN}$ (kéo), $M_x = 40\\text{ kNm}$ (căng miền $y > 0$), $M_y = 30\\text{ kNm}$ (căng miền $x > 0$).</p>' +
        '<p>Biết ứng suất cho phép của vật liệu giòn: $[\\sigma]_k = 4\\text{ kN/cm}^2$, $[\\sigma]_n = 12\\text{ kN/cm}^2$.</p>' +
        '<ul><li>a) Viết phương trình đường trung hòa, vẽ ĐTH và biểu đồ phân bố $\\sigma$.</li><li>b) Tính $\\sigma_{\\max}, \\sigma_{\\min}$.</li><li>c) Kiểm tra điều kiện bền.</li></ul>',
      diagramCaption: 'Sơ đồ đề bài: Mặt cắt chữ nhật 15×30 cm chịu đồng thời N_z (kéo), M_x (căng y>0), M_y (căng x>0)',
      diagramSvg:
        '<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ đề bài Bài 3">' +
        '  <defs>' +
        '    <marker id="arrV3" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="#2563eb"/></marker>' +
        '  </defs>' +
        '  <!-- Cross section -->' +
        '  <rect x="105" y="32" width="84" height="156" fill="#f1f5f9" stroke="#0f172a" stroke-width="2.2"/>' +
        '  <line x1="55" y1="110" x2="245" y2="110" stroke="#64748b" stroke-width="1.3"/>' +
        '  <line x1="147" y1="14" x2="147" y2="206" stroke="#64748b" stroke-width="1.3"/>' +
        '  <text x="249" y="114" font-size="12" font-weight="bold" fill="#334155">x</text>' +
        '  <text x="153" y="21" font-size="12" font-weight="bold" fill="#334155">y</text>' +
        '  <circle cx="147" cy="110" r="5" fill="#059669"/>' +
        '  <circle cx="147" cy="110" r="2" fill="#fff"/>' +
        '  <text x="155" y="103" font-size="11" font-weight="bold" fill="#059669">N_z=500kN (kéo)</text>' +
        '  <!-- Dimensions -->' +
        '  <text x="147" y="204" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f172a">b = 15 cm</text>' +
        '  <text x="96" y="72" text-anchor="end" font-size="11.5" font-weight="bold" fill="#0f172a">h = 30 cm</text>' +
        '  <!-- Load info box on right -->' +
        '  <rect x="275" y="38" width="205" height="138" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>' +
        '  <text x="377" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#0b4f8a">Tải trọng tác dụng</text>' +
        '  <text x="290" y="88" font-size="11.5" fill="#059669" font-weight="bold">• N_z = +500 kN (kéo đều)</text>' +
        '  <text x="290" y="112" font-size="11.5" fill="#2563eb" font-weight="bold">• M_x = 40 kNm (căng y &gt; 0)</text>' +
        '  <text x="290" y="136" font-size="11.5" fill="#7c3aed" font-weight="bold">• M_y = 30 kNm (căng x &gt; 0)</text>' +
        '  <text x="290" y="160" font-size="11" fill="#475569">VL giòn: [σ]_k = 4; [σ]_n = 12 kN/cm²</text>' +
        '</svg>',
      steps: [
        {
          title: 'Bước 1: Quy đổi đơn vị & Đặc trưng hình học chữ nhật',
          formula: '$A = b\\cdot h$; $\\quad I_x = \\frac{bh^3}{12}$; $\\quad W_x = \\frac{bh^2}{6}$; $\\quad I_y = \\frac{hb^3}{12}$; $\\quad W_y = \\frac{hb^2}{6}$.',
          convert: '$N_z = +500\\text{ kN}$ (kéo); $\\quad M_x = 40\\text{ kNm} = 4000\\text{ kN}\\cdot\\text{cm}$; $\\quad M_y = 30\\text{ kNm} = 3000\\text{ kN}\\cdot\\text{cm}$.',
          substitute:
            '$A = 15\\times 30 = 450\\text{ cm}^2$.<br>' +
            '$I_x = \\frac{15\\times 30^3}{12} = 33750\\text{ cm}^4$; $\\quad W_x = \\frac{15\\times 30^2}{6} = 2250\\text{ cm}^3$.<br>' +
            '$I_y = \\frac{30\\times 15^3}{12} = 8437.5\\text{ cm}^4$; $\\quad W_y = \\frac{30\\times 15^2}{6} = 1125\\text{ cm}^3$.',
          result: '$A = 450\\text{ cm}^2$; $I_x = 33750\\text{ cm}^4$; $I_y = 8437.5\\text{ cm}^4$; $W_x = 2250\\text{ cm}^3$; $W_y = 1125\\text{ cm}^3$.',
          conclusion: 'Đủ thông số đồng nhất về $\\text{kN}$ và $\\text{cm}$ để lập công thức $\\sigma(x,y)$.',
          why: 'Trong uốn xiên, trục $y$ cũng chịu uốn bởi $M_y$, nên cạnh $b=15$ vuông góc với trục $y$ sẽ được mũ 3 trong $I_y = hb^3/12$.',
          trap: 'Hay nhầm $W_x$ và $W_y$! Cứ kiểm tra lại: $W_x = I_x / (h/2)$ và $W_y = I_y / (b/2)$.'
        },
        {
          title: 'Bước 2: Viết phương trình Đường Trung Hòa (ĐTH)',
          formula: '$\\sigma(x,y) = \\frac{N_z}{A} + \\frac{M_x}{I_x}y + \\frac{M_y}{I_y}x = 0$.',
          convert: 'Vì $N_z$ kéo ($+$), $M_x$ căng miền $y>0$ ($+$) và $M_y$ căng miền $x>0$ ($+$) nên cả 3 số hạng đều mang dấu $+$.',
          substitute:
            '$\\sigma(x,y) = \\frac{500}{450} + \\frac{4000}{33750}y + \\frac{3000}{8437.5}x = 1.111 + 0.1185 y + 0.3556 x = 0$.<br>' +
            '• Cho $y = 0 \\implies x_0 = -\\frac{1.111}{0.3556} = -3.125\\text{ cm} \\implies K_1(-3.125; 0)$.<br>' +
            '• Cho $x = 0 \\implies y_0 = -\\frac{1.111}{0.1185} = -9.375\\text{ cm} \\implies K_2(0; -9.375)$.',
          result: 'PT ĐTH: $1.111 + 0.1185y + 0.3556x = 0$, cắt 2 trục tại $K_1(-3.125; 0)$ và $K_2(0; -9.375)$.',
          conclusion: 'ĐTH đi qua góc phần tư thứ III và cắt ngang tiết diện (vì $|-3.125| < 7.5\\text{ cm}$ và $|-9.375| < 15\\text{ cm}$), chia tiết diện thành 2 miền kéo và nén.',
          why: '<strong>Cách nhìn dấu $M_x, M_y$:</strong> Đề cho $M_x$ căng miền $y>0$ nên số hạng $\\frac{M_x}{I_x}y$ mang dấu $+$ (tức khi $y>0$ gây kéo $+$, khi $y<0$ gây nén $-$). Tương tự $M_y$ căng miền $x>0$ nên $\\frac{M_y}{I_y}x$ mang dấu $+$. Biết $K_1, K_2$ giúp vẽ chính xác ĐTH dốc xuống sang phải!',
          tip: 'Mẹo kiểm tra nhanh ĐTH: vì $N_z$ gây kéo toàn mặt cắt nên ĐTH luôn bị đẩy LỆCH sang phía có ứng suất uốn NÉN (góc phần tư III).'
        },
        {
          title: 'Bước 3: Vẽ biểu đồ $\\sigma$, tính $\\sigma_{\\max}, \\sigma_{\\min}$ & Kiểm tra bền',
          formula: '$\\sigma_{\\max} = \\frac{N_z}{A} + \\frac{|M_x|}{W_x} + \\frac{|M_y|}{W_y}$; $\\quad \\sigma_{\\min} = \\frac{N_z}{A} - \\frac{|M_x|}{W_x} - \\frac{|M_y|}{W_y}$.',
          convert: 'Tọa độ 2 góc xa ĐTH nhất: $x_{\\max} = \\pm \\frac{b}{2} = \\pm 7.5\\text{ cm}$, $y_{\\max} = \\pm \\frac{h}{2} = \\pm 15\\text{ cm}$ (trong đó $W_x = \\frac{I_x}{y_{\\max}} = 2250\\text{ cm}^3$, $W_y = \\frac{I_y}{x_{\\max}} = 1125\\text{ cm}^3$).',
          substitute:
            '$\\sigma_{\\max} = \\frac{500}{450} + \\frac{4000}{2250} + \\frac{3000}{1125} = 1.111 + 1.778 + 2.667 = +5.56\\text{ kN/cm}^2$ (tại góc I: $+7.5; +15$).<br>' +
            '$\\sigma_{\\min} = 1.111 - 1.778 - 2.667 = -3.33\\text{ kN/cm}^2$ (tại góc III: $-7.5; -15$).<br>' +
            'Kiểm tra bền vật liệu giòn ($[\\sigma]_k = 4$, $[\\sigma]_n = 12\\text{ kN/cm}^2$):<br>' +
            '• Kéo: $\\sigma_{\\max} = 5.56\\text{ kN/cm}^2 > [\\sigma]_k = 4\\text{ kN/cm}^2$ (Không thỏa).<br>' +
            '• Nén: $|\\sigma_{\\min}| = 3.33\\text{ kN/cm}^2 \\le [\\sigma]_n = 12\\text{ kN/cm}^2$ (Thỏa).',
          result: '$\\sigma_{\\max} = +5.56\\text{ kN/cm}^2$; $\\quad \\sigma_{\\min} = -3.33\\text{ kN/cm}^2$.',
          conclusion: '<strong>Mặt cắt KHÔNG THỎA điều kiện bền</strong> (bị phá hoại kéo tại góc phần tư I: $x=+7.5, y=+15\\text{ cm}$).',
          diagramCaption: 'Đáp án Đường trung hòa qua K₁(-3.125; 0), K₂(0; -9.375) và biểu đồ σ chiếu vuông góc ĐTH',
          diagramSvg:
            '<svg viewBox="0 0 540 245" xmlns="http://www.w3.org/2000/svg" aria-label="Đáp án ĐTH và biểu đồ σ Bài 3">' +
            '  <!-- Cross section O=(125,92), scale 4px/cm => 60x120: x in [95,155], y in [32,152] -->' +
            '  <rect x="95" y="32" width="60" height="120" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>' +
            '  <line x1="65" y1="92" x2="185" y2="92" stroke="#64748b" stroke-width="1.2"/>' +
            '  <line x1="125" y1="16" x2="125" y2="168" stroke="#64748b" stroke-width="1.2"/>' +
            '  <text x="189" y="96" font-size="11" font-weight="bold" fill="#334155">x</text>' +
            '  <text x="130" y="22" font-size="11" font-weight="bold" fill="#334155">y</text>' +
            '  <!-- Projection lines parallel to NA (slope dX=1, dY=3) to baseline X+3Y=713.5 -->' +
            '  <line x1="95" y1="152" x2="111.25" y2="200.75" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3 3"/>' +
            '  <line x1="155" y1="32" x2="201.25" y2="170.75" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 3"/>' +
            '  <!-- Neutral Axis through K1(112.5,92), K2(125,129.5) down to P0(145,189.5) -->' +
            '  <line x1="88.5" y1="20" x2="145" y2="189.5" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 3"/>' +
            '  <circle cx="112.5" cy="92" r="3.5" fill="#dc2626"/>' +
            '  <circle cx="125" cy="129.5" r="3.5" fill="#dc2626"/>' +
            '  <text x="58" y="86" font-size="10" font-weight="bold" fill="#dc2626">K₁(-3.13;0)</text>' +
            '  <text x="131" y="133" font-size="10" font-weight="bold" fill="#dc2626">K₂(0;-9.38)</text>' +
            '  <!-- Baseline perpendicular to NA -->' +
            '  <line x1="94" y1="206.5" x2="216" y2="165.8" stroke="#0f172a" stroke-width="1.8"/>' +
            '  <!-- Stress polygons -->' +
            '  <polygon points="111.25,200.75 104.6,180.8 145,189.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>' +
            '  <polygon points="145,189.5 201.25,170.75 212.2,203.6" fill="#d1fae5" stroke="#059669" stroke-width="1.6"/>' +
            '  <circle cx="155" cy="32" r="4" fill="#059669"/>' +
            '  <circle cx="95" cy="152" r="4" fill="#2563eb"/>' +
            '  <text x="98" y="177" text-anchor="end" font-size="10.5" font-weight="bold" fill="#2563eb">−3.33</text>' +
            '  <text x="215" y="216" font-size="10.5" font-weight="bold" fill="#059669">+5.56</text>' +
            '  <text x="148" y="203" font-size="10" font-weight="bold" fill="#dc2626">0</text>' +
            '  <!-- Explanation box on right -->' +
            '  <line x1="258" y1="18" x2="258" y2="225" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
            '  <text x="396" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#0b4f8a">Cách dựng biểu đồ σ chuẩn</text>' +
            '  <text x="274" y="62" font-size="11" fill="#0f172a">1. Nối K₁(-3.13; 0) và K₂(0; -9.38) → ĐTH</text>' +
            '  <text x="274" y="84" font-size="11" fill="#0f172a">   (dốc xuống sang phải, qua góc phần tư III).</text>' +
            '  <text x="274" y="110" font-size="11" fill="#0f172a">2. Vẽ đường chuẩn ⊥ ĐTH ở bên ngoài hình.</text>' +
            '  <text x="274" y="136" font-size="11" fill="#0f172a">3. Từ 2 góc xa ĐTH nhất, kẻ 2 đường chiếu</text>' +
            '  <text x="274" y="156" font-size="11" fill="#0f172a">   // ĐTH xuống đường chuẩn.</text>' +
            '  <text x="274" y="182" font-size="11" font-weight="bold" fill="#059669">• Góc I (+7.5; +15): σ_max = +5.56 kN/cm² (kéo)</text>' +
            '  <text x="274" y="204" font-size="11" font-weight="bold" fill="#2563eb">• Góc III (-7.5; -15): σ_min = −3.33 kN/cm² (nén)</text>' +
            '</svg>',
          why: 'Vật liệu giòn chịu nén rất tốt ($12\\text{ kN/cm}^2$) nhưng chịu kéo kém ($4\\text{ kN/cm}^2$). Tại góc cực trị: $x_{\\max} = \\pm 7.5\\text{ cm}$, $y_{\\max} = \\pm 15\\text{ cm}$, thay vào $\\sigma(x,y) = \\frac{N_z}{A} + \\frac{M_x}{I_x}y + \\frac{M_y}{I_y}x$ chính là $\\frac{N_z}{A} \\pm \\frac{|M_x|}{W_x} \\pm \\frac{|M_y|}{W_y}$.',
          trap: '[BẪY TRỪ ĐIỂM] Với vật liệu giòn ($[\\sigma]_k \\ne [\\sigma]_n$), chỉ kiểm tra $\\sigma_{\\max}$ mà quên viết dòng kiểm tra $|\\sigma_{\\min}| \\le [\\sigma]_n$ vẫn bị trừ 0.25–0.5đ trình bày!'
        }
      ]
    },
    {
      id: 'ex4',
      category: 'cau2',
      code: 'Bài 4 • Đề CK HK243 (2024–2025) — Câu 2',
      title: 'Xoắn thuần túy thanh tròn 3 đoạn',
      scoreTag: '2.5 điểm',
      priorityTag: 'Ưu tiên số 2',
      priorityClass: 'pill-amber',
      timeTarget: '20 phút',
      statementHtml:
        '<p>Thanh tròn đặc ngàm tại $A$, gồm 3 đoạn $AB = BC = CD = L = 1\\text{ m}$, đường kính $d = 4\\text{ cm}$, $G = 8\\times 10^3\\text{ kN/cm}^2$, $[\\tau] = 1\\text{ kN/cm}^2$.</p>' +
        '<p>Thanh chịu các moment xoắn tập trung: tại $B$ là $36\\text{ kNm}$, tại $C$ là $6\\text{ kNm}$ (cùng chiều với $B$), tại $D$ là $4\\text{ kNm}$ (ngược chiều với $B, C$).</p>' +
        '<ul><li>a) Vẽ biểu đồ nội lực $M_z$.</li><li>b) Tính $\\tau_{\\max}$ từng đoạn và kiểm tra bền.</li><li>c) Tính góc xoắn tại $D$.</li></ul>',
      diagramCaption: 'Thanh tròn đặc 3 đoạn ngàm tại A, chịu moment xoắn tại B, C, D',
      diagramSvg:
        '<svg viewBox="0 0 540 190" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ Bài 4">' +
        '  <!-- Wall A -->' +
        '  <rect x="40" y="38" width="12" height="104" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>' +
        '  <line x1="40" y1="50" x2="28" y2="62" stroke="#475569" stroke-width="1.5"/>' +
        '  <line x1="40" y1="70" x2="28" y2="82" stroke="#475569" stroke-width="1.5"/>' +
        '  <line x1="40" y1="90" x2="28" y2="102" stroke="#475569" stroke-width="1.5"/>' +
        '  <line x1="40" y1="110" x2="28" y2="122" stroke="#475569" stroke-width="1.5"/>' +
        '  <line x1="40" y1="130" x2="28" y2="142" stroke="#475569" stroke-width="1.5"/>' +
        '  <!-- Shaft ABCD -->' +
        '  <rect x="52" y="76" width="420" height="28" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>' +
        '  <line x1="52" y1="90" x2="486" y2="90" stroke="#64748b" stroke-dasharray="6 4"/>' +
        '  <text x="64" y="122" font-size="13" font-weight="bold">A</text>' +
        '  <text x="192" y="122" text-anchor="middle" font-size="13" font-weight="bold">B</text>' +
        '  <text x="332" y="122" text-anchor="middle" font-size="13" font-weight="bold">C</text>' +
        '  <text x="472" y="122" text-anchor="middle" font-size="13" font-weight="bold">D</text>' +
        '  <!-- Torque arrows -->' +
        '  <!-- B: 36 kNm -->' +
        '  <path d="M 192 52 C 178 52 178 128 192 128" fill="none" stroke="#dc2626" stroke-width="2.5"/>' +
        '  <polygon points="192,128 184,122 187,132" fill="#dc2626"/>' +
        '  <text x="192" y="42" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">36 kNm</text>' +
        '  <!-- C: 6 kNm -->' +
        '  <path d="M 332 52 C 318 52 318 128 332 128" fill="none" stroke="#dc2626" stroke-width="2.5"/>' +
        '  <polygon points="332,128 324,122 327,132" fill="#dc2626"/>' +
        '  <text x="332" y="42" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">6 kNm</text>' +
        '  <!-- D: 4 kNm opposite -->' +
        '  <path d="M 472 128 C 486 128 486 52 472 52" fill="none" stroke="#059669" stroke-width="2.5"/>' +
        '  <polygon points="472,52 480,58 477,48" fill="#059669"/>' +
        '  <text x="472" y="42" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">4 kNm (ngược)</text>' +
        '  <!-- Dimensions -->' +
        '  <line x1="52" y1="152" x2="472" y2="152" stroke="#475569" stroke-width="1.4"/>' +
        '  <line x1="52" y1="146" x2="52" y2="158" stroke="#475569"/>' +
        '  <line x1="192" y1="146" x2="192" y2="158" stroke="#475569"/>' +
        '  <line x1="332" y1="146" x2="332" y2="158" stroke="#475569"/>' +
        '  <line x1="472" y1="146" x2="472" y2="158" stroke="#475569"/>' +
        '  <text x="122" y="170" text-anchor="middle" font-size="11.5" fill="#334155">L = 1 m</text>' +
        '  <text x="262" y="170" text-anchor="middle" font-size="11.5" fill="#334155">L = 1 m</text>' +
        '  <text x="402" y="170" text-anchor="middle" font-size="11.5" fill="#334155">L = 1 m</text>' +
        '  <text x="262" y="94" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">d = 4 cm</text>' +
        '</svg>',
      steps: [
        {
          title: 'Bước 1: Vẽ biểu đồ moment xoắn $M_z$ (đi từ đầu tự do $D$ về ngàm $A$)',
          formula: 'Nhìn từ phía ngoài vào mặt cắt, $M_z > 0$ khi quay ngược chiều KĐH (quy tắc bàn tay phải: ngón cái hướng ra ngoài mặt cắt).',
          convert: 'Không cần tính phản lực tại ngàm $A$ nếu xét cân bằng từng đoạn từ đầu tự do $D$ đi vào.',
          substitute:
            'Quy ước moment $4\\text{ kNm}$ tại $D$ làm $M_z > 0$ trên đoạn $CD$:<br>' +
            '• Đoạn $CD$: $M_{z,CD} = +4\\text{ kNm}$.<br>' +
            '• Đoạn $BC$: gặp $6\\text{ kNm}$ ngược lại $\\implies M_{z,BC} = +4 - 6 = -2\\text{ kNm}$.<br>' +
            '• Đoạn $AB$: gặp tiếp $36\\text{ kNm}$ cùng chiều với $C \\implies M_{z,AB} = -2 - 36 = -38\\text{ kNm}$.',
          result: '$M_{z,CD} = +4\\text{ kNm}$; $\\quad M_{z,BC} = -2\\text{ kNm}$; $\\quad M_{z,AB} = -38\\text{ kNm}$.',
          conclusion: 'Biểu đồ $M_z$ gồm 3 hình chữ nhật bậc thang hằng số trên từng đoạn, lớn nhất về trị tuyệt đối trên đoạn $AB$ ($38\\text{ kNm}$).',
          diagramCaption: 'Đáp án biểu đồ moment xoắn M_z (kNm) — Bài 4',
          diagramSvg:
            '<svg viewBox="0 0 500 170" xmlns="http://www.w3.org/2000/svg" aria-label="Đáp án biểu đồ Mz Bài 4">' +
            '  <line x1="55" y1="20" x2="55" y2="152" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
            '  <line x1="185" y1="20" x2="185" y2="152" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
            '  <line x1="315" y1="20" x2="315" y2="152" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
            '  <line x1="445" y1="20" x2="445" y2="152" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
            '  <text x="55" y="15" text-anchor="middle" font-size="11.5" font-weight="bold">A</text>' +
            '  <text x="185" y="15" text-anchor="middle" font-size="11.5" font-weight="bold">B</text>' +
            '  <text x="315" y="15" text-anchor="middle" font-size="11.5" font-weight="bold">C</text>' +
            '  <text x="445" y="15" text-anchor="middle" font-size="11.5" font-weight="bold">D</text>' +
            '  <!-- Baseline -->' +
            '  <text x="18" y="64" font-size="12" font-weight="bold" fill="#0b4f8a">M_z</text>' +
            '  <text x="12" y="77" font-size="10" fill="#64748b">(kNm)</text>' +
            '  <line x1="45" y1="62" x2="465" y2="62" stroke="#0f172a" stroke-width="1.8"/>' +
            '  <!-- AB: -38 -->' +
            '  <rect x="55" y="62" width="130" height="72" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
            '  <text x="120" y="102" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">−38 kNm</text>' +
            '  <!-- BC: -2 -->' +
            '  <rect x="185" y="62" width="130" height="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
            '  <text x="250" y="90" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#b45309">−2 kNm</text>' +
            '  <!-- CD: +4 -->' +
            '  <rect x="315" y="42" width="130" height="20" fill="#d1fae5" stroke="#059669" stroke-width="2"/>' +
            '  <text x="380" y="36" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#059669">+4 kNm</text>' +
            '</svg>',
          why: '<strong>Quy tắc bàn tay phải:</strong> Ngón cái hướng ra ngoài mặt cắt đang xét, 4 ngón tay khum lại là chiều $M_z > 0$. Đi từ đầu tự do $D$ về ngàm $A$ không cần tìm phản lực ngàm. Lưu ý: nếu bạn quy ước ngược lại ($4\\text{ kNm}$ tại $D$ là âm), thì toàn bộ dấu $M_z$ và $\\varphi_D$ chỉ đảo dấu đồng bộ ($-4, +2, +38$ và $\\varphi_D = +1.79\\text{ rad}$), kết quả kiểm tra bền và độ lớn $|\\varphi_D|$ hoàn toàn không đổi!',
          tip: 'Mẹo nhanh: giữ nguyên chiều dương cho đầu $D$, cứ gặp moment cùng chiều $D$ thì cộng thêm, ngược chiều $D$ thì trừ đi!'
        },
        {
          title: 'Bước 2: Tính $\\tau_{\\max}$ từng đoạn & Kiểm tra điều kiện bền',
          formula: '$I_p = \\frac{\\pi d^4}{32}$; $\\quad W_p = \\frac{\\pi d^3}{16}$; $\\quad \\tau_{\\max, i} = \\frac{|M_{z,i}|}{W_p} \\le [\\tau]$.',
          convert: '$d = 4\\text{ cm}$; đổi $M_z$ sang $\\text{kN}\\cdot\\text{cm}$ (nhân $100$): $400$, $200$, $3800\\text{ kN}\\cdot\\text{cm}$.',
          substitute:
            '$I_p = \\frac{\\pi \\times 4^4}{32} = 25.13\\text{ cm}^4$; $\\quad W_p = \\frac{\\pi \\times 4^3}{16} = 12.57\\text{ cm}^3$.<br>' +
            '• Đoạn $CD$: $\\tau_{\\max,CD} = \\frac{4\\times 100}{12.57} = 31.83\\text{ kN/cm}^2 > [\\tau] = 1\\text{ kN/cm}^2$.<br>' +
            '• Đoạn $BC$: $\\tau_{\\max,BC} = \\frac{2\\times 100}{12.57} = 15.92\\text{ kN/cm}^2 > [\\tau] = 1\\text{ kN/cm}^2$.<br>' +
            '• Đoạn $AB$: $\\tau_{\\max,AB} = \\frac{38\\times 100}{12.57} = 302.39\\text{ kN/cm}^2 > [\\tau] = 1\\text{ kN/cm}^2$.',
          result: '$\\tau_{\\max,CD} = 31.83$; $\\quad \\tau_{\\max,BC} = 15.92$; $\\quad \\tau_{\\max,AB} = 302.39\\text{ kN/cm}^2$.',
          conclusion: 'Cả 3 đoạn đều <strong>KHÔNG THỎA</strong> điều kiện bền! <em>(Ghi chú: Đề HK243 là bản chép lại từ trí nhớ SV nên số liệu $36\\text{ kNm}$ với $d=4\\text{ cm}$ ra ứng suất rất lớn — trong phòng thi cứ tính đúng công thức và kết luận trung thực theo số đề cho!)</em>',
          why: 'Trong bài xoắn thuần túy, $W_p = 2 W_u = \\frac{\\pi d^3}{16}$, và ứng suất tiếp cực đại nằm ở vành tròn ngoài cùng của tiết diện.',
          trap: '[BẪY TRỪ ĐIỂM] Hay nhầm $W_p = \\frac{\\pi d^3}{32}$ (đó là $W_u$ của uốn!) hoặc quên nhân $100$ cho $M_z$.'
        },
        {
          title: 'Bước 3: Tính góc xoắn tại đầu tự do $D$',
          formula: '$\\varphi_D = \\varphi_{D/A} = \\sum_{i} \\frac{M_{z,i} \\cdot L_i}{G \\cdot I_{p,i}}$ (đơn vị: $\\text{rad}$).',
          convert: 'Đổi $L = 1\\text{ m} = 100\\text{ cm}$; $M_z$ đã đổi sang $\\text{kN}\\cdot\\text{cm}$; $G = 8\\times 10^3\\text{ kN/cm}^2$; $I_p = 25.13\\text{ cm}^4$.',
          substitute:
            '$\\varphi_D = \\frac{(400 - 200 - 3800) \\times 100}{8000 \\times 25.13} = \\frac{-360000}{201061.9}$.',
          result: '$\\varphi_D = -1.79\\text{ rad}$.',
          conclusion: 'Góc xoắn tại $D$ là $-1.79\\text{ rad}$ (dấu âm chỉ mặt cắt $D$ xoay cùng chiều với moment xoắn tại $B, C$).',
          why: 'Góc xoắn là tích phân dọc chiều dài từ ngàm $A$ (nơi $\\varphi_A = 0$) ra đến $D$, nên giữ nguyên dấu đại số của $M_{z,i}$ trên từng đoạn để cộng trừ.',
          trap: '[BẪY TRỪ ĐIỂM] Quên đổi $L_i = 1\\text{ m} = 100\\text{ cm}$ làm $\\varphi_D$ bị nhỏ đi 100 lần!'
        }
      ]
    },
    {
      id: 'ex5',
      category: 'cau2',
      code: 'Bài 5 • Bài mẫu Câu 2D',
      title: 'Uốn + Xoắn đồng thời thanh tròn (Thuyết bền 3 & 4)',
      scoreTag: '2.5–3.0 điểm',
      priorityTag: 'Ưu tiên số 2',
      priorityClass: 'pill-amber',
      timeTarget: '15 phút',
      statementHtml:
        '<p>Trục tròn đặc đường kính $d = 8\\text{ cm}$, tại mặt cắt nguy hiểm chịu đồng thời moment uốn $M_x = 3\\text{ kNm}$ và moment xoắn $M_z = 4\\text{ kNm}$. Vật liệu dẻo có $[\\sigma] = 16\\text{ kN/cm}^2$.</p>' +
        '<ul><li>Kiểm tra bền cho mặt cắt nguy hiểm theo <strong>Thuyết bền 3</strong> và <strong>Thuyết bền 4</strong>.</li></ul>',
      diagramCaption: 'Trục tròn đường kính d = 8 cm chịu đồng thời uốn M_x và xoắn M_z',
      diagramSvg:
        '<svg viewBox="0 0 500 180" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ Bài 5">' +
        '  <defs>' +
        '    <marker id="arrB5" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><polygon points="0,0 7,3.5 0,7" fill="#2563eb"/></marker>' +
        '  </defs>' +
        '  <!-- Cross section circle -->' +
        '  <circle cx="135" cy="92" r="54" fill="#dbeafe" stroke="#0b4f8a" stroke-width="2.4"/>' +
        '  <line x1="60" y1="92" x2="215" y2="92" stroke="#64748b" stroke-dasharray="5 3"/>' +
        '  <line x1="135" y1="22" x2="135" y2="162" stroke="#64748b" stroke-dasharray="5 3"/>' +
        '  <text x="218" y="96" font-size="12" font-weight="bold" fill="#334155">x</text>' +
        '  <text x="140" y="28" font-size="12" font-weight="bold" fill="#334155">y</text>' +
        '  <text x="135" y="168" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">d = 8 cm</text>' +
        '  <!-- Mx bending (double-headed moment vector >>) -->' +
        '  <line x1="85" y1="92" x2="178" y2="92" stroke="#2563eb" stroke-width="3"/>' +
        '  <polygon points="175,86 186,92 175,98" fill="#2563eb"/>' +
        '  <polygon points="185,86 196,92 185,98" fill="#2563eb"/>' +
        '  <text x="135" y="78" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563eb">M_x = 3 kNm</text>' +
        '  <!-- Mz torsion -->' +
        '  <path d="M 172 52 A 54 54 0 0 1 178 124" fill="none" stroke="#dc2626" stroke-width="2.6"/>' +
        '  <polygon points="178,124 170,117 182,115" fill="#dc2626"/>' +
        '  <text x="242" y="54" font-size="12" font-weight="bold" fill="#dc2626">M_z = 4 kNm</text>' +
        '  <!-- Summary box on right -->' +
        '  <rect x="275" y="42" width="195" height="96" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>' +
        '  <text x="372" y="66" text-anchor="middle" font-size="12" font-weight="bold" fill="#0b4f8a">Công thức quy đổi nhanh</text>' +
        '  <text x="372" y="92" text-anchor="middle" font-size="12" fill="#0f172a">TB 3: M_tđ = √(M_u² + M_z²)</text>' +
        '  <text x="372" y="116" text-anchor="middle" font-size="12" fill="#0f172a">TB 4: M_tđ = √(M_u² + 0.75 M_z²)</text>' +
        '</svg>',
      steps: [
        {
          title: 'Bước 1: Đổi đơn vị & Tính moment kháng uốn $W_u$',
          formula: '$W_u = W_x = \\frac{\\pi d^3}{32}$. (Nếu có cả $M_x, M_y$ thì $M_u = \\sqrt{M_x^2 + M_y^2}$; ở đây $M_u = M_x$).',
          convert: '$M_x = 3\\text{ kNm} = 300\\text{ kN}\\cdot\\text{cm}$; $\\quad M_z = 4\\text{ kNm} = 400\\text{ kN}\\cdot\\text{cm}$; $\\quad d = 8\\text{ cm}$.',
          substitute: '$W_u = \\frac{\\pi \\times 8^3}{32} = 50.27\\text{ cm}^3$.',
          result: '$W_u = 50.27\\text{ cm}^3$.',
          conclusion: 'Sẵn sàng tính moment tương đương theo 2 thuyết bền.',
          why: 'Trục tròn đối xứng trục nên có thể gộp moment uốn và xoắn thành 1 moment tương đương $M_{\\text{tđ}}$ rồi chia trực tiếp cho $W_u$.',
          tip: 'Mẹo nhận diện nhanh: thấy cặp số $3$ và $4$ trong TB 3 thì nhẩm ngay bộ Pytago $3$-$4$-$5 \\implies M_{\\text{tđ}}^{\\text{III}} = 500\\text{ kN}\\cdot\\text{cm}$!'
        },
        {
          title: 'Bước 2: Kiểm tra theo Thuyết bền 3 (Ứng suất tiếp cực đại)',
          formula: '$M_{\\text{tđ}}^{\\text{III}} = \\sqrt{M_u^2 + M_z^2}$; $\\quad \\sigma_{\\text{tđ}}^{\\text{III}} = \\frac{M_{\\text{tđ}}^{\\text{III}}}{W_u} \\le [\\sigma]$.',
          convert: '$M_u = 300\\text{ kN}\\cdot\\text{cm}$; $\\quad M_z = 400\\text{ kN}\\cdot\\text{cm}$.',
          substitute:
            '$M_{\\text{tđ}}^{\\text{III}} = \\sqrt{300^2 + 400^2} = 500\\text{ kN}\\cdot\\text{cm}$.<br>' +
            '$\\sigma_{\\text{tđ}}^{\\text{III}} = \\frac{500}{50.27} = 9.95\\text{ kN/cm}^2$.',
          result: '$\\sigma_{\\text{tđ}}^{\\text{III}} = 9.95\\text{ kN/cm}^2 \\le [\\sigma] = 16\\text{ kN/cm}^2$.',
          conclusion: '<strong>Thỏa điều kiện bền</strong> theo Thuyết bền 3.',
          why: 'Thuyết bền 3 (Tresca) thiên về an toàn hơn Thuyết bền 4 một chút vì hệ số trước $M_z^2$ là $1.0$ thay vì $0.75$.',
          trap: 'Đừng chia $M_{\\text{tđ}}$ cho $W_p = \\frac{\\pi d^3}{16}$! Cả TB 3 và TB 4 đều chia cho $W_u = \\frac{\\pi d^3}{32}$.'
        },
        {
          title: 'Bước 3: Kiểm tra theo Thuyết bền 4 (Thế năng biến dạng hình dáng cực đại)',
          formula: '$M_{\\text{tđ}}^{\\text{IV}} = \\sqrt{M_u^2 + 0.75 M_z^2}$; $\\quad \\sigma_{\\text{tđ}}^{\\text{IV}} = \\frac{M_{\\text{tđ}}^{\\text{IV}}}{W_u} \\le [\\sigma]$.',
          convert: '$M_u = 300\\text{ kN}\\cdot\\text{cm}$; $\\quad M_z = 400\\text{ kN}\\cdot\\text{cm}$.',
          substitute:
            '$M_{\\text{tđ}}^{\\text{IV}} = \\sqrt{300^2 + 0.75 \\times 400^2} = \\sqrt{90000 + 120000} = 458.26\\text{ kN}\\cdot\\text{cm}$.<br>' +
            '$\\sigma_{\\text{tđ}}^{\\text{IV}} = \\frac{458.26}{50.27} = 9.12\\text{ kN/cm}^2$.',
          result: '$\\sigma_{\\text{tđ}}^{\\text{IV}} = 9.12\\text{ kN/cm}^2 \\le [\\sigma] = 16\\text{ kN/cm}^2$.',
          conclusion: '<strong>Thỏa điều kiện bền</strong> theo Thuyết bền 4.',
          why: 'Thuyết bền 4 (von Mises) sát với thực nghiệm vật liệu dẻo hơn, kết quả $\\sigma_{\\text{tđ}}^{\\text{IV}}$ luôn nhỏ hơn $\\sigma_{\\text{tđ}}^{\\text{III}}$ một chút.',
          tip: 'Nếu tự kiểm tra lại: thấy $\\sigma_{\\text{tđ}}^{\\text{IV}} < \\sigma_{\\text{tđ}}^{\\text{III}}$ là dấu hiệu tính đúng!'
        }
      ]
    },
    {
      id: 'ex6',
      category: 'cau3',
      code: 'Bài 6 • Đề CK HK231 — Câu 3',
      title: 'Thanh tuyệt đối cứng + Ổn định thanh chịu nén (Vớt điểm)',
      scoreTag: '2.5 điểm',
      priorityTag: 'Dự phòng 15%',
      priorityClass: 'pill-green',
      timeTarget: '15 phút',
      statementHtml:
        '<p>Thanh tuyệt đối cứng $OBC$ ($OB = 2L$, $BC = L$), gối cố định tại $B$. Thanh chống thẳng đứng $OH$ (2 đầu khớp, dài $L = 2\\text{ m}$, tiết diện hình vuông cạnh $a = 6\\text{ cm}$).</p>' +
        '<p>Đoạn $OB$ chịu tải phân bố đều $q$ hướng xuống; tại $C$ chịu lực $P = 2qL$ hướng lên và ngẫu lực $M = qL^2$ quay cùng chiều kim đồng hồ. Cho $E = 2\\times 10^4\\text{ kN/cm}^2$, $[\\sigma] = 16\\text{ kN/cm}^2$, bảng tra: $\\lambda = 100 \\to \\varphi = 0.51$; $\\lambda = 110 \\to \\varphi = 0.43$; $\\lambda = 120 \\to \\varphi = 0.36$.</p>' +
        '<ul><li>a) Tính nội lực trong thanh $OH$.</li><li>b) Xác định tải trọng cho phép $[q]$ theo điều kiện ổn định thanh $OH$.</li><li>c) Tính chuyển vị đứng tại điểm $C$ ứng với $[q]$ vừa tìm.</li></ul>',
      diagramCaption: 'Thanh tuyệt đối cứng OBC, gối cố định B và thanh chống đứng 2 đầu khớp OH (tiết diện vuông 6×6 cm)',
      diagramSvg:
        '<svg viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ Bài 6">' +
        '  <defs>' +
        '    <marker id="arrD6" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto"><polygon points="0,0 7,0 3.5,7" fill="#dc2626"/></marker>' +
        '    <marker id="arrU6" markerWidth="7" markerHeight="7" refX="3.5" refY="1" orient="auto"><polygon points="0,7 7,7 3.5,0" fill="#059669"/></marker>' +
        '    <marker id="arrCw6" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><polygon points="0,0 6,3 0,6" fill="#7c3aed"/></marker>' +
        '  </defs>' +
        '  <!-- Rigid Bar OBC -->' +
        '  <line x1="75" y1="88" x2="420" y2="88" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>' +
        '  <text x="62" y="84" font-size="13" font-weight="bold">O</text>' +
        '  <text x="305" y="128" text-anchor="middle" font-size="13" font-weight="bold">B</text>' +
        '  <text x="434" y="86" font-size="13" font-weight="bold">C</text>' +
        '  <!-- Strut OH -->' +
        '  <line x1="75" y1="92" x2="75" y2="176" stroke="#0b4f8a" stroke-width="5"/>' +
        '  <circle cx="75" cy="88" r="4.5" fill="#fff" stroke="#0f172a" stroke-width="2"/>' +
        '  <circle cx="75" cy="178" r="4.5" fill="#fff" stroke="#0f172a" stroke-width="2"/>' +
        '  <polygon points="75,182 65,198 85,198" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>' +
        '  <line x1="58" y1="198" x2="92" y2="198" stroke="#0f172a" stroke-width="2"/>' +
        '  <text x="90" y="140" font-size="12" font-weight="bold" fill="#0b4f8a">Thanh OH</text>' +
        '  <text x="90" y="156" font-size="11" fill="#334155">(L=2m, a=6cm)</text>' +
        '  <text x="56" y="182" font-size="13" font-weight="bold">H</text>' +
        '  <!-- Pin B -->' +
        '  <polygon points="305,92 295,112 315,112" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>' +
        '  <line x1="288" y1="112" x2="322" y2="112" stroke="#0f172a" stroke-width="2"/>' +
        '  <!-- Load q on OB -->' +
        '  <rect x="75" y="52" width="230" height="32" fill="#fee2e2" opacity="0.45"/>' +
        '  <line x1="75" y1="52" x2="305" y2="52" stroke="#dc2626" stroke-width="2"/>' +
        '  <line x1="100" y1="52" x2="100" y2="79" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrD6)"/>' +
        '  <line x1="145" y1="52" x2="145" y2="79" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrD6)"/>' +
        '  <line x1="190" y1="52" x2="190" y2="79" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrD6)"/>' +
        '  <line x1="235" y1="52" x2="235" y2="79" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrD6)"/>' +
        '  <line x1="280" y1="52" x2="280" y2="79" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrD6)"/>' +
        '  <text x="190" y="42" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">q (trên OB = 2L)</text>' +
        '  <!-- P = 2qL up at C -->' +
        '  <line x1="420" y1="154" x2="420" y2="96" stroke="#059669" stroke-width="2.5" marker-end="url(#arrU6)"/>' +
        '  <text x="420" y="170" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">P = 2qL (lên)</text>' +
        '  <!-- Couple M = qL^2 cw at C -->' +
        '  <path d="M 402 68 A 20 20 0 1 1 436 98" fill="none" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#arrCw6)"/>' +
        '  <text x="430" y="54" text-anchor="middle" font-size="12" font-weight="bold" fill="#7c3aed">M = qL²</text>' +
        '  <!-- Dimensions -->' +
        '  <text x="190" y="106" text-anchor="middle" font-size="11" fill="#334155">2L</text>' +
        '  <text x="362" y="106" text-anchor="middle" font-size="11" fill="#334155">L</text>' +
        '</svg>',
      steps: [
        {
          title: 'Bước 1: Tìm nội lực $N_{OH}$ trong thanh chống $OH$',
          formula: 'Cắt thanh $OH$, đặt lực dọc $N_{OH}^{\\text{nén}}$ đẩy lên thanh cứng tại $O$. Viết $\\sum M_B = 0$ (chiều dương cùng KĐH).',
          convert: 'Cánh tay đòn: $OB = 2L$, trọng tâm tải $q$ cách $B$ là $L$, $BC = L$.',
          substitute:
            '$\\sum M_B = N_{OH}^{\\text{nén}} \\cdot (2L) - q(2L)\\cdot L - (2qL)\\cdot L + qL^2 = 0$.<br>' +
            '$\\implies 2L \\cdot N_{OH}^{\\text{nén}} = 2qL^2 + 2qL^2 - qL^2 = 3qL^2$.',
          result: '$N_{OH} = -1.5 qL$ (thanh $OH$ chịu <strong>NÉN</strong> với độ lớn $1.5 qL$).',
          conclusion: 'Thanh $OH$ chịu nén nên phải kiểm tra theo điều kiện ổn định.',
          diagramCaption: 'Sơ đồ tách vật (FBD) thanh tuyệt đối cứng OBC khi cắt bỏ thanh chống OH',
          diagramSvg:
            '<svg viewBox="0 0 500 165" xmlns="http://www.w3.org/2000/svg" aria-label="FBD thanh OBC Bài 6">' +
            '  <defs>' +
            '    <marker id="arrFbdUp" markerWidth="7" markerHeight="7" refX="3.5" refY="1" orient="auto"><polygon points="0,7 7,7 3.5,0" fill="#0b4f8a"/></marker>' +
            '    <marker id="arrFbdDown" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto"><polygon points="0,0 7,0 3.5,7" fill="#dc2626"/></marker>' +
            '    <marker id="arrFbdG" markerWidth="7" markerHeight="7" refX="3.5" refY="1" orient="auto"><polygon points="0,7 7,7 3.5,0" fill="#059669"/></marker>' +
            '  </defs>' +
            '  <line x1="75" y1="84" x2="415" y2="84" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>' +
            '  <text x="60" y="82" font-size="12.5" font-weight="bold">O</text>' +
            '  <text x="300" y="74" text-anchor="middle" font-size="12.5" font-weight="bold">B</text>' +
            '  <text x="427" y="82" font-size="12.5" font-weight="bold">C</text>' +
            '  <!-- N_OH pushing up at O -->' +
            '  <line x1="75" y1="145" x2="75" y2="93" stroke="#0b4f8a" stroke-width="2.8" marker-end="url(#arrFbdUp)"/>' +
            '  <text x="82" y="152" font-size="11.5" font-weight="bold" fill="#0b4f8a">N_OH (nén đẩy lên)</text>' +
            '  <!-- Resultant Q = 2qL at midpoint of OB -->' +
            '  <line x1="187" y1="28" x2="187" y2="75" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arrFbdDown)"/>' +
            '  <text x="187" y="20" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">Hợp lực Q = 2qL (cách B: L)</text>' +
            '  <!-- Pin reactions at B -->' +
            '  <line x1="300" y1="142" x2="300" y2="93" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#arrFbdUp)"/>' +
            '  <text x="300" y="156" text-anchor="middle" font-size="11" fill="#475569">V_B, H_B (tâm lấy ∑M_B=0)</text>' +
            '  <!-- P and M at C -->' +
            '  <line x1="415" y1="142" x2="415" y2="93" stroke="#059669" stroke-width="2.6" marker-end="url(#arrFbdG)"/>' +
            '  <text x="415" y="156" text-anchor="middle" font-size="11" font-weight="bold" fill="#059669">P = 2qL</text>' +
            '  <path d="M 398 62 A 18 18 0 1 1 432 90" fill="none" stroke="#7c3aed" stroke-width="2.2"/>' +
            '  <text x="422" y="48" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#7c3aed">M = qL²</text>' +
            '  <!-- Arm labels -->' +
            '  <text x="131" y="102" text-anchor="middle" font-size="10.5" fill="#334155">L</text>' +
            '  <text x="243" y="102" text-anchor="middle" font-size="10.5" fill="#334155">L</text>' +
            '  <text x="357" y="102" text-anchor="middle" font-size="10.5" fill="#334155">L</text>' +
            '</svg>',
          why: 'Chỉ cần đúng 1 phương trình $\\sum M_B = 0$ tại gối cố định $B$ là triệt tiêu toàn bộ phản lực $V_B, H_B$, ra thẳng $N_{OH}$ theo $q$!',
          trap: 'Chú ý dấu của $P = 2qL$ hướng LÊN ở bên phải gối $B$ nên nó quay NGƯỢC chiều KĐH quanh $B$ (dấu $-$), còn $M = qL^2$ quay CÙNG KĐH (dấu $+$).'
        },
        {
          title: 'Bước 2: Tính độ mảnh $\\lambda$, nội suy $\\varphi$ và tìm $[q]$',
          formula: '$\\lambda = \\frac{\\mu L}{r_{\\min}}$; $\\quad \\varphi = \\varphi_1 + \\frac{\\varphi_2 - \\varphi_1}{\\lambda_2 - \\lambda_1}(\\lambda - \\lambda_1)$; $\\quad \\sigma = \\frac{|N_{OH}|}{\\varphi A} \\le [\\sigma]$.',
          convert: 'Thanh vuông $a = 6\\text{ cm}$, dài $L = 2\\text{ m} = 200\\text{ cm}$, 2 đầu khớp $\\implies \\mu = 1$.',
          substitute:
            '$A = 6^2 = 36\\text{ cm}^2$; $\\quad I_{\\min} = \\frac{6^4}{12} = 108\\text{ cm}^4$; $\\quad r_{\\min} = \\sqrt{\\frac{108}{36}} = 1.732\\text{ cm}$ (hoặc $\\frac{6}{\\sqrt{12}}$).<br>' +
            '$\\lambda = \\frac{1 \\times 200}{1.732} = 115.47$.<br>' +
            'Nội suy $\\varphi$ giữa $(110; 0.43)$ và $(120; 0.36)$:<br>' +
            '$\\varphi = 0.43 + \\frac{0.36 - 0.43}{120 - 110}(115.47 - 110) = 0.43 - 0.0383 = 0.3917$.<br>' +
            'Điều kiện ổn định: $\\frac{1.5 q L}{0.3917 \\times 36} \\le 16 \\implies 1.5 q (2) \\le 0.3917 \\times 36 \\times 16 = 225.62\\text{ kN}$.',
          result: '$\\lambda = 115.47$; $\\quad \\varphi = 0.3917$; $\\quad [q] = \\frac{225.62}{3} = 75.21\\text{ kN/m}$.',
          conclusion: 'Tải trọng phân bố đều cho phép là <strong>$[q] = 75.21\\text{ kN/m}$</strong>.',
          why: '<strong>Hai chi tiết dễ vấp nhất ở bước này:</strong><br>1) <em>Cách chọn cặp nội suy:</em> Thấy $\\lambda = 115.47$ nằm kẹp giữa $110$ và $120$, ta lấy $(\\lambda_1, \\varphi_1) = (110; 0.43)$ và $(\\lambda_2, \\varphi_2) = (120; 0.36)$ rồi thế thẳng vào công thức nội suy tuyến tính.<br>2) <em>Đơn vị $L$:</em> Khi tính $\\lambda = \\mu L / r_{\\min}$ phải đổi $L = 200\\text{ cm}$ để triệt tiêu với $r_{\\min}$ ($\\text{cm}$). Còn khi giải $1.5 q L \\le 225.62\\text{ kN}$ thì giữ $L = 2\\text{ m}$ để kết quả $[q]$ ra thẳng đơn vị $\\text{kN/m}$!',
          trap: '[BẪY TRỪ ĐIỂM] Quên đổi $L = 2\\text{ m} = 200\\text{ cm}$ khi tính $\\lambda$ khiến $\\lambda = 1.15$ không tra được bảng!'
        },
        {
          title: 'Bước 3: Tính chuyển vị đứng tại $C$ ứng với $[q]$',
          formula: '$\\Delta L_{OH} = \\frac{|N_{OH}| \\cdot L}{E \\cdot A}$; $\\quad$ Tam giác đồng dạng quanh gối $B$: $\\frac{y_C}{L_{BC}} = \\frac{y_O}{L_{BO}}$.',
          convert: '$|N_{OH}| = 1.5 \\times 75.21 \\times 2 = 225.62\\text{ kN}$; $\\quad L = 200\\text{ cm}$; $\\quad E = 2\\times 10^4\\text{ kN/cm}^2$; $\\quad A = 36\\text{ cm}^2$.',
          substitute:
            '$\\Delta L_{OH} = \\frac{225.62 \\times 200}{2\\times 10^4 \\times 36} = 0.0627\\text{ cm}$ (thanh nén bị co ngắn $\\implies O$ đi <strong>XUỐNG</strong> $y_O = 0.0627\\text{ cm}$).<br>' +
            'Tam giác đồng dạng: $\\frac{y_C}{L} = \\frac{y_O}{2L} \\implies y_C = \\frac{0.0627}{2}$.',
          result: '$y_C = 0.0313\\text{ cm}$ (hướng <strong>LÊN</strong>).',
          conclusion: 'Khi điểm $O$ đi xuống $0.0627\\text{ cm}$, thanh cứng $OBC$ bập bênh quanh khớp $B$ làm đầu $C$ đi lên $0.0313\\text{ cm}$.',
          diagramCaption: 'Sơ đồ tam giác đồng dạng thanh cứng OBC quay quanh gối cố định B',
          diagramSvg:
            '<svg viewBox="0 0 500 175" xmlns="http://www.w3.org/2000/svg" aria-label="Tam giác đồng dạng chuyển vị Bài 6">' +
            '  <!-- Original horizontal bar -->' +
            '  <line x1="75" y1="88" x2="425" y2="88" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 4"/>' +
            '  <!-- Displaced bar rotating around B(308,88): O goes down to (75,134), C goes up to (425,65) -->' +
            '  <line x1="75" y1="134" x2="425" y2="65" stroke="#0b4f8a" stroke-width="4"/>' +
            '  <!-- Filled similar triangles -->' +
            '  <polygon points="75,88 75,134 308,88" fill="#dbeafe" opacity="0.65"/>' +
            '  <polygon points="308,88 425,88 425,65" fill="#d1fae5" opacity="0.7"/>' +
            '  <!-- Pin B -->' +
            '  <polygon points="308,90 298,110 318,110" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>' +
            '  <line x1="292" y1="110" x2="324" y2="110" stroke="#0f172a" stroke-width="2"/>' +
            '  <text x="308" y="126" text-anchor="middle" font-size="12" font-weight="bold">B</text>' +
            '  <!-- Vertical displacement arrows -->' +
            '  <line x1="75" y1="88" x2="75" y2="132" stroke="#dc2626" stroke-width="2.4"/>' +
            '  <polygon points="75,136 70,126 80,126" fill="#dc2626"/>' +
            '  <text x="84" y="116" font-size="11.5" font-weight="bold" fill="#dc2626">y_O = ΔL = 0.0627 cm (xuống)</text>' +
            '  <line x1="425" y1="88" x2="425" y2="67" stroke="#059669" stroke-width="2.4"/>' +
            '  <polygon points="425,62 420,72 430,72" fill="#059669"/>' +
            '  <text x="415" y="54" text-anchor="end" font-size="11.5" font-weight="bold" fill="#059669">y_C = y_O/2 = 0.0313 cm (lên)</text>' +
            '  <text x="64" y="84" font-size="12" font-weight="bold">O</text>' +
            '  <text x="432" y="92" font-size="12" font-weight="bold">C</text>' +
            '  <text x="190" y="78" text-anchor="middle" font-size="11" fill="#475569">OB = 2L</text>' +
            '  <text x="366" y="104" text-anchor="middle" font-size="11" fill="#475569">BC = L</text>' +
            '</svg>',
          why: 'Đây là 0.5–1.0đ dễ ăn nhất toàn đề thi: chỉ cần nhớ $\\Delta L = NL/(EA)$ và tỷ lệ đòn bẩy $L / (2L) = 1/2$.',
          tip: 'Nếu thanh $OH$ chịu NÉN thì co ngắn; chịu KÉO thì dãn dài. Vẽ đường gạch đứt nghiêng qua $B$ là thấy ngay chiều lên/xuống của $C$!'
        }
      ]
    }
  ];

  // =========================================================
  // DATA 3: 10 BẪY TRỪ ĐIỂM & KHUNG 5 BƯỚC TỰ LUẬN
  // =========================================================
  var EXAM_FRAMEWORK = [
    {
      step: 'Bước 1',
      title: 'Giả thiết & Quy ước chiều dương',
      desc: 'Vẽ lại sơ đồ giải phóng liên kết, đặt mũi tên phản lực $V_A, H_A, V_C$ và chiều dương trục $x, y$.'
    },
    {
      step: 'Bước 2',
      title: 'Phương trình & Công thức gốc',
      desc: 'Ghi rõ $\\sum F_x=0, \\sum F_y=0, \\sum M_A=0$; viết công thức $\\sigma = \\frac{M_x}{I_x}y$, $\\tau = \\frac{Q_y S_x^c}{I_x b_c}$ trước khi thế số.'
    },
    {
      step: 'Bước 3',
      title: 'Thế số kèm đổi đơn vị chuẩn',
      desc: 'Ghi tường minh $M_x = 88\\text{ kNm} = 8800\\text{ kN}\\cdot\\text{cm}$, $L = 2\\text{ m} = 200\\text{ cm}$ rồi mới thế số.'
    },
    {
      step: 'Bước 4',
      title: 'Kết quả + Đơn vị rõ ràng',
      desc: 'Làm tròn 2 chữ số thập phân (3 với $\\varphi, \\Delta L$), luôn ghi kèm đơn vị (<code>kN</code>, <code>kNm</code>, <code>cm^4</code>, <code>kN/cm^2</code>, <code>rad</code>).'
    },
    {
      step: 'Bước 5',
      title: 'Kết luận kiểm tra bền / ổn định',
      desc: 'So sánh rõ $\\sigma_{\\max} \\le [\\sigma]_k$ và $|\\sigma_{\\min}| \\le [\\sigma]_n$, kết luận đậm: <strong>"Thỏa"</strong> hoặc <strong>"Không thỏa"</strong>.'
    }
  ];

  var TEN_TRAPS = [
    {
      id: 'trap-1',
      title: 'Quên nhân 100 khi đổi Moment từ kNm sang kN·cm',
      detail: '$1\\text{ kNm} = 100\\text{ kN}\\cdot\\text{cm}$. Quên bước này làm ứng suất $\\sigma, \\tau$ và góc xoắn $\\varphi$ sai lệch đúng 100 lần!'
    },
    {
      id: 'trap-2',
      title: 'Vẽ ngược phía biểu đồ Moment uốn $M_x$',
      detail: 'Chuẩn Khoa KTXD HCMUT: <strong>$M_x$ LUÔN vẽ về phía THỚ CĂNG</strong> ($M_x > 0$ căng dưới $\\to$ vẽ XUỐNG; $M_x < 0$ căng trên $\\to$ vẽ LÊN). Parabol hứng mũi tên $q$.'
    },
    {
      id: 'trap-3',
      title: 'Nhầm $b_i$ và $h_i$ trong công thức Steiner $I_x$',
      detail: 'Nhớ thần chú: <strong>"Cạnh nào VUÔNG GÓC với trục $x$ thì mũ 3!"</strong>. Cánh chữ T nằm ngang ($18\\times 2$) lấy $2^3$; bụng đứng ($2\\times 32$) lấy $32^3$.'
    },
    {
      id: 'trap-4',
      title: 'Chỉ tính $\\sigma$ tại 1 mặt cắt $|M|_{\\max}$ với tiết diện chữ T',
      detail: 'Mặt cắt chữ T không đối xứng qua trục $x$! Khi $M_x$ đổi dấu (có cả $M^+$ và $M^-$), <strong>PHẢI tính ở cả 2 mặt cắt</strong> rồi mới chốt $\\sigma_{\\max}, \\sigma_{\\min}$.'
    },
    {
      id: 'trap-5',
      title: 'Hoảng loạn hoặc tự đổi dấu khi phản lực ra âm',
      detail: 'Với dầm có công xôn (Bài 2), gối xa bị nhấc lên nên phản lực $V_C$ ra số âm (hướng xuống) là hoàn toàn bình thường. Giữ đúng chiều thực để vẽ $Q_y, M_x$.'
    },
    {
      id: 'trap-6',
      title: 'Quên đổi chiều dài $L$ từ mét (m) sang cm',
      detail: 'Phản lực và BĐNL dùng mét cho gọn, nhưng sang góc xoắn $\\varphi$, độ mảnh $\\lambda = \\mu L / r_{\\min}$ và chuyển vị $\\Delta L$ thì <strong>BẮT BUỘC đổi $1\\text{ m} = 100\\text{ cm}$</strong>.'
    },
    {
      id: 'trap-7',
      title: 'Thiếu điều kiện kiểm tra bền với Vật liệu giòn',
      detail: 'Vật liệu giòn ($[\\sigma]_k \\ne [\\sigma]_n$) bắt buộc kiểm tra <strong>CẢ HAI</strong>: $\\sigma_{\\max} \\le [\\sigma]_k$ VÀ $|\\sigma_{\\min}| \\le [\\sigma]_n$. Chỉ cần 1 điều kiện vi phạm $\\implies$ Không thỏa.'
    },
    {
      id: 'trap-8',
      title: 'Tính nhầm $S_x^c$ hoặc nhầm $b_c$ trong công thức Zhuravskii',
      detail: 'Tại đường trung hòa chữ T, lấy phần bụng phía dưới ĐTH cho cực nhanh: $S_x^{\\max} = \\frac{b_{\\text{bụng}} y_c^2}{2}$, và nhớ chia cho $b_{\\text{bụng}}$ (bề rộng nhỏ nhất).'
    },
    {
      id: 'trap-9',
      title: 'Nhầm $W_p$ thành $W_u$ và quên hệ số $\\varphi$ trong ổn định',
      detail: 'Xoắn thuần túy dùng $W_p = \\frac{\\pi d^3}{16}$; Uốn & Uốn+Xoắn dùng $W_u = \\frac{\\pi d^3}{32}$. Chỉ thanh chịu <strong>NÉN</strong> mới kiểm tra ổn định $\\frac{|N|}{\\varphi A} \\le [\\sigma]$.'
    },
    {
      id: 'trap-10',
      title: 'Mất điểm trình bày vì thiếu công thức gốc, đơn vị hoặc kết luận',
      detail: 'Dù bấm nhầm máy tính vẫn ăn 70–80% điểm nếu đủ 5 bước: Công thức $\\to$ Đổi đơn vị $\\to$ Thế số $\\to$ Kết quả + đơn vị $\\to$ Kết luận <strong>Thỏa / Không thỏa</strong>.'
    }
  ];

  // =========================================================
  // STATE & STORAGE HELPERS
  // =========================================================
  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // Ignore storage quota / private mode errors gracefully
    }
  }

  var state = {
    checklist: loadJson(STORAGE_KEYS.CHECKLIST, {}),
    traps: loadJson(STORAGE_KEYS.TRAPS, {}),
    doneEx: loadJson(STORAGE_KEYS.DONE_EXERCISES, {}),
    activeTab: loadJson(STORAGE_KEYS.ACTIVE_TAB, 'roadmap'),
    practiceFilter: 'all',
    revealedSteps: {} // { ex1: Set([0, 1]) or array of step indices }
  };

  var MATH_SKIP_TAGS = { SCRIPT: 1, STYLE: 1, CODE: 1, PRE: 1, SVG: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  var MATH_REGEX = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+\$)/g;

  function renderMath(target) {
    if (!target || typeof window.katex === 'undefined' || typeof window.katex.renderToString !== 'function') {
      return;
    }
    function walk(node) {
      if (!node) return;
      if (node.nodeType === 1) {
        if (MATH_SKIP_TAGS[node.tagName] || (node.classList && node.classList.contains('katex'))) {
          return;
        }
        var children = Array.prototype.slice.call(node.childNodes);
        for (var i = 0; i < children.length; i++) {
          walk(children[i]);
        }
      } else if (node.nodeType === 3) {
        var text = node.nodeValue;
        if (!text || text.indexOf('$') === -1) return;
        MATH_REGEX.lastIndex = 0;
        if (!MATH_REGEX.test(text)) return;
        MATH_REGEX.lastIndex = 0;
        var frag = document.createDocumentFragment();
        var lastIndex = 0;
        var match;
        while ((match = MATH_REGEX.exec(text)) !== null) {
          if (match.index > lastIndex) {
            frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
          }
          var raw = match[0];
          var isDisplay = raw.slice(0, 2) === '$$';
          var tex = isDisplay ? raw.slice(2, -2).trim() : raw.slice(1, -1);
          var span = document.createElement('span');
          try {
            span.innerHTML = window.katex.renderToString(tex, {
              displayMode: isDisplay,
              throwOnError: false,
              strict: 'ignore'
            });
          } catch (e) {
            span.textContent = raw;
          }
          frag.appendChild(span);
          lastIndex = match.index + raw.length;
        }
        if (lastIndex < text.length) {
          frag.appendChild(document.createTextNode(text.slice(lastIndex)));
        }
        if (node.parentNode) {
          node.parentNode.replaceChild(frag, node);
        }
      }
    }
    walk(target);
  }

  // =========================================================
  // TAB NAVIGATION
  // =========================================================
  function switchTab(tabId) {
    state.activeTab = tabId;
    saveJson(STORAGE_KEYS.ACTIVE_TAB, tabId);

    var buttons = document.querySelectorAll('.tab-btn');
    var panels = document.querySelectorAll('.tab-panel');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isActive = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('active', isActive);
    }
    for (var j = 0; j < panels.length; j++) {
      var panel = panels[j];
      panel.classList.toggle('active', panel.id === 'tab-' + tabId);
    }
    renderMath(document.getElementById('tab-' + tabId));
  }

  // =========================================================
  // TAB 1: ROADMAP & TIMER
  // =========================================================
  function getAllTaskIds() {
    var ids = [];
    for (var i = 0; i < ROADMAP_STAGES.length; i++) {
      var tasks = ROADMAP_STAGES[i].tasks;
      for (var j = 0; j < tasks.length; j++) {
        ids.push(tasks[j].id);
      }
    }
    return ids;
  }

  function updateProgressUI() {
    var allIds = getAllTaskIds();
    var doneCount = 0;
    for (var i = 0; i < allIds.length; i++) {
      if (state.checklist[allIds[i]]) doneCount++;
    }
    var pct = allIds.length ? Math.round((doneCount / allIds.length) * 100) : 0;

    var headerText = document.getElementById('header-progress-text');
    var headerFill = document.getElementById('header-progress-fill');
    var roadmapPct = document.getElementById('roadmap-percent');
    var roadmapFill = document.getElementById('roadmap-progress-fill');
    var summary = document.getElementById('checklist-summary-text');

    if (headerText) headerText.textContent = pct + '%';
    if (headerFill) headerFill.style.width = pct + '%';
    if (roadmapPct) roadmapPct.textContent = pct + '%';
    if (roadmapFill) roadmapFill.style.width = pct + '%';
    if (summary) {
      summary.textContent = 'Đã xong ' + doneCount + ' / ' + allIds.length + ' đầu việc (tự động lưu trên trình duyệt)';
    }
  }

  function renderRoadmap() {
    var container = document.getElementById('roadmap-stages-container');
    if (!container) return;

    var html = '';
    for (var i = 0; i < ROADMAP_STAGES.length; i++) {
      var st = ROADMAP_STAGES[i];
      var stageDone = 0;
      for (var k = 0; k < st.tasks.length; k++) {
        if (state.checklist[st.tasks[k].id]) stageDone++;
      }
      var allStageDone = stageDone === st.tasks.length;

      html += '<article class="stage-card ' + (allStageDone ? 'completed' : '') + '">';
      html += '  <div class="stage-header">';
      html += '    <div>';
      html += '      <div class="stage-time">' + st.time + ' • (' + stageDone + '/' + st.tasks.length + ')</div>';
      html += '      <h3 class="stage-title">' + st.title + '</h3>';
      html += '      <div class="stage-target">' + st.target + '</div>';
      html += '    </div>';
      if (st.jumpTab) {
        html += '    <button type="button" class="btn btn-outline btn-sm jump-stage-btn" data-jump-tab="' + st.jumpTab + '" data-jump-filter="' + (st.jumpFilter || '') + '">' + st.jumpLabel + '</button>';
      }
      html += '  </div>';
      html += '  <div class="stage-tasks">';
      for (var j = 0; j < st.tasks.length; j++) {
        var task = st.tasks[j];
        var checked = !!state.checklist[task.id];
        html += '<label class="task-item ' + (checked ? 'checked' : '') + '">';
        html += '  <input type="checkbox" data-task-id="' + task.id + '" ' + (checked ? 'checked' : '') + '>';
        html += '  <span>' + task.text + '</span>';
        html += '</label>';
      }
      html += '  </div>';
      html += '</article>';
    }

    container.innerHTML = html;
    updateProgressUI();
    renderMath(container);

    var checkboxes = container.querySelectorAll('input[type="checkbox"][data-task-id]');
    for (var c = 0; c < checkboxes.length; c++) {
      checkboxes[c].addEventListener('change', function (e) {
        var id = e.target.getAttribute('data-task-id');
        state.checklist[id] = e.target.checked;
        saveJson(STORAGE_KEYS.CHECKLIST, state.checklist);
        renderRoadmap();
      });
    }

    var jumpBtns = container.querySelectorAll('.jump-stage-btn');
    for (var b = 0; b < jumpBtns.length; b++) {
      jumpBtns[b].addEventListener('click', function (e) {
        var targetTab = e.currentTarget.getAttribute('data-jump-tab');
        var filter = e.currentTarget.getAttribute('data-jump-filter');
        if (targetTab === 'practice' && filter) {
          setPracticeFilter(filter);
        }
        switchTab(targetTab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // Countdown Timer
  var timerState = {
    totalSeconds: 90 * 60,
    remainingSeconds: 90 * 60,
    intervalId: null,
    running: false
  };

  function formatMMSS(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function playEndBeep() {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 880;
      gain.gain.value = 0.12;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(function () {
        osc.stop();
        ctx.close();
      }, 450);
    } catch (e) {
      // Ignore audio errors
    }
  }

  function updateTimerDisplay() {
    var el = document.getElementById('timer-display');
    var toggleBtn = document.getElementById('timer-toggle-btn');
    if (el) el.textContent = formatMMSS(timerState.remainingSeconds);
    if (toggleBtn) toggleBtn.textContent = timerState.running ? 'Tạm dừng' : 'Bắt đầu';
  }

  function stopTimer() {
    if (timerState.intervalId) {
      clearInterval(timerState.intervalId);
      timerState.intervalId = null;
    }
    timerState.running = false;
    updateTimerDisplay();
  }

  function initTimer() {
    var toggleBtn = document.getElementById('timer-toggle-btn');
    var resetBtn = document.getElementById('timer-reset-btn');
    var presetBtns = document.querySelectorAll('.chip-btn[data-minutes]');
    var modeLabel = document.getElementById('timer-mode-label');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        if (timerState.running) {
          stopTimer();
        } else {
          if (timerState.remainingSeconds <= 0) {
            timerState.remainingSeconds = timerState.totalSeconds;
          }
          timerState.running = true;
          updateTimerDisplay();
          timerState.intervalId = setInterval(function () {
            timerState.remainingSeconds -= 1;
            if (timerState.remainingSeconds <= 0) {
              timerState.remainingSeconds = 0;
              stopTimer();
              playEndBeep();
            } else {
              updateTimerDisplay();
            }
          }, 1000);
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        stopTimer();
        timerState.remainingSeconds = timerState.totalSeconds;
        updateTimerDisplay();
      });
    }

    for (var i = 0; i < presetBtns.length; i++) {
      presetBtns[i].addEventListener('click', function (e) {
        stopTimer();
        var mins = parseInt(e.currentTarget.getAttribute('data-minutes'), 10) || 45;
        var label = e.currentTarget.getAttribute('data-label') || (mins + ' phút');
        timerState.totalSeconds = mins * 60;
        timerState.remainingSeconds = mins * 60;
        if (modeLabel) modeLabel.textContent = label;

        for (var j = 0; j < presetBtns.length; j++) {
          presetBtns[j].classList.remove('active');
        }
        e.currentTarget.classList.add('active');
        updateTimerDisplay();
      });
    }

    updateTimerDisplay();
  }

  // =========================================================
  // TAB 2: PRACTICE EXERCISES (6 BÀI ĐẦY ĐỦ + STEP-BY-STEP)
  // =========================================================
  function isStepRevealed(exId, idx) {
    var arr = state.revealedSteps[exId];
    return Array.isArray(arr) && arr.indexOf(idx) !== -1;
  }

  function setStepRevealed(exId, idx, reveal) {
    if (!Array.isArray(state.revealedSteps[exId])) {
      state.revealedSteps[exId] = [];
    }
    var arr = state.revealedSteps[exId];
    var pos = arr.indexOf(idx);
    if (reveal && pos === -1) {
      arr.push(idx);
    } else if (!reveal && pos !== -1) {
      arr.splice(pos, 1);
    }
  }

  function setPracticeFilter(filter) {
    state.practiceFilter = filter;
    var btns = document.querySelectorAll('#practice-filters .filter-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-filter') === filter);
    }
    renderExercises();
  }

  function renderQuickJumpBar() {
    var bar = document.getElementById('practice-quick-jump');
    if (!bar) return;

    var html = '<span class="quick-jump-label">Nhảy nhanh:</span>';
    for (var i = 0; i < EXERCISES.length; i++) {
      var ex = EXERCISES[i];
      var isDone = !!state.doneEx[ex.id];
      var isVisible = state.practiceFilter === 'all' || ex.category === state.practiceFilter;
      html += '<button type="button" class="jump-chip ' + (isDone ? 'done' : '') + ' ' + (!isVisible ? 'dimmed' : '') + '" data-jump-ex="' + ex.id + '">';
      html += (isDone ? '✓ ' : '') + 'Bài ' + (i + 1);
      html += '</button>';
    }
    bar.innerHTML = html;

    var chips = bar.querySelectorAll('.jump-chip[data-jump-ex]');
    for (var j = 0; j < chips.length; j++) {
      chips[j].addEventListener('click', function (e) {
        var exId = e.currentTarget.getAttribute('data-jump-ex');
        var card = document.getElementById('card-' + exId);
        if (!card) {
          setPracticeFilter('all');
          card = document.getElementById('card-' + exId);
        }
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }

  function syncExerciseCardDOM(exId) {
    var card = document.getElementById('card-' + exId);
    var ex = EXERCISES.filter(function (item) { return item.id === exId; })[0];
    if (!card || !ex) return;

    var stepCards = card.querySelectorAll('.step-card');
    var revealedCount = 0;
    for (var idx = 0; idx < stepCards.length; idx++) {
      var rev = isStepRevealed(exId, idx);
      if (rev) revealedCount++;

      var sc = stepCards[idx];
      var wasRevealed = sc.classList.contains('revealed');
      sc.classList.toggle('revealed', rev);

      var chevron = sc.querySelector('.step-chevron');
      if (chevron) {
        chevron.textContent = rev ? '▲ Thu gọn' : '▼ Bấm để mở bước này';
      }

      if (rev && !wasRevealed) {
        var content = sc.querySelector('.step-content');
        if (content && content.getAttribute('data-math-rendered') !== '1') {
          renderMath(content);
          content.setAttribute('data-math-rendered', '1');
        }
      }
    }

    var statusEl = card.querySelector('.solution-status');
    if (statusEl) {
      statusEl.textContent = 'Lời giải từng bước: Đã mở ' + revealedCount + ' / ' + ex.steps.length + ' bước';
    }
  }

  function renderExercises() {
    renderQuickJumpBar();
    var container = document.getElementById('exercises-container');
    if (!container) return;

    var list = EXERCISES.filter(function (ex) {
      return state.practiceFilter === 'all' || ex.category === state.practiceFilter;
    });

    var html = '';
    for (var i = 0; i < list.length; i++) {
      var ex = list[i];
      var isDone = !!state.doneEx[ex.id];
      var revealedCount = 0;
      for (var s = 0; s < ex.steps.length; s++) {
        if (isStepRevealed(ex.id, s)) revealedCount++;
      }

      html += '<article class="exercise-card ' + (isDone ? 'done-card' : '') + '" id="card-' + ex.id + '">';
      html += '  <div class="exercise-header">';
      html += '    <div>';
      html += '      <div class="exercise-badges">';
      html += '        <span class="pill pill-blue">' + ex.code + '</span>';
      html += '        <span class="pill ' + ex.priorityClass + '">' + ex.priorityTag + '</span>';
      html += '        <span class="pill pill-green">' + ex.scoreTag + ' • Mục tiêu ' + ex.timeTarget + '</span>';
      html += '      </div>';
      html += '      <h3 class="exercise-title">' + ex.title + '</h3>';
      html += '    </div>';
      html += '    <button type="button" class="btn btn-sm ' + (isDone ? 'btn-success' : 'btn-outline') + ' toggle-done-ex-btn" data-ex-id="' + ex.id + '">';
      html += isDone ? '✓ Đã tự giải xong' : 'Đánh dấu đã giải xong';
      html += '    </button>';
      html += '  </div>';

      html += '  <div class="exercise-body">';
      html += '    <div class="problem-layout">';
      html += '      <div class="problem-statement">';
      html += '        <h4>Đề bài</h4>';
      html +=          ex.statementHtml;
      html += '      </div>';
      html += '      <div class="diagram-box">';
      html +=          ex.diagramSvg;
      html += '        <div class="diagram-caption">' + ex.diagramCaption + '</div>';
      html += '      </div>';
      html += '    </div>';

      html += '    <div class="solution-toolbar">';
      html += '      <span class="solution-status">Lời giải từng bước: Đã mở ' + revealedCount + ' / ' + ex.steps.length + ' bước</span>';
      html += '      <div class="solution-btns">';
      html += '        <button type="button" class="btn btn-primary btn-sm next-step-btn" data-ex-id="' + ex.id + '">Hiện bước tiếp theo</button>';
      html += '        <button type="button" class="btn btn-outline btn-sm show-all-btn" data-ex-id="' + ex.id + '">Hiện toàn bộ</button>';
      html += '        <button type="button" class="btn btn-ghost btn-sm hide-all-btn" data-ex-id="' + ex.id + '">Ẩn tất cả</button>';
      html += '      </div>';
      html += '    </div>';

      html += '    <div class="steps-list">';
      for (var k = 0; k < ex.steps.length; k++) {
        var step = ex.steps[k];
        var rev = isStepRevealed(ex.id, k);
        html += '      <div class="step-card ' + (rev ? 'revealed' : '') + '">';
        html += '        <button type="button" class="step-toggle-btn" data-ex-id="' + ex.id + '" data-step-idx="' + k + '">';
        html += '          <span>' + step.title + '</span>';
        html += '          <span class="step-chevron">' + (rev ? '▲ Thu gọn' : '▼ Bấm để mở bước này') + '</span>';
        html += '        </button>';
        html += '        <div class="step-content" data-math-rendered="' + (rev ? '1' : '0') + '">';
        html += '          <div class="exam-format-grid">';
        html += '            <div class="exam-row"><span class="exam-row-label">1. Công thức / Giả thiết</span><div class="exam-row-val">' + step.formula + '</div></div>';
        html += '            <div class="exam-row"><span class="exam-row-label">2. Đổi đơn vị</span><div class="exam-row-val">' + step.convert + '</div></div>';
        html += '            <div class="exam-row"><span class="exam-row-label">3. Thế số</span><div class="exam-row-val">' + step.substitute + '</div></div>';
        html += '            <div class="exam-row"><span class="exam-row-label">4. Kết quả &amp; ĐV</span><div class="exam-row-val"><strong>' + step.result + '</strong></div></div>';
        html += '            <div class="exam-row"><span class="exam-row-label">5. Kết luận</span><div class="exam-row-val">' + step.conclusion + '</div></div>';
        html += '          </div>';

        if (step.diagramSvg) {
          html += '          <div class="step-diagram-box">';
          html +=              step.diagramSvg;
          if (step.diagramCaption) {
            html += '            <div class="step-diagram-caption">' + step.diagramCaption + '</div>';
          }
          html += '          </div>';
        }

        if (step.why) {
          html += '          <div class="why-box">';
          html += '            <button type="button" class="why-toggle-btn" aria-expanded="false">? Tại sao làm bước này?</button>';
          html += '            <div class="why-body">' + step.why + '</div>';
          html += '          </div>';
        }
        if (step.trap) {
          html += '          <div class="callout callout-trap"><span class="tag-badge tag-trap">BẪY TRỪ ĐIỂM</span><div>' + step.trap + '</div></div>';
        }
        if (step.tip) {
          html += '          <div class="callout callout-tip"><span class="tag-badge tag-tip">MẸO ĂN ĐIỂM</span><div>' + step.tip + '</div></div>';
        }

        html += '        </div>';
        html += '      </div>';
      }
      html += '    </div>';
      html += '  </div>';
      html += '</article>';
    }

    container.innerHTML = html;
    bindExerciseEvents(container);
    renderMath(container);
  }

  function bindExerciseEvents(container) {
    var doneBtns = container.querySelectorAll('.toggle-done-ex-btn');
    for (var i = 0; i < doneBtns.length; i++) {
      doneBtns[i].addEventListener('click', function (e) {
        var btn = e.currentTarget;
        var exId = btn.getAttribute('data-ex-id');
        var isDone = !state.doneEx[exId];
        state.doneEx[exId] = isDone;
        saveJson(STORAGE_KEYS.DONE_EXERCISES, state.doneEx);

        var card = document.getElementById('card-' + exId);
        if (card) card.classList.toggle('done-card', isDone);
        btn.classList.toggle('btn-success', isDone);
        btn.classList.toggle('btn-outline', !isDone);
        btn.textContent = isDone ? '✓ Đã tự giải xong' : 'Đánh dấu đã giải xong';
        renderQuickJumpBar();
      });
    }

    var nextBtns = container.querySelectorAll('.next-step-btn');
    for (var n = 0; n < nextBtns.length; n++) {
      nextBtns[n].addEventListener('click', function (e) {
        var exId = e.currentTarget.getAttribute('data-ex-id');
        var ex = EXERCISES.filter(function (item) { return item.id === exId; })[0];
        if (!ex) return;
        for (var idx = 0; idx < ex.steps.length; idx++) {
          if (!isStepRevealed(exId, idx)) {
            setStepRevealed(exId, idx, true);
            break;
          }
        }
        syncExerciseCardDOM(exId);
      });
    }

    var showAllBtns = container.querySelectorAll('.show-all-btn');
    for (var sa = 0; sa < showAllBtns.length; sa++) {
      showAllBtns[sa].addEventListener('click', function (e) {
        var exId = e.currentTarget.getAttribute('data-ex-id');
        var ex = EXERCISES.filter(function (item) { return item.id === exId; })[0];
        if (!ex) return;
        for (var idx = 0; idx < ex.steps.length; idx++) {
          setStepRevealed(exId, idx, true);
        }
        syncExerciseCardDOM(exId);
      });
    }

    var hideAllBtns = container.querySelectorAll('.hide-all-btn');
    for (var ha = 0; ha < hideAllBtns.length; ha++) {
      hideAllBtns[ha].addEventListener('click', function (e) {
        var exId = e.currentTarget.getAttribute('data-ex-id');
        state.revealedSteps[exId] = [];
        syncExerciseCardDOM(exId);
      });
    }

    var stepToggles = container.querySelectorAll('.step-toggle-btn');
    for (var st = 0; st < stepToggles.length; st++) {
      stepToggles[st].addEventListener('click', function (e) {
        var exId = e.currentTarget.getAttribute('data-ex-id');
        var idx = parseInt(e.currentTarget.getAttribute('data-step-idx'), 10);
        setStepRevealed(exId, idx, !isStepRevealed(exId, idx));
        syncExerciseCardDOM(exId);
      });
    }

    var whyBtns = container.querySelectorAll('.why-toggle-btn');
    for (var w = 0; w < whyBtns.length; w++) {
      whyBtns[w].addEventListener('click', function (e) {
        var btn = e.currentTarget;
        var body = btn.nextElementSibling;
        if (!body) return;
        var isOpen = body.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        btn.textContent = isOpen ? '▼ Ẩn giải thích "Tại sao làm bước này?"' : '? Tại sao làm bước này?';
      });
    }
  }

  // =========================================================
  // TAB 3: TRA CỨU NHANH 3 GIÂY
  // =========================================================
  function renderReference() {
    var container = document.getElementById('reference-content');
    if (!container) return;

    container.innerHTML =
      '<div class="quick-jump-bar" aria-label="Nhảy nhanh mục tra cứu">' +
      '  <span class="quick-jump-label">Nhảy nhanh:</span>' +
      '  <button type="button" class="jump-chip" data-ref-target="ref-units">Đơn vị</button>' +
      '  <button type="button" class="jump-chip" data-ref-target="ref-signs">Dấu BĐNL</button>' +
      '  <button type="button" class="jump-chip" data-ref-target="ref-cau1">Câu 1</button>' +
      '  <button type="button" class="jump-chip" data-ref-target="ref-cau2">Câu 2</button>' +
      '  <button type="button" class="jump-chip" data-ref-target="ref-cau3">Câu 3</button>' +
      '</div>' +

      '<div class="ref-card" id="ref-units">' +
      '  <h3>1. Bảng Quy Đổi Đơn Vị Đồng Nhất (Hệ Chuẩn Phòng Thi: <code>kN</code> &amp; <code>cm</code>)</h3>' +
      '  <div class="table-wrap">' +
      '    <table class="ref-table">' +
      '      <thead><tr><th>Đại lượng</th><th>Đề bài hay cho</th><th>Đổi sang hệ chuẩn (kN, cm)</th><th>Bẫy trừ điểm cần nhớ</th></tr></thead>' +
      '      <tbody>' +
      '        <tr><td>Chiều dài $L$</td><td>$\\text{m}$</td><td>$1\\text{ m} = 100\\text{ cm}$</td><td>Quên đổi $L$ khi tính góc xoắn $\\varphi$, chuyển vị $\\Delta L$, độ mảnh $\\lambda$</td></tr>' +
      '        <tr><td>Lực tập trung $P, N, Q$</td><td>$\\text{kN}$</td><td>Giữ nguyên $\\text{kN}$ ($1\\text{ kN} = 10^3\\text{ N}$)</td><td>—</td></tr>' +
      '        <tr><td>Tải phân bố $q$</td><td>$\\text{kN/m}$</td><td>$1\\text{ kN/m} = 0.01\\text{ kN/cm}$</td><td>Phản lực &amp; BĐNL cứ dùng $\\text{m}$ cho gọn, đến bước $\\sigma$ mới đổi $M$!</td></tr>' +
      '        <tr><td><strong>Moment $M_x, M_y, M_z$</strong></td><td><strong>$\\text{kNm}$</strong></td><td><strong>$1\\text{ kNm} = 100\\text{ kN}\\cdot\\text{cm}$</strong></td><td><span class="pill pill-red">BẪY CHẾT NGƯỜI</span> Quên nhân $100$ khi thế vào $\\sigma = \\frac{M}{I}y$ làm lệch 100 lần!</td></tr>' +
      '        <tr><td>Diện tích $A$, Quán tính $I$</td><td>$\\text{cm}^2, \\text{cm}^4$</td><td>Giữ nguyên $\\text{cm}^2, \\text{cm}^4$</td><td>—</td></tr>' +
      '        <tr><td>Ứng suất $\\sigma, \\tau, E, G$</td><td>$\\text{kN/cm}^2$</td><td>$1\\text{ MPa} = 0.1\\text{ kN/cm}^2$; $1\\text{ GPa} = 100\\text{ kN/cm}^2$</td><td>Kiểm tra thứ nguyên: $\\frac{\\text{kN}\\cdot\\text{cm}}{\\text{cm}^4}\\cdot\\text{cm} = \\text{kN/cm}^2$</td></tr>' +
      '      </tbody>' +
      '    </table>' +
      '  </div>' +
      '</div>' +

      '<div class="ref-card" id="ref-signs">' +
      '  <h3>2. Quy Ước Dấu &amp; Quy Tắc Vẽ Nhanh BĐNL Chuẩn HCMUT (Khoa KTXD)</h3>' +
      '  <div class="sign-grid">' +
      '    <div>' +
      '      <ul>' +
      '        <li><strong>Lực dọc $N_z$:</strong> Dương ($+$) khi hướng ra ngoài mặt cắt (<strong>KÉO</strong>); Âm ($-$) khi hướng vào (<strong>NÉN</strong>).</li>' +
      '        <li><strong>Lực cắt $Q_y$:</strong> Dương ($+$) khi quay đoạn thanh <strong>cùng chiều KĐH</strong>. Vẽ biểu đồ $Q_y$: tung độ <strong>($+$) vẽ LÊN TRÊN</strong>, ($-$) vẽ XUỐNG DƯỚI.</li>' +
      '        <li><strong>Moment uốn $M_x$:</strong> Dương ($+$) khi làm <strong>CĂNG THỚ DƯỚI</strong>; Âm ($-$) khi làm <strong>CĂNG THỚ TRÊN</strong>.</li>' +
      '        <li><strong>Vẽ $M_x$ CHUẨN HCMUT:</strong> <strong>LUÔN VẼ VỀ PHÍA THỚ CĂNG</strong> $\\implies M_x > 0$ vẽ <strong>XUỐNG DƯỚI</strong>, $M_x < 0$ vẽ <strong>LÊN TRÊN</strong>!</li>' +
      '        <li><strong>Vẽ nhanh từ trái sang phải:</strong> Tại $P$: $Q_y$ nhảy theo mũi tên $P$; trên đoạn có $q$ hướng xuống: $Q_y$ đi xuống, $M_x$ là parabol bề lõm hướng lên (hứng $q$); nơi $Q_y=0$ là cực trị $M_x$; tại $M_0$ cùng KĐH: $M_x$ nhảy xuống; cuối thanh tự do khép về $0$.</li>' +
      '        <li><strong>Moment xoắn $M_z$:</strong> Nhìn từ ngoài vào mặt cắt, $M_z > 0$ khi quay ngược chiều KĐH (ngón cái bàn tay phải hướng ra ngoài mặt cắt).</li>' +
      '      </ul>' +
      '    </div>' +
      '    <div class="diagram-box">' +
      '      <svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" aria-label="Quy ước vẽ Qy và Mx chuẩn HCMUT">' +
      '        <text x="170" y="18" text-anchor="middle" font-size="12" font-weight="bold" fill="#0b4f8a">Nhớ nhanh: Vẽ Q_y và M_x (HCMUT)</text>' +
      '        <line x1="30" y1="68" x2="310" y2="68" stroke="#0f172a" stroke-width="1.8"/>' +
      '        <rect x="40" y="40" width="110" height="28" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>' +
      '        <rect x="150" y="68" width="130" height="26" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>' +
      '        <text x="95" y="59" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">+ (LÊN)</text>' +
      '        <text x="215" y="86" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">− (XUỐNG)</text>' +
      '        <text x="18" y="72" font-size="11" font-weight="bold" fill="#334155">Q_y</text>' +
      '        <line x1="30" y1="145" x2="310" y2="145" stroke="#0f172a" stroke-width="1.8"/>' +
      '        <text x="18" y="149" font-size="11" font-weight="bold" fill="#334155">M_x</text>' +
      '        <path d="M 40 145 Q 115 198 180 145" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '        <path d="M 180 145 L 280 112 L 280 145 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      '        <text x="115" y="192" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">+ Căng DƯỚI (hứng q)</text>' +
      '        <text x="242" y="108" text-anchor="middle" font-size="11" font-weight="bold" fill="#b45309">− Căng TRÊN</text>' +
      '      </svg>' +
      '      <div class="diagram-caption">Biểu đồ $M_x$ luôn vẽ về phía thớ căng</div>' +
      '    </div>' +
      '  </div>' +
      '</div>' +

      '<div class="formula-grid">' +
      '  <div class="formula-col" id="ref-cau1">' +
      '    <h4>Phần A — Câu 1: Uốn Phẳng &amp; Chữ T</h4>' +
      '    <div class="ref-svg-mini">' +
      '      <svg viewBox="0 0 280 145" xmlns="http://www.w3.org/2000/svg" aria-label="Hệ trục chữ T">' +
      '        <polygon points="80,22 200,22 200,36 149,36 149,122 131,122 131,36 80,36" fill="#dbeafe" stroke="#0b4f8a" stroke-width="1.8"/>' +
      '        <line x1="40" y1="122" x2="245" y2="122" stroke="#dc2626" stroke-width="1.8"/>' +
      '        <text x="248" y="125" font-size="10.5" font-weight="bold" fill="#dc2626">x₀ (đáy)</text>' +
      '        <line x1="55" y1="54" x2="230" y2="54" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      '        <text x="234" y="57" font-size="10.5" font-weight="bold" fill="#059669">ĐTH x</text>' +
      '        <circle cx="140" cy="29" r="2.5" fill="#0f172a"/><text x="145" y="32" font-size="9.5">C₁(y₁)</text>' +
      '        <circle cx="140" cy="79" r="2.5" fill="#0f172a"/><text x="148" y="83" font-size="9.5">C₂(y₂)</text>' +
      '        <text x="64" y="92" font-size="10" font-weight="bold" fill="#059669">y_c</text>' +
      '        <text x="64" y="40" font-size="10" font-weight="bold" fill="#0b4f8a">H−y_c</text>' +
      '      </svg>' +
      '    </div>' +
      '    <div class="formula-item"><strong>Hình chữ nhật ($b\\times h$):</strong>$A=bh$; $I_x=\\frac{bh^3}{12}$; $I_y=\\frac{hb^3}{12}$; $W_x=\\frac{bh^2}{6}$</div>' +
      '    <div class="formula-item"><strong>Hình tròn ($d$):</strong>$A=\\frac{\\pi d^2}{4}$; $I_x=\\frac{\\pi d^4}{64}$; $W_x=\\frac{\\pi d^3}{32}$; $I_p=\\frac{\\pi d^4}{32}$; $W_p=\\frac{\\pi d^3}{16}$; $r=\\frac{d}{4}$</div>' +
      '    <div class="formula-item"><strong>Trọng tâm &amp; Steiner (từ mép đáy $x_0$):</strong>$$y_c = \\frac{\\sum A_i y_i}{\\sum A_i}; \\quad I_x = \\sum \\left(\\frac{b_i h_i^3}{12} + A_i(y_i - y_c)^2\\right)$$<em>Thần chú: Cạnh vuông góc trục $x$ thì mũ 3!</em></div>' +
      '    <div class="formula-item"><strong>Ứng suất pháp &amp; tiếp (Zhuravskii):</strong>$$\\sigma = \\pm\\frac{|M_x|}{I_x}|y|; \\qquad \\tau = \\frac{|Q_y| S_x^c}{I_x b_c}$$Bước nhảy cánh–bụng: $\\tau_{\\text{bụng}} = \\tau_{\\text{cánh}} \\cdot \\frac{b_{\\text{cánh}}}{b_{\\text{bụng}}}$.<br>Mẹo chữ T xuôi: $S_x^{\\max} = \\frac{b_{\\text{bụng}} y_c^2}{2}$.' +
      '      <div class="ref-warn-note"><strong>Cảnh báo chữ T ngược</strong> (cánh nằm dưới): ĐTH vẫn nằm trong bụng ở phía trên $\\implies$ lấy phần bụng phía TRÊN ĐTH: $S_x^{\\max} = \\frac{b_{\\text{bụng}}(H - y_c)^2}{2}$!</div>' +
      '    </div>' +
      '  </div>' +

      '  <div class="formula-col" id="ref-cau2">' +
      '    <h4>Phần B — Câu 2: Phức Tạp &amp; Xoắn</h4>' +
      '    <div class="formula-item"><strong>2A. Kéo/nén lệch tâm + Uốn xiên:</strong>$$\\sigma(x,y) = \\frac{N_z}{A} \\pm \\frac{M_x}{I_x}y \\pm \\frac{M_y}{I_y}x$$• ĐTH ($N_z \\ne 0$): $x_0 = -\\frac{N_z/A}{M_y/I_y}$, $y_0 = -\\frac{N_z/A}{M_x/I_x}$<br>• ĐTH Uốn xiên thuần túy ($N_z = 0$): $y = -\\frac{M_y I_x}{M_x I_y}x$ (qua gốc $O$).<br>• Cực trị chữ nhật ($b\\times h$):<br>$\\sigma_{\\max} = \\frac{N_z}{A} + \\frac{|M_x|}{W_x} + \\frac{|M_y|}{W_y}$; $\\quad \\sigma_{\\min} = \\frac{N_z}{A} - \\frac{|M_x|}{W_x} - \\frac{|M_y|}{W_y}$<br>• Vật liệu giòn: $\\sigma_{\\max} \\le [\\sigma]_k$ VÀ $|\\sigma_{\\min}| \\le [\\sigma]_n$.</div>' +
      '    <div class="formula-item"><strong>2B. Xoắn thuần túy thanh tròn:</strong>$$\\tau_{\\max, i} = \\frac{|M_{z,i}|}{W_p} \\le [\\tau]; \\qquad \\varphi = \\sum \\frac{M_{z,i} L_i}{G I_{p,i}} \\text{ (rad)}$$• Tròn đặc: $I_p = \\frac{\\pi d^4}{32}$, $W_p = \\frac{\\pi d^3}{16}$.<br>• Tròn rỗng ($\\alpha = d/D$): $I_p = \\frac{\\pi D^4}{32}(1 - \\alpha^4)$, $W_p = \\frac{\\pi D^3}{16}(1 - \\alpha^4)$.</div>' +
      '    <div class="formula-item"><strong>2C. Uốn + Xoắn ($M_u = \\sqrt{M_x^2 + M_y^2}$):</strong>$$M_{\\text{tđ}}^{\\text{III}} = \\sqrt{M_u^2 + M_z^2}; \\quad M_{\\text{tđ}}^{\\text{IV}} = \\sqrt{M_u^2 + 0.75M_z^2}$$ $$\\sigma_{\\text{tđ}} = \\frac{M_{\\text{tđ}}}{W_u} \\le [\\sigma] \\quad \\left(W_u = \\frac{\\pi d^3}{32}\\right)$$</div>' +
      '  </div>' +

      '  <div class="formula-col" id="ref-cau3">' +
      '    <h4>Phần C — Câu 3: Ổn Định Dự Phòng</h4>' +
      '    <div class="ref-svg-mini">' +
      '      <svg viewBox="0 0 280 105" xmlns="http://www.w3.org/2000/svg" aria-label="4 trường hợp hệ số chiều dài tính toán μ">' +
      '        <!-- Case 1: 2 pin mu=1 -->' +
      '        <line x1="35" y1="22" x2="35" y2="74" stroke="#0b4f8a" stroke-width="2.5"/>' +
      '        <circle cx="35" cy="22" r="3.5" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>' +
      '        <circle cx="35" cy="74" r="3.5" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>' +
      '        <text x="35" y="92" text-anchor="middle" font-size="9.5" font-weight="bold">2 khớp: μ=1</text>' +
      '        <!-- Case 2: fixed-free mu=2 -->' +
      '        <line x1="103" y1="22" x2="103" y2="74" stroke="#0b4f8a" stroke-width="2.5"/>' +
      '        <line x1="91" y1="74" x2="115" y2="74" stroke="#0f172a" stroke-width="2.5"/>' +
      '        <text x="103" y="92" text-anchor="middle" font-size="9.5" font-weight="bold">Ngàm-TD: μ=2</text>' +
      '        <!-- Case 3: fixed-pin mu=0.7 -->' +
      '        <line x1="173" y1="22" x2="173" y2="74" stroke="#0b4f8a" stroke-width="2.5"/>' +
      '        <circle cx="173" cy="22" r="3.5" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>' +
      '        <line x1="161" y1="74" x2="185" y2="74" stroke="#0f172a" stroke-width="2.5"/>' +
      '        <text x="173" y="92" text-anchor="middle" font-size="9.5" font-weight="bold">Ngàm-khớp: 0.7</text>' +
      '        <!-- Case 4: fixed-fixed mu=0.5 -->' +
      '        <line x1="244" y1="22" x2="244" y2="74" stroke="#0b4f8a" stroke-width="2.5"/>' +
      '        <line x1="232" y1="22" x2="256" y2="22" stroke="#0f172a" stroke-width="2.5"/>' +
      '        <line x1="232" y1="74" x2="256" y2="74" stroke="#0f172a" stroke-width="2.5"/>' +
      '        <text x="244" y="92" text-anchor="middle" font-size="9.5" font-weight="bold">2 ngàm: 0.5</text>' +
      '      </svg>' +
      '    </div>' +
      '    <div class="formula-item"><strong>Bước 1 — Nội lực thanh chống:</strong>Viết $\\sum M_{\\text{gối cố định}} = 0 \\implies N$. Chỉ thanh <strong>NÉN</strong> mới mất ổn định!</div>' +
      '    <div class="formula-item"><strong>Bước 2 — Độ mảnh $\\lambda$:</strong>$$\\lambda = \\frac{\\mu L}{r_{\\min}}$$$r_{\\min}$: Tròn $\\frac{d}{4}$; Vuông $\\frac{a}{\\sqrt{12}}$; HCN $\\frac{b}{\\sqrt{12}}$ ($b<h$).</div>' +
      '    <div class="formula-item"><strong>Bước 3 — Nội suy $\\varphi$ &amp; Ổn định:</strong>$$\\varphi = \\varphi_1 + \\frac{\\varphi_2 - \\varphi_1}{\\lambda_2 - \\lambda_1}(\\lambda - \\lambda_1)$$ $$\\sigma = \\frac{|N|}{\\varphi A} \\le [\\sigma]$$Dự phòng Euler ($\\lambda \\ge 100$): $P_{\\text{th}} = \\frac{\\pi^2 E I_{\\min}}{(\\mu L)^2}$</div>' +
      '    <div class="formula-item"><strong>Bước 4 — Chuyển vị:</strong>$$\\Delta L = \\frac{|N| L}{E A}; \\qquad \\frac{y_C}{L_{BC}} = \\frac{y_O}{L_{BO}}$$</div>' +
      '  </div>' +
      '</div>';

    var refJumpChips = container.querySelectorAll('.jump-chip[data-ref-target]');
    for (var j = 0; j < refJumpChips.length; j++) {
      refJumpChips[j].addEventListener('click', function (e) {
        var targetId = e.currentTarget.getAttribute('data-ref-target');
        var targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    renderMath(container);
  }

  // =========================================================
  // TAB 4: 10 BẪY TRỪ ĐIỂM & KHUNG 5 BƯỚC TỰ LUẬN
  // =========================================================
  function renderTraps() {
    var container = document.getElementById('traps-content');
    if (!container) return;

    var checkedCount = 0;
    for (var t = 0; t < TEN_TRAPS.length; t++) {
      if (state.traps[TEN_TRAPS[t].id]) checkedCount++;
    }

    var html = '';
    html += '<div class="ref-card">';
    html += '  <h3>Khung Mẫu Trình Bày Tự Luận 5 Bước Ăn Trọn Điểm HCMUT</h3>';
    html += '  <p class="muted">Mọi câu tự luận trong đề thi 90 phút PHẢI đi theo 5 bước rõ ràng này để dù lỡ bấm nhầm máy tính vẫn giữ chắc <strong>70–80% điểm phương pháp</strong>:</p>';
    html += '  <div class="framework-steps">';
    for (var i = 0; i < EXAM_FRAMEWORK.length; i++) {
      var fw = EXAM_FRAMEWORK[i];
      html += '    <div class="fw-step">';
      html += '      <div class="fw-num">' + fw.step + '</div>';
      html += '      <h4>' + fw.title + '</h4>';
      html += '      <p class="muted">' + fw.desc + '</p>';
      html += '    </div>';
    }
    html += '  </div>';
    html += '</div>';

    html += '<div class="ref-card">';
    html += '  <div class="progress-panel-info">';
    html += '    <div>';
    html += '      <h3 style="border:none; padding:0; margin-bottom:2px;">10 Bẫy Trừ Điểm Chết Người (Rà soát trước khi nộp bài)</h3>';
    html += '      <p class="muted">Tích vào từng bẫy khi bạn đã chắc chắn không mắc phải (' + checkedCount + ' / ' + TEN_TRAPS.length + ' bẫy đã nắm).</p>';
    html += '    </div>';
    html += '    <span class="pill ' + (checkedCount === TEN_TRAPS.length ? 'pill-green' : 'pill-red') + '">' + checkedCount + ' / ' + TEN_TRAPS.length + ' đã rà</span>';
    html += '  </div>';
    html += '  <div class="traps-grid">';
    for (var k = 0; k < TEN_TRAPS.length; k++) {
      var trap = TEN_TRAPS[k];
      var isChecked = !!state.traps[trap.id];
      html += '    <label class="trap-card ' + (isChecked ? 'checked' : '') + '">';
      html += '      <input type="checkbox" data-trap-id="' + trap.id + '" ' + (isChecked ? 'checked' : '') + '>';
      html += '      <div>';
      html += '        <span class="trap-num">Bẫy #' + (k + 1) + '</span>';
      html += '        <h4>' + trap.title + '</h4>';
      html += '        <p class="muted" style="margin:0;">' + trap.detail + '</p>';
      html += '      </div>';
      html += '    </label>';
    }
    html += '  </div>';
    html += '</div>';

    container.innerHTML = html;

    var boxes = container.querySelectorAll('input[type="checkbox"][data-trap-id]');
    for (var b = 0; b < boxes.length; b++) {
      boxes[b].addEventListener('change', function (e) {
        var id = e.target.getAttribute('data-trap-id');
        state.traps[id] = e.target.checked;
        saveJson(STORAGE_KEYS.TRAPS, state.traps);
        renderTraps();
      });
    }

    renderMath(container);
  }

  // =========================================================
  // BOOTSTRAP
  // =========================================================
  function init() {
    // Tab click listeners
    var tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].addEventListener('click', function (e) {
        switchTab(e.currentTarget.getAttribute('data-tab'));
      });
    }

    // Practice filter listeners
    var filterBtns = document.querySelectorAll('#practice-filters .filter-btn');
    for (var f = 0; f < filterBtns.length; f++) {
      filterBtns[f].addEventListener('click', function (e) {
        setPracticeFilter(e.currentTarget.getAttribute('data-filter'));
      });
    }

    // Reset progress button
    var resetProgressBtn = document.getElementById('reset-progress-btn');
    if (resetProgressBtn) {
      resetProgressBtn.addEventListener('click', function () {
        if (window.confirm('Bạn muốn đặt lại toàn bộ tiến độ checklist, bài đã làm và 10 bẫy về 0%?')) {
          state.checklist = {};
          state.traps = {};
          state.doneEx = {};
          saveJson(STORAGE_KEYS.CHECKLIST, state.checklist);
          saveJson(STORAGE_KEYS.TRAPS, state.traps);
          saveJson(STORAGE_KEYS.DONE_EXERCISES, state.doneEx);
          renderRoadmap();
          renderExercises();
          renderTraps();
        }
      });
    }

    initTimer();
    renderRoadmap();
    renderExercises();
    renderReference();
    renderTraps();
    switchTab(state.activeTab || 'roadmap');
    renderMath(document.body);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.addEventListener('load', function () {
    renderMath(document.body);
  });
})();
