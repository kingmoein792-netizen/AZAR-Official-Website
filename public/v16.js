/* AZAR V16 — V82 city model showcase */
(() => {
  const viewer = document.getElementById('azarCityViewer');
  const title = document.getElementById('cityModelTitle');
  const description = document.getElementById('cityModelDescription');
  if (!viewer || !title || !description) return;
  const cities = {
    amol: {fa:'آمل',en:'Amol',faDesc:'نقطه آغاز سفر امیر در فصل اول؛ مدل سه‌بعدی این شهر از آرشیو V82 بارگذاری شده است.',enDesc:"The starting point of Amir's Season One journey. This 3D city model is included in the V82 archive."},
    babol: {fa:'بابل',en:'Babol',faDesc:'یکی از شهرهای مسیر شمالی AZAR؛ مدل سه‌بعدی از فایل‌های پروژه V82.',enDesc:'One of AZAR’s northern route cities, represented by a 3D model from project V82.'},
    qaemshahr: {fa:'قائم‌شهر',en:'Qaemshahr',faDesc:'مدل سه‌بعدی قائم‌شهر از آرشیو واقعی بازی؛ برای چرخاندن مدل روی آن بکش.',enDesc:'The Qaemshahr 3D model from the game archive. Drag to rotate it.'},
    sari: {fa:'ساری',en:'Sari',faDesc:'مدل سه‌بعدی ساری؛ یکی از ایستگاه‌های مسیر داستانی پروژه.',enDesc:'The Sari 3D model, one of the locations along the project’s story route.'},
    nowshahr: {fa:'نوشهر',en:'Nowshahr',faDesc:'مدل سه‌بعدی نوشهر از فایل‌های شهرهای V82.',enDesc:'The Nowshahr 3D model from the V82 city assets.'},
    tehran: {fa:'تهران',en:'Tehran',faDesc:'مدل سه‌بعدی تهران در آرشیو شهرهای پروژه V82.',enDesc:'The Tehran 3D model included in the V82 city archive.'},
    qom: {fa:'قم',en:'Qom',faDesc:'مدل سه‌بعدی قم؛ یکی از شهرهای مسیر گسترده AZAR.',enDesc:'The Qom 3D model, one of the cities in AZAR’s wider route.'}
  };
  const syncLanguage = () => { const key = document.querySelector('[data-city-model].active')?.dataset.cityModel || 'amol'; const city = cities[key]; if (!city) return; title.textContent = document.documentElement.lang === 'en' ? city.en : city.fa; description.textContent = document.documentElement.lang === 'en' ? city.enDesc : city.faDesc; };
  document.getElementById('langBtn')?.addEventListener('click', syncLanguage);
  document.querySelectorAll('[data-city-model]').forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.cityModel; const city = cities[key]; if (!city) return;
    viewer.src = `assets/models/cities/${key}.glb`; viewer.alt = `مدل سه‌بعدی شهر ${city.fa} در پروژه AZAR`;
    title.textContent = document.documentElement.lang === 'en' ? city.en : city.fa;
    description.textContent = document.documentElement.lang === 'en' ? city.enDesc : city.faDesc;
    document.querySelectorAll('[data-city-model]').forEach(item => item.classList.toggle('active', item === button));
  }));
  viewer.addEventListener('error', () => {
    if (viewer.parentElement.querySelector('.city-model-error')) return;
    const note = document.createElement('p'); note.className = 'city-model-error';
    note.textContent = document.documentElement.lang === 'en' ? 'The city model could not load. Check your connection and try again.' : 'مدل شهر بارگذاری نشد؛ اتصال اینترنت و مسیر فایل را بررسی کن.';
    viewer.parentElement.append(note);
  });
})();
