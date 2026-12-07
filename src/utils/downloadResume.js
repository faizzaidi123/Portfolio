/**
 * Fetch and trigger a verified PDF download bypassing stale browser cache.
 * Falls back to opening the PDF URL in a new tab if fetch/Blob fails.
 */
export async function handleResumeDownload(event, url, fileName) {
  event.preventDefault();

  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('text/html')) {
      throw new Error('Unexpected HTML response instead of PDF');
    }

    const blob = await response.blob();
    if (blob.size <= 10000) {
      throw new Error('Downloaded file too small to be valid CV PDF');
    }

    const pdfBlob = new Blob([blob], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(pdfBlob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 1000);
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
