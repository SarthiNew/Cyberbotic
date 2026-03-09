/**
 * public/js/navbar.js
 * Scrolled class + mobile hamburger menu.
 */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Toggle mobile menu
  window.toggleMenu = function () {
    if (!mobileNav) return;
    mobileNav.classList.toggle('open');
    // Animate hamburger lines
    if (hamburger) {
      const spans = hamburger.querySelectorAll('span');
      if (mobileNav.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach((s) => { s.style.transform = ''; s.style.opacity = ''; });
      }
    }
  };

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (mobileNav && mobileNav.classList.contains('open')) {
      if (!navbar.contains(e.target)) {
        mobileNav.classList.remove('open');
        const spans = hamburger?.querySelectorAll('span');
        spans?.forEach((s) => { s.style.transform = ''; s.style.opacity = ''; });
      }
    }
  });
})();
