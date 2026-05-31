(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    document.querySelectorAll(".reveal").forEach((el) => {
      el.style.opacity = 1;
      el.style.transform = "none";
    });
    return;
  }

  if (window.gsap) {
    gsap.registerPlugin(window.ScrollTrigger);
    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 86%" }
      });
    });

    gsap.utils.toArray("[data-counter]").forEach((el) => {
      const end = Number(el.dataset.counter || 0);
      const state = { value: 0 };
      gsap.to(state, {
        value: end,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate: () => { el.textContent = Math.round(state.value).toLocaleString(); }
      });
    });

    gsap.utils.toArray(".project-preview, .project-media").forEach((el) => {
      gsap.to(el, {
        yPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true }
      });
    });
  } else {
    document.querySelectorAll(".reveal").forEach((el) => {
      el.style.opacity = 1;
      el.style.transform = "none";
    });
  }

  if (window.VanillaTilt) {
    VanillaTilt.init(document.querySelectorAll("[data-tilt], .skill-card"), {
      max: 10,
      speed: 500,
      glare: true,
      "max-glare": 0.18
    });
  }
})();
