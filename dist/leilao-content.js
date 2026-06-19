(() => {
  // src/utils/leilao-url.js
  function isLeilaoEletronicoApp(url) {
    try {
      const { hostname, pathname } = new URL(url);
      return hostname === "www3.cav.receita.fazenda.gov.br" && pathname.startsWith("/leilaoEletronicoInter");
    } catch {
      return false;
    }
  }

  // src/iframe/leilao/leilao-redesign.js
  var BODY_CLASS = "ecac-leilao-redesign";
  function markRedesign(doc) {
    doc.documentElement.classList.add(BODY_CLASS);
    doc.body.classList.add(BODY_CLASS);
  }
  function hideRedundantChrome(doc) {
    doc.querySelectorAll("breadcrumb, .breadcrumb").forEach((el) => {
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
    });
  }
  function applyLeilaoRedesign(doc = document) {
    const href = doc.defaultView?.location?.href ?? "";
    if (!isLeilaoEletronicoApp(href)) return;
    markRedesign(doc);
    hideRedundantChrome(doc);
  }

  // src/iframe/leilao/index.js
  function init() {
    applyLeilaoRedesign(document);
    const observer = new MutationObserver(() => {
      if (!document.body.classList.contains("ecac-leilao-redesign")) {
        applyLeilaoRedesign(document);
      } else {
        hideRedundantChrome(document);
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
