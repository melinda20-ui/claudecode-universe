/* Mila Kadosh — comportamento do site (lê os dados de config.js) */
(function () {
  "use strict";
  const MK = window.MK;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const img = p => p ? (/^(https?:|assets\/)/.test(p) ? p : MK.img + p) : "";
  const seguro = u => /^https:\/\//i.test(u || "") ? u : "";
  const pagina = document.body.dataset.pagina || "";
  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  /* ---------- Topo, rodapé e barra do celular ---------- */
  const NAV = [
    ["index.html", "Início", "inicio"], ["musicas.html", "Músicas", "musicas"], ["videos.html", "Vídeos", "videos"],
    ["agenda.html", "Agenda", "agenda"], ["ingressos.html", "Ingressos", "ingressos"], ["sobre.html", "Sobre", "sobre"],
    ["imprensa.html", "Imprensa", "imprensa"], ["contato.html", "Contato", "contato"]
  ];
  const UGC = "https://ugc.influenciadora.milakadosh.online";
  const faltaContato = !MK.contato.whatsapp && !MK.contato.email;

  function montarTopo() {
    const el = $("#topo"); if (!el) return;
    el.innerHTML =
      `<header class="topo"><div class="wrap">
        <a class="marca" href="index.html">MILA <span>KADOSH</span></a>
        <div class="troca" role="group" aria-label="Os dois lados da Mila"><a href="index.html" aria-current="true">Música</a><a href="${UGC}" title="Portfólio UGC: vídeos para marcas">UGC</a></div>
        <button class="btn-menu" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu">☰</button>
        <nav class="menu" id="menu" aria-label="Principal">
          ${NAV.map(([h, t, p]) => `<a href="${h}"${p === pagina ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
          <a class="btn btn-red btn-sm" href="contratar.html"${pagina === "contratar" ? ' aria-current="page"' : ""}>Contratar show</a>
          <div class="topo-redes">${redesHTML("icones", ["instagram", "tiktok", "youtube", "spotify"])}</div>
        </nav>
      </div></header>`;
    const b = $(".btn-menu"), m = $("#menu");
    b.addEventListener("click", () => { const a = m.classList.toggle("aberto"); b.setAttribute("aria-expanded", a); b.textContent = a ? "✕" : "☰"; });
  }

  function montarRodape() {
    const el = $("#rodape"); if (!el) return;
    el.innerHTML =
      `<footer class="rodape"><div class="wrap">
        <div><a class="marca" href="index.html">MILA <span>KADOSH</span></a>
          <p>${esc(MK.artista.chamada)}</p>${redesHTML()}</div>
        <div><h4>Navegue</h4>${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="${UGC}">Portfólio UGC</a></div>
        <div><h4>Para contratantes</h4><a href="contratar.html">Pedir orçamento de show</a><a href="imprensa.html">Kit de imprensa</a><a href="contato.html">Contato profissional</a>
          <p style="margin-top:16px">© ${new Date().getFullYear()} Mila Kadosh · LBM</p></div>
      </div></footer>
      <nav class="barra-cel" aria-label="Atalhos">
        <a href="musicas.html"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z"/></svg>Ouvir</a>
        <a href="ingressos.html"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 8a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2a2 2 0 0 0 0 4v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a2 2 0 0 0 0-4zM14 7v10"/></svg>Ingressos</a>
        <a class="destaque" href="contratar.html"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.900l-5.600 3.100 1.300-6.200L3 9.500l6.300-.7z"/></svg>Contratar</a>
      </nav>`;
  }

  /* ---------- Redes ---------- */
  const REDES = [["instagram", "Instagram"], ["tiktok", "TikTok"], ["youtube", "YouTube"], ["spotify", "Spotify"], ["apple", "Apple Music"], ["deezer", "Deezer"], ["facebook", "Facebook"], ["letras", "Letras"]];
  /* Ícones simples em linha (24x24, cor do texto). */
  const ICONE = {
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.4 4.6 5 4.8"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor"/>',
    spotify: '<circle cx="12" cy="12" r="9.5"/><path d="M7 9.5c3.5-1 7.3-.7 10 .9M7.6 12.6c2.8-.8 5.8-.5 8 .8M8.3 15.5c2.1-.6 4.3-.4 6 .6"/>',
    apple: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    deezer: '<path d="M4 18h3M9 18h3M14 18h3M19 18h1M9 14h3M14 14h3M19 14h1M14 10h3M19 10h1M19 6h1"/>',
    facebook: '<path d="M14 21v-8h3l.5-3.5H14V7.8c0-1 .4-1.8 1.8-1.8h1.8V3a20 20 0 0 0-2.7-.2C12.3 2.8 10.6 4.4 10.6 7.3v2.2H7.7V13h2.9v8"/>',
    letras: '<path d="M5 4h10l4 4v12H5z"/><path d="M8 11h8M8 14.5h8M8 18h5"/>'
  };
  const svg = k => `<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONE[k] || ""}</svg>`;
  /* modo: "todas" (mostra as vazias como "em breve") · "icones" (só ícones redondos) · padrão (só as preenchidas) */
  /* Spotify: enquanto for o link de uma música, aparece como "Ouvir no Spotify", não como perfil. */
  const rotulo = (k, n) => (k === "spotify" && MK.redes.spotify_rotulo) || n;
  const dica = (k, n) => (k === "spotify" && MK.redes.spotify_dica) || n;
  function redesHTML(modo, so) {
    const soIcones = modo === "icones";
    const itens = REDES.filter(([k]) => !so || so.includes(k)).map(([k, n]) => {
      const u = seguro(MK.redes[k]);
      if (u) return soIcones
        ? `<a class="ico-btn" href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(dica(k, n))} (abre em nova aba)" title="${esc(dica(k, n))}">${svg(k)}</a>`
        : `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(dica(k, n))} (abre em nova aba)" title="${esc(dica(k, n))}">${svg(k)}${esc(rotulo(k, n))}</a>`;
      return modo === "todas" ? `<a class="vazio" aria-disabled="true" title="Link ainda não configurado">${svg(k)}${n} · em breve</a>` : "";
    }).join("");
    return `<div class="redes${soIcones ? " so-icones" : ""}">${itens}</div>`;
  }
  $$("[data-redes]").forEach(el => el.innerHTML = redesHTML(el.dataset.redes));

  /* ---------- Músicas ---------- */
  function faixaHTML(f, i) {
    const pre = !f.lancada && f.presave;
    const links = pre ? `<a class="pre" href="${esc(seguro(f.presave))}" target="_blank" rel="noopener">Fazer pré-save · escolher plataforma</a>` : [
      f.ouvir && `<a class="pre" href="${esc(seguro(f.ouvir))}" target="_blank" rel="noopener">▶ Ouvir agora</a>`,
      f.spotify && `<a href="${esc(seguro(f.spotify))}" target="_blank" rel="noopener">Spotify</a>`,
      f.apple && `<a href="${esc(seguro(f.apple))}" target="_blank" rel="noopener">Apple Music</a>`,
      f.deezer && `<a href="${esc(seguro(f.deezer))}" target="_blank" rel="noopener">Deezer</a>`,
      f.youtube && `<a href="${esc(seguro(f.youtube))}" target="_blank" rel="noopener">YouTube</a>`,
      f.video && `<a href="${esc(seguro(f.video))}" target="_blank" rel="noopener">Vídeo</a>`,
      f.letra && `<a href="${esc(seguro(f.letra))}" target="_blank" rel="noopener">Letra</a>`
    ].filter(Boolean).join("");
    const num = f.num ? String(f.num).padStart(2, "0") : (i >= 0 ? String(i + 1).padStart(2, "0") : "");
    return `<article class="faixa${pre ? " faixa-pre" : ""}">
      <div class="capa" role="img" aria-label="Capa de ${esc(f.titulo)}" style="background-image:url('${esc(img(f.capa))}')">${num ? `<span class="num">${num}</span>` : ""}</div>
      <div class="corpo"><h3>${esc(f.titulo)}</h3>
        ${f.tag ? `<span class="tag pre">${esc(f.tag)}</span>` : f.lancada ? `<span class="tag ok">Disponível · ouvir agora</span>` : pre ? '<span class="tag pre">Pré-lançamento</span>' : '<span class="tag">Amor &amp; Ódio</span>'}
        <div class="links">${links || '<span class="em-breve">Links das plataformas em breve</span>'}</div></div></article>`;
  }
  const mostrarFaixas = () => $$("[data-faixas]").forEach(el => {
    const modo = el.dataset.faixas, ep = MK.ep.faixas.map((f, i) => ({ ...f, num: i + 1 }));
    const lista = modo === "disponiveis" ? [...(MK.ep.outras || []), ...ep.filter(f => f.lancada)]
      : modo === "pre" ? [...ep.filter(f => !f.lancada && f.presave), ...(MK.ep.outras || []).filter(f => !f.lancada && f.presave)]
      : modo === "embreve" ? ep.filter(f => !f.lancada && !f.presave)
      : ep.slice(0, +modo || 99);
    el.innerHTML = lista.map(f => faixaHTML(f, -1)).join("") || `<p class="intro" style="margin:0">${modo === "pre" ? "Nenhum pré-lançamento aberto agora." : "Nada por aqui ainda."}</p>`;
  });
  mostrarFaixas();

  /* Lançamentos do Spotify entram sozinhos (functions/api/musicas.js). Se não responder, fica a lista do config.js. */
  const chave = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ - single$/, "").replace(/&/g, " e ").replace(/[^a-z0-9]+/g, " ").trim();
  if ($$("[data-faixas], [data-discos]").length) fetch("/api/musicas").then(r => r.ok ? r.json() : Promise.reject()).then(({ musicas }) => {
    const ep = MK.ep, vistas = new Set(), novas = [];
    ep.outras = ep.outras || [];
    musicas.forEach(m => {
      const k = chave(m.titulo), link = /^https:\/\/open\.spotify\.com\//.test(m.spotify || "") ? m.spotify : "";
      if (!k || !link || vistas.has(k)) return;
      vistas.add(k);
      const data = /^\d{4}-\d{2}-\d{2}$/.test(m.lancamento) ? m.lancamento.split("-").reverse().join("/") : "";
      const f = [...ep.faixas, ...ep.outras].find(x => chave(x.titulo) === k);
      if (f) { f.lancada = true; f.tag = ""; f.spotify = f.spotify || link; f.lancamento = f.lancamento || data; }
      else novas.push({ titulo: m.titulo, capa: seguro(m.capa), lancada: true, lancamento: data, spotify: link });
    });
    ep.outras.unshift(...novas);
    mostrarFaixas();
    document.dispatchEvent(new Event("mk:musicas"));
  }).catch(() => {});

  /* ---------- Vídeos (carrega o YouTube só ao tocar: mais rápido e privado) ---------- */
  function videoHTML(v) {
    const vertical = v.tipo === "Short";
    const link = seguro(v.url || "https://www.youtube.com/watch?v=" + v.id);
    return `<div class="video${vertical ? " vertical" : ""}">
      <button class="tela" data-yt="${esc(v.id)}" aria-label="Assistir ${esc(v.titulo)} (${esc(v.tipo)})" style="background-image:url('https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg')"></button>
      <div class="leg"><div><b>${esc(v.titulo)}</b><a class="no-yt" href="${esc(link)}" target="_blank" rel="noopener">Ver no YouTube ↗</a></div><span class="tag${/videoclipe/i.test(v.tipo) ? " red" : ""}">${esc(v.tipo)}</span></div></div>`;
  }
  $$("[data-videos]").forEach(el => {
    const max = +el.dataset.videos || 99;
    el.innerHTML = MK.videos.slice(0, max).map(videoHTML).join("");
  });
  /* Carrossel de vídeos (página inicial): rolagem com encaixe, setas e pontos. */
  $$("[data-carrossel-videos]").forEach(el => {
    const vs = MK.videos || []; if (!vs.length) return;
    el.innerHTML = `<div class="carrossel-trilho" tabindex="0" role="region" aria-label="Vídeos oficiais">${vs.map((v, i) =>
      `<div class="carrossel-item" role="group" aria-label="${i + 1} de ${vs.length}">${videoHTML(v)}</div>`).join("")}</div>
      ${vs.length > 1 ? `<div class="carrossel-ctrl"><button type="button" class="carrossel-seta" data-dir="-1" aria-label="Vídeo anterior">‹</button>
      <div class="carrossel-pontos">${vs.map((v, i) => `<button type="button" data-ir="${i}" aria-label="Ir para ${esc(v.titulo)}"></button>`).join("")}</div>
      <button type="button" class="carrossel-seta" data-dir="1" aria-label="Próximo vídeo">›</button></div>` : ""}`;
    const tr = el.querySelector(".carrossel-trilho"), itens = [...tr.children], pontos = [...el.querySelectorAll(".carrossel-pontos button")];
    const atual = () => { const x = tr.scrollLeft; let m = 0, d = 1e9; itens.forEach((it, i) => { const dd = Math.abs(it.offsetLeft - tr.offsetLeft - x); if (dd < d) { d = dd; m = i; } }); return m; };
    const ir = i => { i = Math.max(0, Math.min(itens.length - 1, i)); tr.scrollTo({ left: itens[i].offsetLeft - tr.offsetLeft, behavior: "smooth" }); };
    const marcar = () => { const a = atual(); pontos.forEach((p, i) => p.setAttribute("aria-current", i === a ? "true" : "false"));
      el.querySelectorAll(".carrossel-seta").forEach(b => b.disabled = (b.dataset.dir === "-1" ? a === 0 : a === itens.length - 1)); };
    el.addEventListener("click", e => { const s = e.target.closest(".carrossel-seta"), p = e.target.closest(".carrossel-pontos button");
      if (s) ir(atual() + +s.dataset.dir); if (p) ir(+p.dataset.ir); });
    tr.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); ir(atual() + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); ir(atual() - 1); } });
    let tm; tr.addEventListener("scroll", () => { clearTimeout(tm); tm = setTimeout(marcar, 80); }, { passive: true });
    addEventListener("resize", marcar); marcar();
  });
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-yt]"); if (!t) return;
    const id = t.dataset.yt.replace(/[^\w-]/g, "");
    t.outerHTML = `<div class="tela" style="cursor:default"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Vídeo" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
  });

  /* ---------- Agenda e ingressos ---------- */
  const hoje = new Date().toISOString().slice(0, 10);
  const futuro = ev => ev.status === "em-breve" || (ev.data && ev.data >= hoje && ev.status !== "encerrado");
  function diaHTML(ev) {
    if (!ev.data) return `<div class="dia"><b>${esc((ev.data_texto || "").slice(0, 3).toUpperCase() || "—")}</b><span>${esc((ev.data_texto || "").replace(/^\S+\s*(de\s*)?/, ""))}</span></div>`;
    const [a, m, d] = ev.data.split("-");
    return `<div class="dia"><b>${d}</b><span>${MESES[+m - 1]} ${a}</span></div>`;
  }
  /* Vagas do ensaio aberto: reservados (não vendidos) e disponíveis, calculados do config. */
  const E = MK.ensaio || {};
  const vagas = { total: E.capacidade || 0, reservados: E.reservados || 0 };
  vagas.disponiveis = Math.max(0, vagas.total - vagas.reservados);
  vagas.frase = vagas.reservados
    ? `${vagas.reservados} lugares já reservados. Restam apenas ${vagas.disponiveis}!`
    : `Vagas limitadas: só ${vagas.total} lugares.`;
  window.MK_VAGAS = vagas;

  /* Lotes do ensaio: preço do lote atual ("a partir de") e link de cada lote (só https). */
  const reais = v => "R$ " + Number(v).toFixed(2).replace(".", ",");
  const lotes = (E.lotes || []).map((l, i) => Object.assign({}, l, {
    n: i + 1, valor: reais(l.preco), url: seguro(E[l.link]), atual: i + 1 === (E.loteAtual || 1), encerrado: i + 1 < (E.loteAtual || 1)
  }));
  const loteAtual = lotes.find(l => l.atual);
  window.MK_LOTES = { lista: lotes, atual: loteAtual, reais };
  const aPartir = loteAtual ? `A partir de ${loteAtual.valor} (${loteAtual.nome})` : "";
  $$("[data-a-partir]").forEach(el => el.textContent = aPartir);
  $$("[data-vagas]").forEach(el => el.textContent = vagas[el.dataset.vagas]);

  function eventoHTML(ev, comCompra) {
    const passado = !futuro(ev);
    if (ev.pagina === "ensaio-aberto.html" && !ev.nota) ev = Object.assign({}, ev, { nota: vagas.frase + (loteAtual ? ` Ingressos a partir de ${loteAtual.valor}.` : "") });
    const ing = seguro(ev.ingresso);
    let acao = "";
    if (passado) acao = ev.link ? `<a class="btn btn-line btn-sm" href="${esc(seguro(ev.link))}" target="_blank" rel="noopener">Ver evento</a>` : `<span class="tag">Encerrado</span>`;
    else if (ev.pagina) acao = `<a class="btn btn-red" href="${esc(ev.pagina)}#ingresso">Garantir meu lugar${loteAtual ? " · " + loteAtual.valor : ""}</a>`;
    else if (ing) acao = `<a class="btn btn-red" href="${esc(ing)}" target="_blank" rel="noopener">Comprar ingresso${ev.preco ? " · " + esc(ev.preco) : ""}</a>`;
    else acao = `<a class="btn btn-line" href="${comCompra ? "#avise" : "ingressos.html#avise"}">Pré-venda em breve · me avise</a>`;
    return `<article class="evento${passado ? " passado" : ""}">${diaHTML(ev)}
      <div><h3>${esc(ev.titulo)}</h3><p>${esc([ev.local, ev.cidade, ev.horario].filter(Boolean).join(" · "))}</p>${ev.nota && !passado ? `<p style="margin-top:6px;font-size:14px">${esc(ev.nota)}</p>` : ""}</div>
      <div class="acao">${acao}</div></article>`;
  }
  $$("[data-agenda]").forEach(el => {
    const tipo = el.dataset.agenda; // "proximos" | "passados" | "todos"
    let lista = MK.agenda.slice();
    if (tipo === "proximos") lista = lista.filter(futuro);
    if (tipo === "passados") lista = lista.filter(e => !futuro(e));
    el.innerHTML = lista.map(e => eventoHTML(e, pagina === "ingressos")).join("") ||
      `<div class="card"><p>Nenhuma data ${tipo === "passados" ? "anterior" : "anunciada"} por enquanto. <a href="ingressos.html#avise">Entre na lista</a> para saber primeiro.</p></div>`;
  });

  /* ---------- Contratação: formatos e itens ---------- */
  $$("[data-formatos]").forEach(el => el.innerHTML = MK.contratacao.formatos.map(f =>
    `<div class="card"><span class="tag red">Formato</span><h3 style="margin-top:12px">${esc(f.nome)}</h3><p>${esc(f.texto)}</p></div>`).join(""));
  $$("[data-inclui]").forEach(el => el.innerHTML = MK.contratacao.inclui.map(i => `<li>${esc(i)}</li>`).join(""));
  $$("[data-condicoes]").forEach(el => el.textContent = MK.contratacao.condicoes);
  $$("[data-opcoes-formato]").forEach(el => el.insertAdjacentHTML("beforeend",
    MK.contratacao.formatos.map(f => `<option>${esc(f.nome)}</option>`).join("") + "<option>Ainda não sei</option>"));

  /* ---------- Textos da artista ---------- */
  $$("[data-bio-curta]").forEach(el => el.textContent = MK.artista.bio_curta);
  $$("[data-bio-longa]").forEach(el => el.innerHTML = MK.artista.bio_longa.map(p => `<p>${esc(p)}</p>`).join(""));
  $$("[data-chamada]").forEach(el => el.textContent = MK.artista.chamada);
  $$("[data-chamada-inicio]").forEach(el => el.textContent = MK.artista.chamadaInicio || MK.artista.chamada);
  $$("[data-formacao]").forEach(el => el.innerHTML = (MK.artista.formacao || []).map(i => `<li>${esc(i)}</li>`).join(""));

  /* ---------- Kit de imprensa: lista de materiais com situação ---------- */
  const SITUACAO = { ok: ["ok", "Disponível"], provisorio: ["", "Provisório"], produzir: ["red", "A produzir"] };
  $$("[data-materiais]").forEach(el => el.innerHTML = ((MK.imprensa || {}).materiais || []).map(m => {
    const [cls, txt] = SITUACAO[m.status] || SITUACAO.produzir;
    const baixar = seguro(m.arquivo) || (/^[\w./-]+$/.test(m.arquivo || "") ? m.arquivo : "");
    return `<div class="card material"><div class="material-topo"><h3>${esc(m.grupo)}</h3><span class="tag ${cls}">${txt}</span></div>
      <p>${esc(m.texto)}</p>${baixar ? `<a class="btn btn-line btn-sm" href="${esc(baixar)}" target="_blank" rel="noopener">Baixar</a>` : ""}</div>`;
  }).join(""));
  $$("img[data-foto]").forEach(el => { el.src = img(MK.artista.fotos[el.dataset.foto]); });
  $$("[data-contato]").forEach(el => {
    const c = MK.contato, w = c.whatsapp.replace(/\D/g, "");
    el.innerHTML = [
      w ? `<a class="btn btn-red" href="https://wa.me/${w}" target="_blank" rel="noopener">WhatsApp da produção</a>` : "",
      c.email ? `<a class="btn btn-line" href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : "",
      !w && !c.email ? `<p class="intro" style="margin:0">WhatsApp e e-mail da produção: <b>a configurar</b> (arquivo <code>config.js</code>). Enquanto isso, use o formulário ao lado.</p>` : ""
    ].join("");
  });

  /* ---------- Formulários: montam a mensagem e enviam pelo WhatsApp ou e-mail ----------
     Não há servidor: o formulário só monta a mensagem. Nada é guardado nem enviado sozinho. */
  const ROTULOS = {
    nome: "Nome", empresa: "Empresa / contratante", whatsapp: "WhatsApp", email: "E-mail", tipo: "Tipo de evento",
    data: "Data do evento", cidade: "Cidade", local: "Local", publico: "Público estimado", formato: "Formato desejado",
    verba: "Faixa de investimento", mensagem: "Mensagem", assunto: "Assunto", interesse: "Interesse"
  };
  const ASSUNTO = { orcamento: "Pedido de orçamento de show — Mila Kadosh", lista: "Lista de novidades e pré-venda — Mila Kadosh", contato: "Contato pelo site — Mila Kadosh" };

  $$("form[data-form]").forEach(form => {
    const tipo = form.dataset.form;
    const res = form.parentElement.querySelector(".resultado");
    form.addEventListener("submit", e => {
      e.preventDefault();
      const erro = form.querySelector(".erro"); erro.textContent = "";
      if (!form.checkValidity()) { erro.textContent = "Confira os campos destacados."; form.reportValidity(); return; }
      const dados = Object.fromEntries(new FormData(form));
      delete dados.lgpd;
      if (dados.data) { const [a, m, d] = dados.data.split("-"); dados.data = `${d}/${m}/${a}`; }
      const linhas = Object.entries(dados).filter(([, v]) => String(v).trim()).map(([k, v]) => `${ROTULOS[k] || k}: ${String(v).trim()}`);
      const texto = `${ASSUNTO[tipo]}\n\n${linhas.join("\n")}`;
      const w = MK.contato.whatsapp.replace(/\D/g, ""), em = MK.contato.email;
      const botoes = [
        w && `<a class="btn btn-red" href="https://wa.me/${w}?text=${encodeURIComponent(texto)}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>`,
        em && `<a class="btn btn-line" href="mailto:${esc(em)}?subject=${encodeURIComponent(ASSUNTO[tipo])}&body=${encodeURIComponent(texto)}">Enviar por e-mail</a>`,
        `<button class="btn btn-line" type="button" data-copiar>Copiar mensagem</button>`
      ].filter(Boolean).join("");
      res.innerHTML = `<h3 style="margin:0">${tipo === "orcamento" ? "Pedido pronto! Falta só enviar." : "Pronto! Falta só enviar."}</h3>
        <p style="margin:6px 0 0;color:var(--muted)">${w || em ? "Toque em um botão abaixo para enviar à produção." : "Copie a mensagem e envie para a produção."}</p>
        <pre>${esc(texto)}</pre><div class="acoes">${botoes}</div>`;
      res.classList.add("on");
      res.scrollIntoView({ behavior: "smooth", block: "center" });
      res.querySelector("[data-copiar]").addEventListener("click", ev => {
        const ok = () => { ev.target.textContent = "Copiado ✓"; };
        if (navigator.clipboard) navigator.clipboard.writeText(texto).then(ok, () => {});
        else { const t = document.createElement("textarea"); t.value = texto; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); ok(); }
      });
    });
  });

  /* Data mínima = hoje nos campos de data */
  $$('input[type="date"]').forEach(i => i.min = hoje);

  montarTopo(); montarRodape();
})();
