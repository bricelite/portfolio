// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in'), i * 50);
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// ---------- Animated stat counters ----------
const counters = document.querySelectorAll('.num[data-count]');
const countIo = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count, 10);
    let current = 0;
    const duration = 900;
    const stepTime = Math.max(Math.floor(duration / target), 20);
    const timer = setInterval(() => {
      current += 1;
      el.textContent = current + (current === target ? '+' : '');
      if (current >= target) {
        el.textContent = target + '+';
        clearInterval(timer);
      }
    }, stepTime);
    countIo.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => countIo.observe(c));

// ---------- Scroll progress bar ----------
const progressBar = document.getElementById('scrollProgress');
function updateProgress(){
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  if (progressBar) progressBar.style.width = scrolled + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// ---------- Nav shrink on scroll ----------
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
}, { passive: true });

// ---------- Custom cursor ----------
const cursorDot = document.getElementById('cursorDot');
if (cursorDot && window.matchMedia('(pointer: fine)').matches) {
  let cx = 0, cy = 0, tx = 0, ty = 0;
  window.addEventListener('mousemove', (e) => {
    tx = e.clientX; ty = e.clientY;
    cursorDot.classList.add('active');
  });
  function animateCursor(){
    cx += (tx - cx) * 0.2;
    cy += (ty - cy) * 0.2;
    cursorDot.style.left = cx + 'px';
    cursorDot.style.top = cy + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  document.querySelectorAll('a, button, .tilt, input, select, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => cursorDot.classList.add('grow'));
    el.addEventListener('mouseleave', () => cursorDot.classList.remove('grow'));
  });
}

// ---------- Magnetic buttons ----------
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0,0)';
  });
});

// ---------- 3D tilt on cards ----------
document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotX = ((y / rect.height) - 0.5) * -8;
    const rotY = ((x / rect.width) - 0.5) * 8;
    card.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateY(0)';
  });
});

// ---------- Contact form -> mailto ----------
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fName').value.trim();
    const email = document.getElementById('fEmail').value.trim();
    const type = document.getElementById('fType').value;
    const msg = document.getElementById('fMsg').value.trim();
    const subject = encodeURIComponent(`Nouveau projet — ${type} (via portfolio)`);
    const body = encodeURIComponent(
      `Nom : ${name}\nE-mail : ${email}\nType de projet : ${type}\n\nMessage :\n${msg}`
    );
    window.location.href = `mailto:melkiorzounon@gmail.com?subject=${subject}&body=${body}`;
  });
}
