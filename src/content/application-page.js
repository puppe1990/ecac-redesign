import { getApplicationTitle } from '../utils/application.js';
import { tw } from './classes.js';
import { createAppHeader } from './shared/header.js';
import { createRoot, hideLegacyChrome, mountRoot } from './shared/legacy.js';
import { lockApplicationIframe } from './shared/page-utils.js';

let unlockIframeLayout = null;

export function applyApplicationPageRedesign(doc, win = window) {
  const cabecalho = doc.getElementById('cabecalho');
  const conteudo = doc.getElementById('conteudo');
  if (!cabecalho || !conteudo) return;

  unlockIframeLayout?.();
  unlockIframeLayout = null;

  hideLegacyChrome(doc);
  doc.body.classList.add('ecac-app-page');

  const root = createRoot(doc, { variant: 'app' });
  const layout = doc.createElement('div');
  layout.className = tw.layoutApp;

  doc.documentElement.style.height = '100%';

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
  win.addEventListener('resize', resize);
}

function createAppContent(doc, conteudo) {
  const appContent = doc.createElement('div');
  appContent.className = tw.appContent;

  const frame = doc.createElement('div');
  frame.className = tw.appFrame;

  const iframe = conteudo.querySelector('#frmApp');
  if (iframe) {
    iframe.classList.add('ecac-app-iframe');
    frame.appendChild(iframe);
  }

  appContent.appendChild(frame);
  return appContent;
}

export function resizeApplicationIframe(doc) {
  const iframe = doc.getElementById('frmApp');
  if (!iframe) return;

  iframe.style.setProperty('display', 'block', 'important');
  iframe.style.setProperty('width', '100%', 'important');
  iframe.style.setProperty('height', '100%', 'important');
  iframe.style.setProperty('border', '0', 'important');
}
