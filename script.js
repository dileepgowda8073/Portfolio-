/* ===== PORTFOLIO SCRIPT.JS ===== */

// ─── THEME TOGGLE ─────────────────────────────────────────────────────────────
const themeToggle = document.getElementById('theme-toggle');
const themeIcon   = document.getElementById('theme-icon');

function applyTheme(theme) {
  document.body.classList.toggle('light-mode', theme === 'light');
  themeIcon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
}
applyTheme(localStorage.getItem('theme') || 'dark');

themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.contains('light-mode');
  const next = isLight ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

// ─── NAVBAR SCROLL ────────────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  // Highlight active section
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
});

// ─── HAMBURGER MENU ───────────────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
});
navLinksEl.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinksEl.classList.remove('open'))
);

// ─── TYPED.JS ─────────────────────────────────────────────────────────────────
new Typed('#typed-text', {
  strings: ['Java Developer', 'Web Developer', 'Problem Solver', 'Open Source Enthusiast'],
  typeSpeed: 60,
  backSpeed: 40,
  backDelay: 1500,
  loop: true
});

// ─── INTERSECTION OBSERVER — SCROLL ANIMATIONS ────────────────────────────────
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      scrollObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.animate').forEach(el => scrollObserver.observe(el));

// ─── SKILL BARS ───────────────────────────────────────────────────────────────
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector('.fill');
      const pct  = entry.target.dataset.skill;
      setTimeout(() => { fill.style.width = pct + '%'; }, 200);
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-bar').forEach(bar => skillObserver.observe(bar));

// ─── PROJECT FILTERING ────────────────────────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    projectCards.forEach(card => {
      const show = cat === 'all' || card.dataset.category === cat;
      card.style.display = show ? 'block' : 'none';
      if (show) {
        card.style.animation = 'none';
        requestAnimationFrame(() => { card.style.animation = ''; });
      }
    });
  });
});

// ─── CUSTOM CURSOR ────────────────────────────────────────────────────────────
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
let fx = 0, fy = 0, cx = 0, cy = 0;

document.addEventListener('mousemove', e => {
  fx = e.clientX; fy = e.clientY;
  cursor.style.left = fx + 'px';
  cursor.style.top  = fy + 'px';
});

function animateFollower() {
  cx += (fx - cx) * 0.12;
  cy += (fy - cy) * 0.12;
  cursorFollower.style.left = cx + 'px';
  cursorFollower.style.top  = cy + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
    cursorFollower.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
    cursorFollower.classList.remove('hover');
  });
});

// ─── PARTICLES.JS ─────────────────────────────────────────────────────────────
particlesJS('particles-js', {
  particles: {
    number: { value: 60, density: { enable: true, value_area: 900 } },
    color: { value: '#00d4ff' },
    shape: { type: 'circle' },
    opacity: { value: 0.18, random: true },
    size: { value: 2.5, random: true },
    line_linked: { enable: true, distance: 140, color: '#7c3aed', opacity: 0.1, width: 1 },
    move: { enable: true, speed: 1.2, direction: 'none', random: true, out_mode: 'out' }
  },
  interactivity: {
    detect_on: 'canvas',
    events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' } },
    modes: { grab: { distance: 160, line_linked: { opacity: 0.4 } }, push: { particles_nb: 3 } }
  }
});

// ─── AOS INIT ─────────────────────────────────────────────────────────────────
AOS.init({ duration: 700, once: true, offset: 60 });

// ─── FOOTER YEAR ──────────────────────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ─── CONTACT FORM ─────────────────────────────────────────────────────────────
document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const btn     = document.getElementById('send-btn');
  const btnText = document.getElementById('btn-text');
  const loading = document.getElementById('btn-loading');
  const success = document.getElementById('form-success');

  if (!name || !email || !message) {
    alert('Please fill in all fields.');
    return;
  }

  btnText.style.display = 'none';
  loading.style.display = 'inline-flex';
  btn.disabled = true;

  setTimeout(() => {
    loading.style.display = 'none';
    success.style.display = 'block';
    btn.disabled = false;
    btnText.style.display = 'inline-flex';
    this.reset();
    setTimeout(() => { success.style.display = 'none'; }, 4000);
  }, 1500);
});


