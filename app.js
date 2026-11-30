(() => {
  const cfg = window.BIO_CONFIG;
  if (!cfg) return;

  const state = {
    lang: localStorage.getItem("jw_bio_lang") || "pt",
    theme: localStorage.getItem("jw_bio_theme") || "dark",
  };

  const UI_COPY = {
    pt: {
      offersHeading: "Serviços em destaque",
      linksHeading: "Atalhos & informações",
      portfolioHeading: "Portfólio selecionado",
      portfolioSubtitle: "Deslize para explorar projetos recentes",
      footerRole: "Design estratégico & digital",
      navServices: "Serviços",
      navPortfolio: "Portfólio",
      navContact: "Contato",
      emailCopied: "E-mail copiado para a área de transferência!",
      quoteProject: "Quero um projeto parecido",
      processKicker: "Método de trabalho",
      processTitle: "Do briefing à entrega",
      processSubtitle: "Clique nas etapas para explorar o fluxo completo do projeto.",
      processStepOf: (cur, total) => `Etapa ${cur} de ${total}`,
      processMeta: [
        { label: "Prazo médio", value: "5 a 10 dias" },
        { label: "Validação", value: "Por etapa" },
        { label: "Formato", value: "Mobile + Web" },
      ],
      processCta: "Iniciar conversa no WhatsApp",
      deliverablesLabel: "Entregas",
      bannerCaptions: {
        lancamentos: { kicker: "", headline: "Projetos de\nLançamento para\nInfoprodutos" },
        sites: { kicker: "", headline: "Sites Institucionais\nSob Medida" },
        campanhas: { kicker: "", headline: "Social Media &\nCampanhas Publicitárias" },
      },
    },
    en: {
      offersHeading: "Featured services",
      linksHeading: "Quick links & info",
      portfolioHeading: "Selected portfolio",
      portfolioSubtitle: "Swipe to explore recent work",
      footerRole: "Strategic & digital design",
      navServices: "Services",
      navPortfolio: "Portfolio",
      navContact: "Contact",
      emailCopied: "Email copied to clipboard!",
      quoteProject: "I want a similar project",
      processKicker: "Workflow",
      processTitle: "From brief to launch",
      processSubtitle: "Click each stage to explore the full project workflow.",
      processStepOf: (cur, total) => `Step ${cur} of ${total}`,
      processMeta: [
        { label: "Timeline", value: "5–10 days" },
        { label: "Reviews", value: "Per stage" },
        { label: "Delivery", value: "Mobile + Web" },
      ],
      processCta: "Start on WhatsApp",
      deliverablesLabel: "Deliverables",
      bannerCaptions: {
        lancamentos: { kicker: "", headline: "Digital Product\nLaunch Projects" },
        sites: { kicker: "", headline: "Tailored Corporate\nWebsites" },
        campanhas: { kicker: "", headline: "Social Media &\nAd Campaigns" },
      },
    },
  };

  const ICONS = {
    sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    instagram: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    behance: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.2 11.5c1.1-.4 1.7-1.2 1.7-2.4 0-2-1.5-3.1-4.1-3.1H2v12h4.2c2.8 0 4.4-1.3 4.4-3.6 0-1.5-.8-2.5-2.4-2.9ZM4.4 8h1.5c1 0 1.6.4 1.6 1.3s-.6 1.3-1.6 1.3H4.4V8Zm1.7 8H4.4v-3h1.7c1.2 0 1.9.5 1.9 1.5S7.3 16 6.1 16Zm11.7-7.2c-2.6 0-4.4 1.9-4.4 4.7 0 2.9 1.8 4.7 4.5 4.7 1.9 0 3.3-.9 3.9-2.5h-2.1c-.3.6-.9.9-1.7.9-1.3 0-2.1-.8-2.2-2.2h6.2c.1-3.5-1.5-5.6-4.2-5.6Zm-2 3.8c.2-1.2.9-2 2-2s1.8.8 1.9 2h-3.9ZM15.2 6h5.1v1.5h-5.1V6Z"/></svg>`,
    linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    whatsapp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>`,
    email: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    arrowUpRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M17 7H8M17 7V16"/></svg>`,
  };

  function t(obj) {
    if (typeof obj === "string") return obj;
    return obj?.[state.lang] || obj?.pt || "";
  }

  function whatsappUrl(customTopic) {
    const baseMsg = customTopic
      ? state.lang === "pt"
        ? `Olá Jonathan! Vim pela sua bio e gostaria de um orçamento para: ${customTopic}.`
        : `Hi Jonathan! I came from your bio and would like a quote for: ${customTopic}.`
      : t(cfg.brand.whatsappMessage);
    const digits = (cfg.brand.whatsappNumber || "").replace(/\D/g, "");
    return `https://api.whatsapp.com/send/?phone=${digits}&text=${encodeURIComponent(baseMsg)}&type=phone_number&app_absent=0`;
  }

  function gmailUrl() {
    const to = encodeURIComponent(cfg.brand.email || "");
    const su = encodeURIComponent(t(cfg.brand.emailSubject) || "Contato");
    const body = encodeURIComponent(t(cfg.brand.emailBody) || "");
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${body}`;
  }

  function resolveUrl(url) {
    if (url === "#whatsapp") return whatsappUrl();
    if (url === "#gmail") return gmailUrl();
    return url;
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("visible"), 2400);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle");
    btn.innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
    btn.setAttribute(
      "aria-label",
      state.theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"
    );
  }

  function renderProfile() {
    const monogramEl = document.getElementById("brand-monogram");
    if (monogramEl) monogramEl.textContent = cfg.brand.monogram;
    document.getElementById("availability-text").textContent = t(cfg.brand.availability);
    document.getElementById("hero-name").innerHTML =
      `${cfg.brand.name} <span class="hero-role">| ${t(cfg.brand.role)}</span>`;
    document.getElementById("hero-handle").textContent = cfg.brand.handle;
    document.getElementById("hero-bio").textContent = t(cfg.brand.bio);

    const avatarEl = document.getElementById("avatar-container");
    if (cfg.brand.avatarUrl) {
      avatarEl.innerHTML = `<img src="${cfg.brand.avatarUrl}" alt="${cfg.brand.name}" />`;
    } else {
      avatarEl.innerHTML = `<div class="avatar-fallback" aria-label="${cfg.brand.name}">${cfg.brand.monogram}</div>`;
    }

    const socialRow = document.getElementById("social-row");
    socialRow.innerHTML = cfg.brand.socials
      .map((s) => {
        const href = resolveUrl(s.url);
        const target = href.startsWith("http") ? ` target="_blank" rel="noopener noreferrer"` : "";
        return `<a class="social-btn" data-social="${s.id}" href="${href}"${target} aria-label="${s.label}" title="${s.label}">${ICONS[s.id] || ICONS.arrowUpRight}</a>`;
      })
      .join("");
  }

  function renderPrimaryCta() {
    const cta = document.getElementById("primary-cta");
    cta.href = whatsappUrl();
    document.getElementById("primary-cta-icon").innerHTML = ICONS.whatsapp;
    document.getElementById("primary-cta-title").textContent = t(cfg.primaryCta.title);
    document.getElementById("primary-cta-badge").textContent = t(cfg.primaryCta.badge);
    document.getElementById("primary-cta-sub").textContent = t(cfg.primaryCta.subtitle);
  }

  function renderOffers() {
    const copy = UI_COPY[state.lang];
    document.getElementById("offers-heading").textContent = copy.offersHeading;

    const container = document.getElementById("offers-stack");
    container.innerHTML = cfg.offers
      .map((offer) => {
        const caption = copy.bannerCaptions[offer.id] || {
          kicker: t(offer.tag),
          headline: t(offer.title),
        };
        const visual = offer.imageUrl
          ? `<img src="${offer.imageUrl}" alt="${t(offer.title)}" loading="lazy" />`
          : `
            <div class="banner-art banner-art--${offer.theme}">
              <div class="banner-grid-overlay"></div>
              <div class="banner-art-caption">
                <p class="banner-art-headline">${caption.headline.replace(/\n/g, "<br>")}</p>
              </div>
              <div class="banner-mockup" aria-hidden="true">
                <div class="mock-dots"><span></span><span></span><span></span></div>
                <div class="mock-bars">
                  <div class="mock-bar accent"></div>
                  <div class="mock-bar short"></div>
                </div>
                <div class="mock-cards-row">
                  <div class="mock-tile"></div>
                  <div class="mock-tile"></div>
                </div>
              </div>
            </div>
          `;

        return `
          <article class="offer-card">
            <div class="offer-banner">
              ${visual}
            </div>
            <div class="offer-footer">
              <div class="offer-copy">
                <h3>${t(offer.title)}</h3>
                <p>${t(offer.description)}</p>
              </div>
              <a class="offer-btn offer-btn--${offer.theme}" href="${whatsappUrl(t(offer.whatsappTopic))}" target="_blank" rel="noopener noreferrer">
                <span>${t(offer.cta)}</span>
                ${ICONS.arrowUpRight}
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderSecondaryLinks() {
    document.getElementById("links-heading").textContent = UI_COPY[state.lang].linksHeading;
    const list = document.getElementById("secondary-list");

    list.innerHTML = cfg.secondaryLinks
      .map((item) => {
        if (item.action === "modal-process") {
          return `
            <button type="button" class="secondary-item" data-action="modal-process">
              <span class="secondary-num">${item.index}</span>
              <span class="secondary-body">
                <strong>${t(item.title)}</strong>
                <span>${t(item.description)}</span>
              </span>
              <span class="secondary-arrow">${ICONS.arrowUpRight}</span>
            </button>
          `;
        }
        const href = resolveUrl(item.url);
        const isExternal = href.startsWith("http");
        return `
          <a class="secondary-item" href="${href}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}>
            <span class="secondary-num">${item.index}</span>
            <span class="secondary-body">
              <strong>${t(item.title)}</strong>
              <span>${t(item.description)}</span>
            </span>
            <span class="secondary-arrow">${ICONS.arrowUpRight}</span>
          </a>
        `;
      })
      .join("");

    list.querySelectorAll('[data-action="modal-process"]').forEach((btn) => {
      btn.addEventListener("click", openProcessModal);
    });
  }

  function renderPortfolio() {
    const copy = UI_COPY[state.lang];
    document.getElementById("portfolio-heading").textContent = copy.portfolioHeading;
    const portSub = document.getElementById("portfolio-subtitle");
    if (portSub) portSub.textContent = copy.portfolioSubtitle;

    const track = document.getElementById("portfolio-track");
    track.innerHTML = cfg.portfolio
      .map((proj, idx) => {
        const [c1, c2, c3] = proj.palette;
        const thumb = proj.imageUrl
          ? `<img src="${proj.imageUrl}" alt="${proj.title}" loading="lazy" />`
          : `
            <div class="portfolio-art" style="background: radial-gradient(circle at 82% 20%, ${c3}55, transparent 52%), linear-gradient(135deg, ${c1} 0%, ${c2} 100%);">
              <div class="portfolio-art-top">
                <span>0${idx + 1}</span>
                <span>${proj.year}</span>
              </div>
              <div class="portfolio-art-title">${proj.title}</div>
            </div>
          `;

        return `
          <button type="button" class="portfolio-card" data-project-id="${proj.id}">
            <div class="portfolio-thumb">${thumb}</div>
            <div class="portfolio-meta">
              <div>
                <h3>${proj.title}</h3>
                <p>${t(proj.category)}</p>
              </div>
              <span class="portfolio-open-pill" aria-hidden="true">${ICONS.arrowUpRight}</span>
            </div>
          </button>
        `;
      })
      .join("");

    track.querySelectorAll(".portfolio-card").forEach((card) => {
      card.addEventListener("click", () => {
        const proj = cfg.portfolio.find((p) => p.id === card.dataset.projectId);
        if (proj) openProjectModal(proj);
      });
    });
  }

  function renderClosingAndFooter() {
    const copy = UI_COPY[state.lang];
    document.getElementById("closing-title").textContent = t(cfg.closing.title);
    document.getElementById("closing-desc").textContent = t(cfg.closing.description);

    const waBtn = document.getElementById("closing-whatsapp");
    waBtn.textContent = t(cfg.closing.primaryButton);
    waBtn.href = whatsappUrl();

    document.getElementById("copy-email-btn").textContent = t(cfg.closing.secondaryButton);
    document.getElementById("footer-role").textContent = copy.footerRole;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (copy[key]) el.textContent = copy[key];
    });

    const footerSocials = document.getElementById("footer-socials");
    if (footerSocials) {
      footerSocials.innerHTML = cfg.brand.socials
        .map((s) => {
          const href = resolveUrl(s.url);
          const target = href.startsWith("http") ? ` target="_blank" rel="noopener noreferrer"` : "";
          return `<a class="footer-social-btn" href="${href}"${target} aria-label="${s.label}" title="${s.label}">${ICONS[s.id] || ICONS.arrowUpRight}</a>`;
        })
        .join("");
    }
  }

  function openModal(html) {
    const backdrop = document.getElementById("modal-backdrop");
    document.getElementById("modal-content").innerHTML = html;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const backdrop = document.getElementById("modal-backdrop");
    backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function openProjectModal(proj) {
    const copy = UI_COPY[state.lang];
    const chips = (t(proj.deliverables) || [])
      .map((item) => `<span class="modal-chip">${item}</span>`)
      .join("");

    openModal(`
      <span class="modal-kicker">${t(proj.category)} · ${proj.year}</span>
      <h3 class="modal-title" id="modal-title">${proj.title}</h3>
      <p class="modal-desc">${t(proj.summary)}</p>
      <div class="modal-chips">${chips}</div>
      <a class="btn-solid" style="width:100%" href="${whatsappUrl(proj.title)}" target="_blank" rel="noopener noreferrer">
        ${copy.quoteProject}
      </a>
    `);
  }

  function openProcessModal() {
    const copy = UI_COPY[state.lang];
    const total = cfg.processSteps.length;
    let activeIdx = 0;

    const checkIcon = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

    const stepsHtml = cfg.processSteps
      .map((step, idx) => {
        const tags = (t(step.deliverables) || [])
          .map((d) => `<span class="ux-tag">${d}</span>`)
          .join("");
        const isLast = idx === total - 1;
        return `
          <div class="ux-step-item ${idx === 0 ? "is-active" : ""}" data-step-idx="${idx}">
            <div class="ux-rail" aria-hidden="true">
              <span class="ux-node" data-node-idx="${idx}">${step.num}</span>
              ${isLast ? "" : '<span class="ux-line"></span>'}
            </div>
            <button type="button" class="ux-step-card" data-step-btn="${idx}" aria-expanded="${idx === 0 ? "true" : "false"}">
              <div class="ux-step-head">
                <strong>${t(step.title)}</strong>
                <span class="ux-timing">${t(step.timing)}</span>
              </div>
              <p class="ux-step-text">${t(step.text)}</p>
              <div class="ux-step-details">
                <div class="ux-tags">${tags}</div>
              </div>
            </button>
          </div>
        `;
      })
      .join("");

    const metaHtml = copy.processMeta
      .map(
        (m) => `
          <div class="ux-meta-cell">
            <span>${m.label}</span>
            <strong>${m.value}</strong>
          </div>
        `
      )
      .join("");

    openModal(`
      <div class="ux-modal-head">
        <div class="ux-kicker-row">
          <span class="modal-kicker">${copy.processKicker}</span>
          <span class="ux-step-counter" id="ux-step-counter">${copy.processStepOf(1, total)}</span>
        </div>
        <h3 class="modal-title" id="modal-title">${copy.processTitle}</h3>
        <p class="ux-modal-sub">${copy.processSubtitle}</p>
        <div class="ux-progress-track" aria-hidden="true">
          <div class="ux-progress-fill" id="ux-progress-fill" style="width:${(1 / total) * 100}%"></div>
        </div>
      </div>

      <div class="ux-stepper" id="ux-stepper">${stepsHtml}</div>

      <div class="ux-meta-strip">${metaHtml}</div>

      <a class="btn-solid ux-modal-cta" href="${whatsappUrl()}" target="_blank" rel="noopener noreferrer">
        ${ICONS.whatsapp}
        <span>${copy.processCta}</span>
        ${ICONS.arrowUpRight}
      </a>
    `);

    const stepper = document.getElementById("ux-stepper");
    const counter = document.getElementById("ux-step-counter");
    const progress = document.getElementById("ux-progress-fill");

    function setActiveStep(nextIdx) {
      activeIdx = nextIdx;
      if (counter) counter.textContent = copy.processStepOf(activeIdx + 1, total);
      if (progress) progress.style.width = `${((activeIdx + 1) / total) * 100}%`;

      stepper.querySelectorAll(".ux-step-item").forEach((item, idx) => {
        const isDone = idx < activeIdx;
        const isActive = idx === activeIdx;
        item.classList.toggle("is-done", isDone);
        item.classList.toggle("is-active", isActive);

        const node = item.querySelector(".ux-node");
        if (node) node.innerHTML = isDone ? checkIcon : cfg.processSteps[idx].num;

        const btn = item.querySelector(".ux-step-card");
        if (btn) btn.setAttribute("aria-expanded", String(isActive));
      });
    }

    stepper.querySelectorAll("[data-step-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setActiveStep(Number(btn.dataset.stepBtn));
      });
    });
  }

  function syncLangUI() {
    document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en";
    const toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.setAttribute("data-active-lang", state.lang);
    document.querySelectorAll(".lang-option").forEach((el) => {
      const isActive = el.dataset.lang === state.lang;
      el.classList.toggle("active", isActive);
      el.setAttribute("aria-pressed", String(isActive));
    });
  }

  function renderAll() {
    applyTheme();
    syncLangUI();
    renderProfile();
    renderPrimaryCta();
    renderOffers();
    renderSecondaryLinks();
    renderPortfolio();
    renderClosingAndFooter();
  }

  // Eventos
  document.getElementById("theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("jw_bio_theme", state.theme);
    applyTheme();
  });

  document.querySelectorAll("#lang-toggle .lang-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && nextLang !== state.lang) {
        state.lang = nextLang;
        localStorage.setItem("jw_bio_lang", state.lang);
        renderAll();
      }
    });
  });

  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cfg.brand.email);
      showToast(UI_COPY[state.lang].emailCopied);
    } catch {
      showToast(cfg.brand.email);
    }
  });

  const track = document.getElementById("portfolio-track");
  document.getElementById("carousel-prev").addEventListener("click", () => {
    track.scrollBy({ left: -track.clientWidth * 0.78, behavior: "smooth" });
  });
  document.getElementById("carousel-next").addEventListener("click", () => {
    track.scrollBy({ left: track.clientWidth * 0.78, behavior: "smooth" });
  });

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "modal-backdrop") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
  renderAll();
})();
