/* =========================================================
   Royal Man – הגדרות האתר (לעריכה במקום אחד)
   ========================================================= */
const SITE = {
  phone: '054-722-0876',
  whatsapp: '972547220876',
  instagram: '',   // ← להדביק כאן קישור לאינסטגרם, למשל 'https://www.instagram.com/xxxx/'. כל עוד ריק – כפתורי אינסטגרם מוסתרים.
  facebook: 'https://www.facebook.com/Royal.man.suits/',
  reviewsUrl: 'https://www.mit4mit.co.il/biz/99080',
  reviewsCount: 23
};

/* =========================================================
   המלצות – להעתיק מעמוד העסק במתחתנים למען מתחתנים, מילה במילה.
   כל עוד הרשימה ריקה, מוצג כרטיס סיכום עם קישור לכל ההמלצות.
   דוגמה:
   { name: 'ישראל', date: 'ינואר 2022', text: 'טקסט ההמלצה המקורי' },
   ========================================================= */
const REVIEWS = [
];

/* ---------- storage (בטוח גם כשאין גישה) ---------- */
const store = {
  get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};

/* ---------- WhatsApp / social links ---------- */
const waLink = (txt) => 'https://wa.me/' + SITE.whatsapp + (txt ? '?text=' + encodeURIComponent(txt) : '');
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = waLink(a.dataset.wa || 'היי רויאל מן, אשמח לקבל פרטים');
  a.target = '_blank'; a.rel = 'noopener';
});
document.querySelectorAll('[data-ig]').forEach(el => {
  if (SITE.instagram) { if (el.tagName === 'A') { el.href = SITE.instagram; el.target = '_blank'; el.rel = 'noopener'; } }
  else el.hidden = true;
});
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

/* ---------- nav + reveal ---------- */
const nav = document.querySelector('nav.top');
if (nav && !nav.classList.contains('static')) addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 30), { passive: true });
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 }) : null;
document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

/* ---------- reviews ---------- */
const revWrap = document.getElementById('rev-list');
if (revWrap) {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  if (REVIEWS.length) {
    revWrap.innerHTML = REVIEWS.map(r => `
      <figure class="rev reveal in">
        <div class="stars" aria-label="דירוג 5 מתוך 5">★★★★★</div>
        <blockquote>${esc(r.text)}</blockquote>
        <figcaption class="who"><span class="av" aria-hidden="true">${esc(r.name).charAt(0)}</span>
          <span><b>${esc(r.name)}</b><small>${esc(r.date || '')} · מתחתנים למען מתחתנים</small></span></figcaption>
      </figure>`).join('');
  } else {
    revWrap.classList.add('empty');
    revWrap.innerHTML = `
      <div class="rev-empty">
        <div class="big">${SITE.reviewsCount}</div>
        <div><div class="stars" aria-hidden="true">★★★★★</div>
        <p>חתנים כבר כתבו על החוויה שלהם ברויאל מן באתר "מתחתנים למען מתחתנים" – האתר הגדול בישראל להמלצות על ספקי חתונות.</p>
        <a class="btn btn-dark" href="${SITE.reviewsUrl}" target="_blank" rel="noopener">לקריאת כל ההמלצות ←</a></div>
      </div>`;
  }
}

/* ---------- WhatsApp lead form (לא נשמר דבר באתר – ההודעה נפתחת בוואטסאפ) ---------- */
const form = document.getElementById('wa-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(form);
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const lines = ['היי רויאל מן,', 'שמי ' + f.get('name') + '.'];
  if (f.get('date')) lines.push('תאריך האירוע: ' + f.get('date').split('-').reverse().join('/'));
  if (f.get('type')) lines.push('מתעניין/ת ב: ' + f.get('type'));
  if (f.get('msg')) lines.push(f.get('msg'));
  lines.push('אשמח לתאם מדידה 🙂');
  window.open(waLink(lines.join('\n')), '_blank', 'noopener');
});

/* ---------- FAQ: one open at a time ---------- */
document.querySelectorAll('.faq details').forEach(d => d.addEventListener('toggle', () => {
  if (d.open) document.querySelectorAll('.faq details').forEach(o => { if (o !== d) o.open = false; });
}));

/* ---------- cookie consent + map ---------- */
const CKEY = 'rm_consent_v1';
const banner = document.getElementById('cookie');
function loadMap() {
  document.querySelectorAll('[data-map]').forEach(box => {
    if (box.querySelector('iframe')) return;
    const fr = document.createElement('iframe');
    fr.src = box.dataset.map; fr.title = 'מפה – מיקום החנות'; fr.loading = 'lazy'; fr.referrerPolicy = 'no-referrer-when-downgrade';
    box.innerHTML = ''; box.appendChild(fr);
  });
}
function applyConsent(c) { if (c && c.maps) loadMap(); }
function saveConsent(maps) { const c = { essential: true, maps: !!maps, at: new Date().toISOString() }; store.set(CKEY, c); banner && banner.classList.remove('show'); applyConsent(c); }
const consent = store.get(CKEY);
if (banner) {
  if (!consent) setTimeout(() => banner.classList.add('show'), 600); else applyConsent(consent);
  banner.querySelector('[data-c="all"]').onclick = () => saveConsent(true);
  banner.querySelector('[data-c="ess"]').onclick = () => saveConsent(false);
  banner.querySelector('[data-c="prefs"]').onclick = (e) => { const p = banner.querySelector('.prefs'); p.classList.toggle('open'); e.target.setAttribute('aria-expanded', p.classList.contains('open')); };
  banner.querySelector('[data-c="save"]').onclick = () => saveConsent(banner.querySelector('#c-maps').checked);
}
document.querySelectorAll('[data-open-cookies]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); if (banner) { const c = store.get(CKEY); banner.querySelector('#c-maps').checked = !!(c && c.maps); banner.classList.add('show'); banner.querySelector('.prefs').classList.add('open'); } }));
document.querySelectorAll('[data-map-load]').forEach(b => b.addEventListener('click', () => saveConsent(true)));

/* ---------- accessibility widget ---------- */
(function () {
  const btn = document.getElementById('a11y-btn'), panel = document.getElementById('a11y-panel');
  if (!btn || !panel) return;
  const AKEY = 'rm_a11y_v1';
  const st = store.get(AKEY) || { fs: 1, contrast: false, links: false, readable: false, still: false, gray: false };
  const toggles = ['contrast', 'links', 'readable', 'still', 'gray'];
  function apply() {
    document.documentElement.style.setProperty('--fs', st.fs);
    toggles.forEach(t => {
      document.body.classList.toggle('a11y-' + t, !!st[t]);
      const b = panel.querySelector('[data-t="' + t + '"]'); if (b) b.setAttribute('aria-pressed', !!st[t]);
    });
    store.set(AKEY, st);
  }
  btn.onclick = () => { const o = panel.classList.toggle('open'); btn.setAttribute('aria-expanded', o); if (o) panel.querySelector('button').focus(); };
  panel.querySelector('[data-close]').onclick = () => { panel.classList.remove('open'); btn.setAttribute('aria-expanded', false); btn.focus(); };
  panel.querySelector('[data-fs="+"]').onclick = () => { st.fs = Math.min(1.5, +(st.fs + .1).toFixed(1)); apply(); };
  panel.querySelector('[data-fs="-"]').onclick = () => { st.fs = Math.max(.9, +(st.fs - .1).toFixed(1)); apply(); };
  toggles.forEach(t => { const b = panel.querySelector('[data-t="' + t + '"]'); if (b) b.onclick = () => { st[t] = !st[t]; apply(); }; });
  panel.querySelector('[data-reset]').onclick = () => { st.fs = 1; toggles.forEach(t => st[t] = false); apply(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('open')) { panel.classList.remove('open'); btn.focus(); } });
  apply();
})();
