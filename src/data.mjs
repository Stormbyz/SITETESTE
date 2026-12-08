// Conteúdo institucional do site grafMED.
// Produtos: src/products.json (extraído do site atual + Drive da marca). Artigos: src/articles.json (blog atual).
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
// Ordem de exibição: produtos principais primeiro, filtros no fim da linha hospitalar (briefing).
const FIRST = ['etiqueta-duplo-uso-para-esterilizacao-a-vapor', 'etiqueta-duplo-uso-para-esterilizacao', 'etiqueta-duplo-uso-para-etiquetadoras', 'etiqueta-duplo-uso-vpph-para-etiquetadoras', 'etiqueta-colorida-para-esterilizacao', 'fita-identificadora-para-instrumental-cirurgico', 'micro-etiqueta-com-qr-code', 'tag-duplo-uso-com-lacre-para-containers', 'etiquetas-adesivas-para-seringas'];
const LAST = ['filtro-circular-de-papel-hidrofobo-para-containers', 'filtro-para-conteiner-para-esterilizacao-retangular'];
const rank = (p) => (FIRST.includes(p.id) ? FIRST.indexOf(p.id) : LAST.includes(p.id) ? 100 + LAST.indexOf(p.id) : p.img ? 50 : 90);
export const products = JSON.parse(readFileSync(join(here, 'products.json'), 'utf8')).sort((a, b) => rank(a) - rank(b));
export const articles = JSON.parse(readFileSync(join(here, 'articles.json'), 'utf8'));

export const site = {
  name: 'grafMED',
  url: 'https://www.grafmed.ind.br',
  description:
    'Indústria brasileira de etiquetas, fitas e indicadores para rastreabilidade na esterilização, linha grafDENTAL, rótulos, pulseiras e conversão de matéria-prima. Mais de 20 anos de tecnologia nacional.',
};

// Linhas de produto (menu Produtos). chip = etiqueta curta no card.
export const lines = [
  {
    slug: 'cme-hospitalar', chip: 'CME', name: 'CME Hospitalar',
    short: 'Etiquetas e fitas para a esterilização.',
    audience: 'Enfermagem de CME, CCIH e compras hospitalares',
    title: 'Rastreabilidade do instrumental, <strong>da autoclave ao prontuário.</strong>',
    text: 'Etiquetas com indicador químico Tipo 1, fitas identificadoras e tags para a Central de Material e Esterilização, conforme a RDC-15.',
    img: 'assets/img/recorte/x-app-rolos-vapor.webp', original: true, norms: ['RDC-15 ANVISA', 'ABNT NBR ISO 26825:2021'],
  },
  {
    slug: 'grafdental', chip: 'DENTAL', name: 'grafDENTAL',
    short: 'Identificação para o consultório, conforme a nova RDC.',
    audience: 'Dentistas, clínicas e distribuidores dentais',
    title: 'A esterilização do consultório, <strong>conforme a RDC 1002.</strong>',
    text: 'A linha grafDENTAL leva a rastreabilidade da CME hospitalar para a rotina do consultório odontológico, de forma simples e prática.',
    img: 'assets/img/recorte/grafdental-pacote-azul.webp', original: true, norms: ['RDC 1002/2025 ANVISA'],
  },
  {
    slug: 'rotulos-etiquetas', chip: 'RÓTULOS', name: 'Rótulos e Etiquetas',
    short: 'Rótulos com a sua arte, medida e acabamento.',
    audience: 'Indústria, alimentos, delivery e varejo',
    title: 'Etiquetas que garantem <strong>integridade e rastreio do seu produto.</strong>',
    text: 'Lacres, validade, QR Code, despacho e rótulos personalizados para alimentos, food service, farmácia e logística.',
    img: 'assets/img/recorte/etiquetas-para-personalizar.webp', original: false, norms: [],
  },
  {
    slug: 'pulseiras', chip: 'PULSEIRAS', name: 'Pulseiras de Identificação',
    short: 'Para hospitais, eventos e parques.',
    audience: 'Hospitais, eventos e parques aquáticos',
    title: 'Identificação segura <strong>do começo ao fim.</strong>',
    text: 'Pulseiras para identificação de pacientes e classificação de risco, e modelos personalizados para eventos e parques.',
    img: 'assets/img/recorte/pulseiras-de-identificacao-hospitalar.webp', original: false, norms: [],
  },
];

export const extras = [
  { slug: 'conversao-materia-prima', chip: 'CONVERSÃO', name: 'Conversão de Matéria-Prima', short: 'Você envia o material, a gente converte.', img: 'assets/img/icone-conversao.svg', cardImg: 'assets/img/processo-conversao.webp' },
  { slug: 'projetos', chip: 'P&D', name: 'Projetos sob medida', short: 'Não encontrou no site? A grafMED desenvolve.', img: 'assets/img/recorte/composicao-produtos-grafmed-card-v2.webp' },
];

export const faqs = {
  'cme-hospitalar': [
    ['Qual etiqueta usar na autoclave a vapor?', 'A Etiqueta Duplo Uso para Esterilização a Vapor tem indicador químico Tipo 1 que muda de rosa para marrom ou preto e dupla camada adesiva: uma parte fica no pacote e a outra vai para o prontuário.'],
    ['Vocês têm etiqueta para peróxido de hidrogênio (VPPH)?', 'Sim. As etiquetas VPPH têm indicador específico para esterilização a baixa temperatura por plasma de peróxido de hidrogênio, inclusive para etiquetadoras.'],
    ['As etiquetas atendem à RDC-15?', 'Sim. As etiquetas apoiam os registros de rastreabilidade previstos na RDC-15 para o processamento de produtos para saúde.'],
    ['A fita identificadora resiste à esterilização?', 'Sim. As fitas autoadesivas para instrumental estão disponíveis em diversas cores e padronagens, e foram desenvolvidas para os processos de esterilização.'],
  ],
  grafdental: [
    ['A linha grafDENTAL atende à nova RDC 1002?', 'Sim. As etiquetas grafDENTAL foram desenvolvidas para que o consultório registre cada ciclo de esterilização conforme a RDC 1002/2025.'],
    ['Preciso de impressora para usar as etiquetas?', 'Não. As etiquetas têm campos para preenchimento manual de data, validade, lote e responsável.'],
    ['Como sei que o ciclo foi concluído?', 'O indicador químico Tipo 1 muda de cor após o processo a vapor, confirmando visualmente a passagem pelo ciclo.'],
  ],
  'rotulos-etiquetas': [
    ['Vocês fazem etiquetas com a marca do meu restaurante?', 'Sim. Os lacres, etiquetas de validade e de O.S. podem vir com ou sem marca d\'água personalizada.'],
    ['Qual etiqueta usar para congelados?', 'A Etiqueta Validade Congelados suporta até -30°C e umidade, com preenchimento manual.'],
    ['Vocês produzem rótulos personalizados?', 'Sim. Desenvolvemos rótulos para embalagens com a sua arte, medida e acabamento.'],
  ],
  pulseiras: [
    ['As pulseiras servem para classificação de risco?', 'Sim. As pulseiras de identificação hospitalar são usadas na classificação de risco (Protocolo de Manchester) e na identificação do paciente.'],
    ['Posso personalizar as pulseiras?', 'Sim. Cor, texto e numeração podem ser personalizados conforme a aplicação.'],
    ['Vocês fazem pulseiras para eventos?', 'Sim. Fale com um especialista para modelos de eventos e parques.'],
  ],
  conversao: [
    ['Como funciona o serviço de conversão de matéria-prima?', 'Você envia a bobina ou o rolo de material. A grafMED corta, monta, embala e entrega pronto para uso ou revenda.'],
    ['Quais materiais vocês convertem?', 'Velcro, feltro, micropore, fita de bordo, silicone em rolo, espumas técnicas, fitas industriais e materiais adesivos, entre outros.'],
    ['Preciso ter máquina de corte?', 'Não. A ideia é justamente tirar essa etapa da sua planta.'],
  ],
  geral: [
    ['A grafMED fabrica caixas, sacolas ou embalagens?', 'Não. A grafMED fabrica etiquetas, rótulos, fitas, indicadores, pulseiras e faz conversão de matéria-prima.'],
    ['Como peço um orçamento?', 'Pelo botão "Fale com um especialista", que abre o WhatsApp, ou adicionando produtos ao orçamento e enviando a lista.'],
    ['Vocês atendem todo o Brasil?', 'Sim, com uma rede de distribuição nacional e atendimento direto da fábrica em São Paulo.'],
    ['Há quanto tempo a grafMED está no mercado?', 'Há mais de 20 anos, com tecnologia 100% nacional em identificação e rastreabilidade.'],
  ],
};

export const homeFaq = [faqs['cme-hospitalar'][0], faqs.grafdental[0], faqs.conversao[0], faqs.geral[0]];

// Depoimentos: textos provisórios, substituir por depoimentos autorizados.
export const testimonials = [
  ['Coordenação de CME', 'Hospital de referência, São Paulo', 'Qualidade e prazo sempre mantidos. A equipe confia na leitura do indicador.'],
  ['Gerência de operações', 'Indústria, São Paulo', 'A conversão tirou uma etapa inteira da nossa linha de montagem.'],
  ['Gestão clínica', 'Rede odontológica', 'Atende à nova RDC sem complicar a rotina do consultório.'],
];

// Etapas do ciclo (seção com rolagem na Home)
export const cycle = [
  ['01', 'Preparo', 'O material é limpo, inspecionado e embalado.', 'assets/img/fotos/cme-equipe.webp'],
  ['02', 'Identificação', 'A etiqueta grafMED registra lote, data, validade e responsável.', 'assets/img/fotos/grafdental-pacote-azul.webp'],
  ['03', 'Esterilização', 'Na autoclave, o indicador químico Tipo 1 muda de cor.', 'assets/img/fotos/autoclave-luvas.webp'],
  ['04', 'Armazenamento', 'Pacotes identificados e organizados até o uso.', 'assets/img/fotos/cme-pacotes.webp'],
  ['05', 'Prontuário', 'A parte destacável vai para o registro do paciente.', 'assets/img/fotos/instrumentais-fita.webp'],
];

export const materials = ['Velcro', 'Feltro', 'Micropore', 'Fita de bordo (madeira)', 'Silicone em rolo', 'Espuma técnica', 'Fitas industriais', 'Materiais adesivos'];

// Mapa de redirecionamentos 301 (URLs atuais para as novas). Revisar com o export de URLs indexadas.
export const redirects = [
  ['/quemsomos', '/quem-somos.html'],
  ['/medico-hospitalar', '/produtos/cme-hospitalar.html'],
  ['/linha-medico-hospitalar', '/produtos/cme-hospitalar.html'],
  ['/linha-odontologica', '/produtos/grafdental.html'],
  ['/linha-odontol-gica', '/produtos/grafdental.html'],
  ['/logistica', '/produtos/rotulos-etiquetas.html'],
  ['/linha-logistica', '/produtos/rotulos-etiquetas.html'],
  ['/servicos-e-oem', '/produtos/conversao-materia-prima.html'],
  ['/linha-servicos-e-oem', '/produtos/conversao-materia-prima.html'],
  ['/produtos', '/produtos/index.html'],
  ['/distribuidores', '/canal-parceiro.html'],
  ['/artigosenoticias', '/noticias.html'],
  ['/orcamentos', '/orcamento.html'],
  ['/contato', '/contato.html'],
];

// Pontos interativos sobre as fotos sem fundo do "Mais vendido da semana" (x e y em % da foto)
export const hotspots = {
  'etiqueta-duplo-uso-para-esterilizacao-a-vapor': [[19, 30, 'Indicador químico Tipo 1', 'Muda de rosa para marrom ou preto após o ciclo a vapor.'], [24, 72, 'Dupla camada adesiva', 'Uma parte fica no pacote, a outra vai para o prontuário.'], [52, 34, 'Campos de rastreio', 'Data, validade, lote, equipamento e responsável.']],
  'etiqueta-duplo-uso-para-esterilizacao': [[33, 55, 'Indicador VPPH', 'Específico para plasma de peróxido de hidrogênio.'], [72, 44, 'Parte destacável', 'Segue para o registro do paciente.'], [46, 62, 'Para baixa temperatura', 'Material compatível com o processo VPPH.']],
  'fita-identificadora-para-instrumental-cirurgico': [[66, 45, 'Fita identificadora', 'Identificação visual por cor em cada instrumental.'], [24, 68, 'Diversas cores e padronagens', 'Para segregar caixas e especialidades.'], [52, 78, 'Resiste à esterilização', 'Autoadesiva, feita para o reprocessamento.']],
  'tag-duplo-uso-com-lacre-para-containers': [[13, 50, 'Indicador para vapor', 'A faixa muda de cor após o ciclo.'], [17, 40, 'Lacre', 'Sinaliza se o contêiner foi aberto.'], [55, 45, 'Campos de registro', 'Data, validade, número da esterilização e nome.']],
  'etiqueta-grafdental-duplo-uso-esterilizacao-a-vapor': [[35, 47, 'Indicador azul para marrom', 'Confirma a passagem pela autoclave.'], [66, 52, 'Conforme RDC 1002', 'Pensada para o consultório odontológico.'], [48, 72, 'Pacote identificado', 'Pronto para o registro do paciente.']],
  'etiquetas-adesivas-para-seringas': [[48, 34, 'Cores padronizadas', 'Conforme a ABNT NBR ISO 26825:2021.'], [16, 40, 'Aplicação na seringa', 'Identifica o medicamento na hora do preparo.'], [74, 58, 'Caixa com 500 unidades', 'Dispensador prático para o posto de enfermagem.']],
  'etiqueta-duplo-uso-vpph-para-etiquetadoras': [[38, 40, 'Para etiquetadoras', 'Agilidade na identificação da CME.'], [72, 72, 'Rolo VPPH', 'Material sem celulose, para baixa temperatura.'], [76, 34, 'Indicador para peróxido', 'Mudança de cor visível na liberação.']],
  'pulseiras-de-identificacao-hospitalar': [[52, 46, 'Identificação do paciente', 'Confortável e segura durante a internação.'], [76, 70, 'Cores de classificação', 'Para o Protocolo de Manchester.'], [34, 74, 'Campo para dados', 'Escrita manual ou impressão.']],
};

// Fitas identificadoras: cores, padronagens e códigos (catálogo grafMED enviado pela SPiCOM8, dez/2026)
// Cada padronagem lista [cor, código]. O desenho de cada fita é feito em CSS (classe fx-<padrão>).
export const FITA_CORES = {
  Amarelo: '#F2E21B', 'Azul claro': '#1FA9E1', Azul: '#1F2E5E', Branca: '#FFFFFF', Branco: '#FFFFFF', Laranja: '#EF8A1E',
  'Marrom claro': '#C9611E', Marrom: '#7A3E14', Prata: '#ABABAB', Preta: '#1B1B1B', Rosa: '#EE6FA0', Roxo: '#6B3A98',
  'Roxo escuro': '#4A2470', Turquesa: '#3BB3A0', Verde: '#23683A', Vermelho: '#E3262B', Vinho: '#8A1C1C', Cinza: '#9C9C9C',
  Bege: '#DDB892', Creme: '#FFF1C9',
};
export const fitas = [
  { id: 'solidas', nome: 'Sólidas', itens: [['Amarelo', '0001'], ['Azul claro', '0002'], ['Azul', '0003'], ['Branca', '0004'], ['Laranja', '0005'], ['Marrom claro', '0006'], ['Marrom', '0007'], ['Prata', '0008'], ['Preta', '0009'], ['Rosa', '0010'], ['Roxo', '0011'], ['Roxo escuro', '0012'], ['Turquesa', '0013'], ['Verde', '0014'], ['Vermelho', '0015'], ['Vinho', '0016'], ['Cinza', '0017'], ['Bege', '0018'], ['Creme', '0019']] },
  { id: 'diagonal', nome: 'Preto diagonal', itens: [['Amarelo', '1001'], ['Azul claro', '1002'], ['Azul', '1003'], ['Laranja', '1005'], ['Marrom claro', '1006'], ['Prata', '1008'], ['Rosa', '1010'], ['Roxo', '1011'], ['Roxo escuro', '1012'], ['Turquesa', '1013'], ['Verde', '1014'], ['Vermelho', '1015'], ['Vinho', '1016'], ['Cinza', '1017'], ['Bege', '1018'], ['Creme', '1019']] },
  { id: 'fbrancas', nome: 'Faixas brancas', itens: [['Amarelo', '2001'], ['Azul claro', '2002'], ['Azul', '2003'], ['Laranja', '2005'], ['Marrom claro', '2006'], ['Marrom', '2007'], ['Prata', '2008'], ['Preta', '2009'], ['Rosa', '2010'], ['Roxo', '2011'], ['Roxo escuro', '2012'], ['Turquesa', '2013'], ['Verde', '2014'], ['Vermelho', '2015'], ['Vinho', '2016'], ['Cinza', '2017'], ['Bege', '2018'], ['Creme', '2019']] },
  { id: 'fpretas', nome: 'Faixas pretas', itens: [['Amarelo', '3001'], ['Azul claro', '3002'], ['Azul', '3003'], ['Branca', '3004'], ['Laranja', '3005'], ['Marrom claro', '3006'], ['Marrom', '3007'], ['Prata', '3008'], ['Rosa', '3010'], ['Roxo', '3011'], ['Roxo escuro', '3012'], ['Turquesa', '3013'], ['Verde', '3014'], ['Vermelho', '3015'], ['Vinho', '3016'], ['Cinza', '3017'], ['Bege', '3018'], ['Creme', '3019']] },
  { id: 'estrelas', nome: 'Estrelas', itens: [['Amarelo', '4001'], ['Azul claro', '4002'], ['Azul', '4003'], ['Verde', '4014'], ['Vermelho', '4015']] },
  { id: 'redonda', nome: 'Redonda', itens: [['Amarelo', '5001'], ['Azul claro', '5002'], ['Azul', '5003'], ['Verde', '5014'], ['Vermelho', '5015']] },
  { id: 'triangulo', nome: 'Triângulo', itens: [['Amarelo', '6001'], ['Azul claro', '6002'], ['Azul', '6003'], ['Verde', '6014'], ['Vermelho', '6015']] },
  { id: 'variadas', nome: 'Variadas', itens: [['Amarelo', '7001'], ['Branco', '7004'], ['Vermelho', '7015']] },
  { id: 'especiais', nome: 'Especiais', itens: [['Amarelo', '8001'], ['Vermelho', '8015']] },
];
export const fitaFolha = ['6 × 25,40 mm: 220 unid.', '6 × 38,10 mm: 44 unid.', '6 × 50,80 mm: 44 unid.'];
