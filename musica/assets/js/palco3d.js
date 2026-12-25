/* Palco 3D da Mila Kadosh (24/12/2026) — Three.js r180, guardado no próprio site.
   data-palco="inicio"  → a máscara no rosto se estilhaça em rubis conforme a rolagem
   data-palco="interna" → a máscara gira ao lado do título das páginas internas
   data-palco="gemas"   → só rubis flutuando (página do ensaio, que já tem vídeo no topo)
   Sem WebGL, com economia de dados ou erro: fica a imagem parada da máscara. */
import * as THREE from "./lib/three.module.min.js";

const palco = document.querySelector("[data-palco]");
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const celular = matchMedia("(max-width: 860px)").matches;
const MASCARA = "assets/img/leve/mask-1787271019665-1f1d3f9c.webp";

const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (a, b, v) => { const t = limitar((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const misturar = (a, b, t) => a + (b - a) * t;
/* Onde estão os olhos da Mila na foto (0 a 1, medidos na imagem) e onde ficam os furos na arte da máscara.
   Trocou a foto ou a máscara? Ajuste só aqui. */
const ROSTO = { x: 0.4975, y: 0.1915, larg: 0.325, giro: -0.025 };
const FURO_Y = 0.0714; // distância do centro da máscara até a linha dos furos, em larguras da máscara
/* Sorteio com semente: a cena sai igual em toda visita. */
let semente = 7;
const sorte = () => { semente = (semente * 16807) % 2147483647; return (semente - 1) / 2147483646; };

if (palco && !(navigator.connection && navigator.connection.saveData)) iniciar().catch(e => console.warn("Palco 3D desligado:", e.message));

async function iniciar() {
  const modo = palco.dataset.palco;
  const tela = document.createElement("canvas");
  tela.className = "palco-tela"; tela.setAttribute("aria-hidden", "true");
  const r = new THREE.WebGLRenderer({ canvas: tela, alpha: true, antialias: !celular, powerPreference: "high-performance" });
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
  r.setPixelRatio(Math.min(devicePixelRatio || 1, celular ? 1.5 : 2));

  const cena = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 40); cam.position.z = 6;
  cena.environment = ambiente(r);
  const luzA = new THREE.DirectionalLight(0xffffff, 3.2); luzA.position.set(2.5, 3, 4);
  const luzB = new THREE.PointLight(0xff1f3d, 40, 14); luzB.position.set(-3, -1, 2.5);
  cena.add(luzA, luzB);

  const foto = palco.querySelector("[data-rosto]");
  let mascara = null, estilhacos = null;
  if (modo !== "gemas") {
    const tex = await new THREE.TextureLoader().loadAsync(MASCARA);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy());
    mascara = criarMascara(tex, celular ? 7 : 12); cena.add(mascara.grupo);
    if (modo === "inicio" && !calmo) { estilhacos = criarEstilhacos(tex.image, celular ? 150 : 380); cena.add(estilhacos.malha); }
  }
  const soltas = criarSoltas(celular ? 16 : 34); cena.add(soltas.malha);

  let L = 1, A = 1, mundoA = 1, mundoL = 1;
  function medir() {
    L = tela.clientWidth || 1; A = tela.clientHeight || 1;
    r.setSize(L, A, false); cam.aspect = L / A; cam.updateProjectionMatrix();
    mundoA = 2 * cam.position.z * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)); mundoL = mundoA * cam.aspect;
  }
  (palco.querySelector("[data-tela]") || palco).appendChild(tela); medir();
  new ResizeObserver(() => { medir(); if (calmo) quadro(0); }).observe(tela);

  /* Um ponto da foto (0 a 1) vira posição no mundo 3D: a máscara acompanha a foto em qualquer tela. */
  function naFoto(x, y, larg) {
    const f = foto.getBoundingClientRect(), t = tela.getBoundingClientRect();
    return { x: ((f.left - t.left + f.width * x) / L - 0.5) * mundoL, y: (0.5 - (f.top - t.top + f.height * y) / A) * mundoA, w: f.width * larg / L * mundoL };
  }
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  if (matchMedia("(hover:hover) and (pointer:fine)").matches)
    addEventListener("pointermove", e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  function rolagem() {
    const c = palco.getBoundingClientRect();
    return limitar(-c.top / Math.max(1, modo === "inicio" ? c.height - innerHeight : c.height));
  }
  let p = rolagem(), tempo = 0;

  function quadro(dt) {
    tempo += dt;
    const alvo = calmo ? 0 : rolagem();
    p = misturar(p, alvo, 1 - Math.exp(-dt * 9));
    mouse.sx = misturar(mouse.sx, mouse.x, 1 - Math.exp(-dt * 5)); mouse.sy = misturar(mouse.sy, mouse.y, 1 - Math.exp(-dt * 5));
    soltas.mover(tempo, mundoL, mundoA, p);

    if (mascara) {
      const g = mascara.grupo, bal = calmo ? 0 : 1;
      if (modo === "inicio") {
        const o = naFoto(ROSTO.x, ROSTO.y, ROSTO.larg), z = 0.25 + p * 1.5;            // presa ao rosto; ao rolar, vem para a frente
        const perto = 1 - z / cam.position.z;                             // compensa a perspectiva
        g.position.set(o.x * perto, (o.y + o.w * FURO_Y) * perto + Math.sin(tempo * 0.9) * 0.012 * bal, z);
        g.scale.setScalar(o.w * perto * (1 + p * 0.5));
        g.rotation.set(0.03 + mouse.sy * 0.14 - p * 0.5, mouse.sx * 0.3 + Math.sin(tempo * 0.6) * 0.07 * bal - p * 0.7, ROSTO.giro + Math.sin(tempo * 0.5) * 0.012 * bal);
        mascara.corte.value = suave(0.16, 0.5, p) * 1.05; g.visible = mascara.corte.value < 1.02;
        if (estilhacos) estilhacos.mover(p, g);
      } else {
        const estreito = L < 760;
        g.position.set(mundoL * (estreito ? 0.24 : 0.25), mundoA * (estreito ? 0.2 : 0.02) + Math.sin(tempo * 0.8) * 0.06 * bal + p * 0.6, 0);
        g.scale.setScalar(Math.min(mundoL * (estreito ? 0.62 : 0.4), mundoA * 1.35));
        g.rotation.set(0.08 + mouse.sy * 0.2, -0.45 + mouse.sx * 0.45 + Math.sin(tempo * 0.45) * 0.3 * bal + p * 1.5, -0.1);
      }
    }
    luzA.position.x = 2.5 + mouse.sx * 2; luzB.position.y = -1 + Math.sin(tempo) * 1.2;
    r.render(cena, cam);
  }

  quadro(0); palco.classList.add("palco-pronto");
  if (calmo) return;
  /* Só desenha com o palco na tela e a aba aberta. */
  let visivel = true, id = 0, antes = 0, lentos = 0;
  const passo = t => { id = requestAnimationFrame(passo);
    /* Aparelho lento: 40 quadros abaixo de ~30 por segundo → resolução menor, sem perder a cena. */
    const bruto = antes ? t - antes : 16; lentos = bruto > 32 && bruto < 400 ? lentos + 1 : Math.max(0, lentos - 1);
    if (lentos > 40 && r.getPixelRatio() > 0.75) { r.setPixelRatio(Math.max(0.75, r.getPixelRatio() * 0.7)); medir(); lentos = 0; }
    const dt = Math.min(0.05, (t - (antes || t)) / 1000); antes = t; quadro(dt); };
  const decidir = () => { const vale = visivel && !document.hidden; if (vale && !id) { antes = 0; id = requestAnimationFrame(passo); } if (!vale && id) { cancelAnimationFrame(id); id = 0; } };
  new IntersectionObserver(e => { visivel = e[0].isIntersecting; decidir(); }).observe(palco);
  document.addEventListener("visibilitychange", decidir);
  tela.addEventListener("webglcontextlost", e => { e.preventDefault(); visivel = false; decidir(); palco.classList.remove("palco-pronto"); });
  decidir();
}

/* Estúdio de luz para os reflexos: faixas claras no escuro, uma delas vermelha. */
function ambiente(r) {
  const s = new THREE.Scene(); s.background = new THREE.Color(0x0a0206);
  const faixa = (cor, f, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(f), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  faixa(0xffffff, 14, 0, 6, 2, 7, 1.4); faixa(0xffffff, 9, 5, 1, 4, 1, 6); faixa(0xff1f3d, 12, -6, 0, 1, 2.4, 7); faixa(0xffe0d0, 7, -2, -4, 5, 5, 0.8); faixa(0xffffff, 5, 1, 1, -6, 3, 3);
  const pm = new THREE.PMREMGenerator(r), t = pm.fromScene(s, 0.02).texture; pm.dispose(); return t;
}

/* Máscara: a arte oficial, curvada como um rosto e empilhada em camadas para ganhar espessura de joia. */
function criarMascara(tex, camadas) {
  const grupo = new THREE.Group(), corte = { value: 0 };
  const geo = new THREE.PlaneGeometry(1, tex.image.height / tex.image.width, 48, 24), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i); pos.setZ(i, -0.62 * x * x - 0.18 * y * y + 0.05 * Math.exp(-x * x * 60)); }
  geo.computeVertexNormals();
  const quebrar = m => { m.onBeforeCompile = s => {
    s.uniforms.uCorte = corte;
    s.fragmentShader = s.fragmentShader.replace("void main() {", "uniform float uCorte;\nvoid main() {").replace("#include <alphatest_fragment>",
      "#include <alphatest_fragment>\nvec2 cel=floor(vMapUv*vec2(54.,31.));float az=fract(sin(dot(cel,vec2(12.9898,78.233)))*43758.5453);if(az*.7+abs(vMapUv.x-.5)*.6<uCorte)discard;");
  }; return m; };
  const frente = quebrar(new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 3, alphaTest: 0.45, metalness: 0.5, roughness: 0.26, envMapIntensity: 1.7, emissive: 0xff1f3d, emissiveMap: tex, emissiveIntensity: 0.55, side: THREE.DoubleSide }));
  const tras = quebrar(new THREE.MeshStandardMaterial({ map: tex, color: 0xb0303f, alphaTest: 0.45, metalness: 0.95, roughness: 0.3, envMapIntensity: 1.3, side: THREE.DoubleSide }));
  for (let i = camadas - 1; i >= 0; i--) { const m = new THREE.Mesh(geo, i ? tras : frente); m.position.z = -i * 0.042 / camadas; grupo.add(m); }
  return { grupo, corte };
}

function malhaGemas(n) {
  const geo = new THREE.OctahedronGeometry(1, 0); geo.scale(0.62, 1, 0.42);
  const mat = new THREE.MeshStandardMaterial({ metalness: 0.45, roughness: 0.07, envMapIntensity: 2.1, flatShading: true, emissive: 0x5a0010, emissiveIntensity: 0.7 });
  const malha = new THREE.InstancedMesh(geo, mat, n); malha.frustumCulled = false;
  const cores = [0xff1f3d, 0xe00f2d, 0xb30a22, 0xff1f3d, 0xe8e2ea].map(c => new THREE.Color(c));
  for (let i = 0; i < n; i++) malha.setColorAt(i, cores[Math.floor(sorte() * cores.length)]);
  return malha;
}

/* Estilhaços: nascem nos pontos opacos da própria máscara e voam para fora e para perto da câmera. */
function criarEstilhacos(imagem, n) {
  const c = document.createElement("canvas"); c.width = 120; c.height = Math.round(120 * imagem.height / imagem.width);
  const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(imagem, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height).data, pts = [];
  for (let i = 0; i < c.width * c.height; i++) if (d[i * 4 + 3] > 140) pts.push([(i % c.width) / c.width - 0.5, (0.5 - Math.floor(i / c.width) / c.height) * c.height / c.width]);
  const itens = Array.from({ length: n }, () => {
    const o = pts[Math.floor(sorte() * pts.length)], dir = new THREE.Vector3(o[0] * 3 + (sorte() - 0.5) * 1.6, o[1] * 4 + (sorte() - 0.35) * 1.5, sorte() * 2.6 - 0.3);
    return { o: new THREE.Vector3(o[0], o[1], -0.62 * o[0] * o[0]), dir, tam: 0.012 + Math.pow(sorte(), 3) * 0.05, eixo: new THREE.Vector3(sorte() - 0.5, sorte() - 0.5, sorte() - 0.5).normalize(), giro: 4 + sorte() * 10, atraso: Math.abs(o[0]) * 0.22 + sorte() * 0.12 };
  });
  const malha = malhaGemas(n), v = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Vector3(), M = new THREE.Matrix4();
  return { malha, mover(p, g) {
    malha.visible = p > 0.12; if (!malha.visible) return;
    itens.forEach((k, i) => {
      const t = limitar((p - 0.15 - k.atraso) / 0.62), s = 1 - Math.pow(1 - t, 2.2);
      v.copy(k.o).multiplyScalar(g.scale.x).applyQuaternion(g.quaternion).add(g.position).addScaledVector(k.dir, s * 1.5); v.y -= t * t * 1.5;
      q.setFromAxisAngle(k.eixo, t * k.giro);
      M.compose(v, q, e.setScalar(k.tam * g.scale.x * suave(0, 0.08, t) * (1 - suave(0.72, 1, t)))); malha.setMatrixAt(i, M);
    });
    malha.instanceMatrix.needsUpdate = true;
  } };
}

/* Rubis soltos, flutuando devagar em profundidades diferentes. */
function criarSoltas(n) {
  const itens = Array.from({ length: n }, () => ({ x: sorte() - 0.5, y: sorte() - 0.5, z: sorte() * 5 - 3.6, tam: 0.02 + Math.pow(sorte(), 2) * 0.06, eixo: new THREE.Vector3(sorte() - 0.5, 1, sorte() - 0.5).normalize(), v: 0.2 + sorte() * 0.5, f: sorte() * 6 }));
  const malha = malhaGemas(n), v = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Vector3(), M = new THREE.Matrix4();
  return { malha, mover(t, L, A, p) {
    itens.forEach((k, i) => {
      const prof = 1 - k.z / 6;
      v.set(k.x * L * 1.15 * prof, (((k.y + 0.5 + t * 0.012 * k.v + p * 0.5 * (1 + k.z * 0.12)) % 1 + 1) % 1 - 0.5) * A * 1.2 * prof, k.z);
      q.setFromAxisAngle(k.eixo, t * k.v + k.f); M.compose(v, q, e.setScalar(k.tam)); malha.setMatrixAt(i, M);
    });
    malha.instanceMatrix.needsUpdate = true;
  } };
}
