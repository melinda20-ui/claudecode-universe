# Sites da Mila Kadosh: música e UGC

**Nada daqui foi publicado ainda. Publicar só com o OK da fundadora.**

- `musica/`: só os arquivos do milakadosh.online que foram baixados para esta alteração. **Não é o site completo**
  (faltam vídeos, capas, uploads, checkout e outros). Para publicar, copie os arquivos alterados por cima da
  pasta completa do site; não substitua a pasta inteira por esta.
  - Alterados: `assets/js/palco3d.js`, `assets/js/site.js`, `assets/js/movimento.js`, `assets/css/palco.css` e as 10 páginas `.html` (`?v=20261225b`).
- `ugc/`: portfólio UGC novo, em 3D, completo, para ugc.influenciadora.milakadosh.online.
- `ugc-original/`: cópia do portfólio UGC como estava no ar em 25/12/2026.

## O que mudou
- Máscara da página principal alinhada pelos furos dos olhos (constantes `ROSTO` e `FURO_Y` em `palco3d.js`).
- Botão "Música | UGC" no topo dos dois sites.
- Portfólio UGC refeito com celular 3D, roda de fotos e cartões em profundidade.

## ⚠️ Antes de publicar o site de música
`milakadosh.online/vendas/` (página de vendas do Ensaio) está no ar, mas **não** está na pasta do site 3D. A fonte é
`LBM/Página de vendas Ensaio aberto 2026-12-13/`. Descubra como ela é publicada e confira que continua no ar depois.

## Músicas novas do Spotify entram sozinhas
- `musica-automacao/functions/api/musicas.js`: função da Cloudflare Pages. Lê o catálogo da artista no Spotify e guarda por 1 hora.
- `musica/assets/js/site.js` e `movimento.js`: juntam o que veio do Spotify com a lista do `config.js`.
- Sem a chave, ou se o Spotify falhar, o site continua com a lista fixa.

**Situação:** testado só com respostas simuladas. Falta testar com o Spotify de verdade.

Para ligar:
1. Em developer.spotify.com, criar um app (Web API) na conta da artista. O Spotify pede conta Premium do dono do app.
2. Salvar Client ID e Client Secret como **segredos** do projeto `milakadosh` na Cloudflare: `SPOTIFY_CLIENT_ID` e
   `SPOTIFY_CLIENT_SECRET`. Nunca no código, no GitHub (este repositório é público) nem na conversa.
3. Publicar com o Wrangler, rodando de uma pasta em que `functions/` fique **ao lado** da pasta do site, não dentro dela.
   Arrastar a pasta no painel da Cloudflare não publica `functions/`.
4. Abrir `/api/musicas` no ar e conferir se os nomes batem com o Spotify. Depois conferir a página Músicas e a inicial.

## Videoclipes do YouTube
Ainda **não** feito. A lista continua fixa em `config.js` (`videos`).
