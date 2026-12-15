/* ===== EDIT YOUR LINKS HERE ===== */
const LINKS = {
  bts:  "https://www.instagram.com/btsofkizila?lqvp=bGVrcHRyNXl4c2Fi",   // BTS of Kizila page
  main: "https://www.instagram.com/kizila.in?lqvp=MTkyeWZjcGVkNGdjbw==", // main Kizila page
  ecom: "https://www.instagram.com/kizila_ecom?lqvp=MXBpMzd4bjh0MXlqbg==",       // Kizila Ecom
  travel: "https://www.instagram.com/ourindiatravel?cnvx=MTFmNXliOWFkMTMzbA=="    // Our India Travels
};

/* Members: paste each person's portfolio link between the quotes */
const MEMBERS = {
  yusuf: "yusuf-islam.html"   // Yusuf Islam portfolio page (file in this folder)
};
/* ================================ */
document.documentElement.classList.add("js");
document.querySelectorAll("[data-ig]").forEach(a => a.href = LINKS[a.dataset.ig]);
document.querySelectorAll("[data-member]").forEach(a => {
  const url = MEMBERS[a.dataset.member];
  if (url) a.href = url; else a.removeAttribute("target");
});
document.getElementById("yr").textContent = new Date().getFullYear();

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// fade-in on scroll (with small stagger) + count-up numbers + timeline line
const countUp = (el) => {
  const to = +el.dataset.count; let n = 0;
  if (reduce) { el.textContent = to; return; }
  const step = () => { n += Math.max(1, to / 40); if (n >= to) { el.textContent = to; return; } el.textContent = Math.floor(n); requestAnimationFrame(step); };
  step();
};
const io = new IntersectionObserver(items => items.forEach(i => {
  if (!i.isIntersecting) return;
  i.target.classList.add("in");
  i.target.querySelectorAll("[data-count]").forEach(countUp);
  io.unobserve(i.target);
}), { threshold: .15 });
document.querySelectorAll(".rv, .tl").forEach((el, k) => { el.style.transitionDelay = (k % 3) * .1 + "s"; io.observe(el); });

if (!reduce) {
  const bar = document.getElementById("prog");
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")";
    document.querySelectorAll(".blob").forEach((b, i) => b.style.translate = "0 " + (scrollY * (i ? -.06 : .08)) + "px");
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    // glow follows the mouse
    const g = document.getElementById("glow"); let x = 0, y = 0, gx = 0, gy = 0;
    addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; });
    (function f() { gx += (x - gx) * .12; gy += (y - gy) * .12; g.style.transform = "translate(" + gx + "px," + gy + "px)"; requestAnimationFrame(f); })();
    // cards tilt in 3D
    document.querySelectorAll(".tilt").forEach(c => {
      c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; c.style.transform = "perspective(700px) rotateY(" + px * 8 + "deg) rotateX(" + -py * 8 + "deg) translateY(-4px)"; });
      c.addEventListener("pointerleave", () => c.style.transform = "");
    });
    // buttons lean toward the mouse
    document.querySelectorAll(".mag").forEach(b => {
      b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * .15 + "px," + (e.clientY - r.top - r.height / 2) * .25 + "px)"; });
      b.addEventListener("pointerleave", () => b.style.transform = "");
    });
  }
}
