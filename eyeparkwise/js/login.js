/* ==========================================================================
   EyeParkWise - Hero / Login page behavior
   ========================================================================== */

/* --------------------------------------------------------------------------
   Login panel: open / close
   -------------------------------------------------------------------------- */
(function () {
  var hero = document.getElementById('hero');
  var start = document.getElementById('start');
  var panel = document.getElementById('loginPanel');
  var closeB = document.getElementById('close');
  var timer;
  var closeTimer;

  function open() {
    clearTimeout(closeTimer);
    hero.classList.remove('closing');
    hero.classList.add('open');
    start.setAttribute('aria-expanded', 'true');
    clearTimeout(timer);
    timer = setTimeout(function () {
      panel.classList.add('settled');
      document.getElementById('email').focus({ preventScroll: true });
    }, 650);
  }

  function close() {
    clearTimeout(timer);
    panel.classList.remove('settled');
    hero.classList.add('closing');
    start.setAttribute('aria-expanded', 'false');
    clearTimeout(closeTimer);
    closeTimer = setTimeout(function () {
      hero.classList.remove('open', 'closing');
      start.focus({ preventScroll: true });
    }, 650);
  }

  start.addEventListener('click', open);
  closeB.addEventListener('click', close);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && hero.classList.contains('open')) close();
  });
})();

/* --------------------------------------------------------------------------
   DEMO LOGIN
   No backend authentication exists yet. This validates the inputs, stores a
   demo-only session flag, and opens the dashboard. Replace the block marked
   "REPLACE WITH REAL AUTH" with a real request when a backend is available.
   -------------------------------------------------------------------------- */
(function () {
  var SESSION_KEY = 'epw_demo_session';
  var DASHBOARD_URL = 'pages/dashboard.html';
  var form = document.querySelector('.login');
  var email = document.getElementById('email');
  var password = document.getElementById('password');
  var error = document.getElementById('formError');

  function fail(message, field) {
    error.textContent = message;
    error.hidden = false;
    field.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var em = email.value.trim();
    var pw = password.value;
    error.hidden = true;

    if (!em && !pw) return fail('Enter your email and password.', email);
    if (!em) return fail('Enter your email.', email);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return fail('Enter a valid email address.', email);
    if (!pw) return fail('Enter your password.', password);
    if (pw.length < 6) return fail('Password must be at least 6 characters.', password);

    /* REPLACE WITH REAL AUTH: send em/pw to your backend and continue only on success. */
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email: em, demo: true }));
    } catch (err) {
      return fail('Your browser blocked the demo session. Allow storage and try again.', email);
    }
    window.location.href = DASHBOARD_URL;
  });

  [email, password].forEach(function (el) {
    el.addEventListener('input', function () { error.hidden = true; });
  });
})();
