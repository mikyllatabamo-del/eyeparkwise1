(function () {
  'use strict';

  var button = document.getElementById('notificationBtn');
  var menu = document.getElementById('notificationMenu');

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('click', function (event) {
    if (!menu.hidden && !menu.contains(event.target) && !button.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      button.focus();
    }
  });
})();
