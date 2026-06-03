// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
menuToggle?.addEventListener('click', () => navLinks.classList.toggle('active'));
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('active'))
);

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Form — envia para WhatsApp com mensagem pré-programada
const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('msg').value.trim();
  if (!nome || !email || !msg) {
    feedback.textContent = 'Preencha todos os campos.';
    feedback.style.color = '#ff6b6b';
    return;
  }
  const text = `Olá! Meu nome é ${nome}.\nEmail: ${email}\n\n${msg}`;
  const url = `https://wa.me/5547999259844?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  feedback.textContent = 'Abrindo WhatsApp...';
  feedback.style.color = '';
  form.reset();
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();
