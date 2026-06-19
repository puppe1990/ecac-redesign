import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  applyApplicationPageRedesign,
  resizeApplicationIframe,
} from './application-page.js';

const APPLICATION_PAGE_HTML = `
<body class="chrome webkit codigo-acesso">
  <a class="screenreader" href="#divApp">Ir para aplicação Participar de leilão eletrônico da Receita Federal</a>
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
    <div id="divApp">
      <iframe id="frmApp" style="display:none" src="https://www3.cav.receita.fazenda.gov.br/leilaoEletronicoInter/"></iframe>
    </div>
  </div>
</body>
`;

describe('applyApplicationPageRedesign', () => {
  const win = {
    innerHeight: 800,
    innerWidth: 1200,
    addEventListener: vi.fn(),
    setTimeout: (fn) => {
      fn();
      return 1;
    },
  };

  beforeEach(() => {
    document.body.innerHTML = APPLICATION_PAGE_HTML;
  });

  it('adds ecac-redesign and ecac-app-page classes to body', () => {
    applyApplicationPageRedesign(document, win);
    expect(document.body.classList.contains('ecac-redesign')).toBe(true);
    expect(document.body.classList.contains('ecac-app-page')).toBe(true);
  });

  it('creates scoped root container with app variant', () => {
    applyApplicationPageRedesign(document, win);
    const root = document.getElementById('ecac-redesign-root');
    expect(root).not.toBeNull();
    expect(root.className).toContain('ecac-app-root');
  });

  it('uses compact header without search bar', () => {
    applyApplicationPageRedesign(document, win);
    const header = document.querySelector('.ecac-header-app');
    expect(header).not.toBeNull();
    expect(header.textContent).toContain('MATHEUS NUNES PUPPE');
    expect(header.querySelector('#frmPesquisar')).toBeNull();
  });

  it('shows application title inside compact header', () => {
    applyApplicationPageRedesign(document, win);
    const title = document.querySelector('.ecac-app-title');
    expect(title).not.toBeNull();
    expect(headerContains(title)).toBe(true);
    expect(title.textContent).toBe('Participar de leilão eletrônico da Receita Federal');
  });

  it('creates back link to home inside header', () => {
    applyApplicationPageRedesign(document, win);
    const back = document.querySelector('.ecac-app-back');
    expect(back).not.toBeNull();
    expect(back.getAttribute('href')).toBe('Default.aspx');
    expect(headerContains(back)).toBe(true);
  });

  it('does not render a separate toolbar below header', () => {
    applyApplicationPageRedesign(document, win);
    expect(document.querySelector('.ecac-app-toolbar')).toBeNull();
  });

  it('preserves iframe inside full-height frame container', () => {
    applyApplicationPageRedesign(document, win);
    const frame = document.querySelector('.ecac-app-frame');
    expect(frame).not.toBeNull();
    expect(frame.querySelector('#frmApp')).not.toBeNull();
    expect(frame.querySelector('#frmApp').getAttribute('src')).toContain(
      'leilaoEletronicoInter',
    );
  });

  it('makes iframe visible and sizes it to remaining viewport height', () => {
    applyApplicationPageRedesign(document, win);
    const iframe = document.getElementById('frmApp');
    expect(iframe.style.display).toBe('block');
    expect(iframe.classList.contains('ecac-app-iframe')).toBe(true);
    expect(Number.parseFloat(iframe.style.height)).toBeGreaterThan(0);
  });

  it('does not lose iframe when redesign runs again', () => {
    applyApplicationPageRedesign(document, win);
    applyApplicationPageRedesign(document, win);
    expect(document.querySelectorAll('#frmApp')).toHaveLength(1);
    expect(document.querySelector('.ecac-app-frame #frmApp')).not.toBeNull();
    expect(
      Number.parseFloat(document.getElementById('frmApp').style.height),
    ).toBeGreaterThan(0);
  });

  it('recalculates iframe height from viewport minus header', () => {
    applyApplicationPageRedesign(document, win);
    const iframe = document.getElementById('frmApp');
    const header = document.querySelector('.ecac-header-app');
    const headerHeight = header?.getBoundingClientRect().height ?? 0;

    resizeApplicationIframe(document, { innerHeight: 900 });

    expect(Number.parseFloat(iframe.style.height)).toBe(900 - headerHeight);
  });

  it('uses flex layout that fills the app shell', () => {
    applyApplicationPageRedesign(document, win);
    const layout = document.querySelector('.ecac-layout-app');
    expect(layout).not.toBeNull();
    expect(layout.className).toContain('flex-1');
    expect(layout.className).toContain('min-h-0');
  });

  it('registers window resize listener', () => {
    applyApplicationPageRedesign(document, win);
    expect(win.addEventListener).toHaveBeenCalledWith('resize', expect.any(Function));
  });

  it('hides legacy government bar and original header', () => {
    applyApplicationPageRedesign(document, win);
    expect(document.getElementById('barra-brasil').style.display).toBe('none');
    expect(document.getElementById('cabecalho').style.display).toBe('none');
  });

  it('uses icon-only action buttons with accessible labels', () => {
    applyApplicationPageRedesign(document, win);
    const btnPerfil = document.querySelector('#btnPerfil');
    expect(btnPerfil.classList.contains('ecac-action-btn')).toBe(true);
    expect(btnPerfil.getAttribute('aria-label')).toBe('Alterar perfil de acesso');
  });

  it('shows alert badge when mailbox has new messages', () => {
    applyApplicationPageRedesign(document, win);
    const btnCaixaPostal = document.querySelector('#btnCaixaPostal');
    expect(btnCaixaPostal.classList.contains('ecac-action-btn--alert')).toBe(true);
  });

  it('uses fixed full-viewport app shell', () => {
    applyApplicationPageRedesign(document, win);
    const root = document.getElementById('ecac-redesign-root');
    expect(root.className).toContain('fixed');
    expect(root.className).toContain('inset-0');
  });
});

function headerContains(el) {
  return Boolean(el.closest('.ecac-header-app'));
}
