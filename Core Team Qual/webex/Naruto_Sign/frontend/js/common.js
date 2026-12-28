function avatarColor(name) {
  const palette = ['#ff6a1f', '#2f9e6e', '#c9a6ff', '#6fb3ff', '#ffd166', '#d9476a'];
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash << 5) - hash + name.charCodeAt(i);
    hash |= 0;
  }
  return palette[Math.abs(hash) % palette.length];
}

const VILLAGE_SLUGS = {
  Konohagakure: 'konoha',
  Sunagakure: 'suna',
  Otogakure: 'oto',
  Kirigakure: 'kiri',
  Iwagakure: 'iwa',
  Kumogakure: 'kumo',
  Amegakure: 'ame'
};

function villageStyle(village) {
  return { slug: VILLAGE_SLUGS[village] || 'unknown' };
}

const ELITE_RANKS = new Set(['Sannin', 'Hokage', 'Kazekage']);

function rankStyle(rank) {
  return { elite: ELITE_RANKS.has(rank) };
}

function recordNumber(index) {
  return String(index + 1).padStart(3, '0');
}

function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const header = document.querySelector('.site-header');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    links.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => links.classList.remove('open'));
    });
  }

  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const navClock = document.getElementById('nav-clock');
  if (navClock) startClock(navClock);
}

function initReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function initCountUp() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const animate = (el) => {
    const target = Number(el.dataset.count);
    const duration = 900;
    const start = performance.now();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = String(target);
      return;
    }

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach((el) => observer.observe(el));
}

function showGuideTip(key, text) {
  if (localStorage.getItem(key)) return;
  const tip = document.createElement('div');
  tip.className = 'guide-tip';
  tip.innerHTML = `<span>${text}</span><button class="btn btn-ghost" type="button">Got it<i class="ph ph-arrow-right"></i></button>`;
  document.body.appendChild(tip);
  requestAnimationFrame(() => tip.classList.add('is-visible'));
  tip.querySelector('button').addEventListener('click', () => {
    localStorage.setItem(key, '1');
    tip.classList.remove('is-visible');
    setTimeout(() => tip.remove(), 300);
  });
}

function startClock(el) {
  function tick() {
    el.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  tick();
  return setInterval(tick, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  initCountUp();
});
