// Practical 5 – Personal Portfolio Interactions

const themeToggle = document.getElementById("theme-toggle");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");
const yearSpan = document.getElementById("year");

// Keep copyright year current
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

// Theme toggle with localStorage persistence
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Light" : "Dark";
}

const savedTheme = localStorage.getItem("portfolio-theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("portfolio-theme", nextTheme);
  applyTheme(nextTheme);
});

// Mobile navigation toggle
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Contact form validation & feedback
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("c-name").value.trim();
  const email = document.getElementById("c-email").value.trim();
  const message = document.getElementById("c-message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    showFeedback("Please fill in your name, email address, and message.", "err");
    return;
  }

  if (!emailPattern.test(email)) {
    showFeedback("Please enter a valid email address.", "err");
    return;
  }

  showFeedback(`Thanks, ${name}! Your message has been validated and is ready to send.`, "ok");
  contactForm.reset();
});

function showFeedback(text, type) {
  formFeedback.textContent = text;
  formFeedback.className = `form-feedback ${type}`;
  formFeedback.hidden = false;
}
