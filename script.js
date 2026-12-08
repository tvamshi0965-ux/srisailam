const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const menuButton = document.getElementById('menuButton');
const typedText = document.getElementById('typedText');
const backToTop = document.getElementById('backToTop');
const toast = document.getElementById('toast');
const contactForm = document.getElementById('contactForm');
const projectModal = document.getElementById('projectModal');
const cursor = document.getElementById('cursor');
const cursorAura = document.getElementById('cursorAura');
const mouseLight = document.getElementById('mouseLight');
const particleCanvas = document.getElementById('particleCanvas');
const photoInput = document.getElementById('photoInput');
const profileImage = document.getElementById('profileImage');
const aboutImage = document.getElementById('aboutImage');
const roles = ['Python Developer', 'Django Developer', 'Software Developer', 'Computer Science Engineer'];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;
let toastTimer;

window.addEventListener('load', () => window.setTimeout(() => loader.classList.add('done'), 1000));

function typeRole() {
  const role = roles[roleIndex];
  if (!deleting) {
    charIndex += 1;
    typedText.textContent = role.slice(0, charIndex);
    if (charIndex === role.length) {
      deleting = true;
      window.setTimeout(typeRole, 1700);
      return;
    }
    window.setTimeout(typeRole, 72);
  } else {
    charIndex -= 1;
    typedText.textContent = role.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      window.setTimeout(typeRole, 350);
      return;
    }
    window.setTimeout(typeRole, 36);
  }
}
window.setTimeout(typeRole, 1300);

function updateChrome() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  backToTop.classList.toggle('show', window.scrollY > 650);
}
window.addEventListener('scroll', updateChrome, { passive: true });
updateChrome();

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});
navLinks.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') {
    navLinks.classList.remove('open');
    menuButton.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }
});

const sections = [...document.querySelectorAll('main section[id]')];
const navAnchors = [...document.querySelectorAll('.nav-links a')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navAnchors.forEach((anchor) => anchor.classList.toggle('active', anchor.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach((element) => revealObserver.observe(element));

function initializeTilt() {
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (window.matchMedia('(hover: none)').matches) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
      card.style.setProperty('--my', `${(y + 0.5) * 100}%`);
      card.style.transform = `perspective(1000px) rotateX(${y * -8}deg) rotateY(${x * 10}deg) translateY(-5px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}
initializeTilt();

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let cursorX = innerWidth / 2;
  let cursorY = innerHeight / 2;
  let auraX = cursorX;
  let auraY = cursorY;
  cursor.style.opacity = '1';
  cursorAura.style.opacity = '1';
  mouseLight.style.opacity = '1';
  window.addEventListener('pointermove', (event) => {
    cursorX = event.clientX;
    cursorY = event.clientY;
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    mouseLight.style.left = `${cursorX}px`;
    mouseLight.style.top = `${cursorY}px`;
    const interactive = event.target.closest('a, button, input, textarea, .tilt-card');
    cursor.classList.toggle('hovering', Boolean(interactive));
    cursorAura.classList.toggle('hovering', Boolean(interactive));
  }, { passive: true });
  (function animateCursor() {
    auraX += (cursorX - auraX) * 0.14;
    auraY += (cursorY - auraY) * 0.14;
    cursorAura.style.left = `${auraX}px`;
    cursorAura.style.top = `${auraY}px`;
    requestAnimationFrame(animateCursor);
  })();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2400);
}

photoInput.addEventListener('change', () => {
  const file = photoInput.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast('Please choose an image file');
    return;
  }
  const url = URL.createObjectURL(file);
  profileImage.src = url;
  aboutImage.src = url;
  profileImage.alt = 'Uploaded J Srisailam profile photo';
  aboutImage.alt = 'Uploaded J Srisailam portrait';
  showToast('Profile photo updated');
});

document.querySelectorAll('.copy-email').forEach((button) => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.email);
      showToast('Email address copied');
    } catch {
      showToast('Copy failed. Please copy the email manually.');
    }
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
  const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`);
  window.location.href = `mailto:Jsrisailamjsrisailam57@gmail.com?subject=${subject}&body=${body}`;
  showToast('Email draft opened in your mail client');
});

document.querySelector('.project-details').addEventListener('click', () => {
  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
});
function closeProjectModal() {
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
projectModal.addEventListener('click', (event) => {
  if (event.target.closest('[data-close]')) closeProjectModal();
});
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeProjectModal();
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

function initParticles() {
  const context = particleCanvas.getContext('2d');
  let particles = [];
  let width = 0;
  let height = 0;
  const count = window.innerWidth < 700 ? 32 : 68;
  function resize() {
    width = particleCanvas.width = particleCanvas.offsetWidth * devicePixelRatio;
    height = particleCanvas.height = particleCanvas.offsetHeight * devicePixelRatio;
  }
  function createParticles() {
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: (Math.random() * 1.9 + .6) * devicePixelRatio,
      vx: (Math.random() - .5) * .24 * devicePixelRatio,
      vy: (Math.random() - .5) * .24 * devicePixelRatio,
      alpha: Math.random() * .5 + .14,
      hue: Math.random() > .5 ? '34,211,238' : '168,85,247'
    }));
  }
  function draw(mouseX, mouseY) {
    context.clearRect(0, 0, width, height);
    particles.forEach((particle, index) => {
      const dx = mouseX * devicePixelRatio - particle.x;
      const dy = mouseY * devicePixelRatio - particle.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 140 * devicePixelRatio && distance > 0) {
        particle.x += (dx / distance) * .16;
        particle.y += (dy / distance) * .16;
      }
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < 0 || particle.x > width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > height) particle.vy *= -1;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(${particle.hue},${particle.alpha})`;
      context.fill();
      for (let next = index + 1; next < particles.length; next += 1) {
        const other = particles[next];
        const linkDistance = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (linkDistance < 115 * devicePixelRatio) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = `rgba(59,130,246,${(1 - linkDistance / (115 * devicePixelRatio)) * .13})`;
          context.lineWidth = devicePixelRatio * .6;
          context.stroke();
        }
      }
    });
    requestAnimationFrame(() => draw(mouseX, mouseY));
  }
  let mouseX = width / 2;
  let mouseY = height / 2;
  window.addEventListener('pointermove', (event) => {
    const rect = particleCanvas.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseY = event.clientY - rect.top;
  }, { passive: true });
  window.addEventListener('resize', () => { resize(); createParticles(); });
  resize();
  createParticles();
  draw(mouseX, mouseY);
}
initParticles();
