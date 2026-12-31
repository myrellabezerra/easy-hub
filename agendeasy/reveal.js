// Blocos aparecem suavemente conforme a rolagem
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove("waiting");
    observer.unobserve(entry.target);
  }), { threshold: 0.12 });
  document.querySelectorAll(".row, .plan, .soon, .closing").forEach((el) => {
    el.classList.add("reveal");
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("waiting"); observer.observe(el); }
  });
}

// O painel da abertura "deita" e fica de frente conforme a rolagem
const showcase = document.querySelector(".showcase");
const flatten = () => showcase.classList.toggle("flat", scrollY > 160);
addEventListener("scroll", flatten, { passive: true });
flatten();
document.querySelectorAll(".tile").forEach((el) => el.classList.add("reveal"));
