const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Dönen slogan
const rot = document.querySelector<HTMLElement>('[data-rotator]');
if (rot && !reduce) {
  const items = Array.from(rot.querySelectorAll<HTMLElement>('.rotator__item'));
  let i = 0;
  setInterval(() => {
    items[i].classList.remove('is-active');
    items[i].setAttribute('aria-hidden', 'true');
    i = (i + 1) % items.length;
    items[i].classList.add('is-active');
    items[i].removeAttribute('aria-hidden');
  }, 3600);
}

// Sayaç + vurgu: görünür olunca tetiklenir
const stats = document.querySelector('.stats');
const hl = document.querySelector('.hl');
const run = () => {
  stats?.classList.add('is-in');
  hl?.classList.add('is-in');
  if (reduce) return;
  stats?.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(tick);
    };
    el.textContent = '0';
    requestAnimationFrame(tick);
  });
};
if ('IntersectionObserver' in window && stats) {
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { io.disconnect(); run(); }
  }, { threshold: 0.4 });
  io.observe(stats);
} else run();
