export function clean(value) {
  if (typeof value !== 'string') return '';
  const v = value.trim();
  return !v || /^\[.*\]$/.test(v) ? '' : v;
}

