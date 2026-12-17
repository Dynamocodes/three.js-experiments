/**
 * Dev-only hero widget + font pickers, including a tiny font favorites list.
 * Mounted only when import.meta.env.DEV is true.
 */

const WIDGET_STYLES = ['statusline', 'modules', 'terminal', 'split'] as const;
type WidgetStyle = (typeof WIDGET_STYLES)[number];

type FontKind = 'mono' | 'sans';

type HeroFontOption = {
  id: string;
  label: string;
  kind: FontKind;
  family: string;
};

const HERO_FONTS: readonly HeroFontOption[] = [
  { id: 'fira', label: 'Fira Code', kind: 'mono', family: '"Fira Code", ui-monospace, monospace' },
  { id: 'plex-mono', label: 'Plex Mono', kind: 'mono', family: '"IBM Plex Mono", ui-monospace, monospace' },
  { id: 'jetbrains', label: 'JetBrains', kind: 'mono', family: '"JetBrains Mono", ui-monospace, monospace' },
  { id: 'space-mono', label: 'Space Mono', kind: 'mono', family: '"Space Mono", ui-monospace, monospace' },
  { id: 'source-code', label: 'Source Code', kind: 'mono', family: '"Source Code Pro", ui-monospace, monospace' },
  { id: 'fragment', label: 'Fragment', kind: 'mono', family: '"Fragment Mono", ui-monospace, monospace' },
  { id: 'inconsolata', label: 'Inconsolata', kind: 'mono', family: '"Inconsolata", ui-monospace, monospace' },
  { id: 'redhat-mono', label: 'Red Hat Mono', kind: 'mono', family: '"Red Hat Mono", ui-monospace, monospace' },
  { id: 'outfit', label: 'Outfit', kind: 'sans', family: '"Outfit", sans-serif' },
  { id: 'familjen', label: 'Familjen', kind: 'sans', family: '"Familjen Grotesk", sans-serif' },
  { id: 'space-grotesk', label: 'Space Grotesk', kind: 'sans', family: '"Space Grotesk", sans-serif' },
  { id: 'manrope', label: 'Manrope', kind: 'sans', family: '"Manrope", sans-serif' },
  { id: 'sora', label: 'Sora', kind: 'sans', family: '"Sora", sans-serif' },
  { id: 'dm-sans', label: 'DM Sans', kind: 'sans', family: '"DM Sans", sans-serif' },
  { id: 'figtree', label: 'Figtree', kind: 'sans', family: '"Figtree", sans-serif' },
  { id: 'jakarta', label: 'Jakarta', kind: 'sans', family: '"Plus Jakarta Sans", sans-serif' },
];

const FAV_KEY = 'revontulet.heroFontFavorites';
const DEFAULT_FAVORITES = ['fira', 'outfit'] as const;
const DEFAULT_FONT = 'fira';
const DEFAULT_WIDGET: WidgetStyle = 'statusline';

function isWidgetStyle(value: string): value is WidgetStyle {
  return (WIDGET_STYLES as readonly string[]).includes(value);
}

function fontById(id: string): HeroFontOption | undefined {
  return HERO_FONTS.find((f) => f.id === id);
}

function readFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    if (!raw) return [...DEFAULT_FAVORITES];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [...DEFAULT_FAVORITES];
    const ids = parsed.filter((id): id is string => typeof id === 'string' && !!fontById(id));
    return ids.length ? [...new Set(ids)] : [...DEFAULT_FAVORITES];
  } catch {
    return [...DEFAULT_FAVORITES];
  }
}

function writeFavorites(ids: string[]): void {
  localStorage.setItem(FAV_KEY, JSON.stringify(ids));
}

function fontsInKind(kind: FontKind, favorites: string[]): HeroFontOption[] {
  const favSet = new Set(favorites);
  return HERO_FONTS
    .filter((f) => f.kind === kind)
    .sort((a, b) => {
      const af = favSet.has(a.id) ? 0 : 1;
      const bf = favSet.has(b.id) ? 0 : 1;
      if (af !== bf) return af - bf;
      return a.label.localeCompare(b.label);
    });
}

function fontChip(font: HeroFontOption, favorites: string[], active: string): string {
  const isFav = favorites.includes(font.id);
  return `
    <span class="hero-font-chip${isFav ? ' is-favorite' : ''}">
      <button type="button" data-hero-font="${font.id}" aria-pressed="${font.id === active}">${font.label}</button>
      <button
        type="button"
        class="hero-font-chip__star"
        data-fav-font="${font.id}"
        aria-pressed="${isFav}"
        aria-label="${isFav ? `Unfavorite ${font.label}` : `Favorite ${font.label}`}"
        title="${isFav ? 'Unfavorite' : 'Favorite'}"
      >★</button>
    </span>
  `;
}

function buildPickerMarkup(): string {
  return `
    <div class="hero-pickers" data-dev-pickers>
      <div class="widget-style-picker" role="group" aria-label="Dev widget style picker">
        <span class="hero-pickers__label">widget</span>
        <button type="button" data-widget-style="statusline">statusline</button>
        <button type="button" data-widget-style="modules">modules</button>
        <button type="button" data-widget-style="terminal">terminal</button>
        <button type="button" data-widget-style="split">split</button>
      </div>
      <div class="hero-font-picker" role="group" aria-label="Dev hero font picker">
        <span class="hero-pickers__label">font</span>
        <div class="hero-font-picker__list" data-font-list></div>
      </div>
    </div>
  `.trim();
}

function renderFontList(list: HTMLElement, favorites: string[], active: string): void {
  const mono = fontsInKind('mono', favorites);
  const sans = fontsInKind('sans', favorites);
  const favFonts = favorites
    .map((id) => fontById(id))
    .filter((f): f is HeroFontOption => !!f);

  list.innerHTML = `
    ${favFonts.length ? `
      <div class="hero-font-picker__row">
        <span class="hero-pickers__group">favorites</span>
        <div class="hero-font-picker__chips">
          ${favFonts.map((f) => fontChip(f, favorites, active)).join('')}
        </div>
      </div>
    ` : ''}
    <div class="hero-font-picker__row">
      <span class="hero-pickers__group">mono</span>
      <div class="hero-font-picker__chips">
        ${mono.map((f) => fontChip(f, favorites, active)).join('')}
      </div>
    </div>
    <div class="hero-font-picker__row">
      <span class="hero-pickers__group">sans</span>
      <div class="hero-font-picker__chips">
        ${sans.map((f) => fontChip(f, favorites, active)).join('')}
      </div>
    </div>
  `;
}

export type HeroPickersHandle = {
  setFontVisible(visible: boolean): void;
  setWidgetVisible(visible: boolean): void;
  dispose(): void;
};

/** Attach bottom pickers for widget style + hero fonts (dev only). */
export function mountHeroPickers(
  root: HTMLElement,
  hero: HTMLElement,
  widgets: HTMLElement,
): HeroPickersHandle {
  root.insertAdjacentHTML('beforeend', buildPickerMarkup());

  const pickers = root.querySelector<HTMLElement>('[data-dev-pickers]')!;
  const stylePicker = pickers.querySelector<HTMLElement>('.widget-style-picker')!;
  const fontPicker = pickers.querySelector<HTMLElement>('.hero-font-picker')!;
  const fontList = pickers.querySelector<HTMLElement>('[data-font-list]')!;
  const styleButtons = () => [...stylePicker.querySelectorAll<HTMLButtonElement>('[data-widget-style]')];

  let favorites = readFavorites();
  let activeFont = fontById(hero.dataset.font ?? '')?.id ?? DEFAULT_FONT;
  let fontVisible = false;
  let widgetVisible = false;

  const syncPickersShell = () => {
    const any = fontVisible || widgetVisible;
    pickers.hidden = !any;
    fontPicker.hidden = !fontVisible;
    stylePicker.hidden = !widgetVisible;
  };

  const applyFont = (id: string) => {
    const font = fontById(id);
    if (!font) return;
    activeFont = font.id;
    hero.dataset.font = font.id;
    // Set on :root so fixed chrome outside .hero (e.g. sound toggle) inherits too.
    document.documentElement.style.setProperty('--font-hero', font.family);
    renderFontList(fontList, favorites, activeFont);
  };

  const setWidgetStyle = (style: WidgetStyle) => {
    widgets.dataset.style = style;
    styleButtons().forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.widgetStyle === style));
    });
  };

  const onClick = (event: Event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const styleBtn = target.closest<HTMLButtonElement>('[data-widget-style]');
    if (styleBtn?.dataset.widgetStyle && isWidgetStyle(styleBtn.dataset.widgetStyle)) {
      setWidgetStyle(styleBtn.dataset.widgetStyle);
      return;
    }

    const favBtn = target.closest<HTMLButtonElement>('[data-fav-font]');
    if (favBtn?.dataset.favFont) {
      const id = favBtn.dataset.favFont;
      if (!fontById(id)) return;
      favorites = favorites.includes(id)
        ? favorites.filter((f) => f !== id)
        : [...favorites, id];
      writeFavorites(favorites);
      renderFontList(fontList, favorites, activeFont);
      return;
    }

    const fontBtn = target.closest<HTMLButtonElement>('[data-hero-font]');
    if (fontBtn?.dataset.heroFont) {
      applyFont(fontBtn.dataset.heroFont);
    }
  };

  pickers.addEventListener('click', onClick);
  const initialStyle = widgets.dataset.style;
  setWidgetStyle(initialStyle && isWidgetStyle(initialStyle) ? initialStyle : DEFAULT_WIDGET);
  applyFont(activeFont);
  syncPickersShell();

  return {
    setFontVisible(visible: boolean) {
      fontVisible = visible;
      syncPickersShell();
    },
    setWidgetVisible(visible: boolean) {
      widgetVisible = visible;
      syncPickersShell();
    },
    dispose() {
      pickers.removeEventListener('click', onClick);
      pickers.remove();
    },
  };
}

export { DEFAULT_FONT, DEFAULT_WIDGET, fontById };
