import { formatApplicationTitle } from '../../utils/application.js';
import { parseProfileInfo } from '../../utils/profile.js';
import { tw } from '../classes.js';

function prepareActionButton(el, label, { alert = false } = {}) {
  if (!el) return;

  el.setAttribute('title', label);
  el.setAttribute('aria-label', label);
  el.classList.add(tw.actionBtn);
  if (alert) el.classList.add(tw.actionBtnAlert);

  const labelEl = el.querySelector('span');
  if (labelEl) labelEl.classList.add(tw.srOnly);
}

function hasNewMailboxMessages(btn) {
  return btn?.textContent?.toLowerCase().includes('novas mensagens') ?? false;
}

export function createAppHeader(doc, cabecalho, appTitle) {
  const header = doc.createElement('header');
  header.className = tw.headerApp;

  const nav = doc.createElement('div');
  nav.className = tw.headerAppNav;

  const left = doc.createElement('div');
  left.className = tw.headerAppLeft;

  const back = doc.createElement('a');
  back.className = tw.appBack;
  back.href = 'Default.aspx';
  back.setAttribute('title', 'Voltar ao início');
  back.innerHTML = `<span class="${tw.appBackIcon}" aria-hidden="true">←</span><span class="${tw.appBackLabel}">Início</span>`;

  const divider = doc.createElement('span');
  divider.className = tw.headerAppDivider;
  divider.setAttribute('aria-hidden', 'true');

  const brand = doc.createElement('div');
  brand.className = tw.headerAppBrand;
  const logo = cabecalho.querySelector('#logoEcac');
  const brandMark = doc.createElement('span');
  brandMark.className = tw.headerAppBrandMark;
  brandMark.textContent = logo?.textContent?.trim() || 'e-CAC';
  brand.appendChild(brandMark);

  const titleDivider = doc.createElement('span');
  titleDivider.className = tw.headerAppDivider;
  titleDivider.setAttribute('aria-hidden', 'true');

  const title = doc.createElement('h1');
  title.className = tw.appTitle;
  title.textContent = formatApplicationTitle(appTitle);

  left.appendChild(back);
  left.appendChild(divider);
  left.appendChild(brand);
  left.appendChild(titleDivider);
  left.appendChild(title);

  const profileEl = cabecalho.querySelector('#informacao-perfil span');
  const profile = parseProfileInfo(profileEl?.textContent?.trim() ?? '');

  const right = doc.createElement('div');
  right.className = tw.headerAppRight;

  const userInfo = doc.createElement('div');
  userInfo.className = tw.headerAppUser;
  if (profile.name) {
    userInfo.innerHTML = `
      <span class="${tw.headerAppUserName}">${profile.name}</span>
      <span class="${tw.headerAppUserDoc}">${profile.document}</span>
    `;
  }

  const actions = doc.createElement('div');
  actions.className = tw.headerAppActions;
  const btnPerfil = cabecalho.querySelector('#btnPerfil');
  const btnCaixaPostal = cabecalho.querySelector('#btnCaixaPostal');
  const sairSeguranca = cabecalho.querySelector('#sairSeguranca');

  prepareActionButton(btnPerfil, 'Alterar perfil de acesso');
  prepareActionButton(btnCaixaPostal, 'Caixa postal', {
    alert: hasNewMailboxMessages(btnCaixaPostal),
  });
  prepareActionButton(sairSeguranca, 'Sair com segurança');

  if (btnPerfil) actions.appendChild(btnPerfil);
  if (btnCaixaPostal) actions.appendChild(btnCaixaPostal);
  if (sairSeguranca) actions.appendChild(sairSeguranca);

  right.appendChild(userInfo);
  right.appendChild(actions);

  nav.appendChild(left);
  nav.appendChild(right);
  header.appendChild(nav);

  return header;
}

export function createHeader(doc, cabecalho) {
  const header = doc.createElement('header');
  header.className = tw.header;

  const inner = doc.createElement('div');
  inner.className = tw.headerInner;

  const brand = doc.createElement('div');
  brand.className = tw.brand;
  const logo = cabecalho.querySelector('#logoEcac');
  brand.innerHTML = `
    <div class="${tw.brandLogo}">${logo?.textContent?.trim() || 'e-CAC'}</div>
    <div class="${tw.brandSubtitle}">Centro Virtual de Atendimento</div>
  `;

  const profileEl = cabecalho.querySelector('#informacao-perfil span');
  const profile = parseProfileInfo(profileEl?.textContent?.trim() ?? '');

  const userInfo = doc.createElement('div');
  userInfo.className = tw.userInfo;
  if (profile.name) {
    userInfo.innerHTML = `
      <div class="${tw.userName}">${profile.name}</div>
      <div class="${tw.userMeta}">
        <span class="${tw.userDoc}">${profile.document}</span>
        <span class="${tw.userType}">${profile.accessType}</span>
      </div>
    `;
  }

  const actions = doc.createElement('div');
  actions.className = tw.headerActions;
  const btnPerfil = cabecalho.querySelector('#btnPerfil');
  const btnCaixaPostal = cabecalho.querySelector('#btnCaixaPostal');
  const sairSeguranca = cabecalho.querySelector('#sairSeguranca');

  prepareActionButton(btnPerfil, 'Alterar perfil de acesso');
  prepareActionButton(btnCaixaPostal, 'Caixa postal', {
    alert: hasNewMailboxMessages(btnCaixaPostal),
  });
  prepareActionButton(sairSeguranca, 'Sair com segurança');

  if (btnPerfil) actions.appendChild(btnPerfil);
  if (btnCaixaPostal) actions.appendChild(btnCaixaPostal);
  if (sairSeguranca) actions.appendChild(sairSeguranca);

  inner.appendChild(brand);
  inner.appendChild(userInfo);
  inner.appendChild(actions);
  header.appendChild(inner);

  const searchRow = doc.createElement('div');
  searchRow.className = tw.searchRow;

  const searchInner = doc.createElement('div');
  searchInner.className = tw.searchInner;

  const search = doc.createElement('div');
  search.className = tw.search;
  const localizar = cabecalho.querySelector('#localizar');
  const form = localizar?.querySelector('#frmPesquisar');
  if (form) {
    const searchLabel = doc.createElement('label');
    searchLabel.className = tw.searchLabel;
    searchLabel.setAttribute('for', 'txtPesquisar');
    searchLabel.textContent = 'Localizar serviço';
    search.appendChild(searchLabel);
    search.appendChild(form);
  }

  searchInner.appendChild(search);
  searchRow.appendChild(searchInner);
  header.appendChild(searchRow);

  return header;
}
