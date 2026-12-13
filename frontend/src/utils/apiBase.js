/**
 * Resolve the chatbot backend address.
 *
 * Order:
 * 1. siteConfig.customFields.chatApiUrl (CHATBOT_API_URL at build time)
 * 2. http://localhost:8000, but only when the page itself is served from
 *    localhost (local development with `npm start`)
 * 3. '' (empty) = no backend configured; callers show a friendly message
 *
 * Never fall back to localhost on a deployed site: every visitor's browser
 * would try to reach a server on their own computer and fail.
 */
export function resolveApiBase(siteConfig) {
  const configured = siteConfig?.customFields?.chatApiUrl;
  if (configured) {
    return configured;
  }
  if (
    typeof window !== 'undefined' &&
    ['localhost', '127.0.0.1'].includes(window.location.hostname)
  ) {
    return 'http://localhost:8000';
  }
  return '';
}

/** Message shown when no backend is configured for this deployment. */
export const OFFLINE_MESSAGE =
  'The AI assistant is offline right now. Please try again later.';
