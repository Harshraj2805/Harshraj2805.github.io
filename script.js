// Tamari details ahi lakho. Khali rakhsho to e link site par nahi dekhay.
const PROFILE = {
  email: 'harshrajmahida9@gmail.com',     // 'name@gmail.com'
  linkedin: 'https://www.linkedin.com/in/mahida-harshrajsinh-8a0299401',  // 'https://www.linkedin.com/in/your-id'
  resume: ''     // 'resume.pdf' (file ne index.html ni baju ma muko)
};
document.querySelectorAll('[data-link]').forEach(a => {
  const key = a.dataset.link, value = PROFILE[key];
  if (!value) return;
  a.href = key === 'email' ? 'mailto:' + value : value;
  if (key === 'email') a.querySelector('b').textContent = value;
  a.hidden = false;
});

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll karta project chart ane steps animate thay
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); }
  }), { threshold: 0.3 });
  document.querySelectorAll('.project-art, .journey-steps').forEach(el => io.observe(el));
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
});
