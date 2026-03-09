/**
 * public/js/ticker.js
 * Fetches live-ish ticker prices from /api/ticker and updates DOM.
 * Falls back gracefully if fetch fails.
 */
(function initTicker() {
  const UPDATE_INTERVAL_MS = 15000; // refresh every 15 seconds

  async function refreshTicker() {
    try {
      const res  = await fetch('/api/ticker');
      if (!res.ok) return;
      const data = await res.json();
      if (!data.success || !Array.isArray(data.tickers)) return;

      data.tickers.forEach((t) => {
        // update all items with matching symbol (including duplicated loop items)
        document.querySelectorAll(`.ticker-item[data-symbol="${t.symbol}"]`).forEach((el) => {
          const priceEl  = el.querySelector('.ticker-price');
          const changeEl = el.querySelector('.ticker-change');
          if (priceEl)  priceEl.textContent  = `$${parseFloat(t.price).toLocaleString()}`;
          if (changeEl) {
            const val = parseFloat(t.change);
            changeEl.textContent = `${val >= 0 ? '+' : ''}${val}%`;
            changeEl.className   = `ticker-change ${val >= 0 ? 'up' : 'dn'}`;
          }
        });
      });
    } catch (_) {
      // Silent fail — ticker keeps showing last known values
    }
  }

  // Kick off on load, then on interval
  document.addEventListener('DOMContentLoaded', () => {
    refreshTicker();
    setInterval(refreshTicker, UPDATE_INTERVAL_MS);
  });

  // Pause on hover
  const track = document.getElementById('tickerTrack');
  if (track) {
    track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
    track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
  }
})();
