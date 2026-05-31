(function () {
  const doc = document.documentElement;
  const body = document.body;
  const header = document.querySelector("[data-header]");
  const navLinks = document.querySelector("[data-nav-links]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const progress = document.querySelector(".scroll-progress");
  const backTop = document.querySelector("[data-back-top]");
  const form = document.querySelector("[data-contact-form]");

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") body.classList.add("light-mode");

  window.addEventListener("load", () => {
    document.querySelector(".loader")?.classList.add("is-hidden");
    body.classList.add("is-ready");
  });

  menuToggle?.addEventListener("click", () => navLinks?.classList.toggle("is-open"));
  navLinks?.addEventListener("click", (event) => {
    if (event.target.matches("a")) navLinks.classList.remove("is-open");
  });

  themeToggle?.addEventListener("click", () => {
    body.classList.toggle("light-mode");
    localStorage.setItem("theme", body.classList.contains("light-mode") ? "light" : "dark");
  });

  const onScroll = () => {
    const top = window.scrollY;
    const max = doc.scrollHeight - window.innerHeight;
    header?.classList.toggle("is-scrolled", top > 18);
    backTop?.classList.toggle("is-visible", top > 600);
    if (progress) progress.style.width = `${Math.min(100, (top / max) * 100)}%`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  if (window.Typed && document.querySelector("#typed-role")) {
    new Typed("#typed-role", {
      strings: ["Full Stack Developer", "Prompt Engineer", "AIML Student", "Backend Developer"],
      typeSpeed: 58,
      backSpeed: 34,
      backDelay: 1300,
      loop: true
    });
  }

  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector("[data-form-status]");
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    status.className = "form-status";
    if (name.length < 2 || !validEmail || message.length < 10) {
      status.textContent = "Please enter a valid name, email, and message.";
      status.classList.add("is-error");
      return;
    }
    status.textContent = "Message validated. Please send it through your preferred email app.";
    status.classList.add("is-success");
    window.location.href = `mailto:santhoshb7744@gmail.com?subject=${encodeURIComponent("Portfolio Contact from " + name)}&body=${encodeURIComponent(message + "\n\nFrom: " + email)}`;
  });
})();
