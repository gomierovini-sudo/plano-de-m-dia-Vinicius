import { Task, CalendarItem, AdCampaign } from './types';

export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    category: 'profile',
    title: 'Limpeza de "Seguindo"',
    description: 'Deixar de seguir perfis que não são clientes/parceiros. Meta: < Seguidores.',
    completed: false,
  },
  {
    id: '2',
    category: 'profile',
    title: 'Atualizar Bio',
    description: 'Mudar para: 🍕 A melhor pizza no Forno a Lenha de Itapoá! | 👇 Peça agora:',
    completed: false,
  },
  {
    id: '3',
    category: 'profile',
    title: 'Padronizar Destaques',
    description: 'Criar capas para: Cardápio, Promoções, Depoimentos, Localização.',
    completed: false,
  },
  {
    id: '4',
    category: 'gmb',
    title: 'Atualizar Google Meu Negócio',
    description: 'Verificar horários e postar foto da Promoção na aba "Novidades".',
    completed: false,
  },
  {
    id: '5',
    category: 'content',
    title: 'Refazer Banner Promoção',
    description: 'Criar arte limpa: "2 PIZZAS GIGANTES POR R$ 90,00" com foto real.',
    completed: false,
  },
];

export const WEEKLY_SCHEDULE: CalendarItem[] = [
  {
    day: 'Terça-feira',
    instagramAction: 'Foto de um lanche/petisco (para variar).',
    whatsappAction: 'Status com cardápio de lanches.',
    focus: 'engajamento'
  },
  {
    day: 'Quarta-feira',
    instagramAction: 'Post da Promoção 2xR$90 (Foco em Delivery).',
    whatsappAction: 'Disparo em lista de transmissão avisando da promo.',
    focus: 'venda'
  },
  {
    day: 'Quinta-feira',
    instagramAction: 'TBT ou Foto da equipe/local (Humanização).',
    whatsappAction: 'Status: "Quase sexta, que tal uma pizza?"',
    focus: 'branding'
  },
  {
    day: 'Sexta-feira',
    instagramAction: 'Reels: Pizza saindo do forno (Vídeo curto).',
    whatsappAction: 'Status com link direto de pedidos.',
    focus: 'venda'
  },
  {
    day: 'Sábado',
    instagramAction: 'Foto de cliente ou repost de Stories (Prova Social).',
    whatsappAction: 'Status reforçando o horário de atendimento.',
    focus: 'branding'
  },
  {
    day: 'Domingo',
    instagramAction: 'Foto de pizza doce (sobremesa).',
    whatsappAction: 'Status: "Domingou com pizza!"',
    focus: 'engajamento'
  },
];

export const AD_CAMPAIGNS: AdCampaign[] = [
  {
    id: 'c1',
    name: 'Campanha Vendas (Promo)',
    objective: 'Mensagens para WhatsApp',
    audience: 'Itapoá + 6km, 18-55 anos, Interesses: Pizza, Delivery',
    budget: 'R$ 15,00 / dia',
    copy: 'Jantar resolvido em Itapoá! 🍕 2 Pizzas Grandes no Forno a Lenha por apenas R$ 90,00. Escolha seus sabores favoritos e peça agora! 👇',
    imageAlt: 'Foto de duas pizzas grandes (Salgada e Doce) sobre mesa de madeira.'
  },
  {
    id: 'c2',
    name: 'Campanha Institucional',
    objective: 'Reconhecimento / Engajamento',
    audience: 'Turistas e Locais (Raio 4km)',
    budget: 'R$ 10,00 / dia',
    copy: 'O verdadeiro sabor do forno a lenha você encontra aqui no Neco\'s. Venha conhecer ou peça no delivery. 🪵🔥',
    imageAlt: 'Vídeo close-up da pizza borbulhando no forno a lenha.'
  }
];
