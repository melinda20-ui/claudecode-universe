/* Palco 3D do portfólio UGC (25/12/2026) — Three.js r180, guardado no próprio site (licença MIT).
   Um celular de verdade em 3D, com ring light, batom, microfone e botões de play. A cada vídeo ele dá uma volta
   e troca a tela enquanto está de costas. Os vídeos vêm dos blocos .painel do index.html (data-tela, data-tag).
   Sem WebGL, com economia de dados ou "reduzir movimento": fica a página comum, com as fotos. */
import * as THREE from "./lib/three.module.min.js";

const palco = document.querySelector("[data-palco]"), raiz = document.documentElement;
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (a, b, v) => { const t = lim((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;

if (!calmo && !(navigator.connection && navigator.connection.saveData)) iniciar().catch(e => { raiz.classList.remove("tem3d"); console.warn("Palco 3D desligado:", e.message); });

async function iniciar() {
  const cel = matchMedia("(max-width:860px)").matches;
  const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.1; r.setPixelRatio(Math.min(devicePixelRatio || 1, cel ? 1.75 : 2));
  const paineis = [...palco.querySelectorAll(".painel")];
  const telas = await Promise.all(paineis.map(p => telaDe(p.dataset.tela, p.dataset.tag, r)));

  const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 40); cam.position.z = 7;
  cena.environment = estudio(r);
  const sol = new THREE.DirectionalLight(0xfff4ee, 2.4); sol.position.set(2, 3, 5); cena.add(sol);
  const fone = criarCelular(telas[0]); const mundo = new THREE.Group(); cena.add(mundo); mundo.add(fone.grupo); fone.grupo.scale.setScalar(1.12);

  const anel = new THREE.Group();
  anel.add(new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.085, 24, 120), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })));
  const aro = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.11, 20, 120), new THREE.MeshStandardMaterial({ color: 0x2a1012, metalness: 0.7, roughness: 0.3 })); aro.position.z = -0.06; anel.add(aro);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 6.4), new THREE.MeshBasicMaterial({ map: brilho(), transparent: true, depthWrite: false, toneMapped: false })); halo.position.z = -0.25; anel.add(halo);
  anel.position.z = -1.1; mundo.add(anel);

  /* [objeto, x, y, z, escala, giro inicial] */
  const soltos = [
    [batom(), -1.22, 0.72, 0.7, 0.62, [0.3, 0.2, 0.5]], [microfone(), 1.08, -0.62, 0.75, 0.66, [0.5, 0, -0.55]],
    [play(), 1.3, 0.98, 0.25, 0.3, [0.2, -0.5, 0.1]], [play(), -1.02, -0.98, 0.9, 0.22, [-0.2, 0.6, -0.2]],
    [coracao(), -1.5, -0.25, -0.5, 0.24, [0, 0.5, 0.2]], [coracao(), 0.95, 1.55, -0.4, 0.17, [0, -0.4, -0.3]], [coracao(), 1.72, 0.3, -0.6, 0.2, [0.1, -0.6, 0.25]]
  ].map(([o, x, y, z, e, g], i) => { o.scale.setScalar(e); mundo.add(o); return { o, x, y, z, g, f: i * 1.7 }; });

  raiz.classList.add("tem3d");
  const tela = r.domElement; palco.querySelector("[data-tela]").appendChild(tela);
  let L = 1, A = 1;
  function medir() {
    L = tela.parentElement.clientWidth || 1; A = tela.parentElement.clientHeight || 1; r.setSize(L, A, false); cam.aspect = L / A; cam.updateProjectionMatrix();
    const mA = 2 * 7 * Math.tan(cam.fov * Math.PI / 360), mL = mA * cam.aspect, baixo = L <= 860;
    /* Computador: celular à direita do texto. Celular: em cima, com o texto embaixo. */
    const topo = 68 / A;
    if (baixo) { const e = Math.min(mL / 3.75, mA * (A < 700 ? 0.42 : 0.5) / 2.75); mundo.scale.setScalar(e); mundo.position.set(0, mA * (0.5 - topo - (A < 700 ? 0.215 : 0.245)), 0); }
    else { const e = Math.min(mL * 0.46 / 3.6, mA * 0.86 / 3.6); mundo.scale.setScalar(e); mundo.position.set(Math.min(mL * 0.25, mL / 2 - 1.8 * e), -mA * topo / 2, 0); }
  }
  medir(); new ResizeObserver(medir).observe(tela.parentElement);
  const mouse = { x: 0, y: 0, a: 0, b: 0 };
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) addEventListener("pointermove", e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  const N = paineis.length, rolagem = () => { const c = palco.getBoundingClientRect(); return lim(-c.top / Math.max(1, c.height - innerHeight)) * (N - 1); };
  let p = rolagem(), t = 0, ativo = -1, naTela = 0;
  /* Entrada: some se a página já abriu rolada. */
  let entra = p > 0.05 ? 1 : 0;
  function quadro(dt) {
    t += dt; p = mix(p, rolagem(), 1 - Math.exp(-dt * 8)); entra = Math.min(1, entra + dt / 1.5);
    mouse.a = mix(mouse.a, mouse.x, 1 - Math.exp(-dt * 5)); mouse.b = mix(mouse.b, mouse.y, 1 - Math.exp(-dt * 5));
    const k = Math.min(N - 2, Math.floor(p)), s = suave(0.22, 0.78, p - k), volta = k + s, i = Math.round(p);
    if (i !== ativo) { ativo = i; paineis.forEach((el, n) => { el.classList.toggle("on", n === i); el.classList.toggle("foi", n < i); }); }
    const qual = Math.round(volta); if (qual !== naTela) { naTela = qual; fone.trocar(telas[qual]); }
    const chega = 1 - Math.pow(1 - entra, 3), meio = Math.sin(s * Math.PI);
    fone.grupo.rotation.set(0.06 + mouse.b * 0.16 + meio * 0.18, -0.42 + volta * TAU + mouse.a * 0.4 + Math.sin(t * 0.6) * 0.09 - (1 - chega) * 3.4, 0.07 - meio * 0.16);
    fone.grupo.position.set(0, Math.sin(t * 0.9) * 0.035 - (1 - chega) * 1.6, 0.2 + meio * 0.35);
    anel.scale.setScalar(mix(0.6, 1, chega)); anel.rotation.set(mouse.b * 0.12, mouse.a * 0.2 + volta * 0.12, 0);
    soltos.forEach((b, n) => {
      const ang = volta * 0.2 * (n % 2 ? -1 : 1), c = Math.cos(ang), d = Math.sin(ang), prof = 1 + b.z * 0.35;
      b.o.position.set((b.x * c - b.y * d) * chega + mouse.a * 0.09 * prof, (b.x * d + b.y * c) * chega + Math.sin(t * 0.8 + b.f) * 0.06 - mouse.b * 0.06 * prof, b.z);
      b.o.rotation.set(b.g[0] + Math.sin(t * 0.5 + b.f) * 0.18, b.g[1] + Math.sin(t * 0.4 + b.f) * 0.35 + Math.sin(volta * 2.1) * 0.55, b.g[2] + Math.sin(t * 0.6 + b.f) * 0.08);
    });
    r.render(cena, cam);
  }
  quadro(0);
  let vis = true, id = 0, antes = 0, lentos = 0;
  const passo = a => { id = requestAnimationFrame(passo); const bruto = antes ? a - antes : 16; antes = a;
    /* Aparelho lento: diminui a resolução em vez de travar. */
    lentos = bruto > 32 && bruto < 400 ? lentos + 1 : Math.max(0, lentos - 1);
    if (lentos > 40 && r.getPixelRatio() > 0.75) { r.setPixelRatio(Math.max(0.75, r.getPixelRatio() * 0.7)); medir(); lentos = 0; }
    quadro(Math.min(0.05, bruto / 1000)); };
  const decidir = () => { const vale = vis && !document.hidden; if (vale && !id) { antes = 0; id = requestAnimationFrame(passo); } if (!vale && id) { cancelAnimationFrame(id); id = 0; } };
  new IntersectionObserver(e => { vis = e[0].isIntersecting; decidir(); }).observe(palco);
  document.addEventListener("visibilitychange", decidir);
  tela.addEventListener("webglcontextlost", () => { vis = false; decidir(); raiz.classList.remove("tem3d"); });
  if (location.hash) { const a = document.getElementById(location.hash.slice(1)); if (a) a.scrollIntoView({ behavior: "instant" }); }
  decidir();
}

/* ---------- Tela do celular: a foto do vídeo com cara de vídeo vertical ---------- */
async function telaDe(src, tag, r) {
  const im = new Image(); im.src = src; await im.decode();
  const W = 620, H = 1300, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
  const e = Math.max(W / im.width, H / im.height), w = im.width * e, h = im.height * e; x.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
  let d = x.createLinearGradient(0, H * 0.62, 0, H); d.addColorStop(0, "#1a060600"); d.addColorStop(1, "#1a0606e0"); x.fillStyle = d; x.fillRect(0, 0, W, H);
  x.fillStyle = "#b30d28"; x.beginPath(); x.arc(W / 2, H * 0.5, 62, 0, TAU); x.fill();
  x.fillStyle = "#fff"; x.beginPath(); x.moveTo(W / 2 - 18, H * 0.5 - 28); x.lineTo(W / 2 + 30, H * 0.5); x.lineTo(W / 2 - 18, H * 0.5 + 28); x.fill();
  x.font = "800 38px Archivo, sans-serif"; x.fillText("@milakadosh_music", 44, H - 138); x.font = "500 31px Archivo, sans-serif"; x.fillText(tag, 44, H - 92);
  x.fillStyle = "#ffffff55"; x.fillRect(44, H - 56, W - 88, 5); x.fillStyle = "#fff"; x.fillRect(44, H - 56, (W - 88) * 0.35, 5);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy()); r.initTexture(t); return t;
}
function retangulo(w, h, q) { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.absarc(a - q, -b + q, q, -Math.PI / 2, 0); s.lineTo(a, b - q); s.absarc(a - q, b - q, q, 0, Math.PI / 2); s.lineTo(-a + q, b); s.absarc(-a + q, b - q, q, Math.PI / 2, Math.PI); s.lineTo(-a, -b + q); s.absarc(-a + q, -b + q, q, Math.PI, Math.PI * 1.5); return s; }
function chapa(w, h, q) { const g = new THREE.ShapeGeometry(retangulo(w, h, q), 20), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return g; }
function criarCelular(tex) {
  const g = new THREE.Group(), W = 1.16, H = 2.4, E = 0.13;
  const corpo = new THREE.ExtrudeGeometry(retangulo(W - 0.05, H - 0.05, 0.17), { depth: E - 0.05, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 5, curveSegments: 20 }); corpo.translate(0, 0, -(E - 0.05) / 2);
  const metal = new THREE.MeshPhysicalMaterial({ color: 0xa80f28, metalness: 0.85, roughness: 0.24, clearcoat: 0.6, clearcoatRoughness: 0.15 });
  g.add(new THREE.Mesh(corpo, metal));
  const poe = (geo, mat, x, y, z, ry = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };
  const preto = new THREE.MeshStandardMaterial({ color: 0x120506, roughness: 0.2, metalness: 0.3 });
  poe(chapa(W - 0.04, H - 0.04, 0.165), preto, 0, 0, E / 2 + 0.002);
  const visor = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }); poe(chapa(W - 0.1, H - 0.1, 0.135), visor, 0, 0, E / 2 + 0.005);
  poe(chapa(0.3, 0.075, 0.037), preto, 0, H / 2 - 0.135, E / 2 + 0.008);
  /* Vidro: só os reflexos do estúdio por cima da tela */
  poe(chapa(W - 0.04, H - 0.04, 0.165), new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, envMapIntensity: 1.4, depthWrite: false }), 0, 0, E / 2 + 0.012);
  /* Costas: vidro fosco, bloco das câmeras e lentes */
  poe(chapa(W - 0.06, H - 0.06, 0.155), new THREE.MeshPhysicalMaterial({ color: 0xc4203a, roughness: 0.38, metalness: 0.15, clearcoat: 0.8 }), 0, 0, -E / 2 - 0.003, Math.PI);
  const bloco = new THREE.ExtrudeGeometry(retangulo(0.52, 0.52, 0.13), { depth: 0.03, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 14 });
  poe(bloco, metal, 0.24, H / 2 - 0.37, -E / 2, Math.PI);
  [[0.36, -0.25], [0.36, -0.49], [0.12, -0.37]].forEach(([x, y]) => {
    const aro = poe(new THREE.CylinderGeometry(0.105, 0.105, 0.05, 40), new THREE.MeshStandardMaterial({ color: 0xe9d2cc, metalness: 1, roughness: 0.2 }), x, H / 2 + y, -E / 2 - 0.06); aro.rotation.x = Math.PI / 2;
    const vid = poe(new THREE.CylinderGeometry(0.084, 0.084, 0.054, 40), new THREE.MeshPhysicalMaterial({ color: 0x0a0408, roughness: 0.03, clearcoat: 1 }), x, H / 2 + y, -E / 2 - 0.061); vid.rotation.x = Math.PI / 2;
  });
  const bot = new THREE.CapsuleGeometry(0.018, 0.2, 4, 10); poe(bot, metal, W / 2, 0.45, 0); poe(bot, metal, -W / 2, 0.6, 0); poe(bot, metal, -W / 2, 0.3, 0);
  return { grupo: g, trocar(x) { visor.map = x; } };
}
const vermelho = () => new THREE.MeshPhysicalMaterial({ color: 0xc50f2d, roughness: 0.18, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08 });
const ouro = () => new THREE.MeshStandardMaterial({ color: 0xe6b069, metalness: 1, roughness: 0.18 });
const torno = (pts, mat) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), 48), mat);
function batom() {
  const g = new THREE.Group();
  g.add(torno([[0, -0.75], [0.24, -0.75], [0.26, -0.72], [0.26, -0.12], [0.24, -0.1], [0, -0.1]], new THREE.MeshPhysicalMaterial({ color: 0x1c0a0b, roughness: 0.15, clearcoat: 1 })));
  g.add(torno([[0, -0.1], [0.2, -0.1], [0.205, 0.2], [0.19, 0.22], [0, 0.22]], ouro()));
  const bala = torno([[0, 0.2], [0.155, 0.2], [0.155, 0.66], [0.145, 0.74], [0.11, 0.8], [0.05, 0.83], [0, 0.835]], new THREE.MeshPhysicalMaterial({ color: 0xc20c2b, roughness: 0.32, clearcoat: 0.5 }));
  const p = bala.geometry.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.5) p.setY(i, p.getY(i) + p.getX(i) * 1.0 * lim((p.getY(i) - 0.5) / 0.2)); bala.geometry.computeVertexNormals(); g.add(bala); return g;
}
function microfone() {
  const g = new THREE.Group(), c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, 64, 64); x.fillStyle = "#1a1012"; for (const [a, b] of [[16, 16], [48, 48]]) { x.beginPath(); x.arc(a, b, 11, 0, TAU); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(22, 12); t.colorSpace = THREE.SRGBColorSpace;
  const bola = new THREE.Mesh(new THREE.SphereGeometry(0.31, 40, 28), new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 2, color: 0xf1d9d4, metalness: 0.85, roughness: 0.3 })); bola.position.y = 0.55; g.add(bola);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.035, 14, 50), ouro()); aro.rotation.x = Math.PI / 2; aro.position.y = 0.52; g.add(aro);
  g.add(torno([[0, -0.85], [0.12, -0.85], [0.135, -0.82], [0.2, 0.2], [0.24, 0.32], [0, 0.34]], new THREE.MeshPhysicalMaterial({ color: 0x9d0f27, roughness: 0.28, metalness: 0.4, clearcoat: 0.7 }))); return g;
}
function play() {
  const g = new THREE.Group(), d = torno([[0, -0.16], [0.86, -0.16], [0.97, -0.1], [1, 0], [0.97, 0.1], [0.86, 0.16], [0, 0.16]], vermelho()); d.rotation.x = Math.PI / 2; g.add(d);
  const s = new THREE.Shape(); s.moveTo(-0.26, -0.4); s.lineTo(0.44, 0); s.lineTo(-0.26, 0.4); s.closePath();
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelThickness: 0.03, bevelSize: 0.04, bevelSegments: 4 }), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.25, clearcoat: 0.6 })); m.position.z = -0.21; g.add(m); return g;
}
function coracao() {
  const s = new THREE.Shape(); s.moveTo(0, -0.95); s.bezierCurveTo(-0.45, -0.55, -1.1, -0.15, -1.1, 0.4); s.bezierCurveTo(-1.1, 0.85, -0.75, 1.05, -0.52, 1.05); s.bezierCurveTo(-0.25, 1.05, -0.05, 0.85, 0, 0.62); s.bezierCurveTo(0.05, 0.85, 0.25, 1.05, 0.52, 1.05); s.bezierCurveTo(0.75, 1.05, 1.1, 0.85, 1.1, 0.4); s.bezierCurveTo(1.1, -0.15, 0.45, -0.55, 0, -0.95);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelThickness: 0.24, bevelSize: 0.2, bevelSegments: 10, curveSegments: 24 }); geo.center(); return new THREE.Mesh(geo, vermelho());
}
function brilho() { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), d = x.createRadialGradient(128, 128, 0, 128, 128, 128); d.addColorStop(0, "rgba(255,250,248,.55)"); d.addColorStop(0.45, "rgba(255,246,243,.6)"); d.addColorStop(0.54, "rgba(255,250,248,.85)"); d.addColorStop(0.7, "rgba(255,240,236,.25)"); d.addColorStop(1, "rgba(255,236,232,0)"); x.fillStyle = d; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
/* Estúdio claro, com softboxes, para os reflexos */
function estudio(r) {
  const s = new THREE.Scene(); s.background = new THREE.Color(0xb98a84);
  const f = (cor, k, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  f(0xffffff, 9, 0, 6, 2, 7, 2); f(0xffffff, 7, 6, 1, 3, 1.4, 6); f(0xffe9e2, 6, -6, 1, 3, 1.4, 6); f(0x4a1014, 1, 0, -6, 0, 12, 12); f(0xffffff, 3, 0, 2, -6, 5, 3);
  const pm = new THREE.PMREMGenerator(r), t = pm.fromScene(s, 0.03).texture; pm.dispose(); return t;
}
