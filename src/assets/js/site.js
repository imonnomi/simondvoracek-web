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

// Lightbox: click a still to see it large; arrows / swipe to move, Esc or click to close
(() => {
  const imgs = [...document.querySelectorAll(".lead-frame img, .frames img, .comm img")];
  if (!imgs.length) return;
  const biggest = (img) => {
    const pic = img.closest("picture");
    const set = (pic && pic.querySelector('source[type="image/webp"]')?.srcset) || img.srcset;
    if (!set) return img.currentSrc || img.src;
    return set.split(",").map((s) => s.trim().split(/\s+/)).sort((a, b) => parseInt(b[1]) - parseInt(a[1]))[0][0];
  };
  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.hidden = true;
  box.innerHTML = '<img alt=""><button class="lb-btn lb-prev" type="button" aria-label="Previous">&larr;</button><button class="lb-btn lb-next" type="button" aria-label="Next">&rarr;</button><button class="lb-btn lb-close" type="button" aria-label="Close">&times;</button><span class="lb-count"></span>';
  document.body.append(box);
  const big = box.querySelector("img"), count = box.querySelector(".lb-count");
  let i = 0;
  const show = (n) => {
    i = (n + imgs.length) % imgs.length;
    big.src = biggest(imgs[i]);
    count.textContent = `${String(i + 1).padStart(2, "0")} / ${String(imgs.length).padStart(2, "0")}`;
    [i - 1, i + 1].forEach((k) => { const p = new Image(); p.src = biggest(imgs[(k + imgs.length) % imgs.length]); });
  };
  const open = (n) => { show(n); box.hidden = false; document.documentElement.classList.add("lb-open"); };
  const close = () => { box.hidden = true; document.documentElement.classList.remove("lb-open"); };
  imgs.forEach((img, n) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", (e) => { e.preventDefault(); open(n); });
  });
  box.querySelector(".lb-prev").addEventListener("click", (e) => { e.stopPropagation(); show(i - 1); });
  box.querySelector(".lb-next").addEventListener("click", (e) => { e.stopPropagation(); show(i + 1); });
  box.addEventListener("click", close);
  big.addEventListener("click", (e) => { e.stopPropagation(); show(i + 1); });
  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(i + 1);
    if (e.key === "ArrowLeft") show(i - 1);
  });
  let x0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
  });
})();
