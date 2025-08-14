// Toggle mobile menu
document.querySelector('.hamburger').addEventListener('click', () => {
  document.querySelector('nav ul').classList.toggle('show');
});

// Smooth scroll for internal links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href.startsWith("#")) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
      document.querySelector('nav ul').classList.remove('show'); // close menu
    }
  });
});

// Active page highlight
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll("nav a").forEach(link => {
  if (link.getAttribute("href").includes(currentPage)) {
    link.classList.add("active");
  }
});

// Hero button scroll
document.getElementById('exploreBtn')?.addEventListener('click', () => {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
});

// Contact form
document.querySelector('form')?.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = this.querySelector('#name').value;
  const email = this.querySelector('#email').value;
  const message = this.querySelector('#message').value;

  if (name && email && message) {
    alert(`Thanks, ${name}! We'll get back to you soon.`);
    this.reset();
  } else {
    alert('Please fill in all fields before submitting.');
  }
});
