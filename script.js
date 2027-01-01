// 窗影隨捲動移動
const root = document.documentElement;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let queued = false;
  const move = () => {
    queued = false;
    root.style.setProperty('--day', (scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(move); } }, { passive: true });
  move();
}

// 剪毛前後
const flip = document.getElementById('flip');
const cut = document.getElementById('cut');
cut.addEventListener('click', () => {
  const isCut = flip.classList.toggle('cut');
  flip.querySelector('.front').setAttribute('aria-hidden', isCut);
  flip.querySelector('.back').setAttribute('aria-hidden', !isCut);
  cut.textContent = isCut ? '讓毛長回來' : '幫 Latte 剪毛';
});

// 放大照片
const viewer = document.getElementById('viewer');
const photos = [...document.querySelectorAll('.open')];
let current = 0;
function show(i) {
  current = (i + photos.length) % photos.length;
  const b = photos[current];
  const img = viewer.querySelector('img');
  img.src = b.dataset.full;
  img.alt = b.querySelector('img').alt;
  viewer.querySelector('.cap').textContent = b.dataset.cap;
  viewer.querySelector('.date').textContent = b.dataset.date;
}
photos.forEach((b, i) => b.addEventListener('click', () => { show(i); viewer.showModal(); }));
viewer.addEventListener('click', (e) => {
  if (e.target.dataset.go) show(current + Number(e.target.dataset.go));
  else if (e.target === viewer || 'close' in e.target.dataset) viewer.close();
});
viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});
viewer.addEventListener('close', () => photos[current].focus());
