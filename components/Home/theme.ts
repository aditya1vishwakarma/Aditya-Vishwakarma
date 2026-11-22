import { useLayoutEffect, useSyncExternalStore } from 'react';

/**
 * The site's look, light or dark: the visitor's device's, and it turns when
 * theirs does. The controls can turn it against the device; that's kept in this
 * browser until the device itself turns over, or they turn it back to match.
 * The choice is made on the page's root (data-theme), where index.css turns the
 * colours over; and dark is evening in the maple scene (HomeHero passes it
 * on). The museum keeps its own.
 */
export type SiteTheme = 'light' | 'dark';

/** Only ever holds a look that goes against the device. index.html reads it too, for the first paint. */
const KEY = 'site-theme-override';

const device = window.matchMedia('(prefers-color-scheme: dark)');
const deviceTheme = (): SiteTheme => (device.matches ? 'dark' : 'light');

const readChosen = (): SiteTheme | null => {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
};

const keepChosen = (value: SiteTheme | null) => {
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage turned off, or full: it's turned for this visit only.
  }
};

try {
  // The old key, kept on every turn of the toggle: let go, so every visitor starts with their device.
  localStorage.removeItem('site-theme');
} catch {
  // Storage turned off: nothing was kept.
}

let chosen = readChosen();
// Chosen against the device, and the device has since come round to it: the device leads again.
if (chosen === deviceTheme()) {
  chosen = null;
  keepChosen(null);
}

let theme: SiteTheme = chosen ?? deviceTheme();
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listen) => listen());

// The device turned over (by hand, or its own sunset): it leads again, whatever was chosen against it.
device.addEventListener('change', () => {
  keepChosen(null);
  theme = deviceTheme();
  notify();
});

export const toggleTheme = () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  // Kept only while it goes against the device; turned back to match, the device leads again.
  keepChosen(theme === deviceTheme() ? null : theme);
  notify();
};

const subscribe = (listen: () => void) => {
  listeners.add(listen);
  return () => listeners.delete(listen);
};

export const useTheme = () => useSyncExternalStore(subscribe, () => theme);

/**
 * Puts the look on the page's root while the home page is up, before its
 * first frame, and takes it off on leaving: the museum is a room of its own,
 * with its own light and dark.
 */
export const usePaintTheme = () => {
  const current = useTheme();
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = current;
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [current]);
};
