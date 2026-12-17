/* AZAR V15: local gallery lightbox; no external runtime dependencies. */
(() => {
  const box = document.getElementById('galleryLightbox');
  const image = document.getElementById('galleryLightboxImage');
  if (!box || !image) return;
  const close = box.querySelector('.gallery-close');
  const open = (src, alt) => { image.src = src; image.alt = alt || 'AZAR gallery image'; box.hidden = false; document.body.style.overflow = 'hidden'; close.focus(); };
  const hide = () => { box.hidden = true; image.removeAttribute('src'); document.body.style.overflow = ''; };
  document.querySelectorAll('.gallery-open').forEach(button => button.addEventListener('click', () => open(button.dataset.full, button.querySelector('img')?.alt)));
  close.addEventListener('click', hide);
  box.addEventListener('click', event => { if (event.target === box) hide(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !box.hidden) hide(); });
  document.querySelectorAll('model-viewer').forEach(viewer => viewer.addEventListener('error', () => {
    viewer.classList.add('model-load-error');
    const note = document.createElement('span'); note.className = 'model-load-note'; note.textContent = document.documentElement.lang === 'en' ? '3D model could not load. Check the connection and file path.' : 'بارگذاری مدل سه‌بعدی ناموفق بود؛ اتصال و مسیر فایل را بررسی کن.';
    if (!viewer.parentElement.querySelector('.model-load-note')) viewer.parentElement.append(note);
  }));
})();
