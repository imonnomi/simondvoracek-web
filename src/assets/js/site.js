// Home slideshow
(function () {
  const root = document.querySelector("[data-slideshow]");
  if (!root) return;
  const slides = [...root.querySelectorAll(".slide")];
  const dots = [...root.querySelectorAll("[data-dot]")];
  const caption = root.querySelector("[data-caption]");
  const title = root.querySelector("[data-caption-title]");
  const dir = root.querySelector("[data-caption-dir]");
  const count = root.querySelector("[data-count]");
  if (slides.length < 2) return;
  const pad = (n) => String(n).padStart(2, "0");
  let i = 0;
  let timer;
  function show(n) {
    slides[i].classList.remove("is-active");
    dots[i] && dots[i].classList.remove("is-active");
    i = (n + slides.length) % slides.length;
    const s = slides[i];
    s.classList.add("is-active");
    dots[i] && dots[i].classList.add("is-active");
    title.textContent = s.dataset.title;
    dir.textContent = s.dataset.dir;
    caption.href = s.dataset.href;
    count.textContent = pad(i + 1) + " / " + pad(slides.length);
  }
  // Always advance; with "reduce motion" the CSS simply drops the fade.
  const interval = Number(root.dataset.interval) || 5000;
  function start() { clearInterval(timer); timer = setInterval(() => show(i + 1), interval); }
  dots.forEach((d) => d.addEventListener("click", () => { show(Number(d.dataset.dot)); start(); }));
  document.addEventListener("visibilitychange", () => document.hidden ? clearInterval(timer) : start());
  start();
})();

// Vimeo: load the player only when clicked
document.querySelectorAll("[data-vimeo]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.vimeo;
    const iframe = document.createElement("iframe");
    iframe.src = `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`;
    iframe.allow = "autoplay; fullscreen; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.title = btn.getAttribute("aria-label") || "Video";
    btn.replaceChildren(iframe);
    btn.style.cursor = "default";
  }, { once: true });
});

// Close the mobile menu after picking an item
document.querySelectorAll(".nav-burger a").forEach((a) =>
  a.addEventListener("click", () => a.closest("details").removeAttribute("open"))
);
