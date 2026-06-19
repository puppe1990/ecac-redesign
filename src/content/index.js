import { isEcacHomePage, isEcacApplicationPage } from '../utils/url.js';
import { applyHomePageRedesign } from './home-page.js';
import { applyApplicationPageRedesign } from './application-page.js';
import { isRedesignVariantCorrect, removeStaleRedesign } from './shared/page-utils.js';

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

  const root = document.getElementById('ecac-redesign-root');
  if (root && isRedesignVariantCorrect(root, href)) {
    if (isEcacApplicationPage(href)) {
      applyApplicationPageRedesign(document, window);
    }
    return;
  }

  removeStaleRedesign(document, href);
  run();
}

function init() {
  applyRedesign();

  const observer = new MutationObserver(() => {
    if (!document.getElementById('ecac-redesign-root')) {
      applyRedesign();
    }
  });

  observer.observe(document.body, { childList: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
