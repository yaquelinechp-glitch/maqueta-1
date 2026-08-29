const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => nav.classList.toggle('open'));

nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contactForm');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (form.checkValidity()) {
    document.getElementById('formStatus').hidden = false;
    form.reset();
  } else {
    form.reportValidity();
  }
});
