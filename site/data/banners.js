// BANNERS DAS PÁGINAS: editável pela equipe, sem depender do desenvolvedor.
// Cada banner é uma composição em camadas de fotos SEM FUNDO (pasta assets/img/recorte), com profundidade 3D.
//   camadas: x e y = centro da foto em % da área, w = largura em %, z = profundidade (1 fundo a 5 frente), rot = giro em graus.
//   selos:   etiquetas informativas flutuantes (texto, x, y em %).
// "titulo" aceita <strong> para a parte em negrito. "tema": "laranja" (gradiente da marca) ou "claro" (fundo branco).
// Mapa de ajustes v4 (G2/DC1): fundo laranja só na página de Conversão; as demais usam "claro".
// A Home aceita vários banners (carrossel). As demais páginas usam um banner cada.
// Na versão Wix: Coleção do CMS "Banners" (página, ordem, título, texto, botão, link, imagens).
window.GM_BANNERS = {
  home: [
    // Textos: documento "TOP BANNERS NOVO SITE grafMED" (SPiCOM8, dez/2026)
    {
      selo: 'grafDENTAL',
      titulo: 'Na fiscalização, <strong>o que vale é o que está registrado.</strong>',
      texto: 'Etiquetas com indicador de esterilização para o consultório atender à RDC 1.002 da Anvisa.',
      tema: 'claro',
      botao: 'Conheça a grafDENTAL', link: 'produtos/grafdental.html',
      camadas: [
        { img: 'assets/img/indicador/dental-antes.webp', x: 76, y: 70, w: 40, z: 5, rot: 10 },
        { img: 'assets/img/recorte/grafdental-pacote-azul.webp', x: 44, y: 50, w: 58, z: 3, rot: -6 },
      ],
      selos: [{ texto: 'Indicador azul para marrom', x: 4, y: 67 }, { texto: 'Conforme RDC 1.002', x: 54, y: 41 }],
    },
    {
      selo: 'Rastreabilidade em CME',
      titulo: 'Cada ciclo comprovado. <strong>Cada instrumental identificado.</strong>',
      texto: 'Etiquetas para esterilização, fitas identificadoras e filtros para container. Seu CME seguro.',
      tema: 'claro',
      botao: 'Veja os produtos', link: 'produtos/cme-hospitalar.html',
      camadas: [
        { img: 'assets/img/recorte/x-app-filtros.webp', x: 24, y: 34, w: 52, z: 1, rot: -8 },
        { img: 'assets/img/recorte/x-fita-identificadora-para-instrumental-cirurgico.webp', x: 76, y: 32, w: 50, z: 2, rot: 6 },
        { img: 'assets/img/recorte/x-app-rolos-vapor.webp', x: 52, y: 68, w: 66, z: 4, rot: -3 },
      ],
      selos: [{ texto: 'Indicador químico Tipo 1', x: 4, y: 80 }],
    },
    {
      selo: 'Etiquetas para seringas',
      titulo: 'SEGURANÇA <strong>DO PACIENTE</strong>',
      texto: 'Etiquetas para identificação de seringas, conforme a ISO 26825. Cada medicamento identificado do preparo à administração.',
      tema: 'claro',
      botao: 'Conheça', link: 'produtos/cme-hospitalar/etiquetas-adesivas-para-seringas.html',
      camadas: [
        { img: 'assets/img/recorte/etiquetas-adesivas-para-seringas.webp', x: 30, y: 62, w: 62, z: 2, rot: -3 },
        { img: 'assets/img/recorte/seringa-diazepam.webp', x: 66, y: 44, w: 48, z: 4, rot: -4 },
        { img: 'assets/img/recorte/seringa-antibioticos.webp', x: 86, y: 54, w: 44, z: 5, rot: 6 },
      ],
      selos: [{ texto: 'Conforme ISO 26825', x: 4, y: 86 }],
    },
  ],
  'cme-hospitalar': {
    tema: 'claro',
    camadas: [
      { img: 'assets/img/recorte/x-app-container-tag.webp', x: 70, y: 19, w: 66, z: 1, rot: 6 },
      { img: 'assets/img/recorte/x-etiqueta-duplo-uso-para-etiquetadoras.webp', x: 21, y: 28, w: 60, z: 2, rot: -8 },
      { img: 'assets/img/recorte/x-app-rolos-vapor.webp', x: 44, y: 71, w: 70, z: 4, rot: -3 },
    ],
    selos: [{ texto: 'Indicador químico Tipo 1', x: 21, y: 84 }],
  },
  grafdental: {
    tema: 'claro',
    camadas: [
      { img: 'assets/img/indicador/dental-antes.webp', x: 76, y: 68, w: 40, z: 5, rot: 10 },
      { img: 'assets/img/recorte/grafdental-pacote-azul.webp', x: 44, y: 50, w: 58, z: 3, rot: -6 },
    ],
    selos: [{ texto: 'Conforme RDC 1002', x: 62, y: 14 }],
  },
  'rotulos-etiquetas': {
    tema: 'claro',
    camadas: [
      { img: 'assets/img/recorte/x-gondola.webp', x: 20, y: 7, w: 55, z: 1, rot: -6 },
      { img: 'assets/img/recorte/x-void.webp', x: 70, y: 4, w: 38, z: 2, rot: 6 },
      { img: 'assets/img/recorte/x-rotulos.webp', x: 52, y: 64, w:90, z: 4, rot: 0 },
    ],
    selos: [{ texto: 'Rótulos, lacres e etiquetas', x: 4, y: 88 }],
  },
  pulseiras: {
    tema: 'claro',
    camadas: [
      { img: 'assets/img/recorte/pulseiras-de-identificacao-hospitalar.webp', x: 30, y: 46, w: 76, z: 2, rot: -10 },
      { img: 'assets/img/recorte/x-pulseiras-de-identificacao-hospitalar.webp', x: 68, y: 56, w: 87, z: 4, rot: 4 },
    ],
    selos: [{ texto: 'Classificação de risco', x: 77, y: 60 }],
  },
  // páginas com animação 3D própria ou vídeo no banner
  'conversao-materia-prima': { tema: 'laranja', cena3d: 'conversao' },
  projetos: { tema: 'claro', video: 'assets/video/industria.mp4', poster: 'assets/video/industria.jpg' },
  noticias: { tema: 'claro', video: 'assets/video/autoclave.mp4', poster: 'assets/video/autoclave.jpg' },
  'quem-somos': { tema: 'claro', video: 'assets/video/autoclave.mp4', poster: 'assets/video/autoclave.jpg' },
  'canal-parceiro': {
    tema: 'claro',
    camadas: [
      { img: 'assets/img/recorte/x-app-rolos-vapor.webp', x: 50, y: 56, w: 70, z: 3, rot: -4 },
    ],
    selos: [{ texto: 'Exija o selo Original', x: 6, y: 18 }],
  },
  contato: { tema: 'claro', video: 'assets/video/industria.mp4', poster: 'assets/video/industria.jpg' },
};
