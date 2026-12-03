const intro = document.getElementById('intro');
const siteShell = document.getElementById('siteShell');
const enterStore = document.getElementById('enterStore');

function showStore() {
  intro.classList.add('hide');
  siteShell.classList.add('ready');
  window.setTimeout(() => { intro.style.display = 'none'; }, 850);
}
enterStore.addEventListener('click', showStore);
const returningFromReview = new URLSearchParams(window.location.search).has('fromReview');
if (returningFromReview) {
  intro.style.display = 'none';
  siteShell.classList.add('ready');
} else {
  window.addEventListener('load', () => window.setTimeout(showStore, 2300));
}

// Cute blue heart icon effect follows every click/tap.
document.addEventListener('click', event => {
  const heart = document.createElement('span');
  heart.className = 'heart-pop';
  document.body.appendChild(heart);
  heart.style.left = event.clientX + 'px';
  heart.style.top = event.clientY + 'px';
  window.setTimeout(() => heart.remove(), 850);
});

// Image gallery: click any service card to open a slideshow viewer.
const galleryItems = [...document.querySelectorAll('.service-tile')].map(tile => ({
  src: tile.dataset.image,
  title: tile.dataset.title,
  alt: tile.querySelector('img')?.alt || tile.dataset.title
}));
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const galleryCounter = document.getElementById('galleryCounter');
const galleryThumbs = document.getElementById('galleryThumbs');
const playButton = document.getElementById('galleryPlay');
let currentIndex = 0;
let slideshowTimer = null;
let touchStartX = 0;

galleryItems.forEach((item, index) => {
  const thumb = document.createElement('button');
  thumb.className = 'gallery-thumb';
  thumb.type = 'button';
  thumb.setAttribute('aria-label', `ดูภาพ ${index + 1}: ${item.title}`);
  const img = document.createElement('img');
  img.src = item.src;
  img.alt = item.alt;
  thumb.append(img);
  thumb.addEventListener('click', () => showImage(index));
  galleryThumbs.append(thumb);
});

function showImage(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxTitle.textContent = item.title;
  galleryCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
  [...galleryThumbs.children].forEach((thumb, i) => {
    thumb.classList.toggle('active', i === currentIndex);
    if (i === currentIndex) thumb.setAttribute('aria-current', 'true');
    else thumb.removeAttribute('aria-current');
  });
}
function openGallery(index) {
  stopSlideshow();
  showImage(index);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeGallery() {
  stopSlideshow();
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}
function nextImage() { showImage(currentIndex + 1); }
function previousImage() { showImage(currentIndex - 1); }
function stopSlideshow() {
  if (slideshowTimer) window.clearInterval(slideshowTimer);
  slideshowTimer = null;
  playButton.textContent = '▶';
  playButton.setAttribute('aria-label', 'เล่นสไลด์อัตโนมัติ');
}
function toggleSlideshow() {
  if (slideshowTimer) { stopSlideshow(); return; }
  playButton.textContent = 'Ⅱ';
  playButton.setAttribute('aria-label', 'หยุดสไลด์อัตโนมัติ');
  slideshowTimer = window.setInterval(nextImage, 3200);
}

document.querySelectorAll('.service-tile').forEach((tile, index) => {
  tile.addEventListener('click', () => openGallery(index));
});
document.getElementById('galleryPrev').addEventListener('click', previousImage);
document.getElementById('galleryNext').addEventListener('click', nextImage);
playButton.addEventListener('click', toggleSlideshow);
document.getElementById('closeLightbox').addEventListener('click', closeGallery);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeGallery(); });
lightboxImage.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].screenX; }, {passive:true});
lightboxImage.addEventListener('touchend', event => {
  const delta = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 45) delta < 0 ? nextImage() : previousImage();
}, {passive:true});
document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeGallery();
  if (event.key === 'ArrowRight') nextImage();
  if (event.key === 'ArrowLeft') previousImage();
});
