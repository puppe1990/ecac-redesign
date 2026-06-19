(() => {
  // src/utils/url.js
  function isEcacDomain(url) {
    try {
      const { hostname } = new URL(url);
      return hostname === "cav.receita.fazenda.gov.br";
    } catch {
      return false;
    }
  }
  function isEcacHomePage(url) {
    if (!isEcacDomain(url)) return false;
    try {
      const { pathname } = new URL(url);
      const normalized = pathname.replace(/\/+$/, "") || "/";
      return normalized === "/ecac" || normalized.endsWith("/Default.aspx");
    } catch {
      return false;
    }
  }
  function isEcacApplicationPage(url) {
    if (!isEcacDomain(url)) return false;
    try {
      const { pathname } = new URL(url);
      return /\/Aplicacao\.aspx$/i.test(pathname);
    } catch {
      return false;
    }
  }

  // src/content/classes.js
  var tw = {
    root: "font-sans bg-ecac-surface text-slate-800 antialiased",
    layout: "ecac-layout min-h-screen flex flex-col",
    header: "ecac-header bg-ecac-navy text-white border-b border-white/10",
    headerInner: "ecac-header-inner max-w-7xl mx-auto w-full px-4 lg:px-6 py-3 flex flex-wrap items-center gap-x-4 gap-y-3",
    brand: "ecac-brand shrink-0 flex items-center gap-3",
    brandLogo: "ecac-brand-logo text-xl font-bold tracking-tight leading-none text-white",
    brandSubtitle: "ecac-brand-subtitle hidden sm:block text-xs text-white/70 leading-tight max-w-[140px]",
    userInfo: "ecac-user-info flex-1 min-w-[180px]",
    userName: "ecac-user-name text-sm font-semibold leading-tight truncate",
    userMeta: "ecac-user-meta flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-xs text-white/75",
    userDoc: "ecac-user-doc font-mono bg-white/10 px-1.5 py-px rounded text-[11px]",
    userType: "ecac-user-type truncate max-w-[220px]",
    searchRow: "ecac-search-row border-t border-white/10 bg-ecac-navy/95",
    searchInner: "ecac-search-inner max-w-7xl mx-auto w-full px-4 lg:px-6 py-2.5",
    search: "ecac-search max-w-xl",
    searchLabel: "ecac-search-label block text-[11px] font-semibold uppercase tracking-wider text-white/60 mb-1",
    headerActions: "ecac-header-actions flex items-center gap-1.5 shrink-0",
    content: "ecac-content grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5 max-w-7xl mx-auto p-4 lg:p-6 w-full flex-1",
    sidebar: "ecac-sidebar flex flex-col gap-4",
    sidebarCard: "bg-white rounded-lg p-4 shadow-sm border border-slate-200/80",
    sidebarFeatured: "ecac-sidebar-featured",
    sidebarPopular: "ecac-sidebar-popular",
    sidebarTitle: "text-xs font-bold uppercase tracking-wide text-ecac-navy mb-3 pb-2 border-b-2 border-ecac-gold",
    main: "ecac-main bg-white rounded-lg p-5 lg:p-6 shadow-sm border border-slate-200/80 min-h-[400px]",
    mainTitle: "ecac-main-title text-lg font-bold text-ecac-navy mb-4",
    appRoot: "ecac-app-root font-sans bg-white text-slate-800 antialiased fixed inset-0 z-[99999] flex flex-col",
    layoutApp: "ecac-layout-app flex-1 flex flex-col min-h-0 overflow-hidden",
    headerApp: "ecac-header-app shrink-0 bg-ecac-navy text-white border-b border-white/10 shadow-sm",
    headerAppNav: "ecac-header-app-nav flex items-center gap-2 sm:gap-3 px-3 sm:px-4 lg:px-5 py-2 min-h-[48px]",
    headerAppLeft: "ecac-header-app-left flex items-center gap-2 sm:gap-3 flex-1 min-w-0",
    headerAppRight: "ecac-header-app-right flex items-center gap-2 sm:gap-3 shrink-0",
    headerAppBrand: "ecac-header-app-brand hidden sm:flex items-center gap-2 shrink-0",
    headerAppBrandMark: "ecac-header-app-brand-mark text-sm font-bold tracking-tight text-white/95",
    headerAppDivider: "ecac-header-app-divider hidden sm:block w-px h-4 bg-white/20 shrink-0",
    headerAppUser: "ecac-header-app-user hidden lg:flex items-center gap-2 text-xs text-white/85 shrink-0 max-w-[240px]",
    headerAppUserName: "ecac-header-app-user-name font-medium truncate",
    headerAppUserDoc: "ecac-header-app-user-doc font-mono bg-white/10 px-1.5 py-px rounded text-[10px] shrink-0",
    headerAppActions: "ecac-header-app-actions flex items-center gap-1 shrink-0",
    appContent: "ecac-app-content flex-1 flex flex-col min-h-0 w-full overflow-hidden bg-ecac-surface",
    appBack: "ecac-app-back inline-flex items-center gap-1.5 text-xs font-medium text-white/90 hover:text-white no-underline transition-colors shrink-0 px-2 py-1.5 rounded-md hover:bg-white/10",
    appBackIcon: "ecac-app-back-icon text-base leading-none opacity-90",
    appBackLabel: "ecac-app-back-label hidden sm:inline",
    appTitle: "ecac-app-title text-sm font-medium text-white truncate leading-snug min-w-0",
    appFrame: "ecac-app-frame flex-1 min-h-0 w-full overflow-hidden bg-white",
    actionBtn: "ecac-action-btn",
    actionBtnAlert: "ecac-action-btn--alert",
    srOnly: "ecac-sr-only"
  };

  // src/utils/application.js
  function getApplicationTitle(doc) {
    const link = doc.querySelector('a.screenreader[href="#divApp"]');
    if (!link) return null;
    const text = link.textContent.trim();
    const title = text.replace(/^Ir para aplicação\s*/i, "").trim();
    return title || null;
  }
  function formatApplicationTitle(title) {
    if (!title?.trim()) return "Aplica\xE7\xE3o";
    const normalized = title.trim().replace(/\s+/g, " ");
    if (normalized === normalized.toUpperCase() && normalized.length > 3) {
      return normalized.charAt(0) + normalized.slice(1).toLowerCase();
    }
    return normalized;
  }

  // src/utils/profile.js
  function parseProfileInfo(text) {
    if (!text?.trim()) {
      return { accessType: null, document: null, name: null };
    }
    const match = text.match(/^(.+?):\s*([\d./-]+)\s*-\s*(.+)$/);
    if (!match) {
      return { accessType: null, document: null, name: null };
    }
    return {
      accessType: match[1].trim(),
      document: match[2].trim(),
      name: match[3].trim()
    };
  }

  // src/content/shared/header.js
  function prepareActionButton(el, label, { alert = false } = {}) {
    if (!el) return;
    el.setAttribute("title", label);
    el.setAttribute("aria-label", label);
    el.classList.add(tw.actionBtn);
    if (alert) el.classList.add(tw.actionBtnAlert);
    const labelEl = el.querySelector("span");
    if (labelEl) labelEl.classList.add(tw.srOnly);
  }
  function hasNewMailboxMessages(btn) {
    return btn?.textContent?.toLowerCase().includes("novas mensagens") ?? false;
  }
  function createAppHeader(doc, cabecalho, appTitle) {
    const header = doc.createElement("header");
    header.className = tw.headerApp;
    const nav = doc.createElement("div");
    nav.className = tw.headerAppNav;
    const left = doc.createElement("div");
    left.className = tw.headerAppLeft;
    const back = doc.createElement("a");
    back.className = tw.appBack;
    back.href = "Default.aspx";
    back.setAttribute("title", "Voltar ao in\xEDcio");
    back.innerHTML = `<span class="${tw.appBackIcon}" aria-hidden="true">\u2190</span><span class="${tw.appBackLabel}">In\xEDcio</span>`;
    const divider = doc.createElement("span");
    divider.className = tw.headerAppDivider;
    divider.setAttribute("aria-hidden", "true");
    const brand = doc.createElement("div");
    brand.className = tw.headerAppBrand;
    const logo = cabecalho.querySelector("#logoEcac");
    const brandMark = doc.createElement("span");
    brandMark.className = tw.headerAppBrandMark;
    brandMark.textContent = logo?.textContent?.trim() || "e-CAC";
    brand.appendChild(brandMark);
    const titleDivider = doc.createElement("span");
    titleDivider.className = tw.headerAppDivider;
    titleDivider.setAttribute("aria-hidden", "true");
    const title = doc.createElement("h1");
    title.className = tw.appTitle;
    title.textContent = formatApplicationTitle(appTitle);
    left.appendChild(back);
    left.appendChild(divider);
    left.appendChild(brand);
    left.appendChild(titleDivider);
    left.appendChild(title);
    const profileEl = cabecalho.querySelector("#informacao-perfil span");
    const profile = parseProfileInfo(profileEl?.textContent?.trim() ?? "");
    const right = doc.createElement("div");
    right.className = tw.headerAppRight;
    const userInfo = doc.createElement("div");
    userInfo.className = tw.headerAppUser;
    if (profile.name) {
      userInfo.innerHTML = `
      <span class="${tw.headerAppUserName}">${profile.name}</span>
      <span class="${tw.headerAppUserDoc}">${profile.document}</span>
    `;
    }
    const actions = doc.createElement("div");
    actions.className = tw.headerAppActions;
    const btnPerfil = cabecalho.querySelector("#btnPerfil");
    const btnCaixaPostal = cabecalho.querySelector("#btnCaixaPostal");
    const sairSeguranca = cabecalho.querySelector("#sairSeguranca");
    prepareActionButton(btnPerfil, "Alterar perfil de acesso");
    prepareActionButton(btnCaixaPostal, "Caixa postal", {
      alert: hasNewMailboxMessages(btnCaixaPostal)
    });
    prepareActionButton(sairSeguranca, "Sair com seguran\xE7a");
    if (btnPerfil) actions.appendChild(btnPerfil);
    if (btnCaixaPostal) actions.appendChild(btnCaixaPostal);
    if (sairSeguranca) actions.appendChild(sairSeguranca);
    right.appendChild(userInfo);
    right.appendChild(actions);
    nav.appendChild(left);
    nav.appendChild(right);
    header.appendChild(nav);
    return header;
  }
  function createHeader(doc, cabecalho) {
    const header = doc.createElement("header");
    header.className = tw.header;
    const inner = doc.createElement("div");
    inner.className = tw.headerInner;
    const brand = doc.createElement("div");
    brand.className = tw.brand;
    const logo = cabecalho.querySelector("#logoEcac");
    brand.innerHTML = `
    <div class="${tw.brandLogo}">${logo?.textContent?.trim() || "e-CAC"}</div>
    <div class="${tw.brandSubtitle}">Centro Virtual de Atendimento</div>
  `;
    const profileEl = cabecalho.querySelector("#informacao-perfil span");
    const profile = parseProfileInfo(profileEl?.textContent?.trim() ?? "");
    const userInfo = doc.createElement("div");
    userInfo.className = tw.userInfo;
    if (profile.name) {
      userInfo.innerHTML = `
      <div class="${tw.userName}">${profile.name}</div>
      <div class="${tw.userMeta}">
        <span class="${tw.userDoc}">${profile.document}</span>
        <span class="${tw.userType}">${profile.accessType}</span>
      </div>
    `;
    }
    const actions = doc.createElement("div");
    actions.className = tw.headerActions;
    const btnPerfil = cabecalho.querySelector("#btnPerfil");
    const btnCaixaPostal = cabecalho.querySelector("#btnCaixaPostal");
    const sairSeguranca = cabecalho.querySelector("#sairSeguranca");
    prepareActionButton(btnPerfil, "Alterar perfil de acesso");
    prepareActionButton(btnCaixaPostal, "Caixa postal", {
      alert: hasNewMailboxMessages(btnCaixaPostal)
    });
    prepareActionButton(sairSeguranca, "Sair com seguran\xE7a");
    if (btnPerfil) actions.appendChild(btnPerfil);
    if (btnCaixaPostal) actions.appendChild(btnCaixaPostal);
    if (sairSeguranca) actions.appendChild(sairSeguranca);
    inner.appendChild(brand);
    inner.appendChild(userInfo);
    inner.appendChild(actions);
    header.appendChild(inner);
    const searchRow = doc.createElement("div");
    searchRow.className = tw.searchRow;
    const searchInner = doc.createElement("div");
    searchInner.className = tw.searchInner;
    const search = doc.createElement("div");
    search.className = tw.search;
    const localizar = cabecalho.querySelector("#localizar");
    const form = localizar?.querySelector("#frmPesquisar");
    if (form) {
      const searchLabel = doc.createElement("label");
      searchLabel.className = tw.searchLabel;
      searchLabel.setAttribute("for", "txtPesquisar");
      searchLabel.textContent = "Localizar servi\xE7o";
      search.appendChild(searchLabel);
      search.appendChild(form);
    }
    searchInner.appendChild(search);
    searchRow.appendChild(searchInner);
    header.appendChild(searchRow);
    return header;
  }

  // src/content/shared/legacy.js
  var LEGACY_IDS = ["barra-brasil", "cabecalho", "conteudo", "rodape"];
  function hideLegacyChrome(doc) {
    doc.body.classList.add("ecac-redesign");
    for (const id of LEGACY_IDS) {
      const el = doc.getElementById(id);
      if (!el) continue;
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
    }
  }
  function createRoot(doc, { variant } = {}) {
    const root = doc.createElement("div");
    root.id = "ecac-redesign-root";
    root.className = variant === "app" ? tw.appRoot : tw.root;
    return root;
  }
  function mountRoot(doc, root) {
    doc.body.insertBefore(root, doc.body.firstChild);
  }

  // src/content/home-page.js
  function applyHomePageRedesign(doc) {
    const cabecalho = doc.getElementById("cabecalho");
    const conteudo = doc.getElementById("conteudo");
    if (!cabecalho || !conteudo) return;
    hideLegacyChrome(doc);
    const root = createRoot(doc);
    const layout = doc.createElement("div");
    layout.className = tw.layout;
    const header = createHeader(doc, cabecalho);
    layout.appendChild(header);
    const contentArea = doc.createElement("div");
    contentArea.className = tw.content;
    const sidebar = createSidebar(doc, conteudo);
    const main = createMain(doc, conteudo);
    contentArea.appendChild(sidebar);
    contentArea.appendChild(main);
    layout.appendChild(contentArea);
    root.appendChild(layout);
    mountRoot(doc, root);
  }
  function createSidebar(doc, conteudo) {
    const sidebar = doc.createElement("aside");
    sidebar.className = tw.sidebar;
    const featured = doc.createElement("section");
    featured.className = `${tw.sidebarFeatured} ${tw.sidebarCard}`;
    const featuredTitle = doc.createElement("h2");
    featuredTitle.className = tw.sidebarTitle;
    featuredTitle.textContent = "Servi\xE7os em destaque";
    featured.appendChild(featuredTitle);
    const featuredContent = conteudo.querySelector("#servicosEmDestaque");
    if (featuredContent) featured.appendChild(featuredContent);
    const popular = doc.createElement("section");
    popular.className = `${tw.sidebarPopular} ${tw.sidebarCard}`;
    const popularTitle = doc.createElement("h2");
    popularTitle.className = tw.sidebarTitle;
    popularTitle.textContent = "Mais acessados";
    popular.appendChild(popularTitle);
    const popularContent = conteudo.querySelector("#servicosMaisAcessados");
    if (popularContent) popular.appendChild(popularContent);
    sidebar.appendChild(featured);
    sidebar.appendChild(popular);
    return sidebar;
  }
  function createMain(doc, conteudo) {
    const main = doc.createElement("main");
    main.className = tw.main;
    const title = doc.createElement("h1");
    title.className = tw.mainTitle;
    title.textContent = "Servi\xE7os dispon\xEDveis";
    const menuServicos = conteudo.querySelector("#menu-servicos");
    if (menuServicos) {
      main.appendChild(title);
      const grupos = menuServicos.querySelector("#grupos");
      const servicos = menuServicos.querySelector("#servicos");
      if (grupos) main.appendChild(grupos);
      if (servicos) main.appendChild(servicos);
    }
    return main;
  }

  // src/content/shared/page-utils.js
  function isRedesignVariantCorrect(root, href) {
    if (!root) return false;
    const isApp = isEcacApplicationPage(href);
    const hasAppRoot = root.classList.contains("ecac-app-root");
    const hasAppLayout = Boolean(root.querySelector(".ecac-layout-app"));
    const hasStaleToolbar = Boolean(root.querySelector(".ecac-app-toolbar"));
    const hasHomeHeaderOnApp = isApp && Boolean(root.querySelector(".ecac-header:not(.ecac-header-app)"));
    if (isApp) {
      return hasAppRoot && hasAppLayout && !hasStaleToolbar && !hasHomeHeaderOnApp;
    }
    return !hasAppRoot && Boolean(root.querySelector(".ecac-layout"));
  }
  function restoreIframeToLegacyContainer(doc) {
    const iframe = doc.getElementById("frmApp");
    const divApp = doc.getElementById("divApp");
    if (!iframe || !divApp || divApp.contains(iframe)) return;
    divApp.appendChild(iframe);
  }
  function removeStaleRedesign(doc, href) {
    const root = doc.getElementById("ecac-redesign-root");
    if (!root || isRedesignVariantCorrect(root, href)) return false;
    restoreIframeToLegacyContainer(doc);
    root.remove();
    doc.body.classList.remove("ecac-redesign", "ecac-app-page");
    doc.documentElement.style.height = "";
    return true;
  }
  function lockApplicationIframe(doc, win = window) {
    const iframe = doc.getElementById("frmApp");
    if (!iframe) return () => {
    };
    const applyLayout = () => {
      if (!iframe.isConnected) return;
      iframe.style.setProperty("display", "block", "important");
      iframe.style.setProperty("width", "100%", "important");
      iframe.style.setProperty("height", "100%", "important");
      iframe.style.setProperty("border", "0", "important");
      iframe.style.setProperty("min-height", "0", "important");
    };
    applyLayout();
    const onResize = () => applyLayout();
    win.addEventListener("resize", onResize);
    const timers = [100, 500, 1500].map((delay) => win.setTimeout(applyLayout, delay));
    return () => {
      win.removeEventListener("resize", onResize);
      timers.forEach((id) => win.clearTimeout(id));
    };
  }

  // src/content/application-page.js
  var unlockIframeLayout = null;
  function applyApplicationPageRedesign(doc, win = window) {
    const cabecalho = doc.getElementById("cabecalho");
    const conteudo = doc.getElementById("conteudo");
    if (!cabecalho || !conteudo) return;
    unlockIframeLayout?.();
    unlockIframeLayout = null;
    hideLegacyChrome(doc);
    doc.body.classList.add("ecac-app-page");
    const root = createRoot(doc, { variant: "app" });
    const layout = doc.createElement("div");
    layout.className = tw.layoutApp;
    doc.documentElement.style.height = "100%";
    const appTitle = getApplicationTitle(doc);
    const header = createAppHeader(doc, cabecalho, appTitle);
    layout.appendChild(header);
    const appContent = createAppContent(doc, conteudo);
    layout.appendChild(appContent);
    root.appendChild(layout);
    mountRoot(doc, root);
    unlockIframeLayout = lockApplicationIframe(doc);
    const resize = () => resizeApplicationIframe(doc);
    resize();
    win.addEventListener("resize", resize);
  }
  function createAppContent(doc, conteudo) {
    const appContent = doc.createElement("div");
    appContent.className = tw.appContent;
    const frame = doc.createElement("div");
    frame.className = tw.appFrame;
    const iframe = conteudo.querySelector("#frmApp");
    if (iframe) {
      iframe.classList.add("ecac-app-iframe");
      frame.appendChild(iframe);
    }
    appContent.appendChild(frame);
    return appContent;
  }
  function resizeApplicationIframe(doc) {
    const iframe = doc.getElementById("frmApp");
    if (!iframe) return;
    iframe.style.setProperty("display", "block", "important");
    iframe.style.setProperty("width", "100%", "important");
    iframe.style.setProperty("height", "100%", "important");
    iframe.style.setProperty("border", "0", "important");
  }

  // src/content/index.js
  function getRedesignRunner(href) {
    if (isEcacHomePage(href)) {
      return () => applyHomePageRedesign(document);
    }
    if (isEcacApplicationPage(href)) {
      return () => applyApplicationPageRedesign(document, window);
    }
    return null;
  }
  function applyRedesign() {
    const href = window.location.href;
    const run = getRedesignRunner(href);
    if (!run) return;
    removeStaleRedesign(document, href);
    const root = document.getElementById("ecac-redesign-root");
    if (root && isRedesignVariantCorrect(root, href)) return;
    run();
  }
  function init() {
    applyRedesign();
    const observer = new MutationObserver(() => {
      const root = document.getElementById("ecac-redesign-root");
      const href = window.location.href;
      if (!root) {
        applyRedesign();
        return;
      }
      if (!isRedesignVariantCorrect(root, href)) {
        applyRedesign();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
