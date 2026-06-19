import { tw } from '../classes.js';

const LEGACY_IDS = ['barra-brasil', 'cabecalho', 'conteudo', 'rodape'];

export function hideLegacyChrome(doc) {
  doc.body.classList.add('ecac-redesign');

  for (const id of LEGACY_IDS) {
    const el = doc.getElementById(id);
    if (!el) continue;
    el.style.display = 'none';
    el.setAttribute('aria-hidden', 'true');
  }
}

export function createRoot(doc, { variant } = {}) {
  const root = doc.createElement('div');
  root.id = 'ecac-redesign-root';
  root.className = variant === 'app' ? tw.appRoot : tw.root;
  return root;
}

export function mountRoot(doc, root) {
  doc.body.insertBefore(root, doc.body.firstChild);
}
