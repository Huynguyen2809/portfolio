/**
 * Copies text to the system clipboard and falls back to opening a URI (e.g. mailto:/tel:)
 * if the Clipboard API is unavailable or denied.
 */
export async function copyToClipboard(text: string, fallbackHref?: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    if (fallbackHref) {
      window.location.href = fallbackHref;
    }
    return false;
  }
}
