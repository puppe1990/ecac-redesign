import { describe, it, expect } from 'vitest';
import { isLeilaoEletronicoApp } from './leilao-url.js';

describe('isLeilaoEletronicoApp', () => {
  it('returns true for leilao iframe URLs', () => {
    expect(
      isLeilaoEletronicoApp(
        'https://www3.cav.receita.fazenda.gov.br/leilaoEletronicoInter/portal',
      ),
    ).toBe(true);
    expect(
      isLeilaoEletronicoApp(
        'https://www3.cav.receita.fazenda.gov.br/leilaoEletronicoInter/portal/editais-disponiveis',
      ),
    ).toBe(true);
  });

  it('returns false for other domains and paths', () => {
    expect(
      isLeilaoEletronicoApp('https://cav.receita.fazenda.gov.br/ecac/Aplicacao.aspx'),
    ).toBe(false);
    expect(
      isLeilaoEletronicoApp('https://www3.cav.receita.fazenda.gov.br/outroApp/'),
    ).toBe(false);
    expect(isLeilaoEletronicoApp('not-a-url')).toBe(false);
  });
});
