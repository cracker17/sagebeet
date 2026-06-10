/* SAGEBEET interactions */
(function () {
  /* Mobile nav */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      item.classList.toggle('open');
      q.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    });
  });

  /* Scroll reveal */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Contact form (Web3Forms AJAX submission) */
  var form = document.querySelector('#enquiry-form');
  if (form) {
    var note = form.querySelector('.form-note');
    var btn = form.querySelector('button[type="submit"]');
    var btnText = btn ? btn.innerHTML : '';
    function showNote(message, ok) {
      if (!note) return;
      note.textContent = message;
      note.style.display = 'block';
      note.style.background = ok ? 'rgba(107,122,94,0.12)' : 'rgba(122,42,58,0.10)';
      note.style.borderLeftColor = ok ? 'var(--sage)' : 'var(--beet)';
      note.style.color = ok ? 'var(--sage-deep)' : 'var(--beet)';
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (btn) { btn.disabled = true; btn.style.opacity = '0.7'; btn.innerHTML = 'Sending\u2026'; }
      showNote('Sending your enquiry\u2026', true);
      var data = new FormData(form);
      fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Accept': 'application/json' }, body: data })
        .then(function (res) { return res.json().then(function (j) { return { ok: res.ok, j: j }; }); })
        .then(function (r) {
          if (r.ok && r.j && r.j.success) {
            showNote('Thank you! Your enquiry has been received and we will reply within 24 hours.', true);
            form.reset();
          } else {
            showNote((r.j && r.j.message) ? r.j.message : 'Something went wrong. Please email hello@sagebeet.com and we will help.', false);
          }
        })
        .catch(function () { showNote('We could not send your enquiry just now. Please email hello@sagebeet.com and we will help.', false); })
        .then(function () { if (btn) { btn.disabled = false; btn.style.opacity = ''; btn.innerHTML = btnText; } });
    });
  }

  /* Footer year */
  var y = document.querySelector('#year');
  if (y) y.textContent = new Date().getFullYear();
})();
