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

  removeStaleRedesign(document, href);

  const root = document.getElementById('ecac-redesign-root');
  if (root && isRedesignVariantCorrect(root, href)) return;

  run();
}

function init() {
  applyRedesign();

  const observer = new MutationObserver(() => {
    const root = document.getElementById('ecac-redesign-root');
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

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
