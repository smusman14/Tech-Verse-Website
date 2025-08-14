document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const responseBox = document.getElementById("form-response");
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  // Contact form
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      responseBox.style.color = "red";
      responseBox.textContent = "Please fill out all fields.";
      return;
    }

    responseBox.style.color = "green";
    responseBox.textContent = "Thanks for contacting us! We'll get back to you soon.";
    form.reset();
  });

  // Hamburger menu toggle
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
});
