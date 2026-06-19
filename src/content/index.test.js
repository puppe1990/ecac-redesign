import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { isEcacHomePage, isEcacApplicationPage } from '../utils/url.js';

describe('content script page routing', () => {
  beforeEach(() => {
    vi.stubGlobal('location', {
      href: 'https://cav.receita.fazenda.gov.br/ecac/Default.aspx',
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('detects home page', () => {
    expect(isEcacHomePage(window.location.href)).toBe(true);
    expect(isEcacApplicationPage(window.location.href)).toBe(false);
  });

  it('detects application page', () => {
    vi.stubGlobal('location', {
      href: 'https://cav.receita.fazenda.gov.br/ecac/Aplicacao.aspx?id=52&origem=pesquisa',
    });
    expect(isEcacHomePage(window.location.href)).toBe(false);
    expect(isEcacApplicationPage(window.location.href)).toBe(true);
  });
});
