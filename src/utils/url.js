export function isEcacDomain(url) {
  try {
    const { hostname } = new URL(url);
    return hostname === 'cav.receita.fazenda.gov.br';
  } catch {
    return false;
  }
}

export function isEcacHomePage(url) {
  if (!isEcacDomain(url)) return false;

  try {
    const { pathname } = new URL(url);
    const normalized = pathname.replace(/\/+$/, '') || '/';
    return (
      normalized === '/ecac' ||
      normalized.endsWith('/Default.aspx')
    );
  } catch {
    return false;
  }
}

export function isEcacApplicationPage(url) {
  if (!isEcacDomain(url)) return false;

  try {
    const { pathname } = new URL(url);
    return /\/Aplicacao\.aspx$/i.test(pathname);
  } catch {
    return false;
  }
}