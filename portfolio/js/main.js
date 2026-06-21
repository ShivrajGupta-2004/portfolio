// ============================================
// MAIN.JS — Navbar, Loader, Counters, Typer
// ============================================

// ── Loader ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader')?.classList.add('hidden');
  }, 1500);
});

// ── Navbar scroll ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }

  // Scroll to top button
  const btn = document.getElementById('scroll-top');
  if (window.scrollY > 400) {
    btn?.classList.add('show');
  } else {
    btn?.classList.remove('show');
  }
});

// ── Mobile menu ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileClose = document.getElementById('mobile-close');

hamburger?.addEventListener('click', () => {
  mobileMenu?.classList.add('open');
  document.body.style.overflow = 'hidden';
});
mobileClose?.addEventListener('click', closeMobileMenu);
mobileMenu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', closeMobileMenu);
});
function closeMobileMenu() {
  mobileMenu?.classList.remove('open');
  document.body.style.overflow = '';
}

// ── Scroll to top ──
document.getElementById('scroll-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Typing animation ──
const roles = [
  'Full Stack Developer',
  'Data Analyst',
  'Java Developer',
  'Backend Engineer',
  'Software Engineer'
];
let roleIdx = 0, charIdx = 0, deleting = false;
const typer = document.getElementById('typer');

function type() {
  if (!typer) return;
  const current = roles[roleIdx];
  if (!deleting) {
    typer.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typer.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(type, deleting ? 60 : 100);
}
document.addEventListener('DOMContentLoaded', () => setTimeout(type, 800));

// ── Animated Counters ──
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

// Trigger counters when in view
const counters = document.querySelectorAll('[data-target]');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.animated) {
      e.target.dataset.animated = 'true';
      animateCounter(e.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObs.observe(c));

// ── Skill bars ──
function animateSkillBars() {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    bar.style.width = bar.dataset.width + '%';
  });
}
const skillSection = document.getElementById('skills');
if (skillSection) {
  const skillObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateSkillBars();
      skillObs.disconnect();
    }
  }, { threshold: 0.1 });
  skillObs.observe(skillSection);
}

// ── Contribution heatmap ──
function buildHeatmap() {
  const grid = document.getElementById('contrib-grid');
  if (!grid) return;
  const levels = ['', 'l1', 'l2', 'l3', 'l4'];
  for (let i = 0; i < 140; i++) {
    const cell = document.createElement('div');
    const rand = Math.random();
    const level = rand < 0.45 ? '' : rand < 0.65 ? 'l1' : rand < 0.80 ? 'l2' : rand < 0.92 ? 'l3' : 'l4';
    cell.className = `contrib-cell ${level}`;
    grid.appendChild(cell);
  }
}
document.addEventListener('DOMContentLoaded', buildHeatmap);

// ── Contact form ──
const contactForm = document.getElementById('contact-form');
contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('.form-btn');
  const orig = btn.textContent;
  btn.textContent = 'SENDING...';
  btn.disabled = true;

  try {
    const res = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      btn.textContent = '✓ SENT!';
      btn.style.background = 'linear-gradient(90deg,#059669,#6ee7b7)';
      contactForm.reset();
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    } else {
      throw new Error('Failed');
    }
  } catch {
    btn.textContent = 'ERROR — TRY AGAIN';
    btn.style.background = 'linear-gradient(90deg,#dc2626,#f87171)';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }
});