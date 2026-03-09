/**
 * public/js/main.js
 * General page interactions — feature card hovers, waitlist form, smooth scroll.
 */
(function initMain() {

  // ── Feature card icon hover ──────────────────────────
  document.querySelectorAll('.feature-card').forEach((card) => {
    const icon = card.querySelector('.feature-icon');
    if (!icon) return;
    card.addEventListener('mouseenter', () => {
      icon.style.transform  = 'scale(1.1) rotate(-5deg)';
      icon.style.transition = 'transform 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
      icon.style.transform = 'scale(1) rotate(0deg)';
    });
  });

  // ── Chain card bg on hover ───────────────────────────
  document.querySelectorAll('.chain-card').forEach((card) => {
    card.addEventListener('mouseenter', () => card.style.background = 'rgba(30,111,255,0.08)');
    card.addEventListener('mouseleave', () => card.style.background = 'var(--card-bg)');
  });

  // ── Smooth scroll for anchor buttons ────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── Waitlist / CTA buttons ───────────────────────────
  document.querySelectorAll('.btn-primary, .btn-green, .btn-secondary').forEach((btn) => {
    btn.addEventListener('click', async function () {
      const text = this.textContent.trim().toLowerCase();
      if (text.includes('download') || text.includes('create') || text.includes('trading')) {
        showToast('🚀 Cyberbotic is launching soon! Join the waitlist.', 'success');
      }
    });
  });

  // ── App store buttons ────────────────────────────────
  document.querySelectorAll('.app-btn').forEach((btn) => {
    btn.addEventListener('click', () => showToast('📱 App coming soon on iOS & Android!', 'info'));
  });

  // ── Toast notification ───────────────────────────────
  function showToast(msg, type = 'info') {
    const existing = document.getElementById('cb-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'cb-toast';
    const colors = { success: 'var(--neon-green)', info: 'var(--cyan)', error: '#ff4d4d' };
    toast.style.cssText = `
      position:fixed;bottom:30px;right:30px;z-index:9999;
      background:rgba(6,11,34,0.96);
      border:1px solid ${colors[type] || colors.info};
      border-radius:14px;padding:16px 24px;
      font-family:var(--font-main);font-size:14px;font-weight:500;
      color:var(--white);box-shadow:0 8px 40px rgba(0,0,0,0.5);
      max-width:340px;backdrop-filter:blur(12px);
      animation:toast-in 0.4s ease;
    `;
    toast.textContent = msg;

    const style = document.createElement('style');
    style.textContent = `
      @keyframes toast-in  { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      @keyframes toast-out { from{opacity:1;transform:translateY(0)}    to{opacity:0;transform:translateY(20px)} }
    `;
    document.head.appendChild(style);
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toast-out 0.4s ease forwards';
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  // ── Waitlist API form (if form exists on page) ───────
  const waitlistForm = document.getElementById('waitlistForm');
  if (waitlistForm) {
    waitlistForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = waitlistForm.querySelector('input[type="email"]')?.value;
      if (!email) return;
      try {
        const res  = await fetch('/api/waitlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        const data = await res.json();
        showToast(data.message || '✅ Added to waitlist!', data.success ? 'success' : 'error');
        if (data.success) waitlistForm.reset();
      } catch (_) {
        showToast('❌ Something went wrong. Please try again.', 'error');
      }
    });
  }

})();
