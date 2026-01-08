document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".animar-scroll", {
    scrollTrigger: {
      trigger: ".animar-scroll",
      start: "top 80%",
      toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 80,
    duration: 1
  });
});