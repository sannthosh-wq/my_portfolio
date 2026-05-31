(function () {
  const canvas = document.querySelector("[data-particles]");
  const spotlight = document.querySelector("[data-spotlight]");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const particles = [];
  const total = 70;

  const resize = () => {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  };

  const seed = () => {
    particles.length = 0;
    for (let i = 0; i < total; i += 1) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 2.4 + 0.8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        color: Math.random() > 0.5 ? "#00d4ff" : "#ff00ea"
      });
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
      if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.55;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  };

  window.addEventListener("resize", () => {
    resize();
    seed();
  });
  window.addEventListener("mousemove", (event) => {
    spotlight?.style.setProperty("--x", `${event.clientX}px`);
    spotlight?.style.setProperty("--y", `${event.clientY}px`);
  });

  resize();
  seed();
  draw();
})();
