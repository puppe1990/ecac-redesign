export function getApplicationTitle(doc) {
  const link = doc.querySelector('a.screenreader[href="#divApp"]');
  if (!link) return null;

  const text = link.textContent.trim();
  const title = text.replace(/^Ir para aplicação\s*/i, '').trim();
  return title || null;
}

export function formatApplicationTitle(title) {
  if (!title?.trim()) return 'Aplicação';

  const normalized = title.trim().replace(/\s+/g, ' ');
  if (normalized === normalized.toUpperCase() && normalized.length > 3) {
    return normalized.charAt(0) + normalized.slice(1).toLowerCase();
  }

  return normalized;
}

export function calculateIframeHeight({ windowHeight, headerHeight, padding = 0 }) {
  return Math.max(0, windowHeight - headerHeight - padding);
}
