/* ============================================================
   script.js — Johnce Priya Kandula | Personal Portfolio
   ============================================================ */

/* ── 1. Navbar: shrink on scroll + active link highlight ── */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 110) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});


/* ── 2. Mobile hamburger menu ── */
const hamburger = document.getElementById('hamburger');
const navList   = document.getElementById('nav-links');

hamburger.addEventListener('click', () => navList.classList.toggle('open'));
navLinks.forEach(link => link.addEventListener('click', () => navList.classList.remove('open')));


/* ── 3. Typing animation ── */
const roles = [
  'Web Developer',
  'Creative Thinker',
  'Problem Solver',
  'Tech Enthusiast',
  'Lifelong Learner'
];

let roleIndex  = 0;
let charIndex  = 0;
let isDeleting = false;
const typedEl  = document.getElementById('typed-text');

function typeEffect() {
  if (!typedEl) return;
  const current = roles[roleIndex];

  typedEl.textContent = isDeleting
    ? current.substring(0, charIndex - 1)
    : current.substring(0, charIndex + 1);

  isDeleting ? charIndex-- : charIndex++;

  let delay = isDeleting ? 55 : 95;

  if (!isDeleting && charIndex === current.length) {
    delay = 1800;
    isDeleting = true;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 280;
  }
  setTimeout(typeEffect, delay);
}

document.addEventListener('DOMContentLoaded', () => setTimeout(typeEffect, 900));


/* ── 4. Scroll reveal (IntersectionObserver) ── */
const revealTargets = document.querySelectorAll(
  '.skill-category, .about-grid, .contact-grid, .contact-card, .soft-skill-card, .section-header'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealTargets.forEach(el => revealObs.observe(el));


/* ── 5. Skill bar fill animation ── */
const bars = document.querySelectorAll('.bar-fill');

const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.width + '%';
      barObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

bars.forEach(b => barObs.observe(b));


/* ── 6. Contact form ── */
const form      = document.getElementById('contact-form');
const status    = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = document.getElementById('fname').value.trim();
    const email   = document.getElementById('femail').value.trim();
    const message = document.getElementById('fmessage').value.trim();

    if (!name || !email || !message) {
      status.textContent = 'Please fill in all required fields.';
      status.className   = 'form-status error';
      return;
    }

    const btn = form.querySelector('.submit-btn');
    btn.textContent = 'Sending...';
    btn.disabled    = true;

    setTimeout(() => {
      status.textContent = 'Message sent successfully. I will get back to you soon.';
      status.className   = 'form-status success';
      form.reset();
      btn.innerHTML = 'Send Message &nbsp;<i class="fas fa-paper-plane"></i>';
      btn.disabled  = false;
      setTimeout(() => { status.className = 'form-status'; }, 5000);
    }, 1400);
  });
}


/* ── 7. Smooth scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
