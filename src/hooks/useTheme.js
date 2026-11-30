import { useEffect, useState } from 'react';

// Key and "true"/"false" values are unchanged, so saved preferences still apply.
const STORAGE_KEY = 'dm';

function readStoredDark() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function storeDark(isDark) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(isDark));
  } catch {
    // Storage blocked: the chosen theme lasts for this visit only.
  }
}

export default function useTheme() {
  const [isDark, setIsDark] = useState(readStoredDark);

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  }, [isDark]);

  const toggleTheme = () => {
    storeDark(!isDark);
    setIsDark(!isDark);
  };

  return [isDark, toggleTheme];
}
