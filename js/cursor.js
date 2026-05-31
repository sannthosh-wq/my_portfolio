(function () {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!dot || !ring || window.matchMedia("(pointer: coarse)").matches) return;

  let rx = 0;
  let ry = 0;
  let tx = 0;
  let ty = 0;

  window.addEventListener("mousemove", (event) => {
    tx = event.clientX;
    ty = event.clientY;
    dot.style.left = `${tx}px`;
    dot.style.top = `${ty}px`;
  });

  const loop = () => {
    rx += (tx - rx) * 0.18;
    ry += (ty - ry) * 0.18;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(loop);
  };
  loop();

  document.addEventListener("mouseover", (event) => {
    if (event.target.closest("a, button, input, textarea, [data-tilt]")) ring.classList.add("is-hovering");
  });
  document.addEventListener("mouseout", (event) => {
    if (event.target.closest("a, button, input, textarea, [data-tilt]")) ring.classList.remove("is-hovering");
  });
})();
