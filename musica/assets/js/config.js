/* =====================================================================
   MILA KADOSH — DADOS DO SITE (o único arquivo que precisa ser editado)
   ---------------------------------------------------------------------
   Regras:
   - Campo vazio ("") = o botão ou bloco some do site ou aparece "em breve".
   - Nada aqui foi inventado. Tudo veio do site atual (milakadosh.online),
     do Notion ou do cofre Kadosh OS em 02/12/2026.
   - Os itens marcados com  // ⚠️ PREENCHER  dependem da fundadora.
   ===================================================================== */
window.MK = {

  /* Imagens: por enquanto vêm do site atual (não foram copiadas).
     Na publicação, elas passam para a pasta do novo site. */
  img: "https://milakadosh.online/assets/uploads/",

  artista: {
    nome: "Mila Kadosh",
    // Release oficial recebido da fundadora em 03/12/2026 (bio_longa) e release curto feito a partir dele (bio_curta).
    // "chamada" (rodapé e Sobre) continua a versão anterior até novo pedido.
    chamada: "Pop, eletropop e pop rock com a intensidade de um baile de máscaras.",
    // Frase da página inicial, logo abaixo do nome (só lá). As outras páginas usam "chamada".
    chamadaInicio: "Cantora eletropop lançando seu primeiro álbum, Amor & Ódio. Faixas que representam a dor e a doçura de um relacionamento tóxico e da dependência emocional.",
    // Release curto (03/12/2026): resumo do release oficial, aprovado pela fundadora. Aparece em Imprensa e no bloco "A artista" da página inicial.
    bio_curta: "Mila Kadosh é cantora, compositora e artista independente de raízes mineiras, com formação musical iniciada na infância, em Pirapora (MG). Seu projeto autoral transita pelo eletropop e pop rock, e seu primeiro álbum, Amor & Ódio, explora as diferentes fases dos relacionamentos, da paixão à dependência emocional e à reconstrução. No palco, apresenta o espetáculo A Vida é um Baile de Máscaras, com dançarinas e bateria ao vivo. Contratação mediante solicitação de orçamento.",
    // Release oficial (texto da fundadora, 03/12/2026). Aparece em Sobre e em Imprensa ("Release completo").
    bio_longa: [
      "Mila Kadosh é cantora, compositora e artista independente de raízes mineiras, cuja trajetória musical começou ainda na infância, em Pirapora, Minas Gerais. Antes de assumir os vocais como protagonista de seu próprio projeto, construiu sua formação artística em uma banda jovem de tradição orquestral, sob orientação do maestro Alex Domingos e de sua esposa, Bernadete.",
      "Durante aproximadamente nove anos, percorreu diferentes cidades de Minas Gerais como clarinetista, evoluindo da terceira para a primeira posição do instrumento e realizando apresentações e solos musicais. Paralelamente, desenvolveu sua expressão vocal em corais e apresentações, além de experiências com teatro e manifestações artísticas nas igrejas.",
      "Sua relação com a música, portanto, nasceu muito antes de sua estreia como artista independente.",
      "Após uma passagem por São Paulo e anos dedicados ao empreendedorismo e ao mercado digital, Mila retomou o caminho que acompanhava sua vida desde os primeiros anos. Em 2020, durante a recuperação de um quadro grave de Covid-19, começou a estudar composição e produção musical por meio de conteúdos gratuitos disponíveis na internet. O que começou como uma descoberta se transformou em uma jornada de autonomia criativa: aprendeu a compor, desenvolver arranjos e produzir suas próprias músicas, incorporando ferramentas tecnológicas e inteligência artificial ao seu processo de criação.",
      "Hoje, Mila Kadosh desenvolve um projeto autoral que transita pelo eletropop e pop rock, combinando melodias marcantes, intensidade vocal, dança, elementos visuais e narrativas emocionais.",
      "Seu primeiro álbum, Amor & Ódio, nasce de experiências humanas intensas e aborda diferentes fases dos relacionamentos, explorando sentimentos como paixão, dependência emocional, vulnerabilidade, conflitos, despedidas e reconstrução. Suas composições transformam vivências pessoais em narrativas musicais que buscam criar identificação com quem já experimentou os contrastes entre amar e sofrer.",
      "No palco, essa identidade ganha uma dimensão performática. Com o espetáculo A Vida é um Baile de Máscaras, Mila propõe uma experiência musical que combina repertório autoral, interpretação, coreografias, dançarinas e bateria ao vivo. Mais do que apresentar canções, a proposta é conduzir o público por uma narrativa de emoções, utilizando a música e a performance como instrumentos de conexão.",
      "Independente e à frente da própria construção artística, Mila Kadosh representa uma geração de artistas que utiliza criatividade, tecnologia e autonomia para desenvolver sua música fora dos caminhos tradicionais da indústria.",
      "Sua proposta é transformar sentimentos em música, histórias em espetáculo e cada apresentação em uma experiência que permaneça com o público mesmo depois que as luzes se apagam."
    ],
    /* Formação do espetáculo (confirmada pela fundadora em 02/12/2026). */
    formacao: ["Mila Kadosh: voz principal", "2 dançarinas", "1 baterista"],
    fotos: {
      // Foto da página inicial: post do Instagram https://www.instagram.com/p/DP-evRljHtZ/ (18/10/2025),
      // baixada em 03/12/2026 em 1440×1745 e guardada no próprio site.
      inicio: "assets/img/mila-inicio-instagram-DP-evRljHtZ.jpg",
      // Foto da página Sobre: post do Instagram https://www.instagram.com/p/DP-gjxWDNIA/ (18/10/2025), 1440×1911, baixada em 03/12/2026.
      sobre: "assets/img/mila-sobre-instagram-DP-gjxWDNIA.jpg",
      principal: "artista/artist-1787141419117-2ad5c27a.png",   // retrato vestido metálico (fundo transparente)
      palco: "escolha/choice-1791646391596-dohnl9.png",          // máscara (tem texto na arte)
      coracao: "escolha/choice-1787270238902-ciw9i8.png",
      mascara: "assets/img/leve/mask-1787271019665-1f1d3f9c.webp"
    }
  },

  /* Contato profissional e redes (informados pela fundadora em 02/12/2026). */
  contato: {
    whatsapp: "5548988333256",                  // +55 48 98833-3256 (só números, com DDI)
    email: "ludmilacavalcante.r@gmail.com",
    cidade_base: "São Paulo · SP"
  },
  redes: {
    instagram: "https://www.instagram.com/milakadosh_music/",
    tiktok: "https://www.tiktok.com/@milakadoshcantora",
    youtube: "https://www.youtube.com/@Milakadoshcantora",
    // ⚠️ TEMPORÁRIO: smartlink da música "Tentando te Esquecer".
    //    Trocar pelo link do PERFIL de artista no Spotify quando tiver.
    spotify: "https://sndo.ffm.to/omaedxn",
    // Como o Spotify aparece no site enquanto for o link da música (não é o perfil).
    spotify_rotulo: "Ouvir no Spotify",
    spotify_dica: "Ouvir Tentando te Esquecer no Spotify",
    apple: "",
    deezer: "",
    facebook: "",
    letras: "https://www.letras.mus.br/mila-kadosh/"
  },

  /* EP Amor & Ódio — ordem e capas do site atual (playlist.js e presaves.json).
     PLAYLIST "Músicas disponíveis" (página Músicas):
       lancada: true  → aparece em "Músicas disponíveis" (só com lançamento oficial confirmado)
       presave: link  → aparece em "Pré-lançamentos" (nunca como lançada)
       sem os dois    → aparece em "Próximas faixas"
     Links: spotify, apple, deezer, youtube (áudio), video (vídeo oficial), letra, presave.
     ⚠️ Não usar vídeos automáticos do YouTube. Conferido em 03/12/2026 pelo catálogo público da Apple (iTunes Search). */
  ep: {
    titulo: "Amor & Ódio",
    subtitulo: "Em uma trilha de idas e voltas, algo acontece.",
    faixas: [
      { titulo: "Inverno ou Verão",      capa: "assets/img/leve/cover-4-1787138242522-d8ce520b.webp" },
      { titulo: "Suas Marcas Ficaram",   capa: "assets/img/leve/cover-6-1787138283942-2a9ebbc4.webp" },
      { titulo: "GPS do Amor",           capa: "assets/img/leve/cover-8-1787138333313-e56438a2.webp", lancada: true, lancamento: "05/09/2026",
        apple: "https://music.apple.com/br/album/gps-do-amor-single/6804847006",
        video: "https://www.youtube.com/watch?v=TLFz09m6x80" },
      { titulo: "Bela Cinderela",        capa: "assets/img/leve/cover-5-1787138264201-fef6de89.webp", lancada: true, lancamento: "12/12/2026",
        ouvir: "https://somvibe.lnk.to/sg773425" },   // lançada (confirmado pela fundadora em 20/12/2026; smartlink já abre as plataformas)
      { titulo: "Confusão Mental",       capa: "assets/img/leve/cover-3-1787138214794-34ae3cac.webp" },
      { titulo: "Loucos num Hospício",   capa: "assets/img/leve/cover-7-1787138303370-6e40dc48.webp" },
      { titulo: "Hater de Mim",          capa: "assets/img/leve/cover-2-1787138192723-35ed8e08.webp" },
      { titulo: "Tentando te Esquecer",  capa: "assets/img/leve/cover-1-1787138171816-c188225b.webp", lancada: true, lancamento: "19/06/2026",
        spotify: "https://open.spotify.com/album/0s6wZx8IV64AdHsIML4F6s",
        apple: "https://music.apple.com/br/album/tentando-te-esquecer/6782832613",
        video: "https://www.youtube.com/watch?v=egL3U5IKrQs",
        letra: "https://www.letras.mus.br/mila-kadosh/tentando-te-esquecer/" },
      { titulo: "Halloween",             capa: "assets/img/leve/cover-9-1787138947738-ef76b3c1.webp", lancada: true, lancamento: "31/08/2026",
        apple: "https://music.apple.com/br/album/halloween-single/6804773254",
        video: "https://www.youtube.com/watch?v=kbyyDrjVk7s",
        letra: "https://www.letras.mus.br/mila-kadosh/halloween/" }
    ],
    /* Músicas fora da lista do EP (não se sabe se entram no álbum: não numerar como faixa do EP). */
    outras: [
      { titulo: "Amor e Ódio", capa: "assets/img/amor-e-odio-capa.jpg", lancamento: "21/12/2026",
        tag: "Lançamento 21/12", video: "https://youtube.com/shorts/RzjKW1EdvxA",
        letra: "https://www.letras.mus.br/mila-kadosh/amor-e-odio/" },
      { titulo: "Doce e Amargo Amor", lancada: true, lancamento: "11/12/2026", ouvir: "https://somvibe.lnk.to/sg773318",
        capa: "https://linkstorage.linkfire.com/medialinks/images/bd7bc01d-a759-43fb-87a2-949db591ecff/artwork-600x315.jpg" }
    ]
  },

  /* Vídeos oficiais (definidos pela fundadora em 03/12/2026), todos do canal oficial
     "Mila kadosh Oficial" (youtube.com/@Milakadosh). O tipo vem do título no YouTube.
     Usados na página Vídeos, no carrossel da página inicial e na página Contratar.
     ⚠️ Não usar vídeos automáticos ("Provided to YouTube / Auto-generated") nem de terceiros. */
  videos: [
    { titulo: "Halloween",            id: "kbyyDrjVk7s", tipo: "Videoclipe oficial", url: "https://www.youtube.com/watch?v=kbyyDrjVk7s" },
    { titulo: "GPS do Amor",          id: "TLFz09m6x80", tipo: "Live Session",       url: "https://www.youtube.com/watch?v=TLFz09m6x80" },
    { titulo: "Tentando Te Esquecer", id: "egL3U5IKrQs", tipo: "Live Session",       url: "https://www.youtube.com/watch?v=egL3U5IKrQs" }
  ],

  /* Agenda. ingresso = link de venda (Kiwify, InfinityPay...).
     ⚠️ PREENCHER o show de janeiro quando data, local e link estiverem definidos. */
  agenda: [
    { data: "2027-02-25", titulo: "Ensaio aberto — Mila Kadosh",
      local: "Red Star Studios — Estúdio 1", horario: "19h às 22h", status: "confirmado",
      pagina: "ensaio-aberto.html", ingresso: "", preco: "",
      nota: "" },  // a frase de vagas é montada a partir de "ensaio" (reservados e disponíveis)
    { data: "", data_texto: "Janeiro de 2027", titulo: "A Vida é um Baile de Máscaras — show de janeiro",
      local: "Local a confirmar", cidade: "São Paulo · SP", status: "em-breve",
      ingresso: "", preco: "",
      nota: "Data, local e pré-venda serão anunciados em breve. Entre na lista para saber primeiro." },
    { data: "2026-10-31", titulo: "Primeiro Baile de Máscaras de Floripa", local: "Florianópolis",
      cidade: "Florianópolis · SC", status: "encerrado",
      link: "https://bailedemascaras-festival.seu-atendimento.online/" }
  ],

  /* Página de vendas do ENSAIO ABERTO (ensaio-aberto.html).
     Evento confirmado pela fundadora em 03/12/2026.
     ⚠️ NUNCA usar o custo da reserva do estúdio como preço do ingresso. */
  ensaio: {
    titulo: "Ensaio aberto",
    data: "2027-02-25", inicio: "19:00", fim: "22:00",
    data_texto: "Quinta-feira, 25 de fevereiro de 2027",
    horario: "19h às 22h",
    local: "Red Star Studios — Estúdio 1",
    endereco: "",            // ⚠️ PREENCHER se quiser mostrar o endereço (vazio = não aparece)
    duracao: "3 horas",
    capacidade: 40,
    // Lugares RESERVADOS (não são ingressos vendidos). Atualizado pela fundadora em 03/12/2026.
    // Os disponíveis são calculados sozinhos: capacidade − reservados.
    reservados: 10,
    /* Lotes de ingressos (definidos pela fundadora em 03/12/2026): 3 lotes de 10 = os 30 lugares disponíveis. */
    lotes: [
      { nome: "1º lote", quantidade: 10, preco: 78.50, link: "linkLote1" },
      { nome: "2º lote", quantidade: 10, preco: 85.50, link: "linkLote2" },
      { nome: "3º lote", quantidade: 10, preco: 96.50, link: "linkLote3" }
    ],
    loteAtual: 1,            // qual lote está à venda agora (1, 2 ou 3). Os seguintes aparecem como "próximo lote".
    // ⚠️ PREENCHER: link de pagamento de cada lote (Kiwify ou InfinityPay), começando com https://
    //    Vazio = o botão aparece como "Pagamento em breve" e não leva a lugar nenhum.
    linkLote1: "https://milakadosh.online/vendas/",
    linkLote2: "https://milakadosh.online/vendas/",
    linkLote3: "https://milakadosh.online/vendas/",
    video: ""                // ⚠️ PREENCHER: id ou link do YouTube do vídeo promocional. Vazio = espaço reservado.
  },

  /* Página de contratação. Nada de preço: o orçamento é feito caso a caso.
     Formação confirmada pela fundadora em 02/12: Mila Kadosh + 2 dançarinas + 1 baterista.
     ⚠️ APROVAR: os 3 formatos são sugestão; o sinal de 50% vem da estratégia da LBM no Notion. */
  contratacao: {
    formatos: [
      { nome: "Show completo", texto: "Espetáculo A Vida é um Baile de Máscaras com Mila Kadosh, duas dançarinas e baterista ao vivo. Para festivais, casas de show, teatros e grandes eventos." },
      { nome: "Show reduzido", texto: "Formato enxuto, com repertório pop do EP Amor & Ódio. Para bares, festas privadas e eventos corporativos." },
      { nome: "Participação especial", texto: "Presença da artista em eventos, lançamentos, festas temáticas e bailes de máscaras." }
    ],
    inclui: ["Mila Kadosh na voz principal", "Duas dançarinas", "Baterista ao vivo", "Repertório do EP Amor & Ódio", "Contratação mediante solicitação de orçamento"],
    condicoes: "Reserva da data com 50% de sinal na assinatura do contrato."
  },

  /* Kit de imprensa e materiais para contratantes.
     status: "ok" = disponível no site · "provisorio" = existe, mas precisa ser trocado/aprovado
             · "produzir" = ainda não existe. arquivo = link para baixar quando existir. */
  imprensa: {
    materiais: [
      { grupo: "Fotos oficiais", status: "provisorio", arquivo: "",
        texto: "Hoje o site usa as artes do EP e o retrato do site atual. Falta um ensaio fotográfico oficial (fotos horizontais e verticais, em alta resolução)." },
      { grupo: "Release", status: "ok", arquivo: "",
        texto: "Release oficial, nas versões curta e completa, logo abaixo. Use o botão “Copiar texto”." },
      { grupo: "Apresentação comercial (PDF)", status: "produzir", arquivo: "",
        texto: "PDF de A Vida é um Baile de Máscaras: conceito, repertório, fotos de palco e vídeo." },
      // Rider oficial recebido da fundadora em 03/12/2026 (versão 2.1, setembro de 2026).
      { grupo: "Rider técnico e hospitalidade", status: "ok", arquivo: "assets/docs/rider-tecnico-hospitalidade-mila-kadosh.pdf",
        texto: "Show Amor & Ódio (versão 2.1, setembro de 2026): palco, áudio, playback, iluminação, cenografia, troca rápida de figurino, camarim e ensaio prévio. PDF, 7,6 MB." },
      { grupo: "Mapa de palco", status: "produzir", arquivo: "",
        texto: "Posição da artista, dos bailarinos, da cenografia e dos retornos." },
      { grupo: "Ficha técnica e formação", status: "ok", arquivo: "",
        texto: "Disponível nesta página (resumo abaixo)." },
      { grupo: "Logotipo e identidade visual", status: "produzir", arquivo: "",
        texto: "Logo em PNG e vetor, cores e fontes para divulgação." }
    ]
  },

  /* Lista de atualizações (o site atual tinha "inscreva-se para receber atualizações").
     ⚠️ Integração real (Brevo ou outra) só na publicação, com autorização. */
  lista: { ativa: false }
};
