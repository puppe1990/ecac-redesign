import { describe, it, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom';

describe('leilao iframe redesign', () => {
  beforeEach(() => {
    delete window.location;
    window.location = new URL(
      'https://www3.cav.receita.fazenda.gov.br/leilaoEletronicoInter/portal',
    );
  });

  it('marks body and hides breadcrumb', async () => {
    const dom = new JSDOM(
      `<!DOCTYPE html><html><body>
        <breadcrumb><ol class="breadcrumb"><li><a>Portal</a></li></ol></breadcrumb>
        <main></main>
      </body></html>`,
      { url: window.location.href, runScripts: 'outside-only' },
    );

    const { applyLeilaoRedesign } = await import('./leilao-redesign.js');
    applyLeilaoRedesign(dom.window.document);

    expect(dom.window.document.body.classList.contains('ecac-leilao-redesign')).toBe(
      true,
    );
    expect(dom.window.document.querySelector('breadcrumb').style.display).toBe('none');
  });
});
