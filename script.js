/* Typing Effect */
const text = "Front-End Developer • JavaScript Enthusiast 🚀";
let i = 0;

function typeEffect() {
  if (i < text.length) {
    document.getElementById("typing").textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 80);
  }
}
typeEffect();

/* Reveal on Scroll */
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

reveals.forEach(el => observer.observe(el));

/* Scroll Progress */
window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  document.getElementById("progress").style.width =
    (scrollTop / height) * 100 + "%";
});

/* Button Scroll */
function scrollToProjects() {
  document.getElementById("projects").scrollIntoView();
}
