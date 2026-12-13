// Saved puzzles and current game cards both reference the same reviewed files.
function gameHeadshotUrl(url) {
  const storagePath = '/storage/v1/object/public/player-headshots/';
  const start = (url || '').indexOf(storagePath);
  if (start < 0) return url;
  const path = url.slice(start + storagePath.length);
  return '/headshots/v1/' + path;
}

document.addEventListener('error', (event) => {
  const image = event.target;
  if (image.tagName !== 'IMG' || !image.dataset.headshotOriginal) return;
  const original = image.dataset.headshotOriginal;
  delete image.dataset.headshotOriginal;
  image.src = original;
}, true);

function gameHeadshotAttributes(url, escapeHtml) {
  const mirror = gameHeadshotUrl(url);
  const fallback = mirror !== url ? ` data-headshot-original="${escapeHtml(url)}"` : '';
  return `src="${escapeHtml(mirror)}"${fallback}`;
}
