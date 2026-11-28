// Dynamic Multisports draft: mobile menu + demo-only school proposal form.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  // Draft form: checks required fields, then shows a demo message. Nothing is sent.
  var form = document.getElementById('proposal-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      form.querySelectorAll('[required]').forEach(function (input) {
        var err = document.getElementById(input.id + '-error');
        var ok = input.value.trim() !== '' && (input.type !== 'email' || /.+@.+\..+/.test(input.value));
        input.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (err) err.hidden = ok;
        if (!ok && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); return; }
      var status = document.getElementById('form-status');
      form.hidden = true;
      status.classList.add('is-shown');
      status.focus();
    });
  }
})();
