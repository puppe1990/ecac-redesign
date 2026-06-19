export function isLeilaoEletronicoApp(url) {
  try {
    const { hostname, pathname } = new URL(url);
    return (
      hostname === 'www3.cav.receita.fazenda.gov.br' &&
      pathname.startsWith('/leilaoEletronicoInter')
    );
  } catch {
    return false;
  }
}
