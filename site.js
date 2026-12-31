document.getElementById("year").textContent = new Date().getFullYear();

// Smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Mobile menu
const header = document.querySelector('header');
const menuButton = header.querySelector('.menu-toggle');
function setMenu(open) {
  header.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', open);
}
menuButton.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
header.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', e => { if (!header.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && header.classList.contains('menu-open')) {
    setMenu(false);
    menuButton.focus();
  }
});

// YouTube video: loaded only after the visitor asks for it (home pages only)
const hero = document.querySelector('.hero');
if (hero) {
  const player = hero.querySelector('.hero-player');
  const playButton = hero.querySelector('.btn-video');
  const closeButton = hero.querySelector('.video-close');
  playButton.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/9yoV0VqR5xo?autoplay=1&mute=1&controls=0&disablekb=1&loop=1&playlist=9yoV0VqR5xo&playsinline=1&rel=0';
    frame.tabIndex = -1;
    frame.title = 'Smaïn Yahiaoui – YouTube';
    frame.allow = 'autoplay; encrypted-media; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    player.append(frame);
    player.hidden = false;
    hero.classList.add('playing');
    closeButton.focus();
  });
  closeButton.addEventListener('click', () => {
    player.querySelector('iframe').remove();
    player.hidden = true;
    hero.classList.remove('playing');
    playButton.focus();
  });
}
