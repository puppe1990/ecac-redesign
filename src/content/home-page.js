import { tw } from './classes.js';
import { createHeader } from './shared/header.js';
import { createRoot, hideLegacyChrome, mountRoot } from './shared/legacy.js';

export function applyHomePageRedesign(doc) {
  const cabecalho = doc.getElementById('cabecalho');
  const conteudo = doc.getElementById('conteudo');
  if (!cabecalho || !conteudo) return;

  hideLegacyChrome(doc);

  const root = createRoot(doc);
  const layout = doc.createElement('div');
  layout.className = tw.layout;

  const header = createHeader(doc, cabecalho);
  layout.appendChild(header);

  const contentArea = doc.createElement('div');
  contentArea.className = tw.content;

  const sidebar = createSidebar(doc, conteudo);
  const main = createMain(doc, conteudo);

  contentArea.appendChild(sidebar);
  contentArea.appendChild(main);
  layout.appendChild(contentArea);
  root.appendChild(layout);
  mountRoot(doc, root);
}

function createSidebar(doc, conteudo) {
  const sidebar = doc.createElement('aside');
  sidebar.className = tw.sidebar;

  const featured = doc.createElement('section');
  featured.className = `${tw.sidebarFeatured} ${tw.sidebarCard}`;
  const featuredTitle = doc.createElement('h2');
  featuredTitle.className = tw.sidebarTitle;
  featuredTitle.textContent = 'Serviços em destaque';
  featured.appendChild(featuredTitle);
  const featuredContent = conteudo.querySelector('#servicosEmDestaque');
  if (featuredContent) featured.appendChild(featuredContent);

  const popular = doc.createElement('section');
  popular.className = `${tw.sidebarPopular} ${tw.sidebarCard}`;
  const popularTitle = doc.createElement('h2');
  popularTitle.className = tw.sidebarTitle;
  popularTitle.textContent = 'Mais acessados';
  popular.appendChild(popularTitle);
  const popularContent = conteudo.querySelector('#servicosMaisAcessados');
  if (popularContent) popular.appendChild(popularContent);

  sidebar.appendChild(featured);
  sidebar.appendChild(popular);

  return sidebar;
}

function createMain(doc, conteudo) {
  const main = doc.createElement('main');
  main.className = tw.main;

  const title = doc.createElement('h1');
  title.className = tw.mainTitle;
  title.textContent = 'Serviços disponíveis';

  const menuServicos = conteudo.querySelector('#menu-servicos');
  if (menuServicos) {
    main.appendChild(title);
    const grupos = menuServicos.querySelector('#grupos');
    const servicos = menuServicos.querySelector('#servicos');
    if (grupos) main.appendChild(grupos);
    if (servicos) main.appendChild(servicos);
  }

  return main;
}
