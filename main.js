/* ===================================================
   D's Café — Main JavaScript
   =================================================== */

/* ───────── CURSOR ───────── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  if (!cursor || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  });

  (function loop() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
    ring.style.left   = rx + 'px';
    ring.style.top    = ry + 'px';
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll('a, button, .po-card, .qs-card, .g-item, .v-card, .team-card, .stat-card, .offer-small, .side-card, .loyalty-card, .h-step').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '18px';
      cursor.style.height = '18px';
      ring.style.width    = '52px';
      ring.style.height   = '52px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '10px';
      cursor.style.height = '10px';
      ring.style.width    = '36px';
      ring.style.height   = '36px';
    });
  });
})();

/* ───────── NAV SCROLL (home page only) ───────── */
(function initNavScroll() {
  const nav = document.getElementById('main-nav');
  if (!nav || !nav.classList.contains('transparent')) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
})();

/* ───────── HAMBURGER ───────── */
function toggleMenu() {
  document.getElementById('nav-links').classList.toggle('open');
}

/* ───────── SCROLL REVEAL ───────── */
(function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

/* ───────── GALLERY FILTER & LIGHTBOX ───────── */
const galleryData = [
  { cat: 'drinks',  emoji: '☕', tag: 'Drinks',  title: 'The Perfect Pour',        desc: 'A ristretto pulled at 9 bars, 93°C. The soul of the bean, nothing else.' },
  { cat: 'food',    emoji: '🥐', tag: 'Food',    title: 'Morning Ritual',           desc: 'Freshly laminated butter croissants — born at 5am, in your hands by 7.' },
  { cat: 'space',   emoji: '🪴', tag: 'Space',   title: 'The Corner Table',         desc: 'Sunlight, plants, the smell of coffee. Our favourite spot by the window.' },
  { cat: 'drinks',  emoji: '🌿', tag: 'Drinks',  title: 'Matcha Honey Latte',       desc: 'Ceremonial-grade matcha, oat milk, raw honey. Our newest obsession.' },
  { cat: 'moments', emoji: '🎵', tag: 'Moments', title: 'Friday Jazz Nights',       desc: 'Every Friday at 7PM — local artists, low lighting, good coffee.' },
  { cat: 'food',    emoji: '🍫', tag: 'Food',    title: 'Dark Chocolate Brownie',   desc: 'Fudgy, dark chocolate, sea salt. Made in-house. Sold out by noon.' },
  { cat: 'space',   emoji: '📚', tag: 'Space',   title: 'Read & Sip Nook',          desc: 'Books, brews, absolutely no rush. Your table has a standing invitation.' },
  { cat: 'drinks',  emoji: '🧊', tag: 'Drinks',  title: 'Cardamom Cold Brew',       desc: '18-hour steep, cardamom-infused. Smooth, aromatic, deeply refreshing.' },
  { cat: 'food',    emoji: '🥑', tag: 'Food',    title: 'Avocado Toast',            desc: 'Sourdough, smashed avocado, chilli flakes, a perfectly poached egg.' },
  { cat: 'space',   emoji: '🕯️', tag: 'Space',   title: 'Evening Ambience',         desc: 'After 5PM the lights dim, candles come out. Something quieter begins.' },
  { cat: 'moments', emoji: '☀️', tag: 'Moments', title: 'Sunday Mornings',          desc: 'Golden light, slow mornings, the smell of fresh pastry. Pure Sundays.' },
  { cat: 'drinks',  emoji: '🫖', tag: 'Drinks',  title: 'Pour Over',                desc: 'Single-origin, filter-brewed slowly for full clarity. For the purists.' },
];

let lbIndex      = 0;
let activeFilter = 'all';

function getVisibleIndexes() {
  return activeFilter === 'all'
    ? galleryData.map((_, i) => i)
    : galleryData.reduce((acc, item, i) => { if (item.cat === activeFilter) acc.push(i); return acc; }, []);
}

function openLightbox(index) {
  lbIndex = index;
  renderLightbox();
}

function renderLightbox() {
  const item = galleryData[lbIndex];
  const lb   = document.getElementById('lightbox');
  if (!lb) return;
  document.getElementById('lb-emoji').textContent = item.emoji;
  document.getElementById('lb-title').textContent = item.title;
  document.getElementById('lb-sub').textContent   = item.desc;
  document.getElementById('lb-tag').textContent   = item.tag;
  lb.classList.add('open');
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
}

function navLightbox(dir) {
  const visible = getVisibleIndexes();
  const ci = visible.indexOf(lbIndex);
  lbIndex  = visible[(ci + dir + visible.length) % visible.length];
  renderLightbox();
}

(function initGallery() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;

  lb.addEventListener('click', e => {
    if (e.target === lb) closeLightbox();
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;

      let count = 0;
      document.querySelectorAll('.g-item').forEach(el => {
        const show = activeFilter === 'all' || el.dataset.cat === activeFilter;
        el.classList.toggle('hidden', !show);
        if (show) count++;
      });

      const counter = document.getElementById('gallery-count');
      if (counter) counter.textContent = count + ' item' + (count !== 1 ? 's' : '');
    });
  });
})();

/* ───────── COUNTDOWN TIMER ───────── */
(function initCountdown() {
  const hEl = document.getElementById('cd-h');
  const mEl = document.getElementById('cd-m');
  const sEl = document.getElementById('cd-s');
  if (!hEl) return;

  function update() {
    const now      = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const diff = midnight - now;
    hEl.textContent = String(Math.floor(diff / 3600000)).padStart(2, '0');
    mEl.textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    sEl.textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
})();

/* ───────── PRE-ORDER MODAL ───────── */
let currentOrder = '';

function openModal(title, price) {
  currentOrder = title;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-sub').textContent   = price + ' · Pickup at D\'s Café';
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('f-date').min = today;
  document.getElementById('modal-overlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

function submitOrder() {
  const name  = document.getElementById('f-name').value.trim();
  const phone = document.getElementById('f-phone').value.trim();
  const date  = document.getElementById('f-date').value;
  const time  = document.getElementById('f-time').value;

  if (!name || !phone || !date || !time) {
    showToast('Please fill in all required fields.', true);
    return;
  }

  closeModal();
  showToast('✓ Reserved! "' + currentOrder + '" confirmed for ' + name + '. See you soon! ☕');

  document.getElementById('f-name').value  = '';
  document.getElementById('f-phone').value = '';
  document.getElementById('f-date').value  = '';
  document.getElementById('f-time').value  = '';
}

(function initModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
})();

/* ───────── TOAST ───────── */
function showToast(msg, isError = false) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent    = msg;
  toast.style.background = isError ? '#6b1a1a' : 'var(--caramel)';
  toast.style.color      = isError ? 'var(--cream)' : 'var(--espresso)';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4500);
}
