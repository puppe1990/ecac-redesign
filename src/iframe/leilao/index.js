import { applyLeilaoRedesign, hideRedundantChrome } from './leilao-redesign.js';

function init() {
  applyLeilaoRedesign(document);

  const observer = new MutationObserver(() => {
    if (!document.body.classList.contains('ecac-leilao-redesign')) {
      applyLeilaoRedesign(document);
    } else {
      hideRedundantChrome(document);
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
