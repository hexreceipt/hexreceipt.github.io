// Closes the site menu on Escape or a click outside it. The menu itself is a
// <details> element, so it still opens and closes without this script.
(function () {
  var menu = document.querySelector('.site-menu');
  if (!menu) return;
  document.addEventListener('click', function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
})();
