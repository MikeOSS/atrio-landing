import { ATRIO_BRAND } from "@/config/brand";

export interface ScrollChapter {
  id: string;
  numeral: string;
  label: string;
  shortLabel: string;
  headline: string;
  description: string;
  poeticNote: string;
  anchorProgress: number;
}

export const SCROLL_CHAPTERS: readonly ScrollChapter[] = [
  {
    id: "chamado",
    numeral: "I",
    label: "O chamado",
    shortLabel: "O chamado",
    headline: "Do pátio da fé ao encontro que cria história.",
    description: `${ATRIO_BRAND.name} é o pátio ensolarado diante da igreja onde as pessoas conversam após a Missa, fazem amigos e começam histórias reais — unindo namoro com propósito, amizades sólidas e comunidade viva.`,
    poeticNote: "Namoro verificado · Amizade · Comunidade",
    anchorProgress: 0.04,
  },
  {
    id: "encontro",
    numeral: "II",
    label: "O encontro",
    shortLabel: "O encontro",
    headline: "Perfis reais, afinidades claras e respeito ao seu ritmo.",
    description:
      "Cada cartão destaca o que a pessoa escolheu partilhar: interesses em comum, objetivos compatíveis, verificação de identidade e proximidade aproximada sem expor localização exata.",
    poeticNote: "Afinidade explicável · Sem exposição indevida",
    anchorProgress: 0.27,
  },
  {
    id: "conexao",
    numeral: "III",
    label: "A conexão",
    shortLabel: "A conexão",
    headline: "Quando o interesse é mútuo, a conversa começa com sentido.",
    description:
      "Sem pressa nem artifícios. Uma celebração serena anuncia a nova conexão e abre espaço para diálogos genuínos, apoiados por sugestões respeitosas de abertura e ferramentas de proteção sempre acessíveis.",
    poeticNote: "Conversa gratuita · Sugestões de abertura",
    anchorProgress: 0.52,
  },
  {
    id: "comunidade",
    numeral: "IV",
    label: "A comunidade",
    shortLabel: "A comunidade",
    headline: "A fé vivida além da tela, em paróquias, encontros e oração.",
    description:
      "Do vínculo individual à vida partilhada: acompanhe eventos presenciais, conheça paróquias e movimentos aprovados e reze pelas intenções do mural — mesmo com o perfil de descoberta privado.",
    poeticNote: "Eventos · Paróquias · Mural de oração",
    anchorProgress: 0.74,
  },
  {
    id: "proposito",
    numeral: "V",
    label: "O propósito",
    shortLabel: "O propósito",
    headline: "Um lugar construído com cuidado, antes de qualquer pressa.",
    description: `O ${ATRIO_BRAND.name} está em preparação para um piloto adulto em ${ATRIO_BRAND.pilotRegion}, com foco rigoroso em segurança, privacidade e dignidade humana antes da abertura pública.`,
    poeticNote: ATRIO_BRAND.pilotBadgeCompact,
    anchorProgress: 0.94,
  },
] as const;

export type AppFeatureId =
  | "descobrir"
  | "matches"
  | "conversas"
  | "comunidade"
  | "perfil";

export interface AppFeatureItem {
  id: AppFeatureId;
  tabLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  highlights: readonly string[];
  screenCaption: string;
}

export const APP_FEATURES: readonly AppFeatureItem[] = [
  {
    id: "descobrir",
    tabLabel: "Descobrir",
    eyebrow: "DESCOBERTA COM INTENÇÃO",
    title: "Conheça pessoas pelo que realmente importa.",
    summary:
      "Escolha entre Namoro (com identidade verificada) ou Amizade. Os cartões mostram afinidades explicáveis, bio, interesses em comum e ações claras — passar, curtir ou salvar nos favoritos.",
    highlights: [
      "Afinidade transparente: interesses em comum ou mesmo objetivo",
      "Proximidade aproximada e radar agregado sem expor coordenadas exatas",
      "Denúncia e bloqueio acessíveis diretamente no cartão, sempre gratuitos",
    ],
    screenCaption: "Cartão de descoberta · Modo Namoro · Dados sintéticos",
  },
  {
    id: "matches",
    tabLabel: "Matches",
    eyebrow: "INTERESSE MÚTUO",
    title: "Conexões organizadas por modalidade, sem pressão.",
    summary:
      "Filtre vínculos entre Todos, Namoro e Amizade, visualize novas conexões em destaque e conte com sugestões respeitosas para iniciar conversas que realmente aproximam.",
    highlights: [
      "Separação clara entre conexões novas e conversas já iniciadas",
      "Sugestões de abertura sobre leituras, paróquia, santos e cotidiano",
      "Desfazer match, denunciar ou bloquear com confirmação explícita",
    ],
    screenCaption: "Aba Matches · Filtros e sugestões · Dados sintéticos",
  },
  {
    id: "conversas",
    tabLabel: "Conversas",
    eyebrow: "DIÁLOGO AUTÊNTICO",
    title: "Um ambiente sereno para conhecer o outro com calma.",
    summary:
      "Converse gratuitamente com seus matches, busque pelo nome nas conversas recentes e consulte o cartão público da conexão com clareza e privacidade preservada.",
    highlights: [
      "Acesso gratuito à conversa para todos os vínculos mútuos",
      "Informações da conversa e cartão público da conexão a um toque",
      "Sem contadores ansiosos nem exposição de trechos sensíveis",
    ],
    screenCaption: "Aba Conversas · Chat protegido · Dados sintéticos",
  },
  {
    id: "comunidade",
    tabLabel: "Comunidade",
    eyebrow: "VIDA EM COMUM",
    title: "Eventos, paróquias e oração — mesmo com perfil privado.",
    summary:
      "Participe da agenda local de encontros, descubra paróquias e movimentos aprovados e reze no mural de intenções, com opção de publicação anônima e sem rankings.",
    highlights: [
      "Aberto mesmo para quem opta por não aparecer na descoberta",
      "Inscrição em eventos com privacidade de presença por padrão",
      "Mural de oração com opção anônima e gesto simples de «Rezei»",
    ],
    screenCaption:
      "Aba Comunidade · Eventos, Paróquias e Oração · Dados sintéticos",
  },
  {
    id: "perfil",
    tabLabel: "Perfil",
    eyebrow: "AUTONOMIA E CUIDADO",
    title: "Controle total sobre visibilidade, pausa e dados.",
    summary:
      "Visualize exatamente como seu perfil aparece antes de publicar, ative o Modo discernimento quando quiser pausar o namoro e organize seu Encontro seguro salvo apenas no seu aparelho.",
    highlights: [
      "Prévia «Como apareço» e fotos sob revisão preventiva antes da publicação",
      "Modo discernimento para pausar o namoro preservando a vida comunitária",
      "Exportação e exclusão de conta gratuitas e direitos LGPD centralizados",
    ],
    screenCaption: "Aba Perfil · Segurança e LGPD · Dados sintéticos",
  },
] as const;

export const SYNTHETIC_PROFILES = {
  clara: {
    name: "Clara",
    age: 27,
    city: "Campinas, SP",
    proximity: "Aproximadamente 6 km",
    reason: "Interesses em comum",
    verified: true,
    photo: "/images/profile-clara.jpg",
    bio: "Arquiteta apaixonada por patrimônio sacro, café coado no fim de tarde e boas conversas depois da Missa de domingo.",
    hobbies: [
      "Leitura",
      "Música sacra",
      "Arquitetura",
      "Café especial",
      "Trilhas",
    ],
  },
  rafael: {
    name: "Rafael",
    age: 29,
    city: "Valinhos, SP",
    proximity: "Aproximadamente 11 km",
    reason: "Mesmo objetivo",
    verified: true,
    photo: "/images/profile-rafael.jpg",
    bio: "Engenheiro civil, leitor de Chesterton e voluntário na pastoral de jovens. Busco uma caminhada sincera e leve.",
    hobbies: ["Chesterton", "Pastoral", "Corrida", "Violão", "Culinária"],
  },
} as const;

/** Exact opening prompts mirrored from apps/mobile/lib/features/matches/matches_screen.dart */
export const REAL_OPENING_PROMPTS = [
  "Qual leitura, podcast ou livro tem inspirado sua semana?",
  "Como você começou a participar da sua paróquia ou comunidade?",
  "Qual santo ou santa você mais admira e por quê?",
  "Qual atividade ao ar livre ou café você recomenda na sua cidade?",
] as const;

export const SYNTHETIC_EVENTS = [
  {
    id: "ev-1",
    title: "Café & Leitura Orante",
    venue: "Paróquia Santa Cruz · Cambuí, Campinas",
    date: "Sáb, 18 mai · 16h00",
    category: "Formação e convivência",
    detail:
      "Partilha do Evangelho do domingo seguida de café comunitário no pátio.",
  },
  {
    id: "ev-2",
    title: "Adoração Jovem & Música Sacra",
    venue: "Capela Nossa Senhora das Graças · Taquaral",
    date: "Qui, 23 mai · 19h30",
    category: "Oração",
    detail:
      "Momento aberto de silêncio, canto gregoriano e convivência no pátio.",
  },
  {
    id: "ev-3",
    title: "Caminhada Matinal da Comunidade",
    venue: "Parque Portugal · Portão 1, Campinas",
    date: "Dom, 26 mai · 08h30",
    category: "Amizade",
    detail:
      "Encontro leve ao ar livre para novas amizades após a Missa matinal.",
  },
] as const;

export const SYNTHETIC_PARISHES = [
  {
    id: "pa-1",
    name: "Paróquia Santa Cruz",
    address: "Cambuí · Campinas, SP",
    note: "Grupo de jovens adultos e leitura orante semanal",
  },
  {
    id: "pa-2",
    name: "Basílica N. Sra. do Carmo",
    address: "Centro · Campinas, SP",
    note: "Missas, confissões e concertos de música sacra",
  },
  {
    id: "pa-3",
    name: "Paróquia São Sebastião",
    address: "Centro · Valinhos, SP",
    note: "Pastoral universitária e ações sociais mensais",
  },
] as const;

export const SYNTHETIC_PRAYERS = [
  {
    id: "pr-1",
    author: "Anônimo",
    text: "Pelo discernimento vocacional e pela serenidade nas decisões deste ano.",
    initialCount: 18,
  },
  {
    id: "pr-2",
    author: "Mariana",
    text: "Em ação de graças pela recuperação de saúde da minha avó.",
    initialCount: 24,
  },
  {
    id: "pr-3",
    author: "Anônimo",
    text: "Pelas famílias e jovens da nossa paróquia, para que encontrem acolhimento verdadeiro.",
    initialCount: 12,
  },
] as const;

export const TRUST_PILLARS = [
  {
    code: "01",
    eyebrow: "EXCLUSIVO PARA ADULTOS (18+)",
    title: "Identidade verificada com respeito à sua privacidade",
    description:
      "O acesso ao namoro requer confirmação de maioridade e verificação externa de identidade. Após a conclusão do processo, artefatos biométricos são descartados pelo operador.",
  },
  {
    code: "02",
    eyebrow: "MODERAÇÃO PREVENTIVA",
    title: "Mídias passam por quarentena antes de qualquer publicação",
    description:
      "Fotografias enviadas ao perfil permanecem em área isolada de quarentena até aprovação. Denúncias, bloqueios e desfazer match são gratuitos e imediatos em toda a jornada.",
  },
  {
    code: "03",
    eyebrow: "ENCONTRO SEGURO NO APARELHO",
    title: "Planeje encontros presenciais com proteção privada",
    description:
      "O recurso Encontro seguro guarda local e horário apenas no armazenamento protegido do seu dispositivo, permitindo compartilhar o plano com alguém de confiança por ação explícita.",
  },
  {
    code: "04",
    eyebrow: "LGPD E AUTONOMIA DE DADOS",
    title: "Dados de fé sob consentimento específico e revogável",
    description:
      "Informações sobre convicção religiosa nunca vão para registros de análise ou atendimento de suporte. A localização é sempre aproximada, e exportação ou exclusão de conta são gratuitas.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: `Por que o aplicativo se chama ${ATRIO_BRAND.name}?`,
    answer:
      "Átrio é o pátio acolhedor diante da igreja onde as pessoas conversam depois da Missa, fazem novas amizades e iniciam histórias duradouras. O nome traduz o encontro humano vivido com naturalidade, fé e comunidade.",
  },
  {
    question: `O ${ATRIO_BRAND.name} já está disponível na App Store ou no Google Play?`,
    answer: `Ainda não. O ${ATRIO_BRAND.name} encontra-se em desenvolvimento e preparação rigorosa para um piloto fechado para adultos em ${ATRIO_BRAND.pilotRegion}. Nenhuma distribuição pública nas lojas foi autorizada até que todos os critérios de segurança, moderação e conformidade jurídica estejam concluídos.`,
  },
  {
    question: "Posso participar apenas pela comunidade ou por amizades?",
    answer:
      "Sim. Durante a apresentação, você escolhe livremente entre Namoro, Amizade e Comunidade. É possível acompanhar eventos, paróquias e pedidos de oração mantendo seu perfil de descoberta completamente privado — ou pausar o namoro a qualquer momento no Modo discernimento.",
  },
  {
    question: "Existe uma lista de espera aberta nesta página?",
    answer:
      "Não. Por respeito à sua privacidade e à LGPD, não coletamos e-mails ou dados pessoais nesta página enquanto a infraestrutura de produção, os termos finais e a revisão jurídica do piloto não estiverem formalmente autorizados.",
  },
  {
    question: "Como funciona a proteção de dados e a segurança no aplicativo?",
    answer:
      "O projeto foi desenhado com negação de acesso por padrão, verificação de identidade para namoro, quarentena preventiva de fotos, localização aproximada sem coordenadas exatas e direitos gratuitos do titular (revogação de consentimento, exportação e exclusão completa da conta).",
  },
  {
    question: "Os perfis e eventos mostrados nesta página são de usuários reais?",
    answer:
      "Não. Todo o conteúdo demonstrado nas prévias interativas desta landing page — perfis, conversas, eventos e intenções de oração — é 100% sintético, criado exclusivamente para ilustrar a experiência real do aplicativo.",
  },
] as const;
