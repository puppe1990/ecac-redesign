import { describe, it, expect } from 'vitest';
import { isEcacHomePage, isEcacDomain, isEcacApplicationPage } from './url.js';

describe('isEcacDomain', () => {
  it('returns true for cav.receita.fazenda.gov.br', () => {
    expect(isEcacDomain('https://cav.receita.fazenda.gov.br/ecac/')).toBe(true);
  });

  it('returns false for other domains', () => {
    expect(isEcacDomain('https://google.com')).toBe(false);
  });
});

describe('isEcacHomePage', () => {
  it('returns true for Default.aspx path', () => {
    expect(isEcacHomePage('https://cav.receita.fazenda.gov.br/ecac/Default.aspx')).toBe(
      true,
    );
  });

  it('returns true for root ecac path', () => {
    expect(isEcacHomePage('https://cav.receita.fazenda.gov.br/ecac/')).toBe(true);
  });

  it('returns false for other ecac pages', () => {
    expect(isEcacHomePage('https://cav.receita.fazenda.gov.br/ecac/Pesquisar.aspx')).toBe(
      false,
    );
  });

  it('returns false for application pages', () => {
    expect(
      isEcacHomePage('https://cav.receita.fazenda.gov.br/ecac/Aplicacao.aspx?id=52'),
    ).toBe(false);
  });
});

describe('isEcacApplicationPage', () => {
  it('returns true for Aplicacao.aspx with query params', () => {
    expect(
      isEcacApplicationPage(
        'https://cav.receita.fazenda.gov.br/ecac/Aplicacao.aspx?id=52&origem=pesquisa',
      ),
    ).toBe(true);
  });

  it('returns false for home page', () => {
    expect(
      isEcacApplicationPage('https://cav.receita.fazenda.gov.br/ecac/Default.aspx'),
    ).toBe(false);
  });

  it('returns false for other domains', () => {
    expect(isEcacApplicationPage('https://google.com/Aplicacao.aspx?id=52')).toBe(false);
  });
});
