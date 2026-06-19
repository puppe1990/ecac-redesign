import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  isRedesignVariantCorrect,
  removeStaleRedesign,
  restoreIframeToLegacyContainer,
  lockApplicationIframe,
} from './page-utils.js';

describe('isRedesignVariantCorrect', () => {
  it('accepts modern application shell', () => {
    document.body.innerHTML = `
      <div id="ecac-redesign-root" class="ecac-app-root">
        <div class="ecac-layout-app">
          <header class="ecac-header-app"></header>
        </div>
      </div>
    `;

    expect(
      isRedesignVariantCorrect(
        document.getElementById('ecac-redesign-root'),
        'https://cav.receita.fazenda.gov.br/ecac/Aplicacao.aspx?id=52',
      ),
    ).toBe(true);
  });

  it('rejects stale application layout with home header and toolbar', () => {
    document.body.innerHTML = `
      <div id="ecac-redesign-root">
        <div class="ecac-layout">
          <header class="ecac-header"></header>
          <div class="ecac-app-toolbar"></div>
        </div>
      </div>
    `;

    expect(
      isRedesignVariantCorrect(
        document.getElementById('ecac-redesign-root'),
        'https://cav.receita.fazenda.gov.br/ecac/Aplicacao.aspx?id=52',
      ),
    ).toBe(false);
  });

  it('accepts home layout on Default.aspx', () => {
    document.body.innerHTML = `
      <div id="ecac-redesign-root">
        <div class="ecac-layout"></div>
      </div>
    `;

    expect(
      isRedesignVariantCorrect(
        document.getElementById('ecac-redesign-root'),
        'https://cav.receita.fazenda.gov.br/ecac/Default.aspx',
      ),
    ).toBe(true);
  });
});

describe('removeStaleRedesign', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="conteudo"><div id="divApp"></div></div>
      <div id="ecac-redesign-root">
        <div class="ecac-layout">
          <header class="ecac-header"></header>
          <div class="ecac-app-toolbar"></div>
          <iframe id="frmApp"></iframe>
        </div>
      </div>
    `;
    document.body.classList.add('ecac-redesign', 'ecac-app-page');
    document.documentElement.style.height = '100%';
  });

  it('restores iframe and removes stale root', () => {
    const href = 'https://cav.receita.fazenda.gov.br/ecac/Aplicacao.aspx?id=52';
    expect(removeStaleRedesign(document, href)).toBe(true);
    expect(document.getElementById('ecac-redesign-root')).toBeNull();
    expect(document.getElementById('divApp').querySelector('#frmApp')).not.toBeNull();
    expect(document.body.classList.contains('ecac-app-page')).toBe(false);
  });
});

describe('restoreIframeToLegacyContainer', () => {
  it('moves iframe back into #divApp', () => {
    document.body.innerHTML = `
      <div id="conteudo"><div id="divApp"></div></div>
      <div id="ecac-redesign-root"><iframe id="frmApp"></iframe></div>
    `;

    restoreIframeToLegacyContainer(document);
    expect(document.getElementById('divApp').querySelector('#frmApp')).not.toBeNull();
  });
});

describe('lockApplicationIframe', () => {
  it('restores full-height layout after native resize script changes inline styles', () => {
    document.body.innerHTML = `<iframe id="frmApp"></iframe>`;
    const unlock = lockApplicationIframe(document, {
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      setTimeout: (fn) => {
        fn();
        return 1;
      },
      clearTimeout: vi.fn(),
    });
    const iframe = document.getElementById('frmApp');

    iframe.style.height = '704.5px';
    iframe.style.setProperty('height', '100%', 'important');
    expect(iframe.style.getPropertyValue('height')).toBe('100%');

    unlock();
  });
});
