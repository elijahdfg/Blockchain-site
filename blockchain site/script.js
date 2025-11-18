// FADE-IN PAGE
window.onload = () => {
    document.body.style.opacity = 1;
};

// DARK MODE TOGGLE
const toggle = document.getElementById("themeToggle");
if(toggle){
  toggle.addEventListener("click", () => {
      document.body.classList.toggle("light");
      toggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
  });
}

// GSAP Reveal
gsap.utils.toArray(".reveal").forEach((el) => {
  gsap.fromTo(el, 
    { opacity: 0, y: 40 },
    { 
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    }
  );
});
