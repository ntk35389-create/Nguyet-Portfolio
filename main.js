/* ============ NỘI DUNG — chỉnh sửa tại đây ============
   Nguồn: Behance "Portfolio Digital Marketing 2025-2026" của Nguyễn Ánh Nguyệt.
   Mỗi dự án có trường `img`: điền đường dẫn ảnh thật (vd "images/thuan-viet.jpg") để thay hình minh hoạ. */
const PROJECTS = [
  { name:"THUẬN VIỆT FOOD", type:"STARTUP · SOCIAL & SALES", tag:"STARTUP", title:"Vải sấy Bắc Giang bán đa kênh",
    desc:"Dự án khởi nghiệp với vải sấy Bắc Giang: xây thương hiệu từ logo, bao bì đến nội dung mạng xã hội, bán qua Facebook, Shopee, TikTok và cửa hàng tạp hoá. 261 sản phẩm bán ra trong 2 tháng, có mặt ở 15 cửa hàng tại Hà Nội.",
    client:"Dự án cá nhân", role:"Thương hiệu, social, nghiên cứu thị trường", metric:"11,45 triệu đ doanh thu", art:"lychee", img:"" },
  { name:"PARADOX GROOMING", type:"TIKTOK CHANNEL", tag:"TIKTOK", title:"Xây kênh TikTok cho thương hiệu chăm sóc nam",
    desc:"Thương hiệu mỹ phẩm cho nam ra đời từ 2019, nhắm tới khách 16–35 tuổi. Mình lên ý tưởng, quay dựng video ngắn và vận hành kênh: hơn 10.000 lượt xem, tiếp cận trên 8.000 người sau 2 tuần.",
    client:"Dự án cá nhân", role:"Ý tưởng, quay dựng, quản lý kênh", metric:"+1.000 follower", art:"grooming", img:"" },
  { name:"CREME TOWER", type:"BRAND IDENTITY", tag:"BRANDING", title:"Thương hiệu kem của những khoảnh khắc ngọt ngào",
    desc:"“Creme Tower” là toà tháp kem mơ màng, hứa hẹn cảm giác mát lạnh và ngọt ngào cho trẻ em, gia đình và những ai yêu kem. Bảng màu mint #7CD0AC và kem #FFF8DF, ứng dụng lên card, ly, xe bán kem và mũ.",
    client:"Dự án cá nhân", role:"Nhận diện thương hiệu", metric:"Bộ nhận diện + mockup", art:"creme", img:"" },
  { name:"KATAK COFFEE", type:"CAFE SALES SYSTEM", tag:"F&B", title:"Xây hệ thống bán hàng cho thương hiệu cà phê",
    desc:"Tham gia thiết kế nhận diện, hình ảnh truyền thông, bán hàng và phân phối sản phẩm; hỗ trợ ý tưởng sản phẩm, thử công thức và xây menu. Doanh thu trên 15 triệu/tháng, Fanpage đạt 1,8 nghìn follower sau 3 tháng.",
    client:"Dự án cá nhân", role:"Nhận diện, bán hàng, menu", metric:"15 triệu đ+ / tháng", art:"katak", img:"" },
  { name:"CONSUMER RESEARCH", type:"RESEARCH · GREEN HOTELS", tag:"RESEARCH", title:"Khách sạn xanh và mức sẵn lòng chi trả",
    desc:"Nghiên cứu mức sẵn lòng chi trả (WTP) của khách Việt Nam với khách sạn có chứng nhận xanh. Khách sẵn sàng trả thêm trung bình 16%; người quan tâm môi trường trung thành hơn. Đề xuất hệ thống chứng nhận xanh minh bạch.",
    client:"Dự án cá nhân", role:"Thiết kế nghiên cứu, phân tích dữ liệu", metric:"+16% sẵn lòng chi trả", art:"research", img:"" },
  { name:"NUT DESIGN", type:"CONTENT & FACEBOOK ADS", tag:"FB ADS", title:"Content đa nền tảng cho thương hiệu thiết kế nội thất",
    desc:"Lập kế hoạch nội dung, quản lý fanpage, viết kịch bản video và hỗ trợ Facebook Ads. Trong 90 ngày: 767.700 người tiếp cận, tương tác tăng 112,5%, link click tăng 118,6%, thêm 1.500 follower.",
    client:"Công việc · Nut Design", role:"Content plan, kịch bản video, Facebook Ads", metric:"2,4 triệu lượt xem", art:"nut", img:"" }
];

const STEPS = [
  { no:"01", en:"Discover", vi:"Khám phá", d:"Tìm hiểu thương hiệu, khách hàng mục tiêu và hành vi tiêu dùng trước khi làm bất cứ điều gì.", tag:"RESEARCH · CONSUMER INSIGHT" },
  { no:"02", en:"Plan", vi:"Lên kế hoạch", d:"Chốt mục tiêu, kênh và kế hoạch nội dung cho chiến dịch, có lịch và có người phụ trách.", tag:"CAMPAIGN PLAN · CONTENT PLAN" },
  { no:"03", en:"Create", vi:"Sáng tạo", d:"Viết kịch bản, quay dựng video ngắn, thiết kế ảnh sản phẩm và banner bằng Illustrator, Photoshop, Canva.", tag:"SCRIPT · VIDEO · DESIGN" },
  { no:"04", en:"Run", vi:"Triển khai", d:"Vận hành fanpage, kênh TikTok và quảng cáo Facebook, giữ nhịp đăng đều đặn.", tag:"FACEBOOK · TIKTOK · ADS" },
  { no:"05", en:"Measure", vi:"Đo lường", d:"Theo dõi reach, tương tác, link click, rồi tối ưu nội dung cho vòng tiếp theo.", tag:"METRICS · OPTIMIZE" }
];

const MILES = [
  { when:"2020", title:"Vào FPT University, ngành Digital Marketing", note:"bốn năm học, GPA 8.2/10", color:"#c8312b", shape:"circle" },
  { when:"06/2021", title:"Marketing & Sales tại Yakult Vietnam", note:"hỗ trợ truyền thông, quay dựng video ngắn", color:"#2a52d6", shape:"square" },
  { when:"09/2023", title:"Thực tập Marketing & Sales tại A-Blue", note:"banner, ảnh sản phẩm và quản lý Fanpage", color:"#e8c46a", shape:"tri" },
  { when:"2024", title:"Tốt nghiệp cử nhân Digital Marketing", note:"kèm chứng chỉ Project Management của UC Irvine", color:"#16352f", shape:"circle" },
  { when:"07/2025", title:"Marketing tại Nut Design", note:"767.700 người tiếp cận trong 90 ngày", color:"#c8312b", shape:"square" }
];

const DEPTS = [
  { name:"Campaign Planning", desc:"Lập kế hoạch và triển khai chiến dịch từ mục tiêu, kênh đến lịch nội dung, rồi theo dõi kết quả để điều chỉnh.",
    items:["Xác định mục tiêu & kênh","Kế hoạch nội dung","Triển khai chiến dịch","Theo dõi & báo cáo"], time:"Thuận Việt Food", budget:"261 sản phẩm / 2 tháng" },
  { name:"Content Marketing", desc:"Viết kịch bản và nội dung đa nền tảng bám theo định hướng thương hiệu, phối hợp sản xuất ảnh và video.",
    items:["Content plan","Kịch bản video","Quay dựng video ngắn","Quản lý fanpage"], time:"Nut Design", budget:"2,4 triệu lượt xem / 90 ngày" },
  { name:"Social Ads", desc:"Triển khai, theo dõi và tối ưu quảng cáo Facebook để cải thiện truyền thông và tạo lead.",
    items:["Thiết lập quảng cáo","Theo dõi hiệu quả","Tối ưu nội dung","Tạo lead"], time:"Nut Design", budget:"Link click +118,6%" },
  { name:"TikTok Channel", desc:"Xây và vận hành kênh TikTok cho thương hiệu: ý tưởng video, quay dựng và đọc số liệu từng clip.",
    items:["Ý tưởng & kịch bản","Quay, dựng video ngắn","Quản lý kênh","Theo dõi chỉ số"], time:"Paradox Grooming", budget:"+1.000 follower mới" },
  { name:"Research & Analysis", desc:"Thiết kế nghiên cứu, thu thập và xử lý dữ liệu để hiểu hành vi người tiêu dùng, từ đó đề xuất hướng đi.",
    items:["Xác định vấn đề","Thiết kế phương pháp","Thu thập & xử lý dữ liệu","Đề xuất chính sách"], time:"Green Hotels WTP", budget:"+16% sẵn lòng chi trả" }
];

/* ============ HELPERS ============ */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function tablist(container, onSelect){
  const btns = $$('button', container);
  btns.forEach((b,i)=>{
    b.addEventListener('click', ()=>onSelect(i));
    b.addEventListener('keydown', e=>{
      if(!['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].includes(e.key)) return;
      e.preventDefault();
      const next = (i + (/Down|Right/.test(e.key)?1:-1) + btns.length) % btns.length;
      btns[next].focus(); onSelect(next);
    });
  });
  return btns;
}

/* ============ ẢNH MINH HOẠ (SVG) — thay bằng ảnh thật bằng cách điền `img` trong PROJECTS / PORTRAIT_SRC ============ */
const PORTRAIT_SRC = "";   // ví dụ: "images/portrait.jpg"

const DEFS = `<defs>
  <filter id="sh" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="3" dy="7" stdDeviation="6" flood-color="#2b1a08" flood-opacity=".34"/></filter>
  <filter id="nz" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .2 0 0 0 0 .12 0 0 0 0 .04 0 0 0 .22 0"/></filter>
</defs>`;
const SERIF = 'font-family="Fraunces,Georgia,serif"';
const bgFill = c => `<rect width="400" height="400" fill="${c}"/><rect width="400" height="400" filter="url(#nz)"/>`;
const grp = (x, y, r, inner) => `<g transform="translate(${x} ${y}) rotate(${r})" filter="url(#sh)">${inner}</g>`;
const rings = (cx, cy, R, c, n = 8) => [...Array(n)].map((_, i) =>
  `<circle cx="${cx}" cy="${cy}" r="${R * (i + 1) / n}" fill="none" stroke="${c}" stroke-width="${i % 3 === 0 ? 2.4 : 1.2}" ${i % 2 ? 'stroke-dasharray="3 3"' : ''}/>`).join('') +
  [...Array(28)].map((_, i) => { const a = i * Math.PI / 14; return `<line x1="${cx + Math.cos(a) * R * .16}" y1="${cy + Math.sin(a) * R * .16}" x2="${cx + Math.cos(a) * R}" y2="${cy + Math.sin(a) * R}" stroke="${c}" stroke-width=".8"/>`; }).join('');

const bottle = (c, label) => `<rect x="17" y="-4" width="22" height="38" rx="4" fill="#17110c"/><rect x="13" y="-10" width="30" height="12" rx="3" fill="#0d0d0d"/>
      <rect y="30" width="56" height="150" rx="12" fill="${c}"/><rect y="30" width="56" height="150" rx="12" filter="url(#nz)"/>
      <rect x="6" y="72" width="44" height="64" fill="#efe4cf"/>
      <text x="28" y="98" font-weight="900" font-size="10" letter-spacing="1" fill="#2a1a10" text-anchor="middle" font-family="sans-serif">KATAK</text>
      <text x="28" y="114" font-size="7" letter-spacing="2" fill="${c}" text-anchor="middle" font-family="sans-serif">${label}</text>`;

const SCENES = {
  lychee: () => bgFill('#b9d19a') +
    `<g fill="#8fb36a" opacity=".55"><ellipse cx="60" cy="338" rx="40" ry="14" transform="rotate(-20 60 338)"/><ellipse cx="352" cy="56" rx="44" ry="15" transform="rotate(25 352 56)"/><ellipse cx="338" cy="352" rx="36" ry="12" transform="rotate(-10 338 352)"/></g>` +
    grp(46, 46, -8, `<path d="M4 0h120l4 22H0z" fill="#b98748"/><rect y="20" width="128" height="184" rx="6" fill="#c99a5f"/><rect y="20" width="128" height="184" rx="6" filter="url(#nz)"/>
      <rect x="24" y="48" width="80" height="66" rx="30" fill="#f3e9d6"/><g fill="#c6382f"><circle cx="52" cy="82" r="13"/><circle cx="77" cy="76" r="14"/><circle cx="90" cy="98" r="11"/></g>
      <text x="64" y="146" ${SERIF} font-weight="700" font-size="17" fill="#7a2a22" text-anchor="middle">Thuận Việt</text>
      <text x="64" y="166" font-size="7" letter-spacing="2" fill="#7a2a22" text-anchor="middle" font-family="sans-serif">VẢI SẤY BẮC GIANG</text>`) +
    grp(196, 84, 7, `<path d="M4 0h112l4 22H0z" fill="#d9cdb4"/><rect y="20" width="120" height="176" rx="6" fill="#f3e9d6"/><rect y="20" width="120" height="176" rx="6" filter="url(#nz)"/>
      <rect x="22" y="46" width="76" height="64" rx="28" fill="#c99a5f"/><g fill="#7a3a22"><circle cx="48" cy="78" r="12"/><circle cx="72" cy="72" r="13"/><circle cx="82" cy="94" r="10"/></g>
      <text x="60" y="140" ${SERIF} font-weight="700" font-size="16" fill="#7a2a22" text-anchor="middle">Vải sấy</text>
      <text x="60" y="158" font-size="7" letter-spacing="2" fill="#7a2a22" text-anchor="middle" font-family="sans-serif">300 GRAM</text>`) +
    grp(52, 296, -4, `<rect width="170" height="64" rx="4" fill="#7d1812"/><text x="16" y="34" font-weight="900" font-size="24" fill="#f3e9d6" font-family="sans-serif">50K</text>
      <text x="16" y="52" font-size="8" letter-spacing="2" fill="#e8b4a8" font-family="sans-serif">1 TÚI · 300 GRAM</text>`) +
    grp(292, 14, 5, `<circle cx="52" cy="52" r="50" fill="#fbfaf5"/><text x="52" y="58" font-weight="900" font-size="32" fill="#7d1812" text-anchor="middle" font-family="sans-serif">261</text>
      <text x="52" y="76" font-size="8" letter-spacing="2" fill="#3a4a68" text-anchor="middle" font-family="sans-serif">ĐÃ BÁN</text>`),

  grooming: () => bgFill('#18181a') +
    `<circle cx="340" cy="60" r="120" fill="none" stroke="#2c2c30" stroke-width="2"/><circle cx="340" cy="60" r="80" fill="none" stroke="#2c2c30" stroke-width="1.5"/>` +
    grp(34, 54, -5, `<rect width="150" height="150" fill="#2a2a2e"/><rect x="8" y="8" width="134" height="134" fill="none" stroke="#6b6b72"/><path d="M75 30l22 40h-44z" fill="#d9d9dd"/>
      <text x="75" y="104" font-weight="800" font-size="15" letter-spacing="3" fill="#f2f2f2" text-anchor="middle" font-family="sans-serif">PARADOX</text>
      <text x="75" y="122" font-size="8" letter-spacing="4" fill="#9a9aa2" text-anchor="middle" font-family="sans-serif">GROOMING</text>`) +
    grp(196, 36, 4, `<rect x="18" width="24" height="34" fill="#0b0b0c"/><rect y="30" width="60" height="150" rx="10" fill="#101012" stroke="#3a3a40"/>
      <rect x="8" y="76" width="44" height="56" fill="#e9e5dc"/><text x="30" y="100" font-weight="800" font-size="9" fill="#18181a" text-anchor="middle" font-family="sans-serif">HAIR</text>
      <text x="30" y="114" font-size="8" letter-spacing="1" fill="#18181a" text-anchor="middle" font-family="sans-serif">SERUM</text>`) +
    grp(268, 150, 7, `<rect width="100" height="196" rx="14" fill="#0b0b0b" stroke="#3a3a3a" stroke-width="3"/><rect x="7" y="14" width="86" height="168" rx="6" fill="#1b1b1e"/>
      <circle cx="50" cy="34" r="10" fill="#d9d9dd"/><rect x="26" y="52" width="48" height="4" fill="#6b6b72"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${12 + (i % 2) * 41}" y="${66 + Math.floor(i / 2) * 38}" width="37" height="34" fill="${['#6b5a4a', '#4a5a6b', '#7a4a4a', '#4a6b5a', '#5a4a6b', '#6b6b4a'][i]}"/>`).join('')}`) +
    grp(28, 270, -3, `<rect width="170" height="62" fill="#fbfaf5"/><text x="14" y="30" font-weight="900" font-size="24" fill="#18181a" font-family="sans-serif">+1.000</text>
      <text x="14" y="50" font-size="9" letter-spacing="2" fill="#5a5a60" font-family="sans-serif">FOLLOWER MỚI</text>`),

  creme: () => bgFill('#cdeedd') +
    grp(112, 30, -3, `<path d="M10 118L70 262L130 118z" fill="#e3b06a"/><path d="M30 150h80M44 184h52M58 218h24M36 128L98 252M104 128L42 252" stroke="#b9823f" stroke-width="1.4" fill="none"/>
      <circle cx="70" cy="88" r="62" fill="#7CD0AC"/><circle cx="70" cy="88" r="62" filter="url(#nz)"/>
      <path d="M8 88a62 62 0 0 1 124 0q-8 20-16 4q-6 24-16 0q-8 28-16-2q-8 24-16-2q-8 22-18-2q-8 14-22-4z" fill="#FFF8DF"/>
      <circle cx="70" cy="22" r="9" fill="#d94a52"/><path d="M70 14q8-14 18-14" stroke="#4a7a3a" stroke-width="3" fill="none"/>`) +
    grp(262, 46, 6, `<rect width="104" height="64" fill="#7CD0AC"/><text x="52" y="38" font-weight="700" font-size="12" letter-spacing="1" fill="#17402f" text-anchor="middle" font-family="monospace">7CD0AC</text>`) +
    grp(272, 122, -2, `<rect width="96" height="56" fill="#FFF8DF"/><text x="48" y="34" font-weight="700" font-size="12" letter-spacing="1" fill="#6a5a38" text-anchor="middle" font-family="monospace">FFF8DF</text>`) +
    grp(232, 206, 5, `<rect width="140" height="84" rx="4" fill="#7CD0AC"/><text x="70" y="38" ${SERIF} font-weight="700" font-size="20" fill="#FFF8DF" text-anchor="middle">Creme</text>
      <text x="70" y="62" ${SERIF} font-weight="700" font-size="20" fill="#FFF8DF" text-anchor="middle">Tower</text>`) +
    grp(34, 302, -4, `<rect width="176" height="54" fill="#FFF8DF"/><text x="88" y="34" ${SERIF} font-style="italic" font-weight="500" font-size="16" fill="#2d7a5a" text-anchor="middle">Savor the sweetness</text>`),

  katak: () => bgFill('#33322c') +
    `<circle cx="336" cy="64" r="92" fill="#4a4a40" opacity=".5"/>` +
    grp(48, 70, -3, bottle('#6a3418', 'COFFEE')) +
    grp(136, 46, 2, bottle('#4a2410', 'COFFEE')) +
    grp(226, 78, 5, bottle('#7a431f', 'COFFEE')) +
    grp(44, 288, -2, `<rect width="176" height="58" fill="#efe4cf"/><text x="88" y="37" ${SERIF} font-weight="700" font-size="22" fill="#2a1a10" text-anchor="middle">Katak Coffee</text>`) +
    grp(262, 258, 4, `<rect width="120" height="62" fill="#c8312b"/><text x="60" y="34" font-weight="900" font-size="24" fill="#ffffff" text-anchor="middle" font-family="sans-serif">15tr+</text>
      <text x="60" y="52" font-size="8" letter-spacing="2" fill="#ffffff" text-anchor="middle" font-family="sans-serif">MỖI THÁNG</text>`),

  research: () => bgFill('#dce9dc') +
    grp(32, 44, -4, `<rect width="200" height="248" fill="#ffffff"/><rect x="16" y="16" width="120" height="8" fill="#2f6b4a"/><rect x="16" y="32" width="168" height="4" fill="#9db7a6"/>
      ${[60, 92, 76, 128, 104].map((h, i) => `<rect x="${22 + i * 34}" y="${214 - h}" width="24" height="${h}" fill="${i === 3 ? '#2f6b4a' : '#9ccbaa'}"/>`).join('')}
      <path d="M14 214h172" stroke="#2f6b4a" stroke-width="1.5"/>
      <text x="100" y="236" font-size="8" letter-spacing="3" fill="#2f6b4a" text-anchor="middle" font-family="monospace">WTP · KHẢO SÁT</text>`) +
    grp(250, 54, 5, `<rect width="110" height="150" fill="#2f6b4a"/>${[...Array(15)].map((_, i) => `<rect x="${12 + (i % 3) * 32}" y="${14 + Math.floor(i / 3) * 26}" width="22" height="16" fill="#dce9dc" opacity="${i % 4 === 0 ? 1 : .55}"/>`).join('')}
      <path d="M92 -6c26 0 34 22 16 36-20 0-30-14-16-36z" fill="#5aa06f"/>`) +
    grp(226, 172, -3, `<circle cx="70" cy="70" r="68" fill="#fbfaf5"/><text x="70" y="78" font-weight="900" font-size="34" fill="#2f6b4a" text-anchor="middle" font-family="sans-serif">+16%</text>
      <text x="70" y="98" font-size="8" letter-spacing="2" fill="#3a4a68" text-anchor="middle" font-family="sans-serif">SẴN LÒNG TRẢ</text>`) +
    grp(60, 318, 3, `<rect width="140" height="44" fill="#2f6b4a"/><text x="70" y="27" font-size="11" letter-spacing="2" fill="#ffffff" text-anchor="middle" font-family="sans-serif">GREEN HOTEL</text>`),

  nut: () => bgFill('#d8d1c4') +
    grp(28, 38, -4, `<rect width="212" height="164" fill="#a89478"/><rect x="14" y="14" width="80" height="100" fill="#d9e2e6"/><path d="M54 14v100M14 64h80" stroke="#a89478" stroke-width="4"/>
      <rect x="108" y="30" width="88" height="70" fill="#7a6650"/><rect x="10" y="102" width="130" height="24" rx="8" fill="#6a5440"/><rect x="10" y="120" width="130" height="34" rx="8" fill="#4b3a2a"/>
      <rect x="168" y="114" width="8" height="40" fill="#2a2018"/><circle cx="172" cy="108" r="14" fill="#f3e0a8"/>`) +
    grp(236, 48, 6, `<rect width="140" height="112" fill="#fbfaf5"/><text x="12" y="26" font-size="8" letter-spacing="2" fill="#6a5a48" font-family="monospace">REACH · 90 NGÀY</text>
      <text x="12" y="60" font-weight="900" font-size="28" fill="#3b2a1c" font-family="sans-serif">767.700</text><path d="M12 98L40 84L62 92L90 68L128 52" fill="none" stroke="#c8312b" stroke-width="3"/>`) +
    grp(220, 194, -3, `<rect width="150" height="58" fill="#3b2a1c"/><text x="75" y="30" font-weight="900" font-size="22" fill="#f3e9d6" text-anchor="middle" font-family="sans-serif">+112,5%</text>
      <text x="75" y="46" font-size="8" letter-spacing="2" fill="#cdb48a" text-anchor="middle" font-family="sans-serif">TƯƠNG TÁC</text>`) +
    grp(40, 238, 4, `<rect width="150" height="64" fill="#fbfaf5"/><text x="75" y="40" ${SERIF} font-weight="700" font-size="22" fill="#3b2a1c" text-anchor="middle">Nut Design</text>`) +
    grp(26, 304, -2, `<rect width="176" height="44" fill="#c8312b"/><text x="88" y="29" font-weight="900" font-size="16" fill="#ffffff" text-anchor="middle" font-family="sans-serif">2,4 TRIỆU VIEWS</text>`)
};

const PORTRAIT_SVG = () => `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ảnh chân dung minh hoạ">${DEFS}
  <rect width="400" height="400" fill="#d9c7a6"/>
  <rect x="0" y="0" width="400" height="190" fill="#efe3c9"/>
  <rect x="26" y="24" width="150" height="170" fill="#bcd0d6" opacity=".7"/><path d="M101 24v170M26 108h150" stroke="#8a6a46" stroke-width="5"/>
  <rect x="236" y="40" width="46" height="60" fill="#c9b690" opacity=".8" transform="rotate(-4 259 70)"/><rect x="296" y="30" width="54" height="40" fill="#c8312b" opacity=".6"/>
  <rect y="300" width="400" height="100" fill="#a2754a"/><rect y="300" width="400" height="100" filter="url(#nz)"/>
  <path d="M60 400c4-70 50-110 140-110s136 40 140 110z" fill="#1c2a47"/>
  <rect x="172" y="236" width="52" height="64" fill="#e7b894"/>
  <ellipse cx="198" cy="190" rx="62" ry="74" fill="#efc9a6"/>
  <path d="M130 178c-4-76 42-104 76-102 46 2 72 38 64 108-8-34-26-58-60-62-30 0-62 14-80 56z" fill="#1b1512"/>
  <path d="M132 180c-6 40 2 86 14 112-22-26-30-70-14-112zM268 182c8 38 0 84-16 110 26-24 34-70 16-110z" fill="#1b1512"/>
  <path d="M168 196q8-6 16 0M214 196q8-6 16 0" stroke="#1b1512" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M176 226q22 20 46 0" stroke="#b5503f" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="166" cy="214" rx="9" ry="5" fill="#e59a86" opacity=".5"/><ellipse cx="230" cy="214" rx="9" ry="5" fill="#e59a86" opacity=".5"/>
  <g filter="url(#sh)"><rect x="236" y="268" width="130" height="104" rx="4" fill="#b3302a" transform="rotate(-8 300 320)"/><rect x="244" y="276" width="114" height="88" rx="2" fill="#c63e37" transform="rotate(-8 300 320)"/></g>
  <path d="M232 262c-8-26-4-44 10-52l12 22c-12 6-8 20-8 34z" fill="#efc9a6"/>
</svg>`;

function visual(p) {
  return p.img ? `<img src="${esc(p.img)}" alt="${esc(p.name)}">` : `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Hình minh hoạ dự án ${esc(p.name)}">${DEFS}${SCENES[p.art]()}</svg>`;
}

/* ============ NAV + REVEAL ============ */
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 24), {passive:true});
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }), {threshold:.12});
$$('.reveal').forEach(el => io.observe(el));

/* ============ HERO — ID CARD ============ */
const card = $('#idCard');
card.addEventListener('click', () => card.setAttribute('aria-pressed', card.getAttribute('aria-pressed') !== 'true'));

/* ============ ABOUT — DOSSIER ============ */
(() => {
  const ids = ['bio','skill','exp'];
  const tabs = $$('#dossier .doss-tabs button');
  const select = i => {
    tabs.forEach((t,k)=>{ const on = k===i; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); });
    ids.forEach((id,k)=>{ $('#sheet-'+id).hidden = k!==i; });
  };
  tablist($('#dossier .doss-tabs'), select);

  const ph = $('#portrait .ph');
  ph.innerHTML = PORTRAIT_SRC ? `<img src="${esc(PORTRAIT_SRC)}" alt="Ảnh chân dung">` : PORTRAIT_SVG();

  const dossier = $('#dossier'), toggle = $('#dossToggle');
  toggle.addEventListener('click', () => {
    const open = dossier.dataset.open !== 'true';
    dossier.dataset.open = open;
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Đóng hồ sơ' : 'Mở hồ sơ';
  });
})();

/* ============ WORK — STACKED FOLDERS ============ */
(() => {
  const list = $('#projList'), box = $('#projCase');
  const skins = ['f-red','f-cream','f-kraft'], tx = ['3%','26%','50%'];
  list.innerHTML = PROJECTS.map((p,i)=>`
    <li><button role="tab" aria-selected="${i===0}" class="folder ${skins[i%3]}" style="--tx:${tx[i%3]}">
      <span class="f-tab"><b>0${i+1} ${esc(p.name)}</b><i>${esc(p.tag)}</i></span>
      <span class="f-foot mono"><span>${esc(p.type)}</span><span>Nº 00${i+1} / 00${PROJECTS.length}</span></span>
    </button></li>`).join('');
  const render = i => {
    const p = PROJECTS[i];
    box.style.animation='none'; box.offsetHeight; box.style.animation='';
    box.innerHTML = `
      <span class="clip"></span>
      <p class="idx-label mono">FILE INDEX — THE CREATIVE FILES</p>
      <figure class="pola"><span class="ph">${visual(p)}</span><figcaption>FIG. 0${i+1} — ${esc(p.name)}</figcaption></figure>
      <div class="idx-card creamcard">
        <div class="idx-top mono"><span>Nº 0${i+1} / 0${PROJECTS.length}</span><span>${esc(p.type)}</span></div>
        <h3>${esc(p.name)}</h3>
        <p class="kicker">${esc(p.title)}</p>
        <p class="d">${esc(p.desc)}</p>
        <dl><div><dt>LOẠI</dt><dd>${esc(p.client)}</dd></div><div><dt>VAI TRÒ</dt><dd>${esc(p.role)}</dd></div><div><dt>KẾT QUẢ</dt><dd>${esc(p.metric)}</dd></div></dl>
        <a class="btn btn-solid" href="#contact">Trao đổi cơ hội hợp tác →</a>
      </div>`;
  };
  const btns = tablist(list, i => {
    btns.forEach((b,k)=>b.setAttribute('aria-selected',k===i));
    render(i); if (innerWidth <= 960) box.scrollIntoView({behavior:'smooth', block:'nearest'});
  });
  render(0);
})();

/* ============ PROCESS — DRAGGABLE PAPERS ============ */
(() => {
  const desk = $('#desk');
  const pos = [[3,6,-3],[27,18,2.5],[52,4,-2],[12,56,3],[44,58,-3.5]];
  desk.innerHTML = STEPS.map((s,i)=>`
    <article class="paper" style="left:${pos[i][0]}%;top:${pos[i][1]}%;--r:${pos[i][2]}deg;transform:rotate(${pos[i][2]}deg);z-index:${i+1}">
      <span class="no">${s.no}</span>
      <h3>${esc(s.en)}<small>${esc(s.vi)}</small></h3>
      <p>${esc(s.d)}</p><div class="tg">${esc(s.tag)}</div>
    </article>`).join('');
  let z = 10;
  $$('.paper', desk).forEach(el => {
    let sx, sy, ox, oy;
    el.addEventListener('pointerdown', e => {
      if (innerWidth <= 960) return;
      el.setPointerCapture(e.pointerId); el.classList.add('drag'); el.style.zIndex = ++z;
      sx = e.clientX; sy = e.clientY; ox = el.offsetLeft; oy = el.offsetTop;
    });
    el.addEventListener('pointermove', e => {
      if (!el.classList.contains('drag')) return;
      const maxX = desk.clientWidth - el.offsetWidth, maxY = desk.clientHeight - el.offsetHeight;
      el.style.left = Math.min(Math.max(0, ox + e.clientX - sx), maxX) + 'px';
      el.style.top = Math.min(Math.max(0, oy + e.clientY - sy), maxY) + 'px';
    });
    const end = () => el.classList.remove('drag');
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  });
})();

/* ============ JOURNEY ============ */
(() => {
  const yrs = $('#years'), box = $('#mile');
  yrs.innerHTML = MILES.map((m,i)=>`<button role="tab" aria-selected="${i===0}" class="${i===0?'on':''}"><time>${esc(m.when)}</time><span>${esc(m.title)}</span></button>`).join('');
  const shape = m => ({
    circle:`<circle cx="50" cy="50" r="28" fill="${m.color}"/>`,
    square:`<rect x="24" y="24" width="52" height="52" fill="${m.color}" transform="rotate(12 50 50)"/>`,
    tri:`<polygon points="50,20 80,76 20,76" fill="${m.color}"/>`}[m.shape]);
  const render = i => {
    const m = MILES[i];
    box.style.animation='none'; box.offsetHeight; box.style.animation='';
    box.innerHTML = `<div class="pic"><svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#efebe0"/><path d="M0 70 Q25 55 50 70 T100 70" stroke="#142747" fill="none" stroke-width=".8"/>${shape(m)}</svg></div>
      <span class="when">${esc(m.when)}</span><h3>${esc(m.title)}</h3><p>${esc(m.note)}</p>`;
  };
  const btns = tablist(yrs, i => {
    btns.forEach((b,k)=>{ b.classList.toggle('on',k===i); b.setAttribute('aria-selected',k===i); });
    render(i);
  });
  render(0);
})();

/* ============ SERVICES ============ */
(() => {
  const tabs = $('#deptTabs'), box = $('#deptBody');
  tabs.innerHTML = DEPTS.map((d,i)=>`<li><button role="tab" aria-selected="${i===0}" class="${i===0?'on':''}"><span>0${i+1}</span>${esc(d.name)}</button></li>`).join('');
  const render = i => {
    const d = DEPTS[i];
    box.style.animation='none'; box.offsetHeight; box.style.animation='';
    box.innerHTML = `<p class="mono top"><span>DEPT. 0${i+1} / 0${DEPTS.length}</span><span>MARKETING SKILLS</span></p>
      <h3>${esc(d.name)}</h3><p>${esc(d.desc)}</p>
      <ul>${d.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
      <dl class="facts"><div><dt>DỰ ÁN TIÊU BIỂU</dt><dd>${esc(d.time)}</dd></div><div><dt>KẾT QUẢ</dt><dd>${esc(d.budget)}</dd></div></dl>
      <a class="btn btn-solid" href="#contact">Trao đổi cơ hội hợp tác →</a>`;
  };
  const btns = tablist(tabs, i => {
    btns.forEach((b,k)=>{ b.classList.toggle('on',k===i); b.setAttribute('aria-selected',k===i); });
    render(i); if (innerWidth <= 960) box.scrollIntoView({behavior:'smooth', block:'nearest'});
  });
  render(0);
})();

/* ============ CONTACT — ENVELOPE ============ */
const env = $('#envelope');
env.addEventListener('click', () => env.setAttribute('aria-expanded', env.getAttribute('aria-expanded') !== 'true'));
