import { describe, it, expect } from 'vitest';
import { parseProfileInfo } from './profile.js';

describe('parseProfileInfo', () => {
  it('extracts access type, cpf and name from profile text', () => {
    const text =
      'Titular (Acesso GOV.BR por CPF/Senha): 023.997.080-24 - MATHEUS NUNES PUPPE';
    expect(parseProfileInfo(text)).toEqual({
      accessType: 'Titular (Acesso GOV.BR por CPF/Senha)',
      document: '023.997.080-24',
      name: 'MATHEUS NUNES PUPPE',
    });
  });

  it('returns null fields for empty text', () => {
    expect(parseProfileInfo('')).toEqual({
      accessType: null,
      document: null,
      name: null,
    });
  });
});
