// VanillaTilt for interactive cards
VanillaTilt.init(document.querySelectorAll(".card"), {
  max: 15,
  speed: 300,
  glare: true,
  "max-glare": 0.2,
});

// Fade-in animation on load
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".card").forEach((card, i) => {
    card.style.opacity = 0;
    card.style.transform = "translateY(30px)";
    setTimeout(() => {
      card.style.transition = "all 0.6s ease";
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }, i * 200); // staggered animation
  });
});
