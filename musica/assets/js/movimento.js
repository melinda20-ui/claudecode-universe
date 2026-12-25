/* Movimento do site da Mila (24/12/2026). Roda depois do site.js.
   Sem JavaScript ou com "reduzir movimento" ligado, todo o conteúdo aparece normal. */
(function () {
  "use strict";
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouseFino = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const https = u => /^https:\/\//i.test(u || "") ? u : "";

  /* ---------- Palco 3D nas páginas internas ---------- */
  const interna = document.querySelector(".pagina-topo"), ensaio = document.querySelector(".ea-hero");
  if (interna) interna.dataset.palco = "interna"; else if (ensaio) ensaio.dataset.palco = "gemas";

  /* ---------- Discos em 3D (página inicial) ---------- */
  const montarDiscos = () => $$("[data-discos]").forEach(velho => {
    const el = velho.cloneNode(false); velho.replaceWith(el);
    const ep = (window.MK || {}).ep; if (!ep) return;
    const lista = [...(ep.outras || []), ...ep.faixas.filter(f => f.lancada)];
    if (!lista.length) return;
    const botoes = f => [["ouvir", "Ouvir agora"], ["spotify", "Spotify"], ["apple", "Apple Music"], ["video", "Ver vídeo"], ["letra", "Letra"]]
      .filter(([k]) => https(f[k])).map(([k, t], i) => `<a class="btn ${i ? "btn-line" : "btn-red"} btn-sm" href="${esc(f[k])}" target="_blank" rel="noopener">${t}</a>`).join("");
    el.innerHTML = `<div class="discos-palco" role="group" aria-roledescription="carrossel" aria-label="Músicas lançadas">${lista.map((f, i) =>
      `<button type="button" class="disco" data-i="${i}" aria-label="${esc(f.titulo)}"><img src="${esc(f.capa)}" alt="" loading="lazy" draggable="false"></button>`).join("")}</div>
      <div class="discos-info"><button type="button" class="seta" data-dir="-1" aria-label="Música anterior">←</button>
      <div aria-live="polite"><h3></h3><p></p><div class="acoes"></div></div>
      <button type="button" class="seta" data-dir="1" aria-label="Próxima música">→</button></div>`;
    const palco = el.querySelector(".discos-palco"), discos = $$(".disco", el), info = el.querySelector("[aria-live]");
    let atual = 0;
    function ir(i) {
      atual = (i + lista.length) % lista.length;
      discos.forEach((d, k) => {
        let n = k - atual; if (n > lista.length / 2) n -= lista.length; if (n < -lista.length / 2) n += lista.length;
        const a = Math.abs(n), s = Math.sign(n);
        d.style.transform = `translate(-50%,-50%) translateX(${s * (a ? 38 + a * 30 : 0)}%) translateZ(${-a * 150}px) rotateY(${-s * Math.min(a, 1) * 52}deg)`;
        d.style.zIndex = 20 - a; d.style.opacity = a > 2 ? 0 : 1; d.style.pointerEvents = a > 2 ? "none" : ""; d.style.setProperty("--sombra", a ? 0.35 + a * 0.12 : 0);
        d.tabIndex = a ? -1 : 0; if (a) d.removeAttribute("aria-current"); else d.setAttribute("aria-current", "true");
      });
      const f = lista[atual];
      info.querySelector("h3").textContent = f.titulo;
      info.querySelector("p").textContent = f.lancamento ? "Lançamento: " + f.lancamento : "";
      info.querySelector(".acoes").innerHTML = botoes(f);
    }
    let x0 = null, arrastou = false;
    palco.addEventListener("pointerdown", e => { x0 = e.clientX; arrastou = false; });
    addEventListener("pointerup", e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { arrastou = true; ir(atual + (dx < 0 ? 1 : -1)); } });
    addEventListener("pointercancel", () => { x0 = null; });
    el.addEventListener("click", e => {
      const s = e.target.closest(".seta"), d = e.target.closest(".disco");
      if (s) return ir(atual + +s.dataset.dir);
      if (d && !arrastou) { const i = +d.dataset.i; if (i !== atual) ir(i); else { const a = info.querySelector("a"); if (a) a.click(); } }
      arrastou = false;
    });
    palco.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); ir(atual + d); discos[atual].focus({ preventScroll: true }); } });
    ir(0);
  });
  montarDiscos();
  document.addEventListener("mk:musicas", montarDiscos);

  /* ---------- Ingresso: vira e mostra o QR Code ---------- */
  $$("[data-bilhete]").forEach(b => {
    const virar = document.querySelector("[data-virar]"), frente = b.querySelector(".bilhete-frente"), verso = b.querySelector(".bilhete-verso");
    verso.inert = true;
    virar.hidden = false;
    virar.addEventListener("click", () => {
      const v = b.classList.toggle("virado"); frente.inert = v; verso.inert = !v;
      virar.setAttribute("aria-pressed", String(v)); virar.textContent = v ? "Ver a frente" : "Ver o QR Code";
    });
  });

  if (calmo) return;

  /* ---------- Entrada dos blocos ao rolar ---------- */
  const alvos = $$("main .titulo, main .intro, main .card, main .evento, main .faixa, main .video, main .cta-faixa, main form, .ea-ingresso, .ea-plateia, .sobre-foto, .sobre-texto, .divulga-video, [data-entra]")
    .filter(e => !e.closest(".abertura, .pagina-topo, .ea-hero, .carrossel-trilho") && !e.parentElement.closest(".card, .cta-faixa, form"));
  const ver = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; ver.unobserve(e.target);
    const irmaos = [...e.target.parentElement.children].filter(x => x.classList.contains("mv")), i = Math.min(5, Math.max(0, irmaos.indexOf(e.target)));
    e.target.style.transitionDelay = i * 70 + "ms"; e.target.classList.add("mv-on");
    setTimeout(() => { e.target.classList.remove("mv", "mv-alto", "mv-on"); e.target.style.transitionDelay = ""; }, 1100 + i * 70);
  }), { rootMargin: "0px 0px -8% 0px" });
  alvos.forEach(e => { if (e.getBoundingClientRect().top > innerHeight * 0.92) { e.classList.add("mv"); if (e.offsetHeight > 480) e.classList.add("mv-alto"); ver.observe(e); } });

  /* ---------- Valores ligados à rolagem (--p de 0 a 1), sem prender a página ---------- */
  const rolantes = $$("[data-rola]"); let pedido = 0;
  function rolar() {
    pedido = 0;
    rolantes.forEach(el => {
      const c = el.getBoundingClientRect(); if (c.bottom < -200 || c.top > innerHeight + 200) return;
      const p = el.dataset.rola === "fixo" ? -c.top / Math.max(1, c.height - innerHeight) : (innerHeight - c.top) / (innerHeight + c.height);
      el.style.setProperty("--p", limitar(p, 0, 1).toFixed(4));
    });
  }
  const pedir = () => { if (!pedido) pedido = requestAnimationFrame(rolar); };
  addEventListener("scroll", pedir, { passive: true }); addEventListener("resize", pedir); rolar();

  /* ---------- Inclinação 3D com o mouse ---------- */
  if (mouseFino) $$(".card:not(.linhas .card), .faixa, [data-inclina]").forEach(el => {
    const f = +el.dataset.inclina || 7;
    el.classList.add("inclina");
    el.addEventListener("pointermove", e => {
      const c = el.getBoundingClientRect(), x = (e.clientX - c.left) / c.width - 0.5, y = (e.clientY - c.top) / c.height - 0.5;
      el.style.setProperty("--ry", (x * f).toFixed(2) + "deg"); el.style.setProperty("--rx", (-y * f).toFixed(2) + "deg");
      el.style.setProperty("--lx", ((x + 0.5) * 100).toFixed(0) + "%"); el.style.setProperty("--ly", ((y + 0.5) * 100).toFixed(0) + "%");
    });
    el.addEventListener("pointerleave", () => { el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); });
  });
})();
