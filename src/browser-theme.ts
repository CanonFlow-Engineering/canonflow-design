import { decodeTheme, systemTheme, type Theme } from './theme.js';

const settingKey = 'canonflow-design.theme';

function loadTheme(): Theme {
  try {
    return decodeTheme(localStorage.getItem(settingKey)) ?? systemTheme;
  } catch {
    return systemTheme;
  }
}

const control = document.getElementById('theme');
const setting = document.getElementById('theme-setting');
if (control instanceof HTMLSelectElement && setting instanceof HTMLElement) {
  const initial = loadTheme();
  document.documentElement.dataset.theme = initial.kind;
  control.value = initial.kind;
  control.disabled = false;
  setting.hidden = false;

  control.addEventListener('change', () => {
    const theme = decodeTheme(control.value);
    if (theme === undefined) return;

    document.documentElement.dataset.theme = theme.kind;
    try {
      localStorage.setItem(settingKey, theme.kind);
    } catch {
      // The selection still applies to the current page.
    }
  });
}
