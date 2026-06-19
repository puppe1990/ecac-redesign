import { describe, it, expect, beforeEach } from 'vitest';
import { applyHomePageRedesign } from './home-page.js';

const HOME_PAGE_HTML = `
<body class="chrome webkit codigo-acesso">
  <div id="barra-brasil"></div>
  <div id="cabecalho">
    <a id="logoEcac" href="Default.aspx">e-CAC</a>
    <div id="informacao-perfil">
      <div><span>Titular (Acesso GOV.BR por CPF/Senha): 023.997.080-24 - MATHEUS NUNES PUPPE</span></div>
    </div>
    <div id="controles">
      <div id="localizar">
        <form id="frmPesquisar">
          <input type="text" id="txtPesquisar" />
          <input type="submit" id="btnPesquisar" />
        </form>
        <div id="botoes">
          <a id="btnPerfil" class="botaoAzul"><span>Alterar perfil de acesso</span></a>
          <a id="btnCaixaPostal" class="botaoAzul"><span>Você tem novas mensagens</span></a>
        </div>
      </div>
    </div>
    <a id="sairSeguranca" href="/logout"><span>Sair com Segurança</span></a>
  </div>
  <div id="conteudo">
    <div id="menuLateral">
      <div id="servicosEmDestaque"></div>
      <div id="servicosMaisAcessados"></div>
    </div>
    <div id="menu-servicos">
      <ul id="grupos"></ul>
      <div id="servicos"></div>
    </div>
  </div>
</body>
`;

describe('applyHomePageRedesign', () => {
  beforeEach(() => {
    document.body.innerHTML = HOME_PAGE_HTML;
  });

  it('adds ecac-redesign class to body', () => {
    applyHomePageRedesign(document);
    expect(document.body.classList.contains('ecac-redesign')).toBe(true);
  });

  it('creates a scoped root container for tailwind styles', () => {
    applyHomePageRedesign(document);
    expect(document.getElementById('ecac-redesign-root')).not.toBeNull();
  });

  it('wraps main content in a modern layout container with tailwind classes', () => {
    applyHomePageRedesign(document);
    const layout = document.querySelector('.ecac-layout');
    expect(layout).not.toBeNull();
    expect(layout.className).toContain('min-h-screen');
    expect(layout.className).toContain('flex');
  });

  it('creates a modern header with user profile info', () => {
    applyHomePageRedesign(document);
    const header = document.querySelector('.ecac-header');
    expect(header).not.toBeNull();
    expect(header.className).toContain('bg-ecac-navy');
    expect(header.textContent).toContain('MATHEUS NUNES PUPPE');
    expect(header.textContent).toContain('023.997.080-24');
  });

  it('creates a search section preserving the original form', () => {
    applyHomePageRedesign(document);
    const search = document.querySelector('.ecac-search');
    expect(search).not.toBeNull();
    expect(search.querySelector('#frmPesquisar')).not.toBeNull();
    expect(search.querySelector('#txtPesquisar')).not.toBeNull();
  });

  it('creates sidebar sections for featured and popular services', () => {
    applyHomePageRedesign(document);
    expect(document.querySelector('.ecac-sidebar')).not.toBeNull();
    expect(document.querySelector('.ecac-sidebar-featured')).not.toBeNull();
    expect(document.querySelector('.ecac-sidebar-popular')).not.toBeNull();
  });

  it('creates main services area preserving original menu elements', () => {
    applyHomePageRedesign(document);
    const main = document.querySelector('.ecac-main');
    expect(main).not.toBeNull();
    expect(main.querySelector('#grupos')).not.toBeNull();
    expect(main.querySelector('#servicos')).not.toBeNull();
  });

  it('moves action buttons to header actions area', () => {
    applyHomePageRedesign(document);
    const actions = document.querySelector('.ecac-header-actions');
    expect(actions).not.toBeNull();
    expect(actions.querySelector('#btnPerfil')).not.toBeNull();
    expect(actions.querySelector('#btnCaixaPostal')).not.toBeNull();
    expect(actions.querySelector('#sairSeguranca')).not.toBeNull();
  });

  it('hides the legacy government bar', () => {
    applyHomePageRedesign(document);
    const barra = document.getElementById('barra-brasil');
    expect(barra.style.display).toBe('none');
    expect(barra.getAttribute('aria-hidden')).toBe('true');
  });
});
