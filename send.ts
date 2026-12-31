// Collez ici l’adresse de votre service de formulaire (ex. Formspree) pour recevoir les demandes automatiquement.
export const FORM_ENDPOINT = '';
export const CONTACT_EMAIL = 'contact@courtage-des-domes.fr';

/** 'sent' : reçu par le service. 'mail' : un e-mail est préparé, le client doit l’envoyer. */
export async function sendRequest(subject: string, fields: Record<string, unknown>): Promise<'sent' | 'mail'> {
  if (FORM_ENDPOINT) {
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ subject, ...fields }),
      });
      if (res.ok) return 'sent';
    } catch {
      // repli sur l’e-mail
    }
  }
  const body = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k} : ${Array.isArray(v) ? v.join(', ') : v}`)
    .join('\n');
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return 'mail';
}
