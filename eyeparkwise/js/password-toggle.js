/* Hidden eyes close unless the password field is focused; while typing, the
   half-open eye looks down. A visible password eye resumes shared tracking. */
(function () {
  'use strict';

  var input = document.getElementById('password');
  var toggle = document.getElementById('toggle');
  var eye = toggle && toggle.querySelector('[data-eye]');
  if (!input || !toggle || !eye) return;

  function updateEyeState() {
    var visible = input.type === 'text';
    eye.setAttribute('data-eye-state', visible ? 'open' : input.matches(':focus') ? 'down' : 'closed');
  }

  input.addEventListener('focus', updateEyeState);
  input.addEventListener('blur', updateEyeState);
  toggle.addEventListener('pointerdown', function (event) {
    event.preventDefault();
  });

  toggle.addEventListener('click', function () {
    var show = input.type === 'password';
    var selectionStart = input.selectionStart;
    var selectionEnd = input.selectionEnd;

    input.type = show ? 'text' : 'password';
    toggle.setAttribute('aria-pressed', String(show));
    toggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    updateEyeState();
    input.focus({ preventScroll: true });

    if (selectionStart !== null && selectionEnd !== null) {
      input.setSelectionRange(selectionStart, selectionEnd);
    }
  });

  updateEyeState();
})();
