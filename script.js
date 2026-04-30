// Typing effect
const roles = [
  "Data Analyst 📊",
  "AI / ML Developer 🤖",
  "Business Analysis Consultant 💼",
  "Python & SQL Expert 🐍",
  "Power BI Storyteller 📈"
];
let r = 0, c = 0, deleting = false;
const typed = document.getElementById("typed-text");

function type() {
  const current = roles[r];
  typed.textContent = current.substring(0, c);
  if (!deleting && c < current.length) { c++; setTimeout(type, 90); }
  else if (deleting && c > 0) { c--; setTimeout(type, 40); }
  else {
    deleting = !deleting;
    if (!deleting) r = (r + 1) % roles.length;
    setTimeout(type, 1200);
  }
}
type();

// Hamburger menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => navLinks.classList.toggle("active"));
document.querySelectorAll(".nav-links a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("active"))
);

// Animate skill bars on scroll
const fills = document.querySelectorAll(".fill");
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.width;
    }
  });
}, { threshold: 0.4 });
fills.forEach(f => observer.observe(f));

// Back to top
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 400 ? "block" : "none";
});
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form (front-end only)
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("formStatus").textContent =
    "✅ Thanks! Your message has been captured. (Connect a backend or Formspree to actually send it.)";
  e.target.reset();
});
