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

export function lockApplicationIframe(doc, win = window) {
  const iframe = doc.getElementById('frmApp');
  if (!iframe) return () => {};

  const applyLayout = () => {
    if (!iframe.isConnected) return;

    iframe.style.setProperty('display', 'block', 'important');
    iframe.style.setProperty('width', '100%', 'important');
    iframe.style.setProperty('height', '100%', 'important');
    iframe.style.setProperty('border', '0', 'important');
    iframe.style.setProperty('min-height', '0', 'important');
  };

  applyLayout();

  const onResize = () => applyLayout();
  win.addEventListener('resize', onResize);

  const timers = [100, 500, 1500].map((delay) => win.setTimeout(applyLayout, delay));

  return () => {
    win.removeEventListener('resize', onResize);
    timers.forEach((id) => win.clearTimeout(id));
  };
}
