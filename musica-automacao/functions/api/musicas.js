/* Músicas da Mila lançadas no Spotify. O site chama /api/musicas e mostra sozinho o que é novo.
   Segredos do projeto na Cloudflare (nunca no código): SPOTIFY_CLIENT_ID e SPOTIFY_CLIENT_SECRET.
   Se algo falhar, responde com erro e o site continua com a lista fixa do config.js. */
const ARTISTA = "6yPsSgiTPZnxj9qfghiSEb";
const API = "https://api.spotify.com/v1";
const UMA_HORA = 3600;

const json = (dados, status, cache) => new Response(JSON.stringify(dados), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache }
});

async function pedir(url, opcoes) {
  const r = await fetch(url, opcoes);
  if (!r.ok) throw new Error("Spotify respondeu " + r.status);
  return r.json();
}

/* Junta todas as páginas de uma lista do Spotify (até 10, por segurança). */
async function tudo(url, opcoes) {
  const itens = [];
  for (let n = 0; url && n < 10; n++) {
    if (!url.startsWith(API + "/")) throw new Error("Endereço inesperado");
    const p = await pedir(url, opcoes);
    itens.push(...p.items);
    url = p.next;
  }
  return itens;
}

export async function buscarMusicas(env) {
  const { access_token } = await pedir("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      authorization: "Basic " + btoa(env.SPOTIFY_CLIENT_ID + ":" + env.SPOTIFY_CLIENT_SECRET),
      "content-type": "application/x-www-form-urlencoded"
    },
    body: "grant_type=client_credentials"
  });
  const auth = { headers: { authorization: "Bearer " + access_token } };
  const dela = x => (x.artists || []).some(a => a.id === ARTISTA);
  const discos = (await tudo(`${API}/artists/${ARTISTA}/albums?include_groups=album,single&market=BR&limit=10`, auth)).filter(dela);
  const musicas = [];
  for (const d of discos) {
    const base = { lancamento: d.release_date, capa: ((d.images || [])[0] || {}).url || "" };
    /* Single: o nome do disco é o da música. EP ou álbum: lista cada faixa. */
    if (d.total_tracks === 1) {
      musicas.push({ titulo: d.name, spotify: d.external_urls.spotify, ...base });
    } else {
      const faixas = (await tudo(`${API}/albums/${d.id}/tracks?market=BR&limit=50`, auth)).filter(dela);
      for (const f of faixas) musicas.push({ titulo: f.name, spotify: f.external_urls.spotify, ...base });
    }
  }
  return musicas.sort((a, b) => b.lancamento.localeCompare(a.lancamento));
}

export async function onRequestGet({ request, env, waitUntil }) {
  if (!env.SPOTIFY_CLIENT_ID || !env.SPOTIFY_CLIENT_SECRET) return json({ erro: "sem configuração" }, 503, "no-store");
  const chave = new Request(new URL("/api/musicas", request.url));
  const guardado = await caches.default.match(chave);
  if (guardado) return guardado;
  try {
    const r = json({ musicas: await buscarMusicas(env) }, 200, `public, max-age=300, s-maxage=${UMA_HORA}`);
    waitUntil(caches.default.put(chave, r.clone()));
    return r;
  } catch (e) {
    console.error(e.message);
    return json({ erro: "indisponível" }, 502, "no-store");
  }
}
