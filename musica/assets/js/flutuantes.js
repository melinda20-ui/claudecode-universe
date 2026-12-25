/* Botões flutuantes globais do site (03/12/2026): "Conheça a história" e WhatsApp da produção.
   Um arquivo só, incluído em todas as páginas públicas. Não depende do site.js.
   - Número do WhatsApp: MK.contato.whatsapp (config.js). Sem número, o botão não aparece.
   - Ficam no canto inferior direito, ACIMA das barras fixas de baixo (atalhos do celular e navegação do livro).
   - Na própria página "Construindo uma Estrela" o botão do livro não aparece.
   Patrocínio (03/12/2026): etiqueta discreta "Patrocínio: Empresas Kadosh" no canto inferior ESQUERDO,
   também acima das barras fixas. Link em PATROCINIO_URL (abre em nova aba). Para tirar, deixe PATROCINIO_URL = "". */
(function () {
  "use strict";
  const MK = window.MK || {};
  const MENSAGEM = "Olá! Conheci a Mila Kadosh pelo site e gostaria de falar com a produção.";
  const numero = String((MK.contato || {}).whatsapp || "").replace(/\D/g, "");
  const naHistoria = /construindo-uma-estrela\.html$/.test(location.pathname);
  const PATROCINIO_URL = "https://empresaskadosh.online";

  const ICONE_LIVRO = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5.5C4 4.1 5.1 3 6.5 3H19v15H6.5c-.8 0-1.5.7-1.5 1.5S5.7 21 6.5 21H19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 5.5v14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M12 7.2l.9 1.9 2.1.3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2.1-.3z" fill="#ff5a6e"/></svg>`;
  const ICONE_WHATS = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5 9.9 9.9 5.2 16 5.2s11 4.7 11 10.6-4.9 10.6-11 10.6zm6-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2l-1.1 1.3c-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.3 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z"/></svg>`;

  const css = `
  .flut{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:calc(var(--flut-base,0px) + 18px);z-index:44;display:flex;flex-direction:column;align-items:flex-end;gap:10px;pointer-events:none}
  .flut a{pointer-events:auto;display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 18px 0 14px;border-radius:999px;text-decoration:none;
    font:600 13px/1 "Inter","Segoe UI",system-ui,sans-serif;letter-spacing:.02em;white-space:nowrap;box-shadow:0 10px 30px -10px #000c;
    transition:transform .2s ease,box-shadow .2s ease,background .2s ease;-webkit-tap-highlight-color:transparent}
  .flut a:hover{transform:translateY(-2px)}
  .flut a:focus-visible{outline:2px solid #fff;outline-offset:3px}
  .flut svg{width:22px;height:22px;flex:0 0 22px}
  .flut-livro{background:#120c16e6;color:#f4eef5;border:1px solid #ff5a6e55;backdrop-filter:blur(10px)}
  .flut-livro:hover{border-color:#ff5a6e;box-shadow:0 10px 30px -10px #ff1f3d88}
  .flut-livro svg{color:#d8d2dd}
  .flut-whats{background:#25D366;color:#fff;border:1px solid #25D366}
  .flut-whats:hover{background:#1ebe5b}
  .flut-whats svg{width:24px;height:24px;flex-basis:24px}
  .flut-espaco{height:calc(var(--flut-altura,0px) + 12px)}
  .flut-patro{position:fixed;left:max(16px,env(safe-area-inset-left));bottom:calc(var(--flut-base,0px) + 18px);z-index:44;
    display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 14px 0 12px;border-radius:999px;text-decoration:none;
    background:#120c16d9;border:1px solid #ffffff1f;color:#f4eef5;backdrop-filter:blur(10px);box-shadow:0 8px 24px -12px #000c;
    font:500 11.5px/1 "Inter","Segoe UI",system-ui,sans-serif;letter-spacing:.03em;white-space:nowrap;opacity:.86;
    transition:opacity .2s ease,border-color .2s ease,transform .2s ease;-webkit-tap-highlight-color:transparent}
  .flut-patro::before{content:"";width:6px;height:6px;border-radius:50%;background:#ff5a6e;box-shadow:0 0 8px #ff1f3d99;flex:0 0 6px}
  .flut-patro b{font-weight:500;color:#a99fae;text-transform:uppercase;font-size:10px;letter-spacing:.12em}
  .flut-patro:hover{opacity:1;border-color:#ff5a6e66;transform:translateY(-1px)}
  .flut-patro:focus-visible{outline:2px solid #fff;outline-offset:3px;opacity:1}
  @media (max-width:640px){
    .flut{right:max(12px,env(safe-area-inset-right));bottom:calc(var(--flut-base,0px) + 12px);gap:10px}
    .flut a{width:50px;height:50px;padding:0;justify-content:center}
    .flut a span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
    .flut-patro{left:max(12px,env(safe-area-inset-left));bottom:calc(var(--flut-base,0px) + 20px);height:32px;padding:0 12px 0 10px;font-size:11px;gap:7px}
    .flut-patro b{font-size:9.5px}
  }
  @media (prefers-reduced-motion:reduce){.flut a,.flut-patro{transition:none}}
  @media print{.flut,.flut-espaco,.flut-patro{display:none}}`;

  function montar() {
    const links = [];
    if (!naHistoria) links.push(`<a class="flut-livro" href="construindo-uma-estrela.html" aria-label="Conheça a história de Mila Kadosh" title="Conheça a história">${ICONE_LIVRO}<span>Conheça a história</span></a>`);
    if (numero) links.push(`<a class="flut-whats" href="https://wa.me/${numero}?text=${encodeURIComponent(MENSAGEM)}" target="_blank" rel="noopener" aria-label="Fale com a produção pelo WhatsApp" title="Fale com a produção">${ICONE_WHATS}<span>Fale com a produção</span></a>`);
    if (!links.length && !PATROCINIO_URL) return;
    const estilo = document.createElement("style"); estilo.textContent = css; document.head.appendChild(estilo);
    const caixa = document.createElement("div"); caixa.className = "flut"; caixa.setAttribute("role", "complementary"); caixa.setAttribute("aria-label", "Atalhos");
    caixa.innerHTML = links.join("");
    const espaco = document.createElement("div"); espaco.className = "flut-espaco"; espaco.setAttribute("aria-hidden", "true");
    document.body.append(espaco, caixa);
    if (PATROCINIO_URL) {
      const p = document.createElement("a");
      p.className = "flut-patro"; p.href = PATROCINIO_URL; p.target = "_blank"; p.rel = "noopener sponsored";
      p.title = "Conheça as Empresas Kadosh"; p.setAttribute("aria-label", "Patrocínio: Empresas Kadosh (abre em nova aba)");
      p.innerHTML = "<b>Patrocínio:</b> Empresas Kadosh";
      document.body.appendChild(p);
    }

    // Sobe os botões acima de qualquer barra fixa no rodapé (atalhos do celular, navegação do livro).
    const barras = () => [...document.querySelectorAll(".barra-cel, .e-nav")];
    function ajustar() {
      let base = 0;
      barras().forEach(b => { const s = getComputedStyle(b); if (s.display !== "none" && s.position === "fixed") base = Math.max(base, b.getBoundingClientRect().height); });
      document.documentElement.style.setProperty("--flut-base", base + "px");
      document.documentElement.style.setProperty("--flut-altura", caixa.getBoundingClientRect().height + 18 + "px");
    }
    ajustar();
    addEventListener("resize", ajustar);
    addEventListener("load", ajustar);
    if (window.ResizeObserver) { const ro = new ResizeObserver(ajustar); barras().forEach(b => ro.observe(b)); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar); else montar();
})();
