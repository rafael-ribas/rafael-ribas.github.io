/**
 * Rafael Ribas Portfolio
 * Lightweight interactions using vanilla JavaScript only.
 */

(() => {
  "use strict";

  const translations = {
    "pt-BR": {
      "skip":"Pular para o conteúdo","nav.expertise":"Atuação","nav.about":"Sobre","nav.experience":"Experiência","nav.projects":"Projetos","nav.background":"Formação","nav.contact":"Contato",
      "hero.eyebrow":"Business Analytics aplicado a Finanças e Performance","hero.title":"Transformando dados financeiros e operacionais em <span>decisões de negócio.</span>","hero.lead":"Economista com atuação em Controladoria, FP&A, Business Intelligence, Data Analytics e Automação.","hero.positioning":"Desenvolvo soluções analíticas confiáveis que ajudam gestores a compreender a performance, identificar oportunidades e tomar melhores decisões.","hero.projects":"Ver projetos selecionados","hero.resume":"Baixar currículo",
      "dashboard.overview":"VISÃO EXECUTIVA","dashboard.performance":"Performance do negócio","dashboard.revenue":"Receita","dashboard.margin":"Margem EBITDA","dashboard.accuracy":"Acurácia do forecast","dashboard.actualForecast":"REALIZADO vs FORECAST","dashboard.monthly":"Desempenho mensal","dashboard.insightLabel":"PRINCIPAL INSIGHT","dashboard.insightTitle":"A margem aumentou apesar do menor volume de vendas.","dashboard.insightText":"O mix de produtos e as economias em compras compensaram a variação de volume.","dashboard.insightTag":"Análise pronta para decisão",
      "trust.business":"Visão de negócio","trust.businessText":"A tecnologia apoia a decisão","trust.finance":"Base financeira","trust.financeText":"Controladoria e performance","trust.analytics":"Analytics ponta a ponta","trust.analyticsText":"Do dado bruto ao insight executivo","trust.reliability":"Entrega confiável","trust.reliabilityText":"Qualidade, governança e automação",
      "about.kicker":"Sobre","about.title":"Um profissional híbrido entre finanças, dados e estratégia.","about.p1":"Minha formação em Economia e Controladoria pela Universidade de São Paulo fornece a base de negócio para entender o que gestores realmente precisam dos dados.","about.p2":"A partir dessa base, aplico Business Intelligence, análise de dados e automação para estruturar informações financeiras e operacionais, desenvolver indicadores, melhorar processos de reporte e apoiar decisões com maior confiabilidade.","expertise.kicker":"Áreas de atuação","expertise.title":"Desafios de negócio resolvidos com disciplina analítica.","expertise.subtitle":"Capacidades organizadas por resultados de negócio — não por ferramentas isoladas.","experience.kicker":"Trajetória profissional","experience.title":"Experiência conectando operação, finanças e informação.","projects.kicker":"Projetos selecionados","projects.title":"Projetos desenvolvidos a partir de problemas reais de negócio.","skills.kicker":"Competências","skills.title":"Um conjunto completo de competências para Business Analytics.","background.kicker":"Formação e desenvolvimento","background.title":"Formação de negócio reforçada por aprendizado técnico contínuo.","metrics.business.title":"Visão de negócio","metrics.business.text":"Entendo o negócio antes de analisar os dados.","metrics.business.tags":"Economia · Controladoria · FP&A","metrics.data.title":"Informação confiável","metrics.data.text":"Estruturo e valido dados para produzir informações confiáveis.","metrics.data.tags":"ETL · Modelagem de Dados · Qualidade de Dados","metrics.analysis.title":"Suporte à decisão","metrics.analysis.text":"Transformo dados financeiros e operacionais em insights acionáveis.","metrics.analysis.tags":"KPIs · Dashboards · Forecast · Reporting","metrics.automation.title":"Eficiência de processos","metrics.automation.text":"Automatizo processos recorrentes para reduzir trabalho manual e melhorar a consistência.","metrics.automation.tags":"Python · APIs · Automação","contact.kicker":"Vamos conversar","contact.title":"Procura alguém que compreenda os números e o negócio por trás deles?","contact.email":"Enviar e-mail","contact.resume":"Baixar currículo","footer.top":"Voltar ao topo ↑"
    },
    "en-US": {
      "skip":"Skip to content","nav.expertise":"Expertise","nav.about":"About", "nav.experience":"Experience","nav.projects":"Projects","nav.background":"Background","nav.contact":"Contact",
      "hero.eyebrow":"Business Analytics applied to Finance & Performance","hero.title":"Turning financial and operational data into <span>business decisions.</span>","hero.lead":"Economist specializing in Controllership, FP&A, Business Intelligence, Data Analytics and Automation.","hero.positioning":"I build reliable analytical solutions that help leaders understand performance, identify opportunities and make better decisions.","hero.projects":"View selected projects","hero.resume":"Download resume",
      "dashboard.overview":"EXECUTIVE OVERVIEW","dashboard.performance":"Business Performance","dashboard.revenue":"Revenue","dashboard.margin":"EBITDA Margin","dashboard.accuracy":"Forecast Accuracy","dashboard.actualForecast":"ACTUAL vs FORECAST","dashboard.monthly":"Monthly performance","dashboard.insightLabel":"KEY INSIGHT","dashboard.insightTitle":"Margin increased despite lower sales volume.","dashboard.insightText":"Product mix and procurement savings offset the volume variance.","dashboard.insightTag":"Decision-ready analysis",
      "trust.business":"Business-first","trust.businessText":"Technology supports the decision","trust.finance":"Finance foundation","trust.financeText":"Controllership and performance","trust.analytics":"End-to-end analytics","trust.analyticsText":"From raw data to executive insight","trust.reliability":"Reliable delivery","trust.reliabilityText":"Quality, governance and automation",
      "about.kicker":"About","about.title":"A hybrid professional across finance, data and strategy.","about.p1":"My education in Economics and Controllership at the University of São Paulo provides the business foundation to understand what managers actually need from data.","about.p2":"From that foundation, I apply Business Intelligence, data analysis and automation to structure financial and operational information, develop indicators, improve reporting processes and support more reliable decisions.","expertise.kicker":"Areas of expertise","expertise.title":"Business challenges solved with analytical discipline.","expertise.subtitle":"Capabilities organized around business outcomes — not isolated tools.","experience.kicker":"Professional journey","experience.title":"Experience connecting operations, finance and information.","projects.kicker":"Selected work","projects.title":"Projects designed around real business problems.","skills.kicker":"Capabilities","skills.title":"A complete toolkit for business analytics.","background.kicker":"Education & development","background.title":"Business education reinforced by continuous technical learning.","metrics.business.title":"Business Perspective","metrics.business.text":"I understand the business before analyzing the data.","metrics.business.tags":"Economics · Controllership · FP&A","metrics.data.title":"Reliable Information","metrics.data.text":"I structure and validate data to create trustworthy information.","metrics.data.tags":"ETL · Data Modeling · Data Quality","metrics.analysis.title":"Decision Support","metrics.analysis.text":"I translate financial and operational data into actionable insights.","metrics.analysis.tags":"KPIs · Dashboards · Forecast · Reporting","metrics.automation.title":"Process Efficiency","metrics.automation.text":"I automate recurring processes to reduce manual effort and improve consistency.","metrics.automation.tags":"Python · APIs · Automation","contact.kicker":"Let's connect","contact.title":"Looking for someone who understands both the numbers and the business behind them?","contact.email":"Email me","contact.resume":"Download resume","footer.top":"Back to top ↑"
    }
  };



  const staticPhrasePairs = [{"en": "Finance • BI • Analytics", "pt": "Finanças • BI • Analytics"}, {"en": "FY 2026", "pt": "AF 2026"}, {"en": "Target 95%", "pt": "Meta 95%"}, {"en": "● Actual  ○ Forecast", "pt": "● Realizado  ○ Forecast"}, {"en": "Finance", "pt": "Finanças"}, {"en": "Sales", "pt": "Vendas"}, {"en": "Operations", "pt": "Operações"}, {"en": "Inventory", "pt": "Estoque"}, {"en": "Integrated view", "pt": "Visão integrada"}, {"en": "DATA PIPELINE", "pt": "PIPELINE DE DADOS"}, {"en": "Automated refresh", "pt": "Atualização automatizada"}, {"en": "DATA QUALITY", "pt": "QUALIDADE DOS DADOS"}, {"en": "Validated", "pt": "Validado"}, {"en": "My background in", "pt": "Minha formação em"}, {"en": "Economics and Controllership at the University of São Paulo", "pt": "Economia e Controladoria pela Universidade de São Paulo"}, {"en": "provides the business foundation to understand what decision-makers actually need from data.", "pt": "fornece a base de negócio para compreender o que os tomadores de decisão realmente precisam dos dados."}, {"en": "I combine that perspective with Business Intelligence, analytics and automation to structure financial and operational information, develop performance indicators, improve reporting processes and translate complex datasets into clear management insights.", "pt": "Combino essa perspectiva com Business Intelligence, análise de dados e automação para estruturar informações financeiras e operacionais, desenvolver indicadores de desempenho, melhorar processos de reporte e transformar dados complexos em insights gerenciais claros."}, {"en": "Controllership", "pt": "Controladoria"}, {"en": "Data Modeling", "pt": "Modelagem de Dados"}, {"en": "FP&A & Finance", "pt": "FP&A e Finanças"}, {"en": "Planning, performance monitoring and management information for more confident financial decisions.", "pt": "Planejamento, acompanhamento de performance e informações gerenciais para decisões financeiras mais seguras."}, {"en": "Financial Planning & Analysis", "pt": "Planejamento e Análise Financeira"}, {"en": "Budget and Forecast", "pt": "Orçamento e Forecast"}, {"en": "KPIs and Business Performance", "pt": "KPIs e Performance Empresarial"}, {"en": "Profitability and Variance Analysis", "pt": "Rentabilidade e Análise de Variações"}, {"en": "Executive reporting experiences that make complex information easier to understand and act upon.", "pt": "Relatórios executivos que tornam informações complexas mais fáceis de compreender e utilizar."}, {"en": "Power BI and Executive Dashboards", "pt": "Power BI e Dashboards Executivos"}, {"en": "Power Query and DAX", "pt": "Power Query e DAX"}, {"en": "Semantic Models and Data Storytelling", "pt": "Modelos Semânticos e Data Storytelling"}, {"en": "Governance and Self-Service BI", "pt": "Governança e BI Self-Service"}, {"en": "Structured analysis of financial and operational data to identify patterns, causes and opportunities.", "pt": "Análise estruturada de dados financeiros e operacionais para identificar padrões, causas e oportunidades."}, {"en": "Python, SQL and Exploratory Analysis", "pt": "Python, SQL e Análise Exploratória"}, {"en": "ETL and Data Modeling", "pt": "ETL e Modelagem de Dados"}, {"en": "About", "pt": "Sobre"}, {"en": "Data Quality and Validation", "pt": "Qualidade e Validação de Dados"}, {"en": "Statistics and Performance Analysis", "pt": "Estatística e Análise de Performance"}, {"en": "Automation", "pt": "Automação"}, {"en": "Reliable workflows that reduce manual effort, improve consistency and accelerate recurring analysis.", "pt": "Fluxos confiáveis que reduzem trabalho manual, aumentam a consistência e aceleram análises recorrentes."}, {"en": "Python and Process Automation", "pt": "Python e Automação de Processos"}, {"en": "APIs and Systems Integration", "pt": "APIs e Integração de Sistemas"}, {"en": "Automated Reporting", "pt": "Relatórios Automatizados"}, {"en": "Web Data Collection and Selenium", "pt": "Coleta de Dados Web e Selenium"}, {"en": "A career built on understanding business processes and improving how information supports management.", "pt": "Uma trajetória construída sobre a compreensão dos processos de negócio e a melhoria do suporte informacional à gestão."}, {"en": "Current focus", "pt": "Atuação atual"}, {"en": "Data & Business Intelligence Consultant", "pt": "Consultor de Dados e Business Intelligence"}, {"en": "Development of analytical solutions, data pipelines, dashboards and automations focused on management reporting, operational visibility and decision support.", "pt": "Desenvolvimento de soluções analíticas, pipelines de dados, dashboards e automações voltadas a relatórios gerenciais, visibilidade operacional e suporte à decisão."}, {"en": "Business leadership", "pt": "Gestão do negócio"}, {"en": "Financial & Operational Controller", "pt": "Controller Financeiro e Operacional"}, {"en": "Responsible for integrating financial control with operational management, including cash flow, budgets, results analysis, performance indicators, procurement and management reporting.", "pt": "Responsável pela integração do controle financeiro com a gestão operacional, incluindo fluxo de caixa, orçamento, análise de resultados, indicadores, compras e relatórios gerenciais."}, {"en": "Finance foundation", "pt": "Base financeira"}, {"en": "Accounting Analyst", "pt": "Analista Contábil"}, {"en": "Accounting and financial analysis, reconciliations, closing support, controls and preparation of reliable information for internal and external stakeholders.", "pt": "Análises contábeis e financeiras, conciliações, apoio ao fechamento, controles e preparação de informações confiáveis para públicos internos e externos."}, {"en": "Accounting", "pt": "Contabilidade"}, {"en": "Financial Analysis", "pt": "Análise Financeira"}, {"en": "Controls", "pt": "Controles"}, {"en": "Academic research", "pt": "Pesquisa acadêmica"}, {"en": "Researcher — University of São Paulo", "pt": "Pesquisador — Universidade de São Paulo"}, {"en": "Applied research involving structured data collection, analytical methodology, evidence-based reasoning and clear communication of findings.", "pt": "Pesquisa aplicada envolvendo coleta estruturada de dados, metodologia analítica, raciocínio baseado em evidências e comunicação clara dos resultados."}, {"en": "Research", "pt": "Pesquisa"}, {"en": "Statistics", "pt": "Estatística"}, {"en": "Analytical Rigor", "pt": "Rigor Analítico"}, {"en": "Each project demonstrates how data can become a reliable operational or management asset.", "pt": "Cada projeto demonstra como os dados podem se tornar um ativo confiável para a operação e a gestão."}, {"en": "Overview", "pt": "Visão Geral"}, {"en": "Margins", "pt": "Margens"}, {"en": "Forecast", "pt": "Forecast"}, {"en": "Gross Margin", "pt": "Margem Bruta"}, {"en": "Avg. Ticket", "pt": "Ticket Médio"}, {"en": "Target", "pt": "Meta"}, {"en": "Featured Business Intelligence Case", "pt": "Case em Destaque de Business Intelligence"}, {"en": "FP&A Dashboard — Condominium Mini-Market", "pt": "Dashboard de FP&A — Mini Mercado Condominial"}, {"en": "A complete analytical model for a self-service retail operation, integrating sales, purchases, inventory, access data, expenses and investment indicators.", "pt": "Modelo analítico completo para uma operação de varejo autônomo, integrando vendas, compras, estoque, acessos, despesas e indicadores de investimento."}, {"en": "Business problem", "pt": "Problema de negócio"}, {"en": "Managers need a single view of profitability, inventory efficiency, demand patterns and operational performance.", "pt": "Os gestores precisam de uma visão única sobre rentabilidade, eficiência do estoque, padrões de demanda e desempenho operacional."}, {"en": "Business impact", "pt": "Impacto no negócio"}, {"en": "Enables faster pricing, replenishment and investment decisions while improving transparency for stakeholders.", "pt": "Permite decisões mais rápidas sobre preços, reposição e investimentos, além de aumentar a transparência para as partes interessadas."}, {"en": "View case study ↗", "pt": "Ver estudo de caso ↗"}, {"en": "Portfolio project in development", "pt": "Projeto de portfólio em desenvolvimento"}, {"en": "MANAGEMENT REPORT", "pt": "RELATÓRIO GERENCIAL"}, {"en": "Executive Performance", "pt": "Performance Executiva"}, {"en": "Automated", "pt": "Automatizado"}, {"en": "Automated Reporting System", "pt": "Sistema de Relatórios Automatizados"}, {"en": "Workflow for collecting, processing and distributing standardized management reports with less manual intervention.", "pt": "Fluxo para coleta, tratamento e distribuição de relatórios gerenciais padronizados com menor intervenção manual."}, {"en": "Impact", "pt": "Impacto"}, {"en": "Consistency, speed and reduced operational effort.", "pt": "Consistência, rapidez e redução do esforço operacional."}, {"en": "End-to-end data platform that ingests external data, stores historical records and exposes analytical metrics through an API.", "pt": "Plataforma de dados ponta a ponta que ingere dados externos, armazena históricos e disponibiliza métricas analíticas por meio de uma API."}, {"en": "Reliable, reusable and structured access to analytical data.", "pt": "Acesso confiável, reutilizável e estruturado aos dados analíticos."}, {"en": "Personal Data Detector", "pt": "Detector de Dados Pessoais"}, {"en": "Application created for a public-sector hackathon to identify personal information in large text datasets.", "pt": "Aplicação criada para um hackathon do setor público com o objetivo de identificar dados pessoais em grandes conjuntos de textos."}, {"en": "Supports privacy review and more scalable data governance.", "pt": "Apoia revisões de privacidade e uma governança de dados mais escalável."}, {"en": "Data Privacy", "pt": "Privacidade de Dados"}, {"en": "Court decisions", "pt": "Decisões judiciais"}, {"en": "Resilient browser automation for searching and downloading judicial decisions from spreadsheet-based inputs.", "pt": "Automação resiliente de navegador para pesquisar e baixar decisões judiciais a partir de entradas em planilhas."}, {"en": "Scalable collection with retries, recovery and traceable outputs.", "pt": "Coleta escalável com novas tentativas, retomada e resultados rastreáveis."}, {"en": "Web Automation", "pt": "Automação Web"}, {"en": "Desktop application that captures images at defined intervals and automatically generates timelapse videos.", "pt": "Aplicação desktop que captura imagens em intervalos definidos e gera vídeos timelapse automaticamente."}, {"en": "Transforms a repetitive media workflow into a simple automated process.", "pt": "Transforma um fluxo repetitivo de mídia em um processo automatizado simples."}, {"en": "Technical knowledge organized according to how it creates value for the business.", "pt": "Conhecimento técnico organizado de acordo com a forma como gera valor para o negócio."}, {"en": "Business", "pt": "Negócios"}, {"en": "FP&A · Controllership · Budget · Forecast · Profitability · Performance Management · Financial Analysis", "pt": "FP&A · Controladoria · Orçamento · Forecast · Rentabilidade · Gestão de Performance · Análise Financeira"}, {"en": "Power BI · Power Query · DAX · Dashboards · Executive Reporting · KPI Design · Data Storytelling", "pt": "Power BI · Power Query · DAX · Dashboards · Relatórios Executivos · Definição de KPIs · Data Storytelling"}, {"en": "Analytics", "pt": "Analytics"}, {"en": "Exploratory Analysis · Statistics · Data Quality · Requirements Analysis · Root Cause Analysis", "pt": "Análise Exploratória · Estatística · Qualidade de Dados · Análise de Requisitos · Análise de Causa Raiz"}, {"en": "Data Engineering", "pt": "Engenharia de Dados"}, {"en": "ETL · Data Pipelines · Relational Databases · PostgreSQL · SQLite · Data Modeling · APIs", "pt": "ETL · Pipelines de Dados · Bancos Relacionais · PostgreSQL · SQLite · Modelagem de Dados · APIs"}, {"en": "Programming & Automation", "pt": "Programação e Automação"}, {"en": "Python · SQL · Pandas · NumPy · Selenium · REST · Web Scraping · Automated Reporting", "pt": "Python · SQL · Pandas · NumPy · Selenium · REST · Web Scraping · Relatórios Automatizados"}, {"en": "Delivery & Collaboration", "pt": "Entrega e Colaboração"}, {"en": "Git · GitHub · Docker · Documentation · Stakeholder Communication · Problem Solving · Business Partnership", "pt": "Git · GitHub · Docker · Documentação · Comunicação com Stakeholders · Resolução de Problemas · Parceria com o Negócio"}, {"en": "A multidisciplinary foundation aligned with modern FP&A, BI and analytics roles.", "pt": "Uma formação multidisciplinar alinhada às funções modernas de FP&A, BI e Analytics."}, {"en": "Specialization in Controllership", "pt": "Especialização em Controladoria"}, {"en": "University of São Paulo", "pt": "Universidade de São Paulo"}, {"en": "Bachelor's Degree in Economics", "pt": "Bacharelado em Economia"}, {"en": "Systems Analysis and Development", "pt": "Análise e Desenvolvimento de Sistemas"}, {"en": "Technology education focused on software and information systems", "pt": "Formação tecnológica voltada a software e sistemas de informação"}, {"en": "Selected certifications", "pt": "Certificações selecionadas"}, {"en": "Continuous development in analytics and technology", "pt": "Desenvolvimento contínuo em Analytics e Tecnologia"}, {"en": "Additional coursework in data modeling, visualization, DAX, Power Query and analytical solution design.", "pt": "Cursos adicionais em modelagem de dados, visualização, DAX, Power Query e design de soluções analíticas."}, {"en": "Core business disciplines integrated", "pt": "Disciplinas centrais de negócio integradas"}, {"en": "Records processed in a public-data project", "pt": "Registros processados em um projeto de dados públicos"}, {"en": "Structured, validated and traceable collection", "pt": "Coleta estruturada, validada e rastreável"}, {"en": "Assets modeled in a complete data platform", "pt": "Ativos modelados em uma plataforma de dados completa"}, {"en": "Primary analytical toolkit", "pt": "Principal conjunto de ferramentas analíticas"}, {"en": "Applied to real business and data problems", "pt": "Aplicado a problemas reais de negócio e dados"}, {"en": "I am interested in opportunities involving FP&A, Business Intelligence, Data Analytics, Analytics Engineering and financial performance.", "pt": "Tenho interesse em oportunidades envolvendo FP&A, Business Intelligence, Data Analytics, Analytics Engineering e performance financeira."}, {"en": "Built to communicate business value through data.", "pt": "Desenvolvido para comunicar valor de negócio por meio dos dados."}];

  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const themeToggle = document.querySelector(".theme-toggle");
  const themeIcon = document.querySelector(".theme-icon");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector("#mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-nav a");
  const revealElements = document.querySelectorAll(".reveal");
  const languageButtons = document.querySelectorAll(".lang-button");


  /** Translate remaining static text nodes that are not handled by data-i18n. */
  const normalizedText = (value) => value.replace(/\s+/g, " ").trim();
  const phraseIndex = new Map();
  staticPhrasePairs.forEach((pair) => {
    phraseIndex.set(normalizedText(pair.en), pair);
    phraseIndex.set(normalizedText(pair.pt), pair);
  });

  const staticTextNodes = [];
  const textWalker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || parent.closest("script, style, [data-i18n], [data-i18n-html]")) {
          return NodeFilter.FILTER_REJECT;
        }
        return phraseIndex.has(normalizedText(node.nodeValue || ""))
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    }
  );

  while (textWalker.nextNode()) {
    const node = textWalker.currentNode;
    const pair = phraseIndex.get(normalizedText(node.nodeValue || ""));
    if (pair) staticTextNodes.push({ node, pair });
  }

  const applyStaticTextLanguage = (language) => {
    staticTextNodes.forEach(({ node, pair }) => {
      const leading = node.nodeValue.match(/^\s*/)?.[0] || "";
      const trailing = node.nodeValue.match(/\s*$/)?.[0] || "";
      node.nodeValue = `${leading}${language === "pt-BR" ? pair.pt : pair.en}${trailing}`;
    });
  };

  /** Language management */
  const applyLanguage = (language) => {
    const dictionary = translations[language] || translations["pt-BR"];
    root.lang = language;
    document.querySelector(".desktop-nav")?.setAttribute("aria-label", language === "pt-BR" ? "Navegação principal" : "Primary navigation");
    document.querySelector(".mobile-nav")?.setAttribute("aria-label", language === "pt-BR" ? "Navegação móvel" : "Mobile navigation");
    localStorage.setItem("portfolio-language", language);
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (dictionary[key]) element.textContent = dictionary[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      const key = element.dataset.i18nHtml;
      if (dictionary[key]) element.innerHTML = dictionary[key];
    });
    applyStaticTextLanguage(language);

    languageButtons.forEach((button) => {
      const active = button.dataset.lang === language;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  };

  const savedLanguage = localStorage.getItem("portfolio-language");
  const browserLanguage = navigator.language?.toLowerCase().startsWith("pt") ? "pt-BR" : "en-US";
  applyLanguage(savedLanguage || browserLanguage);
  languageButtons.forEach((button) => button.addEventListener("click", () => applyLanguage(button.dataset.lang)));

  /**
   * Theme management
   * Priority: saved preference > system preference > dark.
   */
  const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;

    if (!themeToggle || !themeIcon) return;

    const isDark = theme === "dark";
    const currentLanguage = root.lang === "en-US" ? "en-US" : "pt-BR";
    themeToggle.setAttribute(
      "aria-label",
      currentLanguage === "pt-BR"
        ? (isDark ? "Mudar para o tema claro" : "Mudar para o tema escuro")
        : (isDark ? "Switch to light mode" : "Switch to dark mode")
    );
    themeIcon.textContent = "◐";
  };

  applyTheme(getPreferredTheme());

  themeToggle?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
  });

  /**
   * Sticky header visual state.
   */
  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /**
   * Mobile menu behavior with accessible expanded state.
   */
  const closeMobileMenu = () => {
    if (!menuToggle || !mobileMenu) return;

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", root.lang === "pt-BR" ? "Abrir menu de navegação" : "Open navigation menu");
    mobileMenu.hidden = true;
  };

  menuToggle?.addEventListener("click", () => {
    if (!mobileMenu) return;

    const willOpen = mobileMenu.hidden;
    mobileMenu.hidden = !willOpen;
    menuToggle.setAttribute("aria-expanded", String(willOpen));
    menuToggle.setAttribute(
      "aria-label",
      root.lang === "pt-BR"
        ? (willOpen ? "Fechar menu de navegação" : "Abrir menu de navegação")
        : (willOpen ? "Close navigation menu" : "Open navigation menu")
    );
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  /**
   * Scroll reveal. Elements are immediately visible when the browser
   * does not support IntersectionObserver.
   */
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -48px 0px"
      }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  /**
   * Respect dynamic operating-system theme changes unless the visitor
   * has explicitly selected and saved a theme.
   */
  const systemTheme = window.matchMedia("(prefers-color-scheme: light)");

  systemTheme.addEventListener?.("change", (event) => {
    if (localStorage.getItem("portfolio-theme")) return;
    applyTheme(event.matches ? "light" : "dark");
  });
})();
