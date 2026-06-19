export function parseProfileInfo(text) {
  if (!text?.trim()) {
    return { accessType: null, document: null, name: null };
  }

  const match = text.match(/^(.+?):\s*([\d./-]+)\s*-\s*(.+)$/);
  if (!match) {
    return { accessType: null, document: null, name: null };
  }

  return {
    accessType: match[1].trim(),
    document: match[2].trim(),
    name: match[3].trim(),
  };
}
