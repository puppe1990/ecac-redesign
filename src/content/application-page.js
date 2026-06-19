import { calculateIframeHeight, getApplicationTitle } from '../utils/application.js';
import { tw } from './classes.js';
import { createAppHeader } from './shared/header.js';
import { createRoot, hideLegacyChrome, mountRoot } from './shared/legacy.js';

const IFRAME_RESIZE_DELAYS_MS = [100, 500, 1500];

export function applyApplicationPageRedesign(doc, win = window) {
  const existingRoot = doc.getElementById('ecac-redesign-root');
  const existingIframe = doc.getElementById('frmApp');
  if (existingRoot?.contains(existingIframe)) {
    resizeApplicationIframe(doc, win);
    return;
  }

  const cabecalho = doc.getElementById('cabecalho');
  const iframe = doc.getElementById('frmApp');
  if (!cabecalho || !iframe) return;

  const root = createRoot(doc, { variant: 'app' });
  const layout = doc.createElement('div');
  layout.className = tw.layoutApp;

  doc.documentElement.style.height = '100%';

  const appTitle = getApplicationTitle(doc);
  const header = createAppHeader(doc, cabecalho, appTitle);
  layout.appendChild(header);

  const appContent = createAppContent(doc, iframe);
  layout.appendChild(appContent);
  root.appendChild(layout);
  mountRoot(doc, root);

  hideLegacyChrome(doc);
  doc.body.classList.add('ecac-app-page');

  const resize = () => resizeApplicationIframe(doc, win);
  resize();
  win.addEventListener('resize', resize);
  IFRAME_RESIZE_DELAYS_MS.forEach((delay) => win.setTimeout(resize, delay));
}

function createAppContent(doc, iframe) {
  const appContent = doc.createElement('div');
  appContent.className = tw.appContent;

  const frame = doc.createElement('div');
  frame.className = tw.appFrame;

  iframe.classList.add('ecac-app-iframe');
  iframe.style.removeProperty('display');
  frame.appendChild(iframe);

  appContent.appendChild(frame);
  return appContent;
}

export function resizeApplicationIframe(doc, win = window) {
  const iframe = doc.getElementById('frmApp');
  const header = doc.querySelector('.ecac-header-app');
  if (!iframe) return;

  const headerHeight = header?.getBoundingClientRect().height ?? 0;
  const height = calculateIframeHeight({
    windowHeight: win.innerHeight,
    headerHeight,
  });

  iframe.style.setProperty('display', 'block', 'important');
  iframe.style.setProperty('width', '100%', 'important');
  iframe.style.setProperty('height', `${height}px`, 'important');
  iframe.style.setProperty('border', '0', 'important');
  iframe.style.setProperty('min-height', '0', 'important');
}
