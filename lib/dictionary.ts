import type { Locale } from "./i18n";

/**
 * Interface copy, transcribed from the Figma text layers ("IGGOW, Site v1").
 * Editable content (hero, about, contact info, projects) can be overridden in
 * Sanity; these strings are the fallback and the source for fixed UI labels.
 */
const en = {
  nav: { work: "Work", about: "About", contact: "Contact" },
  langSwitch: { label: "PT", aria: "Ver em português" },
  hero: {
    title: "Product & Digital Design Studio.",
    subtitle: "Product, brand, and digital experiences built for what comes next.",
    cta: "Explore our work",
    slogan: "Create What's Next. Shape Tomorrow.",
    talk: "Let's Talk",
  },
  work: {
    title: "WORK",
    filters: { all: "All", product: "Product", brand: "Brand", digital: "Digital Experience" },
    empty: "No projects in this category yet.",
    pageTitle: "Work",
    pageIntro: "Selected product, brand, and digital experience work. Different disciplines. One connected experience.",
  },
  expertise: {
    title: "EXPERTISE",
    items: [
      {
        title: "Branding",
        text: "We build cohesive brand identities and visual systems with geometric precision—aligning strategic positioning with clear expression to scale across any digital ecosystem.",
      },
      {
        title: "UX Design",
        text: "We design intuitive interfaces and scalable design systems that eliminate operational friction, turning complex workflows into clear, results-driven digital products.",
      },
      {
        title: "Product & AI",
        text: "We unite product strategy and artificial intelligence to turn complex technological capabilities into practical, reliable, and scalable digital solutions.",
      },
    ],
  },
  marquee: ["Digital Experience Design", "Less Noise. More Progress.", "Product Strategy & AI"],
  about: {
    title: "ABOUT",
    text: "IGGOW is a Product & Digital Design Studio uniting strategy, design, technology, and AI to create measurable business value. Rather than treating screens, logos, and platforms as isolated deliverables, we approach design as one interconnected ecosystem—starting with the core business challenge before drawing any interface. Less noise. More progress.",
    capabilitiesTitle: "Core Capabilities",
    capabilities: [
      { title: "Product Strategy & Design", text: "Vision, value architecture, and end-to-end digital products built for scale." },
      { title: "UX/UI & Design Systems", text: "Intuitive interfaces and structured systems that eliminate friction." },
      { title: "AI Products", text: "Practical, reliable digital experiences powered by artificial intelligence." },
      { title: "Brand Identity & Systems", text: "Geometric precision and cohesive brand architecture for ambitious companies." },
    ],
    valuesTitle: "Core Values",
    values: ["Strategic Clarity", "Integrated Systems", "Purposeful Design", "Technological Innovation", "Direct Execution"],
    audienceTitle: "Who we work with",
    audience: [
      {
        title: "Early-Stage Startups",
        text: "Founders translating complex technological concepts into structured, market-ready MVPs and cohesive brand systems from day one.",
      },
      {
        title: "High-Growth Scale-Ups",
        text: "Product and engineering leaders seeking scalable design systems and AI-powered experiences to eliminate operational friction.",
      },
      {
        title: "Established Enterprises",
        text: "Corporate innovators modernizing legacy digital platforms and aligning brand architecture with current business goals.",
      },
    ],
    statement: "Different disciplines. One connected experience.",
  },
  footer: {
    title: "Let's talk!",
    subtitle: "Have a complex challenge or a new product in mind? Let's build what comes next.",
    rights: "© 2026 IGGOW™. All rights reserved.",
    location: "Votuporanga, SP — Operating across Brazil & Worldwide.",
  },
  case: {
    back: "Back to Work",
    client: "Client",
    role: "Role",
    year: "Year",
    sections: ["The Challenge", "Strategy & Approach", "The Solution", "Impact / Results"],
    nextLabel: "Next Case Study",
    nextLink: "View Project",
  },
  contact: {
    title: "Let's build what comes next.",
    subtitle:
      "Tell us about your product, brand, or challenge. No fluff—just a direct conversation about how we can create measurable value together.",
    fields: {
      name: "Name",
      namePh: "Your name",
      email: "Email",
      emailPh: "Work email",
      company: "Company / Project",
      companyPh: "Company or startup name",
      scope: "Scope",
      briefing: "Briefing",
      briefingPh: "What are we building? (Goals, timeline, or current challenge)",
    },
    scopes: ["Product Design", "Brand Identity", "Design System", "AI Product", "Strategy"],
    submit: "Send Inquiry",
    sending: "Sending…",
    success: "Message received. We'll reply within one business day.",
    error: "Something went wrong. Please write to us directly at",
    sidebar: { email: "Direct Email", location: "Location", hours: "Hours" },
    locationValue: "Votuporanga, SP — Brazil (Working globally)",
    hoursValue: "Mon-Fri, 08:00 – 18:00 (BRT)",
  },
  notFound: {
    title: "Page not found.",
    text: "This page doesn't exist or has moved. Less noise—let's get you back on track.",
    cta: "Back to home",
  },
  seo: {
    homeTitle: "IGGOW — Product & Digital Design Studio",
    homeDescription:
      "IGGOW is a Product & Digital Design Studio uniting strategy, design, technology, and AI to create measurable business value. Less noise. More progress.",
    workDescription: "Selected product, brand, and digital experience work by IGGOW.",
    aboutDescription:
      "Strategy, design, technology, and AI as one interconnected ecosystem. Learn how IGGOW builds products, brands, and digital experiences.",
    contactDescription: "Have a complex challenge or a new product in mind? Talk to IGGOW and let's build what comes next.",
  },
};

export type Dictionary = typeof en;

const pt: Dictionary = {
  nav: { work: "Projetos", about: "Sobre", contact: "Contacto" },
  langSwitch: { label: "EN", aria: "View in English" },
  hero: {
    title: "Estúdio de Product & Digital Design.",
    subtitle: "Produtos, marcas e experiências digitais construídas para o que vem a seguir.",
    cta: "Explorar projetos",
    slogan: "Create What's Next. Shape Tomorrow.",
    talk: "Vamos conversar",
  },
  work: {
    title: "PROJETOS",
    filters: { all: "Todos", product: "Produto", brand: "Marca", digital: "Experiência Digital" },
    empty: "Ainda não há projetos nesta categoria.",
    pageTitle: "Projetos",
    pageIntro: "Projetos selecionados de produto, marca e experiência digital. Diferentes disciplinas. Uma experiência conectada.",
  },
  expertise: {
    title: "ESPECIALIDADES",
    items: [
      {
        title: "Branding",
        text: "Construímos identidades de marca e sistemas visuais com precisão geométrica — alinhando posicionamento estratégico e expressão clara para escalar em qualquer ecossistema digital.",
      },
      {
        title: "UX Design",
        text: "Desenhamos interfaces intuitivas e design systems escaláveis que eliminam fricções operacionais, transformando fluxos complexos em produtos digitais claros e orientados a resultados.",
      },
      {
        title: "Produto & IA",
        text: "Unimos estratégia de produto e inteligência artificial para transformar capacidades tecnológicas complexas em soluções digitais práticas, confiáveis e escaláveis.",
      },
    ],
  },
  marquee: ["Digital Experience Design", "Menos Ruído. Mais Progresso.", "Product Strategy & AI"],
  about: {
    title: "SOBRE",
    text: "A IGGOW é um estúdio de Product & Digital Design que une estratégia, design, tecnologia e IA para gerar valor mensurável de negócio. Em vez de tratar ecrãs, logotipos e plataformas como entregas isoladas, abordamos o design como um ecossistema interligado — começando pelo desafio de negócio antes de desenhar qualquer interface. Menos ruído. Mais progresso.",
    capabilitiesTitle: "Capacidades Principais",
    capabilities: [
      { title: "Product Strategy & Design", text: "Visão, arquitetura de valor e produtos digitais de ponta a ponta preparados para escalar." },
      { title: "UX/UI & Design Systems", text: "Interfaces intuitivas e sistemas estruturados que eliminam fricções." },
      { title: "AI Products", text: "Experiências digitais práticas e confiáveis impulsionadas por inteligência artificial." },
      { title: "Brand Identity & Systems", text: "Precisão geométrica e arquitetura de marca coesa para empresas ambiciosas." },
    ],
    valuesTitle: "Valores Centrais",
    values: ["Clareza Estratégica", "Sistemas Integrados", "Design com Propósito", "Inovação Tecnológica", "Execução Direta"],
    audienceTitle: "Com quem trabalhamos",
    audience: [
      {
        title: "Startups em estágio inicial",
        text: "Fundadores que precisam traduzir ideias tecnológicas complexas em MVPs estruturados e sistemas de marca coesos desde o primeiro dia.",
      },
      {
        title: "Scale-ups de alto crescimento",
        text: "Líderes de produto e tecnologia que buscam design systems escaláveis e experiências com IA para eliminar fricções na expansão.",
      },
      {
        title: "Empresas estabelecidas",
        text: "Inovadores corporativos que desejam modernizar plataformas legadas e alinhar a identidade de marca aos objetivos atuais do negócio.",
      },
    ],
    statement: "Different disciplines. One connected experience.",
  },
  footer: {
    title: "Vamos conversar!",
    subtitle: "Tem um desafio complexo ou um novo produto em mente? Vamos construir o próximo passo.",
    rights: "© 2026 IGGOW™. Todos os direitos reservados.",
    location: "Votuporanga, SP — Atuação em todo o Brasil e Mundo.",
  },
  case: {
    back: "Voltar para Projetos",
    client: "Cliente",
    role: "Escopo",
    year: "Ano",
    sections: ["O Desafio", "Estratégia & Abordagem", "A Solução", "Impacto / Resultados"],
    nextLabel: "Próximo Estudo de Caso",
    nextLink: "Ver Projeto",
  },
  contact: {
    title: "Vamos construir o que vem a seguir.",
    subtitle:
      "Fale-nos sobre o seu produto, marca ou desafio. Sem ruído — apenas uma conversa direta sobre como gerar valor real para o seu negócio.",
    fields: {
      name: "Nome",
      namePh: "O seu nome",
      email: "E-mail",
      emailPh: "E-mail profissional",
      company: "Empresa / Projeto",
      companyPh: "Nome da empresa ou startup",
      scope: "Escopo",
      briefing: "Briefing",
      briefingPh: "O que vamos construir? (Objetivos, prazos ou desafio atual)",
    },
    scopes: ["Product Design", "Brand Identity", "Design System", "AI Product", "Estratégia"],
    submit: "Enviar Mensagem",
    sending: "A enviar…",
    success: "Mensagem recebida. Respondemos em até um dia útil.",
    error: "Algo correu mal. Escreva-nos diretamente para",
    sidebar: { email: "E-mail Direto", location: "Localização", hours: "Horário" },
    locationValue: "Votuporanga, SP — Brasil (Atuação global)",
    hoursValue: "Seg-Sex, 08:00 – 18:00",
  },
  notFound: {
    title: "Página não encontrada.",
    text: "Esta página não existe ou mudou de lugar. Menos ruído — vamos voltar ao caminho certo.",
    cta: "Voltar ao início",
  },
  seo: {
    homeTitle: "IGGOW — Estúdio de Product & Digital Design",
    homeDescription:
      "A IGGOW é um estúdio de Product & Digital Design que une estratégia, design, tecnologia e IA para gerar valor mensurável de negócio. Menos ruído. Mais progresso.",
    workDescription: "Projetos selecionados de produto, marca e experiência digital da IGGOW.",
    aboutDescription:
      "Estratégia, design, tecnologia e IA como um ecossistema interligado. Conheça como a IGGOW constrói produtos, marcas e experiências digitais.",
    contactDescription: "Tem um desafio complexo ou um novo produto em mente? Fale com a IGGOW e vamos construir o próximo passo.",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, pt };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}
