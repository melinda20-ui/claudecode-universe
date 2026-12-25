/* Roda de fotos, trilhos em 3D, inclinação e entradas. Sem este arquivo o conteúdo continua todo na página. */
(function () {
  "use strict";
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lim = (v, a, b) => Math.min(b, Math.max(a, v));

  /* Menu fecha ao escolher */
  const menu = document.querySelector(".menu");
  menu.addEventListener("click", e => { if (e.target.closest("a")) menu.open = false; });
  document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") menu.open = false; });

  /* Roda de fotos */
  const roda = document.querySelector("[data-roda]"), eixo = roda.firstElementChild, fotos = $$(".foto", roda), passo = 360 / fotos.length;
  fotos.forEach((f, i) => f.style.setProperty("--i", i));
  let mao = 0, alvo = 0, rol = 0, g = null, id = 0;
  function pintar() {
    id = 0;
    const fim = alvo + rol; mao = g === null || calmo ? fim : g + (fim - g) * 0.14; g = mao;
    eixo.style.setProperty("--g", g.toFixed(2) + "deg");
    fotos.forEach((f, i) => { const c = Math.cos((i * passo + g) * Math.PI / 180); f.style.setProperty("--s", lim(0.5 - c * 0.55, 0, 0.72).toFixed(2)); f.style.pointerEvents = c > 0.3 ? "" : "none"; });
    if (Math.abs(fim - g) > 0.05) id = requestAnimationFrame(pintar);
  }
  const pedirRoda = () => { if (!id) id = requestAnimationFrame(pintar); };
  const encaixar = () => { alvo = Math.round((alvo + rol) / passo) * passo - rol; pedirRoda(); };
  let x0 = null, a0 = 0, arrastou = false;
  roda.addEventListener("pointerdown", e => { x0 = e.clientX; a0 = alvo; arrastou = false; });
  addEventListener("pointermove", e => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 6) arrastou = true; alvo = a0 + d * 0.28; pedirRoda(); });
  const solta = () => { if (x0 === null) return; x0 = null; if (arrastou) encaixar(); };
  addEventListener("pointerup", solta); addEventListener("pointercancel", solta);
  roda.addEventListener("click", e => { if (arrastou) { e.preventDefault(); arrastou = false; } });
  roda.addEventListener("dragstart", e => e.preventDefault());
  $$("[data-gira]").forEach(b => b.addEventListener("click", () => { alvo -= +b.dataset.gira * passo; encaixar(); }));
  fotos.forEach((f, i) => f.addEventListener("focus", () => { if (!f.matches(":focus-visible")) return; let d = -i * passo - (alvo + rol); d = ((d + 180) % 360 + 360) % 360 - 180; alvo += d; pedirRoda(); }));
  pedirRoda();

  /* Trilhos: cada cartão vira conforme a distância do centro da tela */
  const trilhos = $$("[data-trilho]");
  function virar(t) {
    const cs = [...t.children].map(c => [c, c.offsetLeft - t.scrollLeft + c.offsetWidth / 2]), m = innerWidth / 2;
    cs.forEach(([c, x]) => { const n = lim((x - m) / m, -1.3, 1.3), k = Math.sign(n) * Math.max(0, Math.abs(n) - 0.35); c.style.setProperty("--ry", (-k * 34).toFixed(1) + "deg"); c.style.setProperty("--tz", (-Math.abs(k) * 70).toFixed(0) + "px"); });
  }
  if (!calmo) trilhos.forEach(t => { let q = 0; const f = () => { if (!q) q = requestAnimationFrame(() => { q = 0; virar(t); }); }; t.addEventListener("scroll", f, { passive: true }); addEventListener("resize", f); f(); });
  if (calmo) return;

  /* A rolagem da página também gira a roda */
  const rolar = () => { const c = roda.getBoundingClientRect(); if (c.bottom < 0 || c.top > innerHeight || x0 !== null) return; rol = (0.5 - (c.top + c.height / 2) / innerHeight) * -70; pedirRoda(); };
  addEventListener("scroll", rolar, { passive: true }); rolar();

  /* Inclinação com o mouse */
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) $$(".pack,[data-inclina]").forEach(el => {
    el.addEventListener("pointermove", e => { const c = el.getBoundingClientRect(); el.style.setProperty("--ry", ((e.clientX - c.left) / c.width - 0.5) * 16 + "deg"); el.style.setProperty("--rx", (0.5 - (e.clientY - c.top) / c.height) * 12 + "deg"); });
    el.addEventListener("pointerleave", () => { el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); });
  });

  /* Entradas */
  const ver = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; ver.unobserve(e.target); e.target.classList.add("mv-on"); setTimeout(() => e.target.classList.remove("mv", "mv-on"), 1100); }), { rootMargin: "0px 0px -6% 0px" });
  $$(".sec-head,.lede,.niches,.pack,.about>*,.contact").forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add("mv"); ver.observe(e); } });
})();
