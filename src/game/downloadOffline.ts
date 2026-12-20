export const OFFLINE_FILENAME = 'Le-Serment-du-Sang-des-Justes-hors-ligne.html';

export function isOfflineHtmlValid(html: string): boolean {
  const head = html.slice(0, 2000);
  return (
    head.includes('data-offline="true"') &&
    head.includes('Le Serment du Sang des Justes') &&
    html.includes('<div id="root"></div>') &&
    html.includes('data:image/')
  );
}

function triggerBlobDownload(html: string, filename = OFFLINE_FILENAME): void {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  window.setTimeout(() => {
    link.remove();
    URL.revokeObjectURL(url);
  }, 1500);
}

function blobToDataUri(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error('Lecture image impossible'));
    reader.readAsDataURL(blob);
  });
}

async function fetchPrebuiltOfflineHtml(): Promise<string | null> {
  try {
    const res = await fetch(`/${OFFLINE_FILENAME}`, {
      credentials: 'include',
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const html = await res.text();
    return isOfflineHtmlValid(html) ? html : null;
  } catch {
    return null;
  }
}

async function assembleOfflineHtmlInMemory(
  onProgress?: (label: string) => void,
): Promise<string> {
  const { OFFLINE_IMAGE_PATHS, OFFLINE_TEMPLATE_HTML } = await import('./offlineTemplate');
  if (!OFFLINE_TEMPLATE_HTML || OFFLINE_IMAGE_PATHS.length === 0) {
    throw new Error('Modèle hors ligne indisponible.');
  }

  let html = OFFLINE_TEMPLATE_HTML;
  let done = 0;
  for (const assetPath of OFFLINE_IMAGE_PATHS) {
    onProgress?.(`Illustrations ${done + 1}/${OFFLINE_IMAGE_PATHS.length}…`);
    const res = await fetch(assetPath, { credentials: 'include' });
    if (!res.ok) {
      throw new Error(`Impossible de charger ${assetPath}`);
    }
    const dataUri = await blobToDataUri(await res.blob());
    const placeholder = `__OFFLINE_IMG_${assetPath}__`;
    html = html.split(placeholder).join(dataUri);
    done += 1;
  }

  if (!isOfflineHtmlValid(html)) {
    throw new Error('Le fichier hors ligne généré est incomplet.');
  }
  return html;
}

export async function downloadOfflineGame(
  onProgress?: (label: string) => void,
): Promise<void> {
  onProgress?.('Préparation…');
  // 1. Prefer fetching the prebuilt standalone HTML inside the authenticated JS context
  //    so Chrome's download manager never triggers an unauthenticated cookie-check redirect.
  let html = await fetchPrebuiltOfflineHtml();

  // 2. Fallback: assemble the complete single-file HTML in browser memory from the lazy
  //    placeholder template and same-origin image fetches (never touches .html downloads).
  if (!html) {
    html = await assembleOfflineHtmlInMemory(onProgress);
  }

  triggerBlobDownload(html, OFFLINE_FILENAME);
}
