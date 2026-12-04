/** True when running inside a Tauri native window */
export const isTauriApp = () =>
    typeof window !== 'undefined' && (!!window.__TAURI_INTERNALS__ || !!window.__TAURI__ || !!window.__TAURI_METADATA__);

/** True when running as a Tauri desktop app or local dev server */
export const isDesktopApp = () => {
    if (isTauriApp()) return true;
    const host = typeof window !== 'undefined' ? window.location.hostname : '';
    return host === 'localhost' || host === '127.0.0.1';
};

