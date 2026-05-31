(function () {
  const depth = document.body.dataset.depth === "1" ? "../" : "";
  const page = document.body.dataset.page;
  const links = [
    ["home", "Home", "index.html"],
    ["about", "About", "about.html"],
    ["skills", "Skills", "skills.html"],
    ["projects", "Projects", "projects.html"],
    ["experience", "Experience", "experience.html"],
    ["education", "Education", "pages/education.html"],
    ["contact", "Contact", "contact.html"]
  ];

  const href = (path) => depth + path;
  const header = document.querySelector("[data-header]");
  if (header) {
    header.innerHTML = `
      <nav class="nav-shell" aria-label="Primary navigation">
        <a class="brand" href="${href("index.html")}" aria-label="Santhosh B home">
          <span class="brand-mark">SB</span><span>Santhosh B</span>
        </a>
        <div class="nav-links" data-nav-links>
          ${links.map(([key, label, path]) => `<a class="${page === key ? "is-active" : ""}" href="${href(path)}">${label}</a>`).join("")}
        </div>
        <div class="nav-actions">
          <button class="icon-btn" data-theme-toggle aria-label="Toggle theme"><i class="fa-solid fa-circle-half-stroke"></i></button>
          <button class="menu-toggle" data-menu-toggle aria-label="Open menu"><i class="fa-solid fa-bars"></i></button>
        </div>
      </nav>`;
  }

  const footer = document.querySelector("[data-footer]");
  if (footer) {
    footer.innerHTML = `
      <div class="footer-shell">
        <span>© ${new Date().getFullYear()} Santhosh B. Built with HTML, CSS, and JavaScript.</span>
        <div class="footer-links">
          <a href="mailto:santhoshb7744@gmail.com" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>
          <a href="https://github.com/sannthosh-wq" target="_blank" rel="noreferrer" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
          <a href="https://www.linkedin.com/in/santhosh-b-7674b63ba/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i class="fa-brands fa-linkedin"></i></a>
        </div>
      </div>`;
  }
})();
