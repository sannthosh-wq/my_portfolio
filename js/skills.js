(function () {
  const root = document.querySelector("#skills-root");
  if (!root) return;
  const groups = [
    ["Frontend", [
      ["HTML5", "devicon-html5-plain colored", 94],
      ["CSS3", "devicon-css3-plain colored", 90],
      ["JavaScript", "devicon-javascript-plain colored", 86]
    ]],
    ["Backend", [
      ["Python", "devicon-python-plain colored", 88],
      ["FastAPI", "devicon-fastapi-plain colored", 82]
    ]],
    ["Database", [
      ["MySQL", "devicon-mysql-plain colored", 84],
      ["PostgreSQL", "devicon-postgresql-plain colored", 80]
    ]],
    ["Tools", [
      ["Git", "devicon-git-plain colored", 86],
      ["GitHub", "devicon-github-original", 84],
      ["Postman", "devicon-postman-plain colored", 78]
    ]]
  ];

  root.innerHTML = groups.map(([name, skills]) => `
    <section class="skill-category reveal">
      <h2>${name}</h2>
      <div class="skill-grid">
        ${skills.map(([title, icon, level]) => `
          <article class="glass-card skill-card" data-tilt>
            <div class="skill-icon"><i class="${icon}"></i></div>
            <h3>${title}</h3>
            <p>${level}% working confidence</p>
            <div class="progress-track" aria-label="${title} progress"><span class="progress-fill" style="--level:${level}%"></span></div>
          </article>
        `).join("")}
      </div>
    </section>
  `).join("");
})();
