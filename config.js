/**
 * Configuração central da página de bio — Jonathan Wallyce
 * Edite os dados abaixo para personalizar links, textos, foto e imagens dos projetos.
 */
window.BIO_CONFIG = {
  brand: {
    monogram: "JW",
    name: "Jonathan Wallyce",
    role: { pt: "Designer", en: "Designer" },
    handle: "@jonathanwallyce",
    // Foto de perfil
    avatarUrl: "./assets/avatar.jpg",
    availability: {
      pt: "Disponível para novos projetos",
      en: "Available for new projects",
    },
    bio: {
      pt: "Designer gráfico, especialista em lançamentos, páginas de vendas e social media. Identidades visuais e campanhas para marcas que querem se destacar.",
      en: "Graphic designer specializing in launches, sales pages, and social media. Visual identities and campaigns for brands built to stand out.",
    },
    whatsappNumber: "5584997036682",
    whatsappMessage: {
      pt: "Olá Jonathan! Vim pelo seu link na bio e gostaria de solicitar um orçamento.",
      en: "Hi Jonathan! I found you via your link in bio and would love to request a quote.",
    },
    email: "contatojonathanwallyce@gmail.com",
    emailSubject: {
      pt: "Orçamento / Contato — Jonathan Wallyce",
      en: "Project Inquiry — Jonathan Wallyce",
    },
    emailBody: {
      pt: "Olá Jonathan! Vim pelo seu link na bio e gostaria de conversar sobre um projeto.",
      en: "Hi Jonathan! I came from your link in bio and would love to discuss a project.",
    },
    socials: [
      { id: "instagram", label: "Instagram", url: "https://instagram.com/jonathanwallyce" },
      { id: "behance", label: "Behance", url: "https://www.behance.net/contatojonatha" },
      { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/jonathan-wallyce-51499a256" },
      { id: "whatsapp", label: "WhatsApp", url: "#whatsapp" },
      { id: "email", label: "E-mail", url: "#gmail" },
    ],
  },

  primaryCta: {
    title: { pt: "Solicitar orçamento", en: "Request a quote" },
    subtitle: {
      pt: "Lançamentos, sites, landing pages e identidade visual",
      en: "Launches, websites, landing pages & brand identity",
    },
    badge: { pt: "WhatsApp", en: "WhatsApp" },
  },

  offers: [
    {
      id: "lancamentos",
      theme: "violet",
      imageUrl: "", // Opcional: "./assets/servico-lancamentos.jpg"
      tag: { pt: "Alta conversão", en: "High conversion" },
      title: { pt: "Design para lançamentos", en: "Launch design" },
      description: {
        pt: "Identidade do evento, páginas de captura, criativos e apresentações sob medida.",
        en: "Event identity, opt-in pages, ad creatives, and tailored slide decks.",
      },
      cta: { pt: "Orçar lançamento", en: "Quote launch" },
      whatsappTopic: {
        pt: "Design para lançamentos",
        en: "Launch design",
      },
    },
    {
      id: "sites",
      theme: "indigo",
      imageUrl: "", // Opcional: "./assets/servico-sites.jpg"
      tag: { pt: "Web & UI", en: "Web & UI" },
      title: { pt: "Sites e landing pages", en: "Websites & landing pages" },
      description: {
        pt: "Páginas rápidas, responsivas e desenhadas para transformar visitas em clientes.",
        en: "Fast, responsive pages engineered to turn visitors into clients.",
      },
      cta: { pt: "Criar minha página", en: "Build my page" },
      whatsappTopic: {
        pt: "Sites e landing pages",
        en: "Websites & landing pages",
      },
    },
    {
      id: "campanhas",
      theme: "fuchsia",
      imageUrl: "", // Opcional: "./assets/servico-campanhas.jpg"
      tag: { pt: "Branding & Social", en: "Branding & Social" },
      title: { pt: "Campanhas e social media", en: "Campaigns & social media" },
      description: {
        pt: "Direção de arte, carrosséis e peças de tráfego com consistência visual.",
        en: "Art direction, carousels, and paid-media assets with visual consistency.",
      },
      cta: { pt: "Ver disponibilidade", en: "Check availability" },
      whatsappTopic: {
        pt: "Campanhas e social media",
        en: "Campaigns & social media",
      },
    },
  ],

  secondaryLinks: [
    {
      index: "01",
      title: { pt: "Portfólio completo no Behance", en: "Full portfolio on Behance" },
      description: {
        pt: "Estudos de caso detalhados, grids e processos criativos",
        en: "Detailed case studies, grids, and creative process",
      },
      url: "https://www.behance.net/contatojonatha",
      action: "external",
    },
    {
      index: "02",
      title: { pt: "Contato comercial por e-mail", en: "Business inquiries via email" },
      description: {
        pt: "Briefings, parcerias com agências e propostas corporativas",
        en: "Briefs, agency partnerships, and corporate proposals",
      },
      url: "#gmail",
      action: "email",
    },
    {
      index: "03",
      title: { pt: "Como funciona meu processo", en: "How my process works" },
      description: {
        pt: "Etapas, prazos médios e formato de entrega dos arquivos",
        en: "Stages, typical timelines, and deliverable formats",
      },
      url: "#processo",
      action: "modal-process",
    },
  ],

  portfolio: [
    {
      id: "oft-group",
      title: "OFT Group",
      category: { pt: "Identidade Visual & Web", en: "Brand Identity & Web" },
      year: "2026",
      palette: ["#1e1b4b", "#4f46e5", "#a78bfa"],
      imageUrl: "", // Opcional: "./assets/projeto-oft-group.jpg"
      summary: {
        pt: "Reposicionamento visual e presença digital institucional com foco em autoridade e clareza comercial.",
        en: "Visual repositioning and corporate web presence focused on authority and commercial clarity.",
      },
      deliverables: {
        pt: ["Identidade visual", "Landing page", "Direção de arte"],
        en: ["Brand identity", "Landing page", "Art direction"],
      },
    },
    {
      id: "liga-corretores",
      title: "A Liga dos Corretores",
      category: { pt: "Design para Lançamento", en: "Launch Design" },
      year: "2026",
      palette: ["#2e1065", "#7c3aed", "#c084fc"],
      imageUrl: "", // Opcional: "./assets/projeto-liga.jpg"
      summary: {
        pt: "Sistema visual completo de lançamento: identidade do evento, página de inscrição, criativos e key visuals.",
        en: "Full launch visual system: event identity, registration page, ad creatives, and key visuals.",
      },
      deliverables: {
        pt: ["Key visual", "Página de captura", "Pack de criativos"],
        en: ["Key visual", "Opt-in page", "Ad creatives pack"],
      },
    },
    {
      id: "sao-joao-do-povo",
      title: "São João do Povo",
      category: { pt: "Campanha & Social Media", en: "Campaign & Social Media" },
      year: "2025",
      palette: ["#3b0764", "#9333ea", "#f59e0b"],
      imageUrl: "", // Opcional: "./assets/projeto-sao-joao.jpg"
      summary: {
        pt: "Direção criativa e desdobramento de campanha festiva para redes sociais, programação e divulgação.",
        en: "Creative direction and festive campaign rollout across social media, schedules, and promos.",
      },
      deliverables: {
        pt: ["Identidade de campanha", "Social media", "Peças promocionais"],
        en: ["Campaign identity", "Social media", "Promo assets"],
      },
    },
    {
      id: "studio-lp",
      title: "Sistema de Conversão",
      category: { pt: "Site & Landing Page", en: "Website & Landing Page" },
      year: "2026",
      palette: ["#0f172a", "#6d28d9", "#38bdf8"],
      imageUrl: "",
      summary: {
        pt: "Arquitetura visual de alta velocidade focada em hierarquia clara, leitura mobile-first e prova social.",
        en: "High-speed visual architecture focused on clear hierarchy, mobile-first reading, and social proof.",
      },
      deliverables: {
        pt: ["UI Design", "Versão mobile", "Protótipo navegável"],
        en: ["UI Design", "Mobile layout", "Interactive prototype"],
      },
    },
  ],

  closing: {
    eyebrow: { pt: "Próximo passo", en: "Next step" },
    title: { pt: "Tem um projeto em mente?", en: "Have a project in mind?" },
    description: {
      pt: "Me conte o objetivo, o prazo e o que você precisa tirar do papel.",
      en: "Tell me your goal, timeline, and what you want to launch.",
    },
    primaryButton: { pt: "Chamar no WhatsApp", en: "Chat on WhatsApp" },
    secondaryButton: { pt: "Copiar e-mail", en: "Copy email" },
  },

  processSteps: [
    {
      num: "01",
      timing: { pt: "Dia 1", en: "Day 1" },
      title: { pt: "Briefing & Diagnóstico", en: "Briefing & Discovery" },
      text: {
        pt: "Alinhamento rápido de objetivo, público, referências visuais e fechamento do escopo.",
        en: "Quick alignment on goals, audience, visual references, and clear scope.",
      },
      deliverables: {
        pt: ["Diagnóstico visual", "Mapa de referências", "Cronograma fechado"],
        en: ["Visual diagnosis", "Reference board", "Locked timeline"],
      },
    },
    {
      num: "02",
      timing: { pt: "Dias 2–4", en: "Days 2–4" },
      title: { pt: "Direção Visual & Protótipo", en: "Visual Direction & Prototype" },
      text: {
        pt: "Criação do conceito principal com prévia interativa para você validar estética e hierarquia.",
        en: "Crafting the core visual direction with an interactive preview for early sign-off.",
      },
      deliverables: {
        pt: ["Conceito principal", "Prévia interativa", "Aprovação visual"],
        en: ["Core concept", "Interactive preview", "Visual sign-off"],
      },
    },
    {
      num: "03",
      timing: { pt: "Dias 5–7", en: "Days 5–7" },
      title: { pt: "Produção & Refinamento", en: "Production & Polish" },
      text: {
        pt: "Desdobramento de todas as telas e peças com ajustes finos de tipografia, contraste e mobile.",
        en: "Full rollout of screens and assets with fine-tuning for typography, contrast, and mobile.",
      },
      deliverables: {
        pt: ["Telas e peças finais", "Versão mobile & desktop", "Rodada de refinamento"],
        en: ["Final screens & assets", "Mobile & desktop", "Polish round"],
      },
    },
    {
      num: "04",
      timing: { pt: "Go live", en: "Go live" },
      title: { pt: "Entrega & Publicação", en: "Handoff & Launch" },
      text: {
        pt: "Arquivos organizados, prontos para rodar, com suporte para colocar seu projeto no ar.",
        en: "Organized, launch-ready files with hands-on support to get your project live.",
      },
      deliverables: {
        pt: ["Arquivos organizados", "Exportação otimizada", "Suporte na publicação"],
        en: ["Organized files", "Optimized exports", "Launch support"],
      },
    },
  ],
};
