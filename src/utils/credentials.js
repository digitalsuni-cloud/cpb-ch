/**
 * credentials.js — Unified Secure Credential Access
 *
 * Tauri desktop:    stored via @tauri-apps/plugin-store (credentials.json, app data dir)
 * Web browser:      falls back to localStorage (no secure storage available)
 *
 * Usage:
 *   import { hydrateCredentials, getCredential, setCredential } from '../utils/credentials';
 *
 *   // In App.jsx on mount — loads credentials into memory once:
 *   await hydrateCredentials();
 *
 *   // Anywhere in the app (synchronous after hydration):
 *   const apiKey = getCredential('ch_api_key');
 *   await setCredential('ch_api_key', 'new-value');
 */

import { isTauriApp } from './env';
import { tauriGetCredential, tauriSetCredential, tauriDeleteCredential } from './desktopAPI';

// In-memory cache — populated by hydrateCredentials() on startup.
const _cache = {};

const CREDENTIAL_KEYS = ['ch_api_key', 'ch_proxy_url'];

/**
 * Call ONCE at app startup (before any user interaction).
 * Loads credentials into the in-memory cache.
 */
export const hydrateCredentials = async () => {
    if (isTauriApp()) {
        for (const key of CREDENTIAL_KEYS) {
            _cache[key] = await tauriGetCredential(key) || '';
        }
        return;
    }
    // Web: reads directly from localStorage on each getCredential() call — no hydration needed
};

/**
 * Synchronous read — works immediately after hydrateCredentials() has run.
 * In web browser mode: reads directly from localStorage.
 */
export const getCredential = (key) => {
    if (isTauriApp()) return _cache[key] ?? '';
    return localStorage.getItem(key) || '';
};

/**
 * Async write — persists to the appropriate secure store and updates the cache.
 */
export const setCredential = async (key, value) => {
    const val = (value || '').trim();
    _cache[key] = val;

    if (isTauriApp()) {
        await tauriSetCredential(key, val);
    } else {
        localStorage.setItem(key, val);
    }
};

/**
 * Delete a credential from the store / localStorage.
 */
export const deleteCredential = async (key) => {
    delete _cache[key];

    if (isTauriApp()) {
        await tauriDeleteCredential(key);
    } else {
        localStorage.removeItem(key);
    }
};
