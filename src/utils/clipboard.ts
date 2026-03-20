export async function copyToClipboard(text: string): Promise<void> {
  if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
    throw new Error('Presse-papiers non disponible sur ce navigateur.');
  }

  await navigator.clipboard.writeText(text);
}

