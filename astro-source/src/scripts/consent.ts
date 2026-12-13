import { onPage } from './page-lifecycle';

const CONSENT_KEY = 'ysv-consent:v1';
const CONSENT_VERSION = 1;
const LIFETIME_MS = 180 * 24 * 60 * 60 * 1000;

interface ConsentPreferences {
  version: 1;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
  expiresAt: string;
}

declare global {
  interface Window {
    ysvConsent?: {
      getPreferences: () => Readonly<ConsentPreferences> | null;
      isAllowed: (category: 'analytics' | 'marketing') => boolean;
      openSettings: () => void;
    };
  }
}

function parsePreferences(raw: string | null): ConsentPreferences | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (value.version !== CONSENT_VERSION || value.necessary !== true || typeof value.analytics !== 'boolean' || typeof value.marketing !== 'boolean' || typeof value.updatedAt !== 'string' || typeof value.expiresAt !== 'string') return null;
    const updated = Date.parse(value.updatedAt);
    const expires = Date.parse(value.expiresAt);
    if (!Number.isFinite(updated) || !Number.isFinite(expires) || updated > Date.now() + 60_000 || expires <= Date.now() || expires - updated > LIFETIME_MS + 1000) return null;
    return value as ConsentPreferences;
  } catch { return null; }
}

onPage(signal => {
  const dialog = document.querySelector<HTMLDialogElement>('[data-consent-dialog]');
  if (!dialog) return;
  const form = dialog.querySelector<HTMLFormElement>('[data-consent-form]');
  const analytics = dialog.querySelector<HTMLInputElement>('[name="analytics"]');
  const marketing = dialog.querySelector<HTMLInputElement>('[name="marketing"]');
  const status = dialog.querySelector<HTMLElement>('[data-consent-status]');
  if (!form || !analytics || !marketing || !status) return;
  let preferences: ConsentPreferences | null = null;
  let trigger: HTMLElement | null = null;
  try { preferences = parsePreferences(localStorage.getItem(CONSENT_KEY)); } catch { /* Defaults remain off when storage is unavailable. */ }

  function paint() {
    analytics!.checked = preferences?.analytics ?? false;
    marketing!.checked = preferences?.marketing ?? false;
  }
  function openSettings() {
    if (dialog!.open) return;
    trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    paint();
    dialog!.showModal();
    dialog!.querySelector<HTMLElement>('#cookie-dialog-title')?.focus();
  }
  function save(allowAnalytics: boolean, allowMarketing: boolean) {
    const now = Date.now();
    preferences = { version: CONSENT_VERSION, necessary: true, analytics: allowAnalytics, marketing: allowMarketing, updatedAt: new Date(now).toISOString(), expiresAt: new Date(now + LIFETIME_MS).toISOString() };
    let persisted = true;
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(preferences)); }
    catch { persisted = false; }
    paint();
    // A preference event contains no form data. There are deliberately no tracker loaders here.
    window.dispatchEvent(new CustomEvent('ysv:consent-change', { detail: { ...preferences } }));
    if (persisted) {
      status!.textContent = '';
      if (dialog!.open) dialog!.close();
    } else {
      status!.textContent = 'Your browser blocked storage. These settings apply to this page only.';
    }
  }

  window.ysvConsent = {
    getPreferences: () => preferences ? Object.freeze({ ...preferences }) : null,
    isAllowed: category => preferences?.[category] === true,
    openSettings,
  };
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest('[data-cookie-settings]')) { event.preventDefault(); openSettings(); }
    else if (event.target.closest('[data-consent-accept]')) save(true, true);
    else if (event.target.closest('[data-consent-reject]')) save(false, false);
    else if (event.target.closest('[data-consent-close]')) dialog.close();
  }, { signal });
  form.addEventListener('submit', event => { event.preventDefault(); save(analytics.checked, marketing.checked); }, { signal });
  dialog.addEventListener('close', () => {
    if (trigger?.isConnected && !trigger.closest('[hidden]')) trigger.focus();
    trigger = null;
  }, { signal });
  window.addEventListener('storage', event => {
    if (event.key !== CONSENT_KEY && event.key !== null) return;
    preferences = parsePreferences(event.newValue);
    paint();
    window.dispatchEvent(new CustomEvent('ysv:consent-change', { detail: preferences ? { ...preferences } : null }));
  }, { signal });
  paint();
});
