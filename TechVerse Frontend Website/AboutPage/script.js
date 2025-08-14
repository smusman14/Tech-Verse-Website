// Scroll animation for About section
document.addEventListener("DOMContentLoaded", () => {
  const aboutSection = document.querySelector('.about');
  aboutSection.style.opacity = '0';
  aboutSection.style.transform = 'translateY(50px)';
  aboutSection.style.transition = 'all 0.6s ease-out';

  const showSection = () => {
    aboutSection.style.opacity = '1';
    aboutSection.style.transform = 'translateY(0)';
  };

  window.addEventListener('scroll', showSection);
  showSection();

  // Mobile menu toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
});
