/* ================= SeatSync — full gallery page ================= */
const S = 'assets/screens/';

/* every screen, in product-walkthrough order (serial) */
const shots = [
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

const el = (id) => document.getElementById(id);

/* ---- render numbered grid ---- */
el('count').textContent = shots.length;
el('grid').innerHTML = shots.map(([img, cap], i) => `
  <button type="button" class="gcard lb-trigger reveal" data-img="${img}" data-cap="${cap}"
          style="transition-delay:${(i % 3) * 60}ms" aria-label="${i + 1}. ${cap}">
    <span class="gcard-num">${String(i + 1).padStart(2, '0')}</span>
    <img src="${S}${img}.webp" alt="${cap}" loading="lazy" data-img="${img}" data-cap="${cap}" />
    <span class="gcard-cap">${cap}</span>
  </button>`).join('');

/* year */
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

/* ---- lightbox ---- */
const lb = el('lightbox'), lbImg = el('lbImg'), lbCap = el('lbCap');
const order = shots.map(s => s[0]);
const capOf = Object.fromEntries(shots);
let idx = 0;

function showLb() {
  const img = order[idx];
  lbImg.src = `${S}${img}.webp`;
  lbImg.alt = capOf[img] || '';
  lbCap.textContent = `${idx + 1} / ${order.length} · ${capOf[img] || ''}`;
}
function openLb(img) {
  idx = order.indexOf(img);
  if (idx < 0) idx = 0;
  showLb();
  lb.classList.add('open');
  document.body.classList.add('lb-open');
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
