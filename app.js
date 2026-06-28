/* ================= SeatSync landing — data + interactions ================= */
const S = 'assets/screens/';

/* ---- inline SVG icons (lucide-style, matches the app's icon set) ---- */
const ico = {
  brain: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3 2.5 2.5 0 0 0 2.5-2.5V6.5A2.5 2.5 0 0 0 9 4Z"/><path d="M13 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3"/></svg>',
  shield: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2 4 5v6c0 4 3 7 7 9 4-2 7-5 7-9V5l-7-3Z"/><path d="m8 11 2 2 4-4"/></svg>',
  grid: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="12" y="3" width="7" height="7" rx="1"/><rect x="3" y="12" width="7" height="7" rx="1"/><rect x="12" y="12" width="7" height="7" rx="1"/></svg>',
  cal: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="16" height="16" rx="2"/><path d="M3 9h16M8 2v4M14 2v4"/></svg>',
  mail: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="18" height="14" rx="2"/><path d="m2 6 9 6 9-6"/></svg>',
  check: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l2 2 4-4"/><rect x="3" y="3" width="16" height="16" rx="2"/></svg>',
  down: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3v11m0 0 4-4m-4 4-4-4M4 17h14"/></svg>',
  search: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="6"/><path d="m20 20-4-4"/></svg>',
  users: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="7" r="3"/><path d="M2 19a6 6 0 0 1 12 0M15 5a3 3 0 0 1 0 6M14 19a6 6 0 0 1 5-2.8"/></svg>',
  spark: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3l1.8 4.6L17 9l-4.2 1.4L11 15l-1.8-4.6L5 9l4.2-1.4L11 3Z"/><path d="M17 14l.7 1.8L19.5 16.5 17.7 17.2 17 19l-.7-1.8L14.5 16.5l1.8-.7L17 14Z"/></svg>',
};

/* ---- feature grid ---- */
const features = [
  { i: 'brain',  t: 'AI student import',        d: 'Drop a college PDF or Excel — Google Gemini parses roll numbers, names, father names and exam rolls automatically. Upload once, reuse anytime.' },
  { i: 'spark',  t: 'AI assistant',             d: 'A Gemini-powered copilot searches your whole exam database in plain English — find any student and their exact seat (room, row, col) from one chat box.' },
  { i: 'shield', t: 'Anti-cheating allotment',  d: 'Four allocation modes — different branch per desk side, mixed mode and more — keep same-branch students apart so neighbours never share a paper.' },
  { i: 'grid',   t: 'Classroom designer',       d: 'Model any room: rows × desks × seats-per-desk, with a live blackboard-oriented layout. Enable or disable seats per exam.' },
  { i: 'cal',    t: 'Datesheet builder',        d: 'Build official date sheets — time slots, dates, branch-semester rows and a subject grid. Export to PDF or Excel.' },
  { i: 'mail',   t: 'Email seat tickets',       d: 'Send every student a branded email with their exact room, row, desk and seat side — powered by Resend.' },
  { i: 'check',  t: 'Attendance system',        d: 'Mark presence by classroom, roll number, or branch & semester. Filter and export present / absent reports as PDF.' },
  { i: 'down',   t: 'One-click documents',      d: 'Sitting plans, signature sheets and date-range attendance sheets — packed multi-table A4 PDFs and Excel, instantly.' },
  { i: 'search', t: 'Live student lookup',      d: 'Students search their roll number on the public site to see their seat, room layout and real-time exam schedule.' },
  { i: 'users',  t: 'Admins & faculty roles',   d: 'JWT-secured accounts with role-based access — add admins, add read-only faculty for attendance, manage profiles.' },
];

/* ---- deep-dive alternating sections (logical product workflow) ---- */
const deep = [
  {
    tag: 'Student import',
    t: 'Import students once, parsed by AI',
    d: 'Drop a college PDF or Excel and Google Gemini reads it — pulling class roll numbers, exam roll numbers, names and father names into clean records. A four-step wizard handles exam type (sessional / semester / re-appear), branch, semester and the file. Or add a student by hand in seconds.',
    bullets: ['Gemini-powered PDF / Excel parsing', 'Sessional, semester & re-appear types', 'Stored per branch & semester', 'Manual add + instant student search'],
    img: 'p01', thumbs: ['p02', 'p03', 'p04'],
  },
  {
    tag: 'Classrooms',
    t: 'Design rooms exactly like the real hall',
    d: 'Define rows, desks per row and seats per desk, then see an instant blackboard-and-door oriented preview with left / middle / right seat sides. Edit capacity any time, disable a room, or reset to default in a click.',
    bullets: ['Rows × desks × seats-per-desk', 'Blackboard / door orientation', 'Per-seat & per-room enable / disable', 'Live edit & reset layouts'],
    img: 'p07', thumbs: ['p05', 'p06'],
  },
  {
    tag: 'Seat allotment',
    t: 'Seating that actively fights cheating',
    d: 'Pick an exam type and allocation mode — "different branch per desk side" is the anti-cheating best — then choose students and rooms and SeatSync seats everyone in seconds, with live conflict and utilization stats. The color-coded blackboard-oriented grid shows every branch, seat side and disabled seat at a glance.',
    bullets: ['4 modes incl. different-branch-per-desk-side', 'Live conflict + utilization counters', 'Color-coded blackboard-oriented grid', 'Bulk enable / disable students by roll'],
    img: 'p14', thumbs: ['p09', 'p12', 'p15'],
  },
  {
    tag: 'Documents',
    t: 'Every exam document, generated for you',
    d: 'Pack multiple allotments into a single A4 sitting plan, generate signature sheets by branch / semester or by a date range pulled straight from your datesheet, and export everything as polished PDF or Excel — roll columns auto-packed with totals. No manual formatting.',
    bullets: ['Sitting plans — multiple tables per A4 page', 'Signature sheets by selection or date range', 'Auto roll-number packing & totals', 'One-click PDF / Excel export'],
    img: 'p19', thumbs: ['p16', 'p18', 'p24'],
  },
  {
    tag: 'Datesheets',
    t: 'Build the official date sheet visually',
    d: 'Assemble exam schedules the way they actually print — institute header, time slots, exam dates as columns and branch-semester rows. Type subjects into a live grid, then publish to PDF / Excel. Students see it update in real time on the public site.',
    bullets: ['Time slots + multi-date columns', 'Branch-semester row builder', 'Subject grid — just type the subjects', 'PDF / Excel + live student view'],
    img: 'p26', thumbs: ['p25', 'p27'],
  },
  {
    tag: 'Email',
    t: 'Seat tickets in every inbox',
    d: 'Upload student emails once, then send branded seat-allocation emails by branch and semester. Each student gets their room, row, desk, seat number and side — with a friendly "how to find your seat" note. A live coverage panel tracks who has an email on file.',
    bullets: ['Bulk email by branch & semester', 'Branded HTML seat-ticket template', 'Live coverage stats (with / without email)', 'Built on Resend transactional email'],
    img: 'p29', thumbs: ['p28'],
  },
  {
    tag: 'Attendance',
    t: 'From marking to report in two clicks',
    d: 'Mark attendance by classroom, single roll number, or whole branch & semester for any date. Then pull room-wise or branch-wise reports, filter to present or absent, and download a clean PDF.',
    bullets: ['Three marking modes', 'Date-based attendance', 'Present / absent filtering', 'Room & branch-wise PDF reports'],
    img: 'p30', thumbs: ['p31'],
  },
  {
    tag: 'Access control',
    t: 'A role for every staff member',
    d: 'Secure the exam cell with JWT-authenticated accounts. Add admins with full control, or read-only faculty who can only mark attendance. Manage your profile and password, and track every member’s last login — all from one panel.',
    bullets: ['JWT auth + role-based access', 'Add admins & read-only faculty', 'Profile + password management', 'Last-login audit trail'],
    img: 'p32', thumbs: ['p33'],
  },
  {
    tag: 'Student app',
    t: 'A student experience that just works',
    d: 'The public site is fully responsive. Students type their roll number to instantly see their seat and details, open the full room layout with their desk lit up, and track a live exam schedule that marks each paper completed in real time.',
    bullets: ['Instant roll-number seat search', 'Interactive room layout with your seat lit up', 'Live, auto-updating datesheet', 'Mobile-first, installable PWA'],
    img: 'p34', thumbs: ['p35', 'p36', 'p37'],
  },
  {
    tag: 'AI assistant',
    t: 'Ask the database anything, in plain English',
    d: 'A built-in copilot powered by Google Gemini sits on top of your entire exam dataset. Type a roll number, a name or a question and it instantly finds matching students and their exact seat — room, row and column — then explains the result. No menus, no filters, no SQL.',
    bullets: ['Powered by Google Gemini', 'Natural-language search over the full database', 'Finds students + exact seat (room / row / col)', 'Always-available chat widget'],
    img: 'p38', thumbs: [],
  },
];

/* ---- steps ---- */
const steps = [
  { n: 1, t: 'Import students', d: 'Upload a PDF / Excel. Gemini AI parses roll numbers and names — once, reusable forever.' },
  { n: 2, t: 'Design classrooms', d: 'Set rows, desks and seats per desk. Build your exact exam halls.' },
  { n: 3, t: 'Generate seating', d: 'Choose an anti-cheat mode and allot every student in seconds with zero conflicts.' },
  { n: 4, t: 'Distribute', d: 'Export PDFs, email seat tickets, and let students look up seats live.' },
];

/* ---- tech ---- */
const techFront = ['React 18', 'Vite', 'Tailwind CSS', 'React Router', 'TanStack Query', 'Zustand', 'Framer Motion', 'Recharts', 'dnd-kit', 'jsPDF', 'PWA'];
const techBack = ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT Auth', 'Google Gemini AI', 'Resend Email', 'Multer', 'PDFKit', 'ExcelJS', 'Helmet'];

/* ---- full gallery captions ---- */
const gallery = [
  ['p01', 'Add & manage students'], ['p02', 'Bulk upload — exam type'], ['p03', 'Upload — branch & semester'],
  ['p04', 'AI PDF / Excel import'], ['p05', 'Classrooms configured'], ['p06', 'Add a classroom'],
  ['p07', 'Seat layout preview'], ['p08', 'Seat allotment records'], ['p09', 'Create allotment — branches'],
  ['p10', 'Semester exam mode'], ['p11', 'Pick students to seat'], ['p12', 'Mode + rooms → generate'],
  ['p13', 'Allotment summary'], ['p14', 'Live seating grid'], ['p15', 'Bulk enable / disable'],
  ['p16', 'Downloads hub'], ['p17', 'Sitting plan — allotments'], ['p18', 'Sitting plan — preview'],
  ['p19', 'Sitting plan PDF'], ['p20', 'Signature sheet builder'], ['p21', 'Exam schedule columns'],
  ['p22', 'Signature sheet PDF'], ['p23', 'Signature via date range'], ['p24', 'Date-range signature PDF'],
  ['p25', 'Datesheets'], ['p26', 'Datesheet grid'], ['p27', 'Datesheet PDF'],
  ['p28', 'Email service coverage'], ['p29', 'Seat ticket email'], ['p30', 'Mark attendance'],
  ['p31', 'Attendance reports'], ['p32', 'Admin management'], ['p33', 'Profile settings'],
  ['p34', 'Student seat lookup'], ['p35', 'Interactive room layout'], ['p36', 'Live exam schedule'],
  ['p37', 'Student seat result'], ['p38', 'AI assistant (Gemini)'],
];

/* ================= render ================= */
const el = (id) => document.getElementById(id);

// feature grid
el('featureGrid').innerHTML = features.map((f, i) => `
  <div class="feature-card reveal" style="transition-delay:${(i % 3) * 70}ms">
    <div class="feature-ico">${ico[f.i]}</div>
    <h3 class="mt-4 font-bold text-lg">${f.t}</h3>
    <p class="mt-2 text-sm text-slate-500 leading-relaxed">${f.d}</p>
  </div>`).join('');

// deep dive
el('deepDive').innerHTML = deep.map((s, i) => {
  const flip = i % 2 === 1;
  const thumbs = (s.thumbs || []).map(t =>
    `<img src="${S}${t}.webp" alt="" loading="lazy" data-img="${t}" class="lb-trigger w-20 h-14 object-cover object-top rounded-lg border border-slate-200 cursor-zoom-in hover:ring-2 hover:ring-primary/40 transition" />`
  ).join('');
  return `
  <div class="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
    <div class="reveal ${flip ? 'lg:order-2' : ''}">
      <span class="text-xs font-bold text-primary uppercase tracking-wider">${s.tag}</span>
      <h3 class="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight">${s.t}</h3>
      <p class="mt-4 text-slate-500 leading-relaxed">${s.d}</p>
      <ul class="mt-5 space-y-2.5">
        ${s.bullets.map(b => `<li class="flex items-start gap-2.5 text-sm text-slate-700"><svg width="20" height="20" class="shrink-0 mt-0.5 text-primary" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 10 4 4 8-9"/></svg><span>${b}</span></li>`).join('')}
      </ul>
      ${thumbs ? `<div class="mt-6 flex gap-2.5">${thumbs}</div>` : ''}
    </div>
    <div class="reveal ${flip ? 'lg:order-1' : ''}">
      <img src="${S}${s.img}.webp" alt="${s.t}" loading="lazy" data-img="${s.img}" class="shot lb-trigger w-full" />
    </div>
  </div>`;
}).join('');

// steps
el('steps').innerHTML = steps.map((s, i) => `
  <div class="relative reveal" style="transition-delay:${i * 80}ms">
    <div class="bg-white rounded-2xl border border-slate-100 shadow-card p-6 h-full">
      <div class="step-num">${s.n}</div>
      <h3 class="mt-4 font-bold">${s.t}</h3>
      <p class="mt-2 text-sm text-slate-500 leading-relaxed">${s.d}</p>
    </div>
    ${i < steps.length - 1 ? '<div class="hidden md:block absolute top-12 -right-3 text-slate-300">→</div>' : ''}
  </div>`).join('');

// tech pills
el('techFront').innerHTML = techFront.map(t => `<span class="pill">${t}</span>`).join('');
el('techBack').innerHTML = techBack.map(t => `<span class="pill">${t}</span>`).join('');

// gallery — three auto-scrolling marquee rows (alternating direction & speed)
const gframe = ([img, cap]) => `
  <button type="button" class="gframe lb-trigger" data-img="${img}" data-cap="${cap}" aria-label="${cap}">
    <span class="gframe-bar"><i></i><i></i><i></i></span>
    <img src="${S}${img}.webp" alt="${cap}" loading="lazy" data-img="${img}" data-cap="${cap}" />
    <span class="gframe-cap">${cap}</span>
  </button>`;
const gRows = [[], [], []];
gallery.forEach((g, i) => gRows[i % 3].push(g));
const gSpeeds = ['78s', '92s', '70s'];
el('galleryMarquee').innerHTML = gRows.map((r, i) => {
  const loop = r.concat(r); // duplicate for seamless infinite scroll
  return `<div class="marquee ${i % 2 ? 'marquee-rev' : ''} reveal">
    <div class="marquee-track" style="--speed:${gSpeeds[i]}">${loop.map(gframe).join('')}</div>
  </div>`;
}).join('');

// year
el('yr').textContent = new Date().getFullYear();

/* ================= interactions ================= */

// navbar scroll state
const nav = el('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// mobile menu
const mob = el('mobileMenu');
el('menuBtn').addEventListener('click', () => mob.classList.toggle('hidden'));
mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mob.classList.add('hidden')));

// scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(n => io.observe(n));

// count-up stats
const counters = document.querySelectorAll('[data-count]');
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const node = e.target, end = +node.dataset.count, dur = 1100, t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      node.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    cio.unobserve(node);
  });
}, { threshold: 0.5 });
counters.forEach(c => cio.observe(c));

// lightbox
const lb = el('lightbox'), lbImg = el('lbImg'), lbCap = el('lbCap');
const order = gallery.map(g => g[0]);
const capOf = Object.fromEntries(gallery);
let idx = 0;

function openLb(img) {
  idx = order.indexOf(img);
  if (idx < 0) { order.push(img); idx = order.length - 1; }
  showLb();
  lb.classList.add('open');
  document.body.classList.add('lb-open');
}
function showLb() {
  const img = order[idx];
  lbImg.src = `${S}${img}.webp`;
  lbCap.textContent = capOf[img] || '';
}
function closeLb() { lb.classList.remove('open'); document.body.classList.remove('lb-open'); }
function step(d) { idx = (idx + d + order.length) % order.length; showLb(); }

document.addEventListener('click', (e) => {
  const t = e.target.closest('.lb-trigger');
  if (t) openLb(t.dataset.img);
});
el('lbClose').addEventListener('click', closeLb);
el('lbNext').addEventListener('click', () => step(1));
el('lbPrev').addEventListener('click', () => step(-1));
lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', (e) => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});


/* ================= modals: admin privacy + demo popup ================= */
const adminModal = el('adminModal');
const demoModal = el('demoModal');

function openModal(m) {
  m.classList.add('open');
  document.body.classList.add('lb-open');
  mob.classList.add('hidden'); // close mobile nav if open
}
function closeModals() {
  adminModal.classList.remove('open');
  demoModal.classList.remove('open');
  if (!lb.classList.contains('open')) document.body.classList.remove('lb-open');
}

document.addEventListener('click', (e) => {
  const trig = e.target.closest('[data-modal]');
  if (trig) { e.preventDefault(); openModal(trig.dataset.modal === 'admin' ? adminModal : demoModal); return; }
  if (e.target.closest('[data-close]')) closeModals();
});
[adminModal, demoModal].forEach(m => m.addEventListener('click', (e) => { if (e.target === m) closeModals(); }));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && (adminModal.classList.contains('open') || demoModal.classList.contains('open'))) closeModals();
});

// "Continue" opens the live site (new tab) then dismisses the popup
el('demoGo').addEventListener('click', () => setTimeout(closeModals, 60));

// copy demo roll number
el('copyRoll').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('249203'); } catch (_) {}
  const b = el('copyRoll'), original = b.innerHTML;
  b.innerHTML = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 9 4 4 8-9"/></svg>';
  b.classList.add('text-emerald-500');
  setTimeout(() => { b.innerHTML = original; b.classList.remove('text-emerald-500'); }, 1400);
});
