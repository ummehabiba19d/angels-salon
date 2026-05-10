
// ── LOADER ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2000);
});

// ── SPARKLES ──
function createSparkles(container, count) {
  for (let i = 0; i < count; i++) {
    const sp = document.createElement('div');
    sp.className = 'sp';
    sp.style.cssText = `
      left: ${Math.random()*100}%;
      top: ${Math.random()*100}%;
      --dur: ${3 + Math.random()*4}s;
      --del: ${Math.random()*4}s;
      width: ${4 + Math.random()*6}px;
      height: ${4 + Math.random()*6}px;
      opacity: 0;
    `;
    container.appendChild(sp);
  }
}
const loaderSp = document.getElementById('loaderSparkles');
const heroSp   = document.getElementById('heroSparkles');
if (loaderSp) createSparkles(loaderSp, 30);
if (heroSp)   createSparkles(heroSp, 50);

// ── CUSTOM CURSOR ──
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursorTrail');
if (cursor) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
    setTimeout(() => {
      trail.style.left = e.clientX + 'px';
      trail.style.top  = e.clientY + 'px';
    }, 80);
  });
}

// ── NAV SCROLL ──
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 50) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ── HAMBURGER ──
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ── REVEAL ON SCROLL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.1 + 's';
  observer.observe(el);
});

// ── COUNTER ANIMATION ──
const counters = document.querySelectorAll('[data-target]');
const cObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = +el.getAttribute('data-target');
      let current = 0;
      const step = target / 50;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { el.textContent = target; clearInterval(timer); }
        else el.textContent = Math.floor(current);
      }, 30);
      cObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => cObs.observe(c));

// ── BOOKING ──
function handleBooking() {
  const name    = document.querySelectorAll('input')[0].value;
  const phone   = document.querySelectorAll('input')[1].value;
  const service = document.querySelector('select').value;
  const date    = document.querySelectorAll('input')[2].value;
  if (!name || !phone || !service || !date) {
    alert('💕 Please fill in all fields to book your appointment!');
    return;
  }
  const msg = `Hi Angels Salon! I'd like to book an appointment.%0AName: ${encodeURIComponent(name)}%0APhone: ${phone}%0AService: ${encodeURIComponent(service)}%0ADate: ${date}`;
  window.open(`https://wa.me/923365629901?text=${msg}`, '_blank');
}

// ── VIDEO CARDS CLICK ──
document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', () => {
    window.open('https://www.instagram.com/angelssalon_/', '_blank');
  });
});
