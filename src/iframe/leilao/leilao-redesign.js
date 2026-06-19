import { isLeilaoEletronicoApp } from '../../utils/leilao-url.js';

const BODY_CLASS = 'ecac-leilao-redesign';

export function markRedesign(doc) {
  doc.documentElement.classList.add(BODY_CLASS);
  doc.body.classList.add(BODY_CLASS);
}

export function hideRedundantChrome(doc) {
  doc.querySelectorAll('breadcrumb, .breadcrumb').forEach((el) => {
    el.style.display = 'none';
    el.setAttribute('aria-hidden', 'true');
  });
}

export function applyLeilaoRedesign(doc = document) {
  const href = doc.defaultView?.location?.href ?? '';
  if (!isLeilaoEletronicoApp(href)) return;

  markRedesign(doc);
  hideRedundantChrome(doc);
}
