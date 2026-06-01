// Fermer le menu mobile au clic sur un lien
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.body.classList.remove('menu-open');
  });
});

// Header qui change au scroll
const header = document.getElementById('header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (current > 60) {
    header.style.boxShadow = '0 4px 20px rgba(0,0,0,.06)';
  } else {
    header.style.boxShadow = 'none';
  }
  lastScroll = current;
});

// Animation d'entrée des éléments au scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.plan-card, .tv-tile, .adv, .mini-card, .fibre-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(el);
});

// Compteur de débit dynamique dans le téléphone
const speedNum = document.querySelector('.speed-num');
if (speedNum) {
  let current = 600;
  const target = 847;
  const animate = () => {
    if (current < target) {
      current += Math.ceil((target - current) / 12);
      speedNum.textContent = current;
      requestAnimationFrame(animate);
    } else {
      speedNum.textContent = target;
    }
  };
  setTimeout(animate, 400);
  // Variation continue pour un effet "réseau live"
  setInterval(() => {
    const variation = target + Math.floor(Math.random() * 40) - 20;
    speedNum.textContent = variation;
  }, 2500);
}
