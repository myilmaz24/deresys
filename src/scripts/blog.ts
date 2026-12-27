const grid = document.getElementById('blog-grid');
const more = document.getElementById('blog-more');
const size = Number(grid?.dataset.pageSize) || 8;

more?.addEventListener('click', () => {
  const hidden = grid?.querySelectorAll<HTMLElement>('[data-extra][hidden]') ?? [];
  Array.from(hidden).slice(0, size).forEach((el) => el.removeAttribute('hidden'));
  if (!grid?.querySelector('[data-extra][hidden]')) more.setAttribute('hidden', '');
});
