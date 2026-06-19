import { describe, it, expect } from 'vitest';
import {
  getApplicationTitle,
  formatApplicationTitle,
  calculateIframeHeight,
} from './application.js';

describe('getApplicationTitle', () => {
  it('extracts title from screenreader link', () => {
    document.body.innerHTML = `
      <a class="screenreader" href="#divApp">
        Ir para aplicação Participar de leilão eletrônico da Receita Federal
      </a>
    `;
    expect(getApplicationTitle(document)).toBe(
      'Participar de leilão eletrônico da Receita Federal',
    );
  });

  it('returns null when link is missing', () => {
    document.body.innerHTML = '';
    expect(getApplicationTitle(document)).toBeNull();
  });
});

describe('formatApplicationTitle', () => {
  it('returns default when title is empty', () => {
    expect(formatApplicationTitle(null)).toBe('Aplicação');
    expect(formatApplicationTitle('   ')).toBe('Aplicação');
  });

  it('normalizes all-caps titles to sentence case', () => {
    expect(formatApplicationTitle('PARTICIPAR DE LEILÃO ELETRÔNICO')).toBe(
      'Participar de leilão eletrônico',
    );
  });

  it('preserves already formatted titles', () => {
    expect(
      formatApplicationTitle('Participar de leilão eletrônico da Receita Federal'),
    ).toBe('Participar de leilão eletrônico da Receita Federal');
  });
});

describe('calculateIframeHeight', () => {
  it('subtracts header height from window height', () => {
    expect(
      calculateIframeHeight({ windowHeight: 900, headerHeight: 120, padding: 32 }),
    ).toBe(748);
  });

  it('never returns negative values', () => {
    expect(
      calculateIframeHeight({ windowHeight: 100, headerHeight: 200, padding: 0 }),
    ).toBe(0);
  });
});
