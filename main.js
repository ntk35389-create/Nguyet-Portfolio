/* ============ NỘI DUNG — chỉnh sửa tại đây ============
   Nguồn: Behance "Portfolio Digital Marketing 2025-2026" của Nguyễn Ánh Nguyệt. */
const PROJECTS = [
  { name:"THUẬN VIỆT FOOD", type:"Startup · Social & Sales", title:"Vải sấy Bắc Giang bán đa kênh",
    desc:"Dự án khởi nghiệp với vải sấy Bắc Giang: xây thương hiệu từ logo, bao bì đến nội dung mạng xã hội, bán qua Facebook, Shopee, TikTok và cửa hàng tạp hoá. 261 sản phẩm bán ra trong 2 tháng, có mặt ở 15 cửa hàng tại Hà Nội.",
    role:"Thương hiệu, social, nghiên cứu thị trường", big:"261", unit:"sản phẩm / 2 tháng", result:"11,45 triệu đ doanh thu", bg:"#d4f5e6", fg:"#9be3c8", shape:"circle" },
  { name:"PARADOX GROOMING", type:"TikTok channel", title:"Xây kênh TikTok cho thương hiệu chăm sóc nam",
    desc:"Thương hiệu mỹ phẩm cho nam ra đời từ 2019, nhắm tới khách 16–35 tuổi. Mình lên ý tưởng, quay dựng video ngắn và vận hành kênh: hơn 10.000 lượt xem, tiếp cận trên 8.000 người sau 2 tuần.",
    role:"Ý tưởng, quay dựng, quản lý kênh", big:"+1.000", unit:"follower", result:"+1.000 follower", bg:"#e9e4ff", fg:"#c9b8ff", shape:"star" },
  { name:"CREME TOWER", type:"Brand identity", title:"Thương hiệu kem của những khoảnh khắc ngọt ngào",
    desc:"“Creme Tower” là toà tháp kem mơ màng, hứa hẹn cảm giác mát lạnh và ngọt ngào cho trẻ em, gia đình và những ai yêu kem. Bảng màu mint #7CD0AC và kem #FFF8DF, ứng dụng lên card, ly, xe bán kem và mũ.",
    role:"Nhận diện thương hiệu", big:"7CD0AC", unit:"mint × cream", result:"Bộ nhận diện + mockup", bg:"#fff3c4", fg:"#7CD0AC", shape:"cone" },
  { name:"KATAK COFFEE", type:"Cafe sales system", title:"Xây hệ thống bán hàng cho thương hiệu cà phê",
    desc:"Tham gia thiết kế nhận diện, hình ảnh truyền thông, bán hàng và phân phối sản phẩm; hỗ trợ ý tưởng sản phẩm, thử công thức và xây menu. Doanh thu trên 15 triệu/tháng, Fanpage đạt 1,8 nghìn follower sau 3 tháng.",
    role:"Nhận diện, bán hàng, menu", big:"15tr+", unit:"mỗi tháng", result:"15 triệu đ+ / tháng", bg:"#ffd3e8", fg:"#ff9fc6", shape:"cup" },
  { name:"CONSUMER RESEARCH", type:"Research · Green hotels", title:"Khách sạn xanh và mức sẵn lòng chi trả",
    desc:"Nghiên cứu mức sẵn lòng chi trả (WTP) của khách Việt Nam với khách sạn có chứng nhận xanh. Khách sẵn sàng trả thêm trung bình 16%; người quan tâm môi trường trung thành hơn. Đề xuất hệ thống chứng nhận xanh minh bạch.",
    role:"Thiết kế nghiên cứu, phân tích dữ liệu", big:"+16%", unit:"sẵn lòng chi trả", result:"+16% sẵn lòng chi trả", bg:"#d6ebff", fg:"#8ec5ff", shape:"bars" },
  { name:"NUT DESIGN", type:"Content & Facebook Ads", title:"Content đa nền tảng cho thương hiệu thiết kế nội thất",
    desc:"Lập kế hoạch nội dung, quản lý fanpage, viết kịch bản video và hỗ trợ Facebook Ads. Trong 90 ngày: 767.700 người tiếp cận, tương tác tăng 112,5%, link click tăng 118,6%, thêm 1.500 follower.",
    role:"Content plan, kịch bản video, Facebook Ads", big:"767.700", unit:"người tiếp cận / 90 ngày", result:"2,4 triệu lượt xem", bg:"#ffe9c7", fg:"#ffd35c", shape:"wave" }
];

const STEPS = [
  { en:"Discover", vi:"Khám phá", d:"Tìm hiểu thương hiệu, khách hàng mục tiêu và hành vi tiêu dùng trước khi làm bất cứ điều gì.", tag:"RESEARCH · INSIGHT", c:"#ffd3e8" },
  { en:"Plan", vi:"Lên kế hoạch", d:"Chốt mục tiêu, kênh và kế hoạch nội dung cho chiến dịch, có lịch và có người phụ trách.", tag:"CAMPAIGN · CONTENT PLAN", c:"#fff3c4" },
  { en:"Create", vi:"Sáng tạo", d:"Viết kịch bản, quay dựng video ngắn, thiết kế ảnh sản phẩm và banner bằng Illustrator, Photoshop, Canva.", tag:"SCRIPT · VIDEO · DESIGN", c:"#d6ebff" },
  { en:"Run", vi:"Triển khai", d:"Vận hành fanpage, kênh TikTok và quảng cáo Facebook, giữ nhịp đăng đều đặn.", tag:"FACEBOOK · TIKTOK · ADS", c:"#d4f5e6" },
  { en:"Measure", vi:"Đo lường", d:"Theo dõi reach, tương tác, link click, rồi tối ưu nội dung cho vòng tiếp theo.", tag:"METRICS · OPTIMIZE", c:"#e9e4ff" }
];

const TIMELINE = [
  { when:"07/2025 — 06/2026", title:"Marketing · Nut Design", note:"Triển khai, theo dõi và tối ưu Facebook Ads, góp phần cải thiện truyền thông và tạo lead." },
  { when:"09/2023 — 01/2024", title:"Marketing & Sales Intern · A-Blue", note:"Thiết kế ảnh sản phẩm và banner quảng cáo; làm nội dung quảng cáo và quản lý Fanpage." },
  { when:"06/2021 — 06/2023", title:"Marketing & Sales · Yakult Vietnam", note:"Hỗ trợ truyền thông, quay dựng và sản xuất nội dung hình ảnh, video ngắn cho các chiến dịch." }
];

const TOOLS = [
  { name:"Illustrator", icon:"Ai", color:"#ffd35c", note:"Thiết kế nhận diện và đồ hoạ cho các dự án như Creme Tower, Thuận Việt Food." },
  { name:"Photoshop", icon:"Ps", color:"#8ec5ff", note:"Xử lý ảnh sản phẩm và banner quảng cáo, từng làm tại A-Blue." },
  { name:"Canva", icon:"Cv", color:"#9be3c8", note:"Làm nhanh ấn phẩm mạng xã hội, bài đăng và tài liệu truyền thông." },
  { name:"Facebook Ads", icon:"f", color:"#ff9fc6", note:"Thiết lập, theo dõi và tối ưu quảng cáo tại Nut Design: link click tăng 118,6% trong 90 ngày." },
  { name:"TikTok", icon:"♪", color:"#c9b8ff", note:"Ý tưởng, quay dựng và vận hành kênh Paradox Grooming: +1.000 follower." },
  { name:"Số liệu", icon:"%", color:"#ffe9c7", note:"Theo dõi reach, tương tác, link click và dùng số liệu để tối ưu vòng nội dung tiếp theo." }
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

/* ============ NAV + REVEAL ============ */
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }), {threshold:.1});
function observe(root=document){ $$('.reveal', root).forEach(el => io.observe(el)); }
observe();

/* ============ ABOUT — TIMELINE ============ */
$('#timeline').innerHTML = TIMELINE.map(t => `<li><time>${esc(t.when)}</time><b>${esc(t.title)}</b><span>${esc(t.note)}</span></li>`).join('');

/* ============ TOOLS — NGUYỆT OS ============ */
(() => {
  const icons = $('#osIcons'), win = $('#osWin');
  icons.innerHTML = TOOLS.map((t,i)=>`<button class="os-ic" role="tab" aria-selected="${i===0}"><span class="tile" style="background:${t.color}">${esc(t.icon)}</span>${esc(t.name)}</button>`).join('');
  const render = i => {
    const t = TOOLS[i];
    win.style.animation='none'; win.offsetHeight; win.style.animation='';
    win.innerHTML = `<header><span>${esc(t.name)}.app</span><span>✕</span></header><div><p>${esc(t.note)}</p></div>`;
  };
  const btns = tablist(icons, i => { btns.forEach((b,k)=>b.setAttribute('aria-selected',k===i)); render(i); });
  render(0);
})();

/* ============ WORK — CARDS ============ */
(() => {
  const art = p => {
    const f = p.fg, s = '#2b2350';
    const shapes = {
      circle:`<circle cx="320" cy="60" r="70" fill="${f}" stroke="${s}" stroke-width="4"/><circle cx="60" cy="250" r="44" fill="#fff" stroke="${s}" stroke-width="4"/>`,
      star:`<g transform="translate(128 -2) scale(.6)"><path d="M320 8l22 48 52 6-38 36 10 52-46-26-46 26 10-52-38-36 52-6z" fill="${f}" stroke="${s}" stroke-width="5" stroke-linejoin="round"/></g><circle cx="50" cy="240" r="30" fill="#fff" stroke="${s}" stroke-width="4"/>`,
      cone:`<path d="M300 110l50-100 50 100z" fill="#ffd8a0" stroke="${s}" stroke-width="4" stroke-linejoin="round"/><circle cx="350" cy="52" r="48" fill="${f}" stroke="${s}" stroke-width="4"/><circle cx="48" cy="240" r="34" fill="#fff" stroke="${s}" stroke-width="4"/>`,
      cup:`<rect x="290" y="30" width="90" height="80" rx="14" fill="${f}" stroke="${s}" stroke-width="4"/><path d="M380 50h24a22 22 0 0 1 0 44h-24" fill="none" stroke="${s}" stroke-width="4"/><circle cx="50" cy="244" r="34" fill="#fff" stroke="${s}" stroke-width="4"/>`,
      bars:`<g stroke="${s}" stroke-width="4"><rect x="270" y="70" width="34" height="50" fill="#fff"/><rect x="314" y="40" width="34" height="80" fill="${f}"/><rect x="358" y="14" width="34" height="106" fill="#fff"/></g><circle cx="50" cy="244" r="34" fill="#fff" stroke="${s}" stroke-width="4"/>`,
      wave:`<path d="M0 262q60-40 120 0t120 0 120 0 80-24v60H0z" fill="${f}" stroke="${s}" stroke-width="4"/><circle cx="340" cy="60" r="44" fill="#fff" stroke="${s}" stroke-width="4"/>`
    };
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="${p.bg}"/>${shapes[p.shape]}</svg>`;
  };
  $('#works').innerHTML = PROJECTS.map((p,i)=>`
    <article class="work reveal">
      <div class="cover-box">
        <svg class="star-st" viewBox="0 0 120 120" aria-hidden="true"><use href="#gstar"/></svg>
        <div class="cover">${art(p)}<p class="big">${esc(p.big)}<small>${esc(p.unit)}</small></p></div>
      </div>
      <div class="info">
        <span class="tagp">${esc(p.type)}</span>
        <h3>${esc(p.name)} — ${esc(p.title)}</h3>
        <p class="d">${esc(p.desc)}</p>
        <p class="role">Vai trò: ${esc(p.role)}</p>
        <p class="res">✦ ${esc(p.result)}</p>
        <a class="more" href="#contact">Trao đổi cơ hội hợp tác →</a>
      </div>
    </article>`).join('');
  observe($('#works'));
})();

/* ============ PROCESS ============ */
$('#steps').innerHTML = STEPS.map((s,i)=>`
  <li class="step reveal" style="background:${s.c}"><span class="n">0${i+1}</span>
    <h3>${esc(s.en)}</h3><span class="vi">${esc(s.vi)}</span><p>${esc(s.d)}</p><div class="tg">${esc(s.tag)}</div></li>`).join('');
observe($('#steps'));

/* ============ SERVICES ============ */
(() => {
  const tabs = $('#deptTabs'), box = $('#deptBody');
  tabs.innerHTML = DEPTS.map((d,i)=>`<li><button role="tab" aria-selected="${i===0}" class="${i===0?'on':''}"><span>${i+1}</span>${esc(d.name)}</button></li>`).join('');
  const render = i => {
    const d = DEPTS[i];
    box.style.animation='none'; box.offsetHeight; box.style.animation='';
    box.innerHTML = `<p class="top"><span>DỊCH VỤ ${i+1} / ${DEPTS.length}</span><span>MARKETING SKILLS</span></p>
      <h3>${esc(d.name)}</h3><p>${esc(d.desc)}</p>
      <ul>${d.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
      <dl class="facts"><div><dt>DỰ ÁN TIÊU BIỂU</dt><dd>${esc(d.time)}</dd></div><div><dt>KẾT QUẢ</dt><dd>${esc(d.budget)}</dd></div></dl>
      <a class="pill pill-pink" href="#contact">Trao đổi cơ hội hợp tác →</a>`;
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
