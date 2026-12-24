import type { StoreData } from '../types/store'

/**
 * Resolve caminhos de arquivos em public/ respeitando o `base` configurado no Vite
 * (funciona tanto localmente quanto em subcaminhos como /VilaBambini/ no GitHub Pages).
 */
const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

/**
 * Fonte única de verdade da Landing Page da Vila Bambini.
 *
 * Para atualizar textos, links, horários, fotos ou avaliações, basta editar este arquivo.
 * Procure por "TODO:" para localizar os itens pendentes de substituição pelo conteúdo definitivo.
 */
export const storeData: StoreData = {
  brand: {
    name: 'Vila Bambini',
    subtitle: 'Brinquedos',
    fullName: 'Vila Bambini | Brinquedos',
    slogan: 'Onde a infância encontra a imaginação',
    tagline: 'A loja de brinquedos mais charmosa de Uberlândia',
    // TODO: substituir por versão PNG/SVG com fundo transparente quando disponível
    logoSrc: asset('images/logo.jpg'),
    logoAlt: 'Logo da Vila Bambini Brinquedos',
    copyrightName: 'Vila Bambini | Brinquedos',
  },

  contact: {
    // TODO: substituir pelo número oficial do WhatsApp (somente dígitos, com DDI 55 + DDD 34)
    whatsappNumber: '5534999999999',
    whatsappDefaultMessage:
      'Olá! Vim pelo site da Vila Bambini e gostaria de mais informações.',
    instagramHandle: '@vilabambini.udi',
    instagramUrl: 'https://www.instagram.com/vilabambini.udi/',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Avenida+Landscape,+2115,+Uberl%C3%A2ndia+-+MG,+38411-694',
    wazeUrl:
      'https://waze.com/ul?q=Avenida%20Landscape%2C%202115%2C%20Uberlandia%20-%20MG&navigate=yes',
    // Embed gratuito padrão do Google Maps por endereço/query (sem necessidade de API Key)
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Avenida+Landscape,+2115,+Uberlandia+-+MG&z=16&output=embed',
    // TODO: substituir pelo link direto de avaliação da Vila Bambini no Google
    googleReviewUrl:
      'https://www.google.com/maps/search/?api=1&query=Vila+Bambini+Brinquedos+Patio+Landscape+Uberlandia',
  },

  navigation: [
    { label: 'A Loja', href: '#a-loja' },
    { label: 'Brinquedos', href: '#brinquedos' },
    { label: 'A Família', href: '#a-familia' },
    { label: 'Avaliações', href: '#avaliacoes' },
    { label: 'Localização', href: '#localizacao' },
  ],

  hero: {
    badge: 'Pátio Landscape • Uberlândia',
    title: 'Onde a infância encontra a imaginação',
    subtitle:
      'A loja de brinquedos mais charmosa de Uberlândia. Um cantinho acolhedor pensado para transformar a escolha de cada presente em uma memória cheia de carinho.',
    primaryCtaLabel: 'Falar no WhatsApp',
    secondaryCtaLabel: 'Como chegar',
    secondaryCtaHref: '#localizacao',
    image: {
      // TODO: substituir pela foto real em destaque do interior da loja em /images/
      src: asset('images/placeholders/hero-loja.svg'),
      alt: 'Interior acolhedor da Vila Bambini com prateleiras de madeira, iluminação suave e brinquedos selecionados',
      caption: 'Nosso cantinho no Pátio Landscape',
    },
  },

  // TODO: revisar títulos/descrições dos diferenciais caso queira personalizar
  highlights: [
    {
      id: 'curadoria',
      icon: 'sparkles',
      title: 'Curadoria especial',
      description: 'Brinquedos escolhidos com afeto, qualidade e propósito.',
    },
    {
      id: 'embalagem',
      icon: 'gift',
      title: 'Pronto para presente',
      description: 'Embalagem delicada feita com carinho na hora.',
    },
    {
      id: 'idade',
      icon: 'heart-hand',
      title: 'Ajuda por idade',
      description: 'Atendimento próximo para acertar em cada fase.',
    },
    {
      id: 'estacionamento',
      icon: 'car',
      title: 'Fácil de estacionar',
      description: 'Comodidade e segurança no Pátio Landscape.',
    },
  ],

  gallery: {
    id: 'a-loja',
    eyebrow: 'Nossa Vila',
    title: 'Um espaço feito para encantar crianças e adultos',
    paragraphs: [
      'A Vila Bambini nasceu do desejo de resgatar o encanto de escolher um brinquedo presencialmente — com calma, brilho nos olhos e atenção a cada detalhe. Cada prateleira foi pensada para convidar ao toque, à descoberta e à imaginação.',
      'No Pátio Landscape, recebemos famílias de Uberlândia em um ambiente calmo, acolhedor e cheio de charme, onde encontrar o presente ideal vira um passeio especial.',
    ],
    // TODO: substituir pelas 4 a 6 fotos reais do interior da loja em /images/
    photos: [
      {
        id: 'galeria-fachada',
        src: asset('images/placeholders/galeria-1.svg'),
        alt: 'Entrada e balcão em verde sálvia da Vila Bambini no Pátio Landscape',
        caption: 'Nosso balcão acolhedor com o trenzinho de madeira da Vila',
        featured: true,
      },
      {
        id: 'galeria-prateleiras',
        src: asset('images/placeholders/galeria-2.svg'),
        alt: 'Prateleiras de madeira natural organizadas com brinquedos educativos',
        caption: 'Curadoria organizada por fases e estímulos',
      },
      {
        id: 'galeria-pelucias',
        src: asset('images/placeholders/galeria-3.svg'),
        alt: 'Cantinho de pelúcias macias e brinquedos afetivos em tons suaves',
        caption: 'Companheiros macios para todas as horas',
      },
      {
        id: 'galeria-presentes',
        src: asset('images/placeholders/galeria-4.svg'),
        alt: 'Mesa de embrulhos delicados para presentes da Vila Bambini',
        caption: 'Cada presente sai embalado com carinho',
      },
      {
        id: 'galeria-cantinho',
        src: asset('images/placeholders/galeria-5.svg'),
        alt: 'Espaço de descoberta e iluminação aconchegante no interior da loja',
        caption: 'Um ambiente pensado para explorar sem pressa',
      },
    ],
  },

  categories: {
    id: 'brinquedos',
    eyebrow: 'Nossa Curadoria',
    title: 'O que você encontra aqui',
    subtitle:
      'Selecionamos brinquedos que acompanham cada descoberta da infância — do primeiro sorriso às grandes invenções.',
    // TODO: ajustar a lista exata de categorias e trocar pelas fotos reais em /images/
    items: [
      {
        id: 'primeira-infancia',
        title: 'Primeira Infância',
        description:
          'Mordedores, chocalhos, texturas suaves e brinquedos sensoriais seguros para os primeiros meses e anos.',
        image: {
          src: asset('images/placeholders/cat-primeira-infancia.svg'),
          alt: 'Brinquedos sensoriais e de primeira infância em cores suaves',
        },
      },
      {
        id: 'educativos-madeira',
        title: 'Educativos & Madeira',
        description:
          'Blocos de encaixe, quebra-cabeças e propostas inspiradas no brincar livre que estimulam coordenação e autonomia.',
        image: {
          src: asset('images/placeholders/cat-educativos-madeira.svg'),
          alt: 'Brinquedos educativos de madeira natural e encaixe',
        },
      },
      {
        id: 'pelucias-afetivos',
        title: 'Pelúcias & Afetivos',
        description:
          'Ursinhos, bonecos e naninhas cheios de ternura para virar o melhor amigo da hora de brincar e dormir.',
        image: {
          src: asset('images/placeholders/cat-pelucias-afetivos.svg'),
          alt: 'Ursinhos de pelúcia e bonecos afetivos em tons naturais',
        },
      },
      {
        id: 'jogos-criatividade',
        title: 'Jogos & Criatividade',
        description:
          'Jogos de mesa, faz de conta, artes e desafios para reunir a família inteira longe das telas.',
        image: {
          src: asset('images/placeholders/cat-jogos-criatividade.svg'),
          alt: 'Jogos criativos e brinquedos de faz de conta para brincar em família',
        },
      },
    ],
    whatsappPrompt: 'Procurando um brinquedo específico?',
    whatsappLinkLabel: 'Pergunte pelo WhatsApp',
    whatsappMessage:
      'Olá! Vim pelo site da Vila Bambini e estou procurando um brinquedo específico. Vocês podem me ajudar?',
  },

  family: {
    id: 'a-familia',
    eyebrow: 'Nossa História',
    title: 'Quem faz a Vila Bambini',
    // TODO: substituir pelo texto final com a história real da família proprietária
    paragraphs: [
      'A Vila Bambini é o sonho de uma família apaixonada pela infância e pelas memórias que nascem de um brincar verdadeiro. Cada detalhe da nossa loja — das cores suaves à escolha de cada brinquedo — carrega o cuidado de quem vive esse universo de perto.',
      'Quando você passa pela nossa porta, não encontra apenas prateleiras: encontra pessoas prontas para ouvir, indicar com sinceridade e celebrar junto cada fase das crianças que você ama.',
    ],
    signature: 'Com carinho, Família Vila Bambini',
    image: {
      // TODO: substituir pela foto real da família proprietária em /images/
      src: asset('images/placeholders/familia.svg'),
      alt: 'Família proprietária da Vila Bambini sorrindo no interior da loja',
    },
  },

  reviews: {
    id: 'avaliacoes',
    eyebrow: 'Carinho de quem visita',
    title: 'Quem já passou por aqui',
    subtitle:
      'O que mais nos enche o coração é ver o sorriso das crianças e das famílias que descobrem a nossa vila.',
    // TODO: substituir pelos depoimentos e fotos reais de clientes
    items: [
      {
        id: 'avaliacao-1',
        author: 'Mariana Oliveira',
        context: 'Mãe do Theo (3 anos)',
        rating: 5,
        comment:
          'A loja é um encanto! Me ajudaram com tanta paciência a escolher um presente de madeira para o aniversário do meu filho, e a embalagem ficou lindíssima.',
        photo: {
          src: asset('images/placeholders/avaliacao-1.svg'),
          alt: 'Registro de cliente na Vila Bambini com sacola de presente',
        },
      },
      {
        id: 'avaliacao-2',
        author: 'Rafael Mendes',
        context: 'Tio coruja • Uberlândia',
        rating: 5,
        comment:
          'Cheguei sem saber o que dar para minha sobrinha de 1 ano e saí encantado. Atendimento acolhedor de verdade e brinquedos diferentes de tudo que a gente vê por aí.',
        photo: {
          src: asset('images/placeholders/avaliacao-2.svg'),
          alt: 'Presente escolhido na Vila Bambini para primeira infância',
        },
      },
      {
        id: 'avaliacao-3',
        author: 'Camila Ferreira',
        context: 'Mãe da Alice (5 anos)',
        rating: 5,
        comment:
          'A Alice não queria ir embora! Um espaço calmo, cheiroso, super bem cuidado no Pátio Landscape. Dá para sentir o carinho da família em cada cantinho.',
        photo: {
          src: asset('images/placeholders/avaliacao-3.svg'),
          alt: 'Experiência encantadora de família visitando a Vila Bambini',
        },
      },
      {
        id: 'avaliacao-4',
        author: 'Beatriz & Lucas',
        context: 'Pais do Bento (8 meses)',
        rating: 5,
        comment:
          'Compramos os primeiros brinquedos sensoriais do Bento aqui. Curadoria impecável, fácil de estacionar e atendimento super atencioso também pelo WhatsApp.',
        photo: {
          src: asset('images/placeholders/avaliacao-4.svg'),
          alt: 'Brinquedos sensoriais escolhidos por clientes na Vila Bambini',
        },
      },
    ],
    googleInviteText: 'Já visitou a Vila Bambini?',
    googleInviteLinkLabel: 'Deixe sua avaliação no Google',
  },

  location: {
    id: 'localizacao',
    eyebrow: 'Visite a Loja',
    title: 'Venha conhecer a Vila Bambini pessoalmente',
    subtitle:
      'Estamos esperando você no Pátio Landscape com estacionamento fácil e um cantinho preparado com todo carinho.',
    placeName: 'Pátio Landscape',
    addressLine1: 'Avenida Landscape, 2115 – Piso Térreo, Loja 4',
    addressLine2: 'Uberlândia - MG • CEP 38411-694',
    hoursTitle: 'Horário de funcionamento',
    hours: [
      { days: 'Segunda a sexta', time: '10h às 19h' },
      { days: 'Sábado', time: '10h às 17h' },
    ],
    holidayNotice:
      'Em feriados e datas especiais, o horário de funcionamento pode sofrer alterações. Confirme pelo WhatsApp ou em nosso Instagram.',
    whatsappButtonLabel: 'Falar no WhatsApp',
    googleMapsButtonLabel: 'Abrir no Google Maps',
    wazeButtonLabel: 'Abrir no Waze',
    mapTitle: 'Mapa com a localização da Vila Bambini no Pátio Landscape, Uberlândia',
  },

  footer: {
    tagline: 'A loja de brinquedos mais charmosa de Uberlândia.',
    instagramLabel: 'Acompanhe no Instagram',
  },
}

/**
 * Monta a URL do WhatsApp (wa.me) com mensagem pré-preenchida e codificada.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = storeData.contact.whatsappNumber.replace(/\D/g, '')
  const message = customMessage ?? storeData.contact.whatsappDefaultMessage
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
