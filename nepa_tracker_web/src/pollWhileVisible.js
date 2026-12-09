// Calls fn every intervalMs while the tab is visible, and once straight away when the tab becomes visible again.
// Background tabs make no requests, which saves the Cloudflare Worker's daily quota and lets Render sleep.
export function pollWhileVisible(fn, intervalMs) {
  const tick = () => {
    if (document.visibilityState === 'visible') fn();
  };
  const timer = setInterval(tick, intervalMs);
  document.addEventListener('visibilitychange', tick);
  return () => {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', tick);
  };
}
