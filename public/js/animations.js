/**
 * public/js/animations.js
 * Scroll-reveal using IntersectionObserver.
 */
(function initReveal() {
  const reveals  = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          // Slight stagger per batch
          setTimeout(() => entry.target.classList.add('visible'), idx * 60);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
})();
