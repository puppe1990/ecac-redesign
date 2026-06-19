import { isEcacApplicationPage } from '../../utils/url.js';

export function isRedesignVariantCorrect(root, href) {
  if (!root) return false;

  const isApp = isEcacApplicationPage(href);
  const hasAppRoot = root.classList.contains('ecac-app-root');
  const hasAppLayout = Boolean(root.querySelector('.ecac-layout-app'));
  const hasStaleToolbar = Boolean(root.querySelector('.ecac-app-toolbar'));
  const hasHomeHeaderOnApp =
    isApp && Boolean(root.querySelector('.ecac-header:not(.ecac-header-app)'));

  if (isApp) {
    return hasAppRoot && hasAppLayout && !hasStaleToolbar && !hasHomeHeaderOnApp;
  }

  return !hasAppRoot && Boolean(root.querySelector('.ecac-layout'));
}

export function restoreIframeToLegacyContainer(doc) {
  const iframe = doc.getElementById('frmApp');
  const divApp = doc.getElementById('divApp');
  if (!iframe || !divApp || divApp.contains(iframe)) return;

  divApp.appendChild(iframe);
}

export function removeStaleRedesign(doc, href) {
  const root = doc.getElementById('ecac-redesign-root');
  if (!root || isRedesignVariantCorrect(root, href)) return false;

  restoreIframeToLegacyContainer(doc);
  root.remove();
  doc.body.classList.remove('ecac-redesign', 'ecac-app-page');
  doc.documentElement.style.height = '';
  return true;
}
