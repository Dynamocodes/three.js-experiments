import type { Landscape } from '../landscape';
import { createDevTools } from './devTools';
import { mountHeroPickers, type HeroPickersHandle } from './heroPickers';

type DevVisibility = {
  fontPicker: boolean;
  widgetPicker: boolean;
  levelEditor: boolean;
};

const STORAGE_KEY = 'revontulet.devSettings';
const DEFAULTS: DevVisibility = {
  fontPicker: false,
  widgetPicker: false,
  levelEditor: false,
};

function readVisibility(): DevVisibility {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULTS };
    const parsed = JSON.parse(raw) as Partial<DevVisibility>;
    return {
      fontPicker: !!parsed.fontPicker,
      widgetPicker: !!parsed.widgetPicker,
      levelEditor: !!parsed.levelEditor,
    };
  } catch {
    return { ...DEFAULTS };
  }
}

export type DevSettingsHandle = { dispose(): void };

/**
 * Top-right DEV menu: show/hide font picker, widget picker, and level editors.
 */
export function createDevSettings(opts: {
  landscape: Landscape;
  root: HTMLElement;
  hero: HTMLElement;
  widgets: HTMLElement;
}): DevSettingsHandle {
  const visibility = readVisibility();
  const pickers: HeroPickersHandle = mountHeroPickers(opts.root, opts.hero, opts.widgets);
  const tools = createDevTools(opts.landscape);

  const wrap = document.createElement('div');
  wrap.className = 'dev-settings';
  wrap.innerHTML = `
    <button type="button" class="dev-settings__toggle" aria-expanded="false" aria-controls="dev-settings-panel" aria-label="Dev settings">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
        <path d="M10 2h4l.6 2.6 2.1 1.2 2.5-.8 2 3.5-1.9 1.8v3.4l1.9 1.8-2 3.5-2.5-.8-2.1 1.2L14 22h-4l-.6-2.6-2.1-1.2-2.5.8-2-3.5 1.9-1.8v-3.4L2.8 8.5l2-3.5 2.5.8 2.1-1.2Z"/>
        <circle cx="12" cy="12" r="3.5"/>
      </svg>
      Dev
    </button>
    <div class="dev-settings__panel" id="dev-settings-panel" hidden>
      <p class="dev-settings__title">Dev settings</p>
    </div>
  `;

  const toggle = wrap.querySelector<HTMLButtonElement>('.dev-settings__toggle')!;
  const panel = wrap.querySelector<HTMLElement>('.dev-settings__panel')!;

  function addSwitch(flag: keyof DevVisibility, label: string, setVisible: (visible: boolean) => void) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'dev-settings__row';
    button.dataset.devFlag = flag;
    button.setAttribute('role', 'switch');
    button.innerHTML = `<span>${label}</span><span class="dev-settings__track" aria-hidden="true"></span>`;
    const apply = () => {
      setVisible(visibility[flag]);
      button.setAttribute('aria-checked', String(visibility[flag]));
    };
    button.addEventListener('click', () => {
      visibility[flag] = !visibility[flag];
      apply();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(visibility));
      } catch {
        // Keep the switches usable even when storage is unavailable.
      }
    });
    apply();
    panel.append(button);
  }

  addSwitch('fontPicker', 'Font selector', pickers.setFontVisible);
  addSwitch('widgetPicker', 'Widget selector', pickers.setWidgetVisible);
  addSwitch('levelEditor', 'Level editor <small>Camera &amp; props</small>', tools.setLauncherVisible);

  const setOpen = (open: boolean) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  };

  const onDocPointer = (event: PointerEvent) => {
    if (panel.hidden) return;
    if (event.target instanceof Node && wrap.contains(event.target)) return;
    setOpen(false);
  };

  toggle.addEventListener('click', () => setOpen(panel.hidden));
  wrap.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || panel.hidden) return;
    event.stopPropagation();
    setOpen(false);
    toggle.focus();
  });
  document.addEventListener('pointerdown', onDocPointer);
  document.body.append(wrap);

  return {
    dispose() {
      document.removeEventListener('pointerdown', onDocPointer);
      wrap.remove();
      pickers.dispose();
      tools.dispose();
    },
  };
}
