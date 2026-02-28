(() => {
  const STORAGE_KEY = 'gateway_lang';
  const root = document.documentElement;

  function setActiveButtons(lang) {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isActive = btn.dataset.langBtn === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function applyLang(lang) {
    const safe = (lang === 'ml' || lang === 'kn' || lang === 'en') ? lang : 'en';
    root.dataset.lang = safe;
    root.setAttribute('lang', safe);
    try { localStorage.setItem(STORAGE_KEY, safe); } catch (_) {}
    setActiveButtons(safe);
  }

  // Init language
  let initial = root.dataset.lang || 'en';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) initial = saved;
  } catch (_) {}
  applyLang(initial);

  // Bind language buttons
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.langBtn));
  });

  // Lightbox (if present)
  const lb = document.querySelector('.lightbox');
  if (lb) {
    const lbImg = lb.querySelector('.lightbox-img');
    const closeEls = lb.querySelectorAll('[data-lb-close]');

    const open = (src, alt) => {
      if (!lbImg) return;
      lbImg.src = src;
      lbImg.alt = alt || '';
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const close = () => {
      lb.classList.remove('open');
      if (lbImg) {
        lbImg.src = '';
        lbImg.alt = '';
      }
      document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-lightbox]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const href = a.getAttribute('href');
        const img = a.querySelector('img');
        const src = href || (img ? img.src : '');
        const alt = a.getAttribute('data-alt') || (img ? img.alt : '');
        if (src) open(src, alt);
      });
    });

    closeEls.forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); close(); }));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }
})();
