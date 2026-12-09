(function () {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  const stored = localStorage.getItem("pulp-theme");
  const dark = stored ? stored === "dark" : true;
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
  if (btn) btn.textContent = dark ? "🌙" : "☀️";

  btn?.addEventListener("click", () => {
    const nextDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextDark);
    root.classList.toggle("light", !nextDark);
    localStorage.setItem("pulp-theme", nextDark ? "dark" : "light");
    btn.textContent = nextDark ? "🌙" : "☀️";
  });

  const knobs = document.querySelectorAll(".knob");
  knobs.forEach((k, i) => {
    const base = parseFloat(getComputedStyle(k).getPropertyValue("--rot")) || 0;
    setInterval(() => {
      const wobble = base + Math.sin(Date.now() / 900 + i) * 8;
      k.style.setProperty("--rot", wobble + "deg");
    }, 80);
  });
})();
