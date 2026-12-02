// Import this module once from the browser entry point after installing SDK >=0.16.39.
import { startPwa } from '@freeappstore/sdk/pwa';
// The production worker is absent during Vite development. Use build + preview for PWA QA.
// Update/registration failures are otherwise silent: App shows them (#42).
export const PWA_ERROR = 'chordbook:pwa-error';
export const pwa = startPwa({
  enabled: import.meta.env.PROD,
  onError: (error) => {
    console.error('PWA update failed', error);
    window.dispatchEvent(new CustomEvent(PWA_ERROR, { detail: error }));
  },
});
// pwa.addBusyGuard(() => dirtyForm || recorder.state === 'recording');
