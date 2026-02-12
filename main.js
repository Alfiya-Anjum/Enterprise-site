// main.js
// Optional: subtle mouse-follow glow for extra “alive” feeling.
// You can delete this if you don’t want it.

// main.js

// Optional: mouse-follow glow (from earlier)
const glow = document.querySelector(".mouse-glow");
window.addEventListener("mousemove", (e) => {
  if (!glow) return;
  glow.style.left = `${e.clientX - 260}px`;
  glow.style.top = `${e.clientY - 260}px`;
});

// Robot slide-in on page load
window.addEventListener("load", () => {
  const wrap = document.getElementById("robotWrap");
  if (!wrap) return;

  setTimeout(() => {
    wrap.classList.add("is-in");

    const robot = wrap.querySelector(".robot");
    if (robot) robot.classList.add("alive"); // optional bob/tilt
  }, 120);
});

