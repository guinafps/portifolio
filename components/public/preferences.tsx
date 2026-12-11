"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "pt" | "en" | "es";
export type Theme = "dark" | "light";

const dictionaries: Record<Locale, Record<string, string>> = {
  pt: {
    "a11y.lightTheme": "Ativar tema claro",
    "a11y.darkTheme": "Ativar tema escuro",
    "a11y.language": "Alterar idioma",
    "nav.about": "Sobre",
    "nav.projects": "Projetos",
    "nav.experience": "Experiência",
    "nav.contact": "Contato",
    "nav.talk": "Vamos conversar",
    "nav.startContact": "Iniciar contato",
    "nav.primary": "Navegação principal",
    "nav.openMenu": "Abrir menu",
    "nav.closeMenu": "Fechar menu",
    "footer.role": "JOÃO PEDRO DOS SANTOS / DESENVOLVEDOR",
    "footer.title1": "Código que sai",
    "footer.title2": "do papel.",
    "footer.cta": "INICIAR UM PROJETO",
    "footer.navigation": "NAVEGAÇÃO",
    "footer.networks": "REDES",
    "footer.focus": "FOCO",
    "footer.sites": "Sites institucionais",
    "footer.stores": "Lojas virtuais",
    "footer.apps": "Aplicativos",
    "footer.systems": "Sistemas sob medida",
    "footer.portfolio": "PORTFÓLIO / 2026",
    "footer.top": "Voltar ao topo",
    "home.hero.meta": "SITES INSTITUCIONAIS · LOJAS VIRTUAIS · APLICATIVOS · SISTEMAS SOB MEDIDA",
    "home.hero.kicker": "JOÃO PEDRO DOS SANTOS",
    "home.hero.role": "DESENVOLVEDOR FREELANCER",
    "home.hero.line1": "CÓDIGO QUE",
    "home.hero.line2": "SAI DO PAPEL",
    "home.hero.line3": "E ENTRA EM USO.",
    "home.hero.description": "Sites institucionais, lojas virtuais, aplicativos e sistemas sob medida para negócios de Mundo Novo e região.",
    "home.hero.projects": "VER PROJETOS",
    "home.hero.contact": "FALAR COMIGO",
    "home.about.label": "SOBRE / CAPACIDADES",
    "home.about.line1": "NÃO É SÓ SOBRE",
    "home.about.line2": "ESCREVER CÓDIGO.",
    "home.about.line3": "É SOBRE RESOLVER.",
    "home.about.bio": "Sou João Pedro, desenvolvedor da JPDEV desde setembro de 2024. Crio sites institucionais, lojas virtuais, aplicativos e sistemas sob medida para negócios de Mundo Novo e região.",
    "home.about.since": "FREELANCER DESDE 09.2024",
    "cap.systems.title": "Sistemas sob medida",
    "cap.systems.label": "SISTEMAS SOB MEDIDA",
    "cap.systems.text": "Painéis, cadastros, relatórios e integrações que acompanham os processos e as necessidades do seu negócio.",
    "cap.stores.title": "Lojas virtuais",
    "cap.stores.label": "LOJAS VIRTUAIS",
    "cap.stores.text": "Catálogo de produtos, carrinho e integrações de pagamento e entrega, conforme o que sua loja precisa.",
    "cap.sites.title": "Sites institucionais",
    "cap.sites.label": "SITES INSTITUCIONAIS",
    "cap.sites.text": "Apresente sua empresa, seus serviços ou seus imóveis com um site profissional, responsivo e fácil de navegar.",
    "cap.apps.title": "Aplicativos",
    "cap.apps.label": "APLICATIVOS",
    "cap.apps.text": "Experiências digitais para facilitar o atendimento, conectar clientes e tornar as tarefas do dia a dia mais simples.",
    "home.projects.label": "PROJETOS / GITHUB",
    "home.projects.line1": "PROJETOS REAIS.",
    "home.projects.line2": "CONSTRUÍDOS NA PRÁTICA.",
    "home.projects.description": "Trabalhos já realizados ao longo da minha trajetória. Este arquivo inclui projetos de diferentes áreas, não um catálogo dos serviços que ofereço hoje.",
    "home.projects.archive": "VER ARQUIVO COMPLETO",
    "home.proof.label": "TRAJETÓRIA / EM NÚMEROS",
    "home.proof.start": "COMEÇO COMO FREELANCER",
    "home.proof.middle": "DESENVOLVIMENTO E AUTOMAÇÕES",
    "home.proof.now": "SOLUÇÕES PARA NEGÓCIOS",
    "home.proof.evolving": "EVOLUINDO PROJETO POR PROJETO",
    "home.stat.start": "INÍCIO DA JORNADA",
    "home.stat.cases": "CASES SELECIONADOS",
    "home.stat.repos": "REPOSITÓRIOS NO GITHUB",
    "home.contact.label": "CONTATO",
    "home.contact.line1": "TEM UMA IDEIA?",
    "home.contact.line2": "VAMOS CONSTRUIR.",
    "home.contact.cta": "INICIAR CONTATO",
    "about.hero.eyebrow": "SOBRE / PERFIL",
    "about.hero.line1": "TECNOLOGIA",
    "about.hero.line2": "PARA NEGÓCIOS.",
    "about.hero.line3": "FEITA SOB MEDIDA.",
    "about.hero.description": "Sites institucionais, lojas virtuais, aplicativos e sistemas sob medida para negócios de Mundo Novo e região.",
    "about.journey": "01 — TRAJETÓRIA",
    "about.started": "INÍCIO COMO FREELANCER",
    "about.manifesto": "Aprendo fazendo e evoluo a cada projeto.",
    "about.bio": "Sou João Pedro, desenvolvedor da JPDEV desde setembro de 2024. Crio sites institucionais, lojas virtuais, aplicativos e sistemas sob medida para negócios de Mundo Novo e região.",
    "about.work": "Atendo lojas, imobiliárias e outros negócios, partindo da necessidade de cada empresa para construir uma presença digital profissional e ferramentas que facilitem a rotina.",
    "about.workStyle": "FORMA DE TRABALHAR",
    "about.build1": "Como eu",
    "about.build2": "construo.",
    "about.p1.title": "FUNCIONAR PRIMEIRO",
    "about.p1.text": "Cada projeto começa pelo problema que precisa ser resolvido e pelo resultado que precisa entregar.",
    "about.p2.title": "SIMPLES DE USAR",
    "about.p2.text": "Código e interface devem tornar a experiência direta para quem vai usar a solução.",
    "about.p3.title": "EVOLUIR NA PRÁTICA",
    "about.p3.text": "Cada entrega também é uma oportunidade de testar, aprender e melhorar o próximo projeto.",
    "projects.hero.line1": "PROJETOS",
    "projects.hero.line2": "REAIS.",
    "projects.hero.line3": "RESULTADOS ÚNICOS.",
    "projects.hero.description": "Trabalhos já realizados ao longo da minha trajetória. Este arquivo inclui projetos de diferentes áreas, não um catálogo dos serviços que ofereço hoje.",
    "projects.selected": "ARQUIVO SELECIONADO",
    "projects.works": "trabalhos / 2024—2026",
    "projects.all": "Todos",
    "projects.filter": "Filtrar projetos",
    "projects.next": "PRÓXIMO PASSO",
    "projects.next1": "Sua ideia pode ser",
    "projects.next2": "a próxima.",
    "projects.start": "Começar uma conversa",
    "contact.hero.eyebrow": "CONTATO / NOVO PROJETO",
    "contact.hero.line1": "VAMOS TIRAR",
    "contact.hero.line2": "SUA IDEIA",
    "contact.hero.line3": "DO PAPEL.",
    "contact.hero.description": "Sites institucionais, lojas virtuais, aplicativos e sistemas sob medida para seu negócio em Mundo Novo e região.",
    "contact.hero.action": "INICIAR CONTATO",
    "contact.start": "COMECE POR AQUI",
    "contact.title": "Me conte o que você quer construir.",
    "contact.description": "Conte sobre seu negócio, o que precisa funcionar e o prazo que você imagina.",
    "contact.direct": "RESPOSTA DIRETA",
    "contact.directText": "Retorno pelo seu e-mail.",
    "contact.private": "CONVERSA PRIVADA",
    "contact.privateText": "Seus dados não ficam expostos.",
    "form.head": "PROJETO / BRIEFING",
    "form.steps": "04 ETAPAS",
    "form.name": "Qual é o seu nome?",
    "form.namePlaceholder": "Seu nome",
    "form.email": "Por onde eu respondo?",
    "form.subject": "Sobre o que vamos conversar?",
    "form.subjectPlaceholder": "Site, loja virtual, aplicativo ou sistema...",
    "form.idea": "Conte a ideia.",
    "form.ideaPlaceholder": "Conte sobre seu negócio, o que precisa funcionar e o prazo que você imagina.",
    "form.send": "Enviar mensagem",
    "form.sending": "Enviando...",
    "form.sent": "Mensagem enviada",
    "form.success": "Mensagem recebida. Em breve conversamos.",
    "form.error": "Não foi possível enviar.",
    "form.retry": "Tente novamente em instantes.",
    "case.all": "Todos os projetos",
    "case.overview": "VISÃO GERAL",
    "case.open": "Acessar projeto",
    "case.code": "Ver código",
    "case.goalLabel": "01 / OBJETIVO",
    "case.goal": "O desafio.",
    "case.buildLabel": "02 / IMPLEMENTAÇÃO",
    "case.build": "Como foi construído.",
    "case.resultLabel": "03 / ENTREGA",
    "case.result": "O resultado.",
    "case.next": "PRÓXIMO PROJETO",
    "case.projects": "PROJETOS",
    "case.back": "Voltar ao arquivo",
    "case.frame": "PROJETO / IMAGEM",
  },
  en: {
    "a11y.lightTheme": "Switch to light theme", "a11y.darkTheme": "Switch to dark theme", "a11y.language": "Change language",
    "nav.about": "About", "nav.projects": "Projects", "nav.experience": "Experience", "nav.contact": "Contact", "nav.talk": "Let's talk", "nav.startContact": "Start a conversation", "nav.primary": "Main navigation", "nav.openMenu": "Open menu", "nav.closeMenu": "Close menu",
    "footer.role": "JOÃO PEDRO DOS SANTOS / DEVELOPER", "footer.title1": "Code that leaves", "footer.title2": "the drawing board.", "footer.cta": "START A PROJECT", "footer.navigation": "NAVIGATION", "footer.networks": "SOCIAL", "footer.focus": "FOCUS", "footer.sites": "Business websites", "footer.stores": "Online stores", "footer.apps": "Apps", "footer.systems": "Custom systems", "footer.portfolio": "PORTFOLIO / 2026", "footer.top": "Back to top",
    "home.hero.meta": "BUSINESS WEBSITES · ONLINE STORES · APPS · CUSTOM SYSTEMS", "home.hero.kicker": "JOÃO PEDRO DOS SANTOS", "home.hero.role": "FREELANCE DEVELOPER", "home.hero.line1": "CODE THAT", "home.hero.line2": "LEAVES THE PAGE", "home.hero.line3": "AND GOES LIVE.", "home.hero.description": "Business websites, online stores, apps and custom systems for businesses in Mundo Novo and the surrounding region.", "home.hero.projects": "VIEW PROJECTS", "home.hero.contact": "CONTACT ME",
    "home.about.label": "ABOUT / CAPABILITIES", "home.about.line1": "IT IS NOT JUST", "home.about.line2": "ABOUT WRITING CODE.", "home.about.line3": "IT IS ABOUT SOLVING.", "home.about.bio": "I'm João Pedro, the developer behind JPDEV since September 2024. I build business websites, online stores, apps and custom systems for businesses in Mundo Novo and the surrounding region.", "home.about.since": "FREELANCER SINCE 09.2024",
    "cap.systems.title": "Custom systems", "cap.systems.label": "CUSTOM SYSTEMS", "cap.systems.text": "Dashboards, records, reports and integrations built around your business processes and needs.", "cap.stores.title": "Online stores", "cap.stores.label": "ONLINE STORES", "cap.stores.text": "Product catalogs, shopping carts, and payment and delivery integrations tailored to your store's needs.", "cap.sites.title": "Business websites", "cap.sites.label": "BUSINESS WEBSITES", "cap.sites.text": "Showcase your company, services or properties with a professional, responsive website that's easy to navigate.", "cap.apps.title": "Apps", "cap.apps.label": "APPS", "cap.apps.text": "Digital experiences that simplify customer service, connect customers and make everyday tasks easier.",
    "home.projects.label": "PROJECTS / GITHUB", "home.projects.line1": "REAL PROJECTS.", "home.projects.line2": "BUILT IN PRACTICE.", "home.projects.description": "Past work from different stages of my development journey. This archive includes projects across several fields, not a catalog of my current services.", "home.projects.archive": "VIEW FULL ARCHIVE",
    "home.proof.label": "JOURNEY / IN NUMBERS", "home.proof.start": "START AS A FREELANCER", "home.proof.middle": "DEVELOPMENT AND AUTOMATIONS", "home.proof.now": "BUSINESS SOLUTIONS", "home.proof.evolving": "EVOLVING PROJECT BY PROJECT", "home.stat.start": "START OF THE JOURNEY", "home.stat.cases": "SELECTED CASES", "home.stat.repos": "GITHUB REPOSITORIES",
    "home.contact.label": "CONTACT", "home.contact.line1": "HAVE AN IDEA?", "home.contact.line2": "LET'S BUILD IT.", "home.contact.cta": "START CONTACT",
    "about.hero.eyebrow": "ABOUT / PROFILE", "about.hero.line1": "TECHNOLOGY", "about.hero.line2": "FOR BUSINESS.", "about.hero.line3": "BUILT FOR YOU.", "about.hero.description": "Business websites, online stores, apps and custom systems for businesses in Mundo Novo and the surrounding region.", "about.journey": "01 — JOURNEY", "about.started": "START AS A FREELANCER", "about.manifesto": "I learn by building and improve with every project.", "about.bio": "I'm João Pedro, the developer behind JPDEV since September 2024. I build business websites, online stores, apps and custom systems for businesses in Mundo Novo and the surrounding region.", "about.work": "I work with stores, real estate agencies and other businesses, starting with each company's needs to build a professional online presence and tools that simplify everyday work.", "about.workStyle": "HOW I WORK", "about.build1": "How I", "about.build2": "build.", "about.p1.title": "MAKE IT WORK FIRST", "about.p1.text": "Every project starts with the problem that needs solving and the result it needs to deliver.", "about.p2.title": "SIMPLE TO USE", "about.p2.text": "Code and interface should make the experience straightforward for the people using it.", "about.p3.title": "IMPROVE IN PRACTICE", "about.p3.text": "Every delivery is also an opportunity to test, learn and improve the next project.",
    "projects.hero.line1": "REAL", "projects.hero.line2": "PROJECTS.", "projects.hero.line3": "UNIQUE RESULTS.", "projects.hero.description": "Past work from different stages of my development journey. This archive includes projects across several fields, not a catalog of my current services.", "projects.selected": "SELECTED ARCHIVE", "projects.works": "works / 2024—2026", "projects.all": "All", "projects.filter": "Filter projects", "projects.next": "NEXT STEP", "projects.next1": "Your idea could be", "projects.next2": "the next one.", "projects.start": "Start a conversation",
    "contact.hero.eyebrow": "CONTACT / NEW PROJECT", "contact.hero.line1": "LET'S BRING", "contact.hero.line2": "YOUR IDEA", "contact.hero.line3": "TO LIFE.", "contact.hero.description": "Business websites, online stores, apps and custom systems for your business in Mundo Novo and the surrounding region.", "contact.hero.action": "START CONTACT", "contact.start": "START HERE", "contact.title": "Tell me what you want to build.", "contact.description": "Tell me about your business, the features you need and the timeline you have in mind.", "contact.direct": "DIRECT REPLY", "contact.directText": "I will reply to your email.", "contact.private": "PRIVATE CONVERSATION", "contact.privateText": "Your data is not exposed.",
    "form.head": "PROJECT / BRIEF", "form.steps": "04 STEPS", "form.name": "What is your name?", "form.namePlaceholder": "Your name", "form.email": "Where should I reply?", "form.subject": "What are we going to discuss?", "form.subjectPlaceholder": "Website, online store, app or system...", "form.idea": "Tell me the idea.", "form.ideaPlaceholder": "Tell me about your business, the features you need and the timeline you have in mind.", "form.send": "Send message", "form.sending": "Sending...", "form.sent": "Message sent", "form.success": "Message received. We will talk soon.", "form.error": "The message could not be sent.", "form.retry": "Please try again in a moment.",
    "case.all": "All projects", "case.overview": "OVERVIEW", "case.open": "Open project", "case.code": "View code", "case.goalLabel": "01 / GOAL", "case.goal": "The challenge.", "case.buildLabel": "02 / IMPLEMENTATION", "case.build": "How it was built.", "case.resultLabel": "03 / DELIVERY", "case.result": "The result.", "case.next": "NEXT PROJECT", "case.projects": "PROJECTS", "case.back": "Back to archive", "case.frame": "PROJECT / IMAGE",
  },
  es: {
    "a11y.lightTheme": "Activar tema claro", "a11y.darkTheme": "Activar tema oscuro", "a11y.language": "Cambiar idioma",
    "nav.about": "Sobre mí", "nav.projects": "Proyectos", "nav.experience": "Experiencia", "nav.contact": "Contacto", "nav.talk": "Hablemos", "nav.startContact": "Iniciar contacto", "nav.primary": "Navegación principal", "nav.openMenu": "Abrir menú", "nav.closeMenu": "Cerrar menú",
    "footer.role": "JOÃO PEDRO DOS SANTOS / DESARROLLADOR", "footer.title1": "Código que sale", "footer.title2": "del papel.", "footer.cta": "INICIAR UN PROYECTO", "footer.navigation": "NAVEGACIÓN", "footer.networks": "REDES", "footer.focus": "ENFOQUE", "footer.sites": "Sitios corporativos", "footer.stores": "Tiendas virtuales", "footer.apps": "Aplicaciones", "footer.systems": "Sistemas a medida", "footer.portfolio": "PORTAFOLIO / 2026", "footer.top": "Volver arriba",
    "home.hero.meta": "SITIOS CORPORATIVOS · TIENDAS VIRTUALES · APLICACIONES · SISTEMAS A MEDIDA", "home.hero.kicker": "JOÃO PEDRO DOS SANTOS", "home.hero.role": "DESARROLLADOR FREELANCE", "home.hero.line1": "CÓDIGO QUE", "home.hero.line2": "SALE DEL PAPEL", "home.hero.line3": "Y ENTRA EN USO.", "home.hero.description": "Sitios corporativos, tiendas virtuales, aplicaciones y sistemas a medida para negocios de Mundo Novo y la región.", "home.hero.projects": "VER PROYECTOS", "home.hero.contact": "CONTACTARME",
    "home.about.label": "SOBRE MÍ / CAPACIDADES", "home.about.line1": "NO SE TRATA SOLO", "home.about.line2": "DE ESCRIBIR CÓDIGO.", "home.about.line3": "SE TRATA DE RESOLVER.", "home.about.bio": "Soy João Pedro, desarrollador de JPDEV desde septiembre de 2024. Creo sitios corporativos, tiendas virtuales, aplicaciones y sistemas a medida para negocios de Mundo Novo y la región.", "home.about.since": "FREELANCE DESDE 09.2024",
    "cap.systems.title": "Sistemas a medida", "cap.systems.label": "SISTEMAS A MEDIDA", "cap.systems.text": "Paneles, registros, informes e integraciones que se adaptan a los procesos y necesidades de tu negocio.", "cap.stores.title": "Tiendas virtuales", "cap.stores.label": "TIENDAS VIRTUALES", "cap.stores.text": "Catálogo de productos, carrito e integraciones de pago y envío según las necesidades de tu tienda.", "cap.sites.title": "Sitios corporativos", "cap.sites.label": "SITIOS CORPORATIVOS", "cap.sites.text": "Presenta tu empresa, servicios o inmuebles con un sitio profesional, adaptable y fácil de navegar.", "cap.apps.title": "Aplicaciones", "cap.apps.label": "APLICACIONES", "cap.apps.text": "Experiencias digitales para facilitar la atención, conectar clientes y simplificar las tareas del día a día.",
    "home.projects.label": "PROYECTOS / GITHUB", "home.projects.line1": "PROYECTOS REALES.", "home.projects.line2": "CONSTRUIDOS EN LA PRÁCTICA.", "home.projects.description": "Trabajos realizados a lo largo de mi trayectoria. Este archivo incluye proyectos de distintas áreas, no un catálogo de los servicios que ofrezco hoy.", "home.projects.archive": "VER ARCHIVO COMPLETO",
    "home.proof.label": "TRAYECTORIA / EN NÚMEROS", "home.proof.start": "COMIENZO COMO FREELANCE", "home.proof.middle": "DESARROLLO Y AUTOMATIZACIONES", "home.proof.now": "SOLUCIONES PARA NEGOCIOS", "home.proof.evolving": "EVOLUCIONANDO PROYECTO A PROYECTO", "home.stat.start": "INICIO DE LA TRAYECTORIA", "home.stat.cases": "CASOS SELECCIONADOS", "home.stat.repos": "REPOSITORIOS EN GITHUB",
    "home.contact.label": "CONTACTO", "home.contact.line1": "¿TIENES UNA IDEA?", "home.contact.line2": "VAMOS A CREARLA.", "home.contact.cta": "INICIAR CONTACTO",
    "about.hero.eyebrow": "SOBRE MÍ / PERFIL", "about.hero.line1": "TECNOLOGÍA", "about.hero.line2": "PARA NEGOCIOS.", "about.hero.line3": "HECHA A MEDIDA.", "about.hero.description": "Sitios corporativos, tiendas virtuales, aplicaciones y sistemas a medida para negocios de Mundo Novo y la región.", "about.journey": "01 — TRAYECTORIA", "about.started": "INICIO COMO FREELANCE", "about.manifesto": "Aprendo creando y evoluciono con cada proyecto.", "about.bio": "Soy João Pedro, desarrollador de JPDEV desde septiembre de 2024. Creo sitios corporativos, tiendas virtuales, aplicaciones y sistemas a medida para negocios de Mundo Novo y la región.", "about.work": "Trabajo con tiendas, inmobiliarias y otros negocios, partiendo de las necesidades de cada empresa para construir una presencia digital profesional y herramientas que faciliten la rutina.", "about.workStyle": "FORMA DE TRABAJAR", "about.build1": "Cómo", "about.build2": "construyo.", "about.p1.title": "FUNCIONAR PRIMERO", "about.p1.text": "Cada proyecto comienza por el problema que hay que resolver y el resultado que debe entregar.", "about.p2.title": "FÁCIL DE USAR", "about.p2.text": "El código y la interfaz deben hacer que la experiencia sea directa para quien utiliza la solución.", "about.p3.title": "EVOLUCIONAR EN LA PRÁCTICA", "about.p3.text": "Cada entrega también es una oportunidad para probar, aprender y mejorar el siguiente proyecto.",
    "projects.hero.line1": "PROYECTOS", "projects.hero.line2": "REALES.", "projects.hero.line3": "RESULTADOS ÚNICOS.", "projects.hero.description": "Trabajos realizados a lo largo de mi trayectoria. Este archivo incluye proyectos de distintas áreas, no un catálogo de los servicios que ofrezco hoy.", "projects.selected": "ARCHIVO SELECCIONADO", "projects.works": "trabajos / 2024—2026", "projects.all": "Todos", "projects.filter": "Filtrar proyectos", "projects.next": "SIGUIENTE PASO", "projects.next1": "Tu idea puede ser", "projects.next2": "la próxima.", "projects.start": "Iniciar una conversación",
    "contact.hero.eyebrow": "CONTACTO / NUEVO PROYECTO", "contact.hero.line1": "VAMOS A SACAR", "contact.hero.line2": "TU IDEA", "contact.hero.line3": "DEL PAPEL.", "contact.hero.description": "Sitios corporativos, tiendas virtuales, aplicaciones y sistemas a medida para tu negocio en Mundo Novo y la región.", "contact.hero.action": "INICIAR CONTACTO", "contact.start": "EMPIEZA AQUÍ", "contact.title": "Cuéntame qué quieres construir.", "contact.description": "Cuéntame sobre tu negocio, qué debe funcionar y el plazo que imaginas.", "contact.direct": "RESPUESTA DIRECTA", "contact.directText": "Responderé a tu correo.", "contact.private": "CONVERSACIÓN PRIVADA", "contact.privateText": "Tus datos no quedan expuestos.",
    "form.head": "PROYECTO / BRIEFING", "form.steps": "04 ETAPAS", "form.name": "¿Cuál es tu nombre?", "form.namePlaceholder": "Tu nombre", "form.email": "¿Dónde debo responder?", "form.subject": "¿De qué vamos a hablar?", "form.subjectPlaceholder": "Sitio, tienda virtual, aplicación o sistema...", "form.idea": "Cuéntame la idea.", "form.ideaPlaceholder": "Cuéntame sobre tu negocio, qué debe funcionar y el plazo que imaginas.", "form.send": "Enviar mensaje", "form.sending": "Enviando...", "form.sent": "Mensaje enviado", "form.success": "Mensaje recibido. Hablaremos pronto.", "form.error": "No se pudo enviar el mensaje.", "form.retry": "Inténtalo de nuevo en unos instantes.",
    "case.all": "Todos los proyectos", "case.overview": "VISIÓN GENERAL", "case.open": "Abrir proyecto", "case.code": "Ver código", "case.goalLabel": "01 / OBJETIVO", "case.goal": "El desafío.", "case.buildLabel": "02 / IMPLEMENTACIÓN", "case.build": "Cómo fue construido.", "case.resultLabel": "03 / ENTREGA", "case.result": "El resultado.", "case.next": "SIGUIENTE PROYECTO", "case.projects": "PROYECTOS", "case.back": "Volver al archivo", "case.frame": "PROYECTO / IMAGEN",
  },
};

type PreferencesValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, replacements?: Record<string, string | number>) => string;
};

const PreferencesContext = createContext<PreferencesValue | null>(null);

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pt");

  useEffect(() => {
    const savedLocale = window.localStorage.getItem("jp-locale");
    const restorePreferences = window.setTimeout(() => {
      if (savedLocale === "pt" || savedLocale === "en" || savedLocale === "es") setLocaleState(savedLocale);
    }, 0);
    return () => window.clearTimeout(restorePreferences);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.style.colorScheme = "dark";
    window.localStorage.removeItem("jp-theme");
  }, []);

  useEffect(() => {
    const language = locale === "pt" ? "pt-BR" : locale === "es" ? "es" : "en";
    document.documentElement.lang = language;
    window.localStorage.setItem("jp-locale", locale);
  }, [locale]);

  const value = useMemo<PreferencesValue>(() => ({
    locale,
    setLocale: setLocaleState,
    t: (key, replacements) => {
      let text = dictionaries[locale][key] ?? dictionaries.pt[key] ?? key;
      for (const [name, replacement] of Object.entries(replacements ?? {})) {
        text = text.replaceAll(`{${name}}`, String(replacement));
      }
      return text;
    },
  }), [locale]);

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error("usePreferences must be used inside PreferencesProvider");
  return value;
}

export function I18nText({ id, replacements }: { id: string; replacements?: Record<string, string | number> }) {
  const { t } = usePreferences();
  return <>{t(id, replacements)}</>;
}
