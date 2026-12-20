// One Clinic — gentle staggered entrance once the page is ready.
(function () {
  var items = document.querySelectorAll('.emblem, .name, .slogan, .divider, .btn, .location, .footer');
  items.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.setProperty('--i', i);
  });

  function ready() {
    requestAnimationFrame(function () {
      document.documentElement.classList.add('is-ready');
    });
  }

  var logo = document.querySelector('.emblem img');
  if (logo && !logo.complete) {
    logo.addEventListener('load', ready, { once: true });
    logo.addEventListener('error', ready, { once: true });
    setTimeout(ready, 1200); // never keep content hidden
  } else {
    ready();
  }
})();
