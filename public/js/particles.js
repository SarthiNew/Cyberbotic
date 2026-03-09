/**
 * public/js/particles.js
 * Generates floating background particles in the hero section.
 */
(function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const COLORS = [
    'rgba(0,212,255,0.5)',
    'rgba(0,255,136,0.4)',
    'rgba(30,111,255,0.5)',
    'rgba(123,47,255,0.4)',
  ];

  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 3 + 1;
    p.style.cssText = [
      `left:${Math.random() * 100}%`,
      `width:${size}px`,
      `height:${size}px`,
      `animation-duration:${Math.random() * 15 + 10}s`,
      `animation-delay:-${Math.random() * 20}s`,
      `background:${COLORS[Math.floor(Math.random() * COLORS.length)]}`,
    ].join(';');
    container.appendChild(p);
  }
})();
