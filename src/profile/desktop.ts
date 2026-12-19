import {
  formatMonth,
  formatPeriod,
  hobbies,
  learning,
  profile,
  projects,
  skillGroups,
  work,
} from './data';

import { icon, techMarks, type Icon } from './icons';
import { thumbnail } from './artwork';
import { toulouseClock } from './toulouse';
import { fileLink, isEditor, mountEditor } from './editor';
import { resumeTemplate } from './resume';

const sections = {
  desktop: 'Desktop',
  projects: 'Projects',
  work: 'Experience',
  education: 'Education',
  stack: 'Tech stack',
  contact: 'About & contact',
};
type Section = keyof typeof sections;
const pages = Object.keys(sections) as Section[];
const accents = { Mint: '#80f1c1', Sky: '#88ccff', Lilac: '#c4adff', Rose: '#ffaac4', Amber: '#ffcb82' };
const widgetNames = {
  clock: 'Local time',
  links: 'Contact links',
  resume: 'Print my resume',
  languages: 'Spoken languages',
  interests: 'Interests',
  projects: 'Featured projects',
  stack: 'Tech stack',
  work: 'Experience',
  education: 'Education',
};
const defaults = { accent: 'Mint', flipped: false, reduced: false, hidden: [] as string[] };
const key = 'revontulet.desktop';
function preferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '{}');
    // Earlier versions saved these defaults even when only the accent changed.
    const oldDefaults = !saved.widgetVersion && Array.isArray(saved.hidden)
      && saved.hidden.join(',') === 'languages,interests,links';
    return {
      accent: Object.hasOwn(accents, saved.accent) ? saved.accent : defaults.accent,
      flipped: saved.flipped === true,
      reduced: saved.reduced === true,
      hidden: !oldDefaults && Array.isArray(saved.hidden)
        ? Object.keys(widgetNames).filter(id => saved.hidden.includes(id)) : defaults.hidden,
    };
  } catch {
    return { ...defaults };
  }
}

function button(name: Icon, label: string, action: string) {
  return `<button type="button" class="icon-btn" ${action} aria-label="${label}" title="${label}">${icon(name, 18)}</button>`;
}

function heading(name: Icon, title: string, href?: Section) {
  const count = name === 'projects' ? projects.length : name === 'work' ? work.length : name === 'education' ? learning.length : null;
  const details = href === 'education';
  return `<header class="widget-title"><h2>${icon(name)}${title}</h2>
    ${href ? `<a href="#${href}" aria-label="${details ? 'Education details' : 'View all ' + sections[href].toLowerCase()}">${details ? 'Details' : 'View all' + (count ? ' ' + count : '')} ${icon('right', 15)}</a>`
      : count ? `<span class="entry-count">${count}</span>` : ''}</header>`;
}

const peaks = String.raw`
     +                    .    ✦
               .      ▄██▄
        .            ▐██▀     .
   ✧         ▄        ▀▀
            ███       ▄
           █▀░██     ███
      ▄   ██░▒███   █▀░██
     ███ █▀  ░▒███ ██░▒███
    █▀░██ ▄█▄ ░▒████ ░ ▒███
   █▀░▒█ █████ ░▒██ ▄██▄ ▀██
  █▀ ▄█ █▓▓████ ▒▒ ██████▄ ██
 ▄█▄██ █▓▓▓▓████ ▄█▓▓██████ ██▄
▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀`.trimEnd().slice(1);

function terminal() {
  const fields = { Name: profile.name, Role: profile.role, Company: work[0].organization, Location: profile.location };
  return `<article class="widget terminal" aria-label="Profile terminal">
    <header class="titlebar">
      <span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>
      <span>${icon('terminal', 15)} ~/.config/neofetch</span>
      ${button('expand', 'Expand terminal', 'data-expand')}
    </header>
    <div class="fetch">
      <pre aria-hidden="true">${peaks}</pre>
      <div>
        <strong>${profile.host.replace('@', '<span>@</span>')}</strong>
        <dl>${Object.entries(fields).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
        <div class="palette" aria-hidden="true">${['#f88b98','#ffb47c','#ffda86','#91e9aa','#77dfd7','#81bbff','#ad99f8','#f4acdf'].map(c => `<i style="background:${c}"></i>`).join('')}</div>
      </div>
    </div>
    <div class="terminal-extra">
      <b>$ cat about.txt</b>
      <p>${profile.summary}</p>
      <b>$ cat stack.json</b>
      <dl>${skillGroups.map(group => `<dt>${group.category}</dt><dd>${group.skills.join(', ')}</dd>`).join('')}</dl>
    </div>
    <form class="prompt">
      <output aria-live="polite"></output>
      <label><b>➜</b> <span>~</span>
        <input aria-label="Terminal command" placeholder="Type help for commands" autocomplete="off" spellcheck="false" autocapitalize="off"/>
      </label>
    </form>
  </article>`;
}

function gallery(featured = false) {
  return `<div class="gallery">${projects.slice(0, featured ? 3 : projects.length).map(p =>
    `<button class="project" data-project="${p.id}">
      ${thumbnail(p)}<strong>${p.title}${icon('open', 16)}</strong></button>`).join('')}</div>`;
}

function jobs(compact = false) {
  return work.slice(0, compact ? 3 : work.length).map((w, index) => {
    const year = (s?: string | null) => s?.slice(0, 4) ?? 'Now';
    const date = compact ? `${year(w.period.start)} – ${year(w.period.end)}` : formatPeriod(w.period);
    return `<div class="job">
      <span class="org org-${index}" aria-hidden="true">${w.organization.charAt(0)}</span>
      <div><h3><a href="${fileLink(w.id)}" title="Open experience in editor">${w.organization}${icon('open', 13)}</a></h3>
        <span>${compact && !index ? 'Founder & engineer' : w.title}</span></div>
      <time>${date}</time>
      ${compact ? '' : `<p>${w.description}</p>`}
    </div>`;
  }).join('');
}

const contactLinks = ([
  ['contact', profile.links.email, 'Mail'],
  ['github', profile.links.github, 'GitHub'],
  ['linkedin', profile.links.linkedin, 'LinkedIn'],
] as const).map(([symbol, url, title]) =>
  `<a href="${url}" ${symbol === 'contact' ? 'title="Copy email address and open mail app"' : 'target="_blank" rel="noreferrer"'}>
    ${icon(symbol)}${symbol === 'contact' ? `<span aria-live="polite">${title}</span>` : title}${icon('open', 16)}
  </a>`).join('');

function overview() {
  return `<div class="overview-top">
    ${terminal()}
    <div class="quick-tiles">
      <section class="widget local-time" data-widget="clock" aria-label="Local time">
        ${toulouseClock}
        <div><span>${icon('pin', 15)}${profile.location}</span><time></time><span class="date"></span></div>
      </section>
      <div class="contact-tiles">
        <section class="widget shortcuts" data-widget="links">
          ${heading('contact', 'Contact')}
          <div>${contactLinks}</div>
        </section>
        <button type="button" class="widget resume-tile" data-widget="resume" aria-haspopup="dialog">
          ${icon('print')}${widgetNames.resume}${icon('right', 17)}
        </button>
      </div>
      <section class="widget spoken" data-widget="languages">
        ${heading('terminal', 'Spoken languages')}
        ${profile.languages.map(l => `<span>${l.name}<b>${l.level}</b></span>`).join('')}
      </section>
      <section class="widget interests" data-widget="interests">
        ${heading('mountain', 'Interests')}${chips(hobbies)}
      </section>
    </div>
  </div>
  <div class="overview-bottom">
    <div class="career-tiles">
      <section class="widget recent" data-widget="work">
        ${heading('work', 'Experience', 'work')}${jobs(true)}
      </section>
      <section class="widget education" data-widget="education">
        ${heading('education', 'Education', 'education')}
        <div class="schools">${learning.map(item =>
          `<div><h3>${item.organization}</h3>
            <span>${item.category}</span><time>${item.period.start.slice(0, 4)} – ${item.period.end?.slice(0, 4) ?? 'Now'}</time>
          </div>`).join('')}</div>
      </section>
    </div>
    <div class="project-tiles">
      <section class="widget featured" data-widget="projects">
        ${heading('projects', 'Featured projects', 'projects')}${gallery(true)}
      </section>
      <section class="widget tools" data-widget="stack">
        ${heading('stack', 'Tech stack', 'stack')}<div class="marks">${techMarks}</div>
      </section>
    </div>
  </div>`;
}

const chips = (items: string[]) => `<div class="chips">${items.map(item => `<span>${item}</span>`).join('')}</div>`;
function content(section: Section) {
  switch (section) {
    case 'desktop': return overview();
    case 'projects': return `<section class="widget library">${heading('projects', 'Projects')}${gallery()}</section>`;
    case 'work': return `<section class="widget">${heading('work', 'Experience')}${jobs()}</section>`;
    case 'education': return `<section class="widget education-history">${heading('education', 'Education')}${learning.map(item =>
        `<div class="entry"><time>${formatPeriod(item.period)}</time><h3>${item.organization}</h3>
        <p>${item.title}</p><p>${item.description}</p></div>`).join('')}</section>`;
    case 'stack': return `<section class="widget">${heading('stack', 'Tech stack')}
      ${skillGroups.map(group => `<div class="entry"><h3>${group.category}</h3>${chips(group.skills)}</div>`).join('')}</section>
      <section class="widget">${heading('terminal', 'Languages')}
        ${profile.languages.map(l => `<div class="language">${l.name}<b>${l.level}</b></div>`).join('')}
      </section>`;
    case 'contact': return `<section class="widget bio">${heading('mountain', profile.name)}
      <p>${profile.summary}</p><p>${profile.location}</p>
      <div class="entry"><h3>Interests</h3>${chips(hobbies)}</div></section>
      <section class="widget links">${heading('contact', 'Contact')}
      ${contactLinks}</section>`;
  }
}

function settings() {
  return `<dialog class="widget preferences" aria-label="Customize desktop">
    <header><h2>${icon('settings')}Customize desktop</h2>${button('close','Close settings','data-close')}</header>
    <h3>Accent color</h3>
    <div class="colors">${Object.entries(accents).map(([name, value]) =>
      `<button data-accent="${name}" style="background:${value}" aria-label="${name}" title="${name}">${icon('check')}</button>`).join('')}</div>
    <h3>Desktop widgets</h3>
    ${Object.entries({...widgetNames, flipped: 'Reverse column order', reduced: 'Reduce desktop motion'}).map(([id,title]) =>
      `${id === 'flipped' ? '<h3>Layout and motion</h3>' : ''}<label>${title}<input type="checkbox" role="switch" name="${id}"></label>`).join('')}
    <button class="reset" data-reset>Restore defaults</button>
  </dialog>`;
}

function buildDesktopMarkup() {
  return `
    <div class="scene-scrim" aria-hidden="true"></div>
    <div class="scene-veil" aria-hidden="true"></div>

    <section class="hero" id="top" data-font="fira" aria-label="Lock screen">
      <div class="hero__widgets" data-style="statusline">
        <p class="hero__geo">
          <span class="hero__geo-mark" aria-hidden="true">~</span>
          <span class="hero__geo-text">Somewhere in Lapland, Finland</span>
        </p>
        <p class="hero__temp" title="Live air temperature near Finnish Lapland">
          <span data-temp>—</span><span class="hero__temp-unit">°C</span>
        </p>
        <p class="hero__term" aria-hidden="true">
          <span class="hero__term-tag">[lapland]</span>
          somewhere · <span data-temp>—</span><span class="hero__temp-unit">°C</span>
        </p>
      </div>
      <div class="hero__copy">
        <span class="hero__avatar" aria-hidden="true"></span>
        <h1 class="hero__name">${profile.name}</h1>
        <p class="hero__role">${profile.role}</p>
      </div>
      <button type="button" class="unlock" aria-label="Unlock">
        ${icon('lock', 18)}
        <span class="unlock__label">Unlock</span>
        <span class="unlock__password" aria-hidden="true">••••••••</span>
      </button>
    </section>

    <section class="desktop" id="desktop" aria-label="Profile desktop" inert>
      <header class="waybar">
        <div>
          <a class="brand" href="#top" title="Back to Lapland" aria-label="Back to Lapland"></a>
          <div class="spaces">${pages.map(id => `<a href="#${id}" title="${sections[id]}" aria-label="${sections[id]}"></a>`).join('')}</div>
          <span class="space-name"></span>
        </div>
        <span class="host">${profile.host}</span>
        <div>
          <button data-audio aria-label="Toggle ambient sound">
            <span class="wave">${[6,11,16,10,7,13,9,5].map(h => `<i style="height:${h}px"></i>`).join('')}</span>
            <span class="speaker"></span>
          </button>
          ${button('lock','Lock desktop','data-lock')}
          ${button('settings','Customize desktop','data-settings')}
        </div>
      </header>
      <div class="workspaces">
        <div class="overview-space">
          <div class="viewport"><div class="stage" tabindex="-1"></div></div>
          <nav class="dock" aria-label="Portfolio sections">
            ${pages.map(id => `<a href="#${id}" aria-label="${sections[id]}" title="${sections[id]}">${icon(id,22)}<span>${sections[id]}</span></a>`).join('')}
            ${button('settings','Desktop settings','data-settings')}
          </nav>
        </div>
        <section class="editor-space" aria-label="Portfolio editor" inert></section>
      </div>
      <nav class="workspace-dock" aria-label="Desktops">
        <a href="#desktop" aria-label="Overview" title="Overview (Alt + ↑)" aria-keyshortcuts="Alt+ArrowUp">${icon('desktop')}<span>Overview</span></a>
        <a href="#editor" aria-label="Editor" title="Editor (Alt + ↓)" aria-keyshortcuts="Alt+ArrowDown">${icon('editor',22)}<span>Editor</span></a>
      </nav>
      ${settings()}
      <dialog class="widget detail" aria-label="Project details"></dialog>
      <dialog class="widget resume-preview" aria-label="Resume preview">
        <header>
          <h2>CV template</h2>
          <button type="button" data-print>${icon('print', 17)}Print / Save as PDF</button>
          ${button('close', 'Close resume preview', 'data-close')}
        </header>
        <iframe title="A4 resume"></iframe>
      </dialog>
    </section>
  `;
}

/** Live °C for a lake-ish spot in Finnish Lapland (Open-Meteo, no key). */
async function loadLaplandTemp(els: Iterable<HTMLElement>): Promise<void> {
  const targets = [...els];
  const setAll = (value: string) => {
    for (const el of targets) el.textContent = value;
  };
  try {
    const url =
      'https://api.open-meteo.com/v1/forecast' +
      '?latitude=68.91&longitude=27.03&current=temperature_2m';
    const res = await fetch(url);
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as { current?: { temperature_2m?: number } };
    const t = data.current?.temperature_2m;
    if (typeof t !== 'number') throw new Error('missing temp');
    setAll(String(Math.round(t)));
  } catch {
    setAll('—');
  }
}

const timeZone = 'Europe/Paris';
const timeFormat = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' });
const dateFormat = new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'long', month: 'long', day: 'numeric' });

function bindWorkspaceScroll(desktop: HTMLElement, signal: AbortSignal) {
  // Decide at the start of a gesture. A scroll that reaches an edge stays in that pane.
  function destination(target: EventTarget | null) {
    if (!(target instanceof Element) || desktop.inert || desktop.querySelector('dialog[open]')) return;
    const reading = desktop.classList.contains('in-editor');
    const pane = target.closest('.viewport, .tree-list, .note-preview, .note-source');
    if (pane && (reading ? pane.scrollTop > 1 : pane.scrollTop + pane.clientHeight < pane.scrollHeight - 1)) return;
    return reading ? 'desktop' : 'editor';
  }

  let lastWheel = -Infinity;
  let distance = 0;
  let switched = false;
  let route: ReturnType<typeof destination>;
  desktop.addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    const { deltaMode, deltaX, deltaY, timeStamp } = event;
    if (Math.abs(deltaY) <= Math.abs(deltaX)) return;

    if (timeStamp - lastWheel > 160 || distance * deltaY < 0) {
      distance = 0;
      switched = false;
      route = destination(event.target);
    }
    lastWheel = timeStamp;
    const unit = deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
      : deltaMode === WheelEvent.DOM_DELTA_PAGE ? desktop.clientHeight : 1;
    distance += deltaY * unit;
    if (!route || (route === 'editor') !== (deltaY > 0)) return;
    // Keep trailing trackpad events from scrolling the newly opened file.
    if (event.cancelable) event.preventDefault();
    if (!switched && Math.abs(distance) >= 36) {
      switched = true;
      location.hash = route;
    }
  }, { passive: false, signal });

  let swipe: { x: number; y: number; route: string } | undefined;
  desktop.addEventListener('touchstart', event => {
    const route = event.touches.length === 1 && destination(event.target);
    const finger = event.touches[0];
    swipe = route ? { x: finger.clientX, y: finger.clientY, route } : undefined;
  }, { passive: true, signal });
  desktop.addEventListener('touchend', event => {
    if (!swipe) return;
    const { x, y, route } = swipe;
    swipe = undefined;
    const finger = event.changedTouches[0];
    const dy = y - finger.clientY;
    if (Math.abs(dy) < 56 || Math.abs(dy) <= Math.abs(x - finger.clientX)) return;
    if ((route === 'editor') === (dy > 0)) location.hash = route;
  }, { passive: true, signal });
}

export function mountProfileDesktop(root: HTMLElement) {
  root.innerHTML = buildDesktopMarkup();
  const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const hero = find('.hero');
  const widgets = find('.hero__widgets');
  const desktop = find('.desktop');
  const unlock = find<HTMLButtonElement>('.unlock');
  const stage = find('.stage');
  const viewport = find('.viewport');
  const prefs = find<HTMLDialogElement>('.preferences');
  const detail = find<HTMLDialogElement>('.detail');
  const resume = find<HTMLDialogElement>('.resume-preview');
  const sheet = find<HTMLIFrameElement>('.resume-preview iframe');
  const audio = find('[data-audio]');
  const sound = document.querySelector<HTMLButtonElement>('#sound-toggle')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const { signal } = events;
  const overviewSpace = find('.overview-space');
  const editorSpace = find('.editor-space');
  const editor = mountEditor(editorSpace, signal);
  const switcher = find('.workspace-dock');
  bindWorkspaceScroll(desktop, signal);
  let config = preferences();
  let active: Section;
  let resumeHash = '#desktop';
  let unlockTimer: number | undefined;
  let mailTimer: number | undefined;
  let currentProject = 0;

  async function copyEmail(link: HTMLAnchorElement) {
    try {
      await navigator.clipboard.writeText(link.pathname);
    } catch {
      // The native mailto action still works when clipboard access is blocked.
      return;
    }
    if (!link.isConnected) return;
    const label = link.querySelector('span')!;
    label.textContent = 'Copied!';
    window.clearTimeout(mailTimer);
    mailTimer = window.setTimeout(() => { label.textContent = 'Mail'; }, 2000);
  }

  function updateClock() {
    const clock = find<HTMLTimeElement>('.local-time time');
    if (!clock) return;
    const now = new Date();
    clock.textContent = timeFormat.format(now);
    clock.dateTime = now.toISOString();
    find('.date').textContent = dateFormat.format(now);
  }

  function syncAudio() {
    const pressed = sound.getAttribute('aria-pressed')!;
    audio.setAttribute('aria-pressed', pressed);
    audio.title = sound.getAttribute('aria-label')!;
    find('.speaker').innerHTML = sound.querySelector('svg')!.outerHTML;
  }

  unlock.addEventListener('click', () => {
    if (unlockTimer !== undefined) return;
    if (desktop.classList.contains('reduced')) {
      location.hash = resumeHash;
      return;
    }
    unlock.setAttribute('aria-busy', 'true');
    unlock.setAttribute('aria-label', 'Unlocking');
    unlockTimer = window.setTimeout(() => {
      location.hash = resumeHash;
    }, 1200);
  }, { signal });

  function applyPreferences(save = false) {
    desktop.style.setProperty('--accent', accents[config.accent as keyof typeof accents]);
    desktop.classList.toggle('reduced', config.reduced || reduce.matches);
    stage.classList.toggle('flipped', config.flipped);
    for (const tile of stage.querySelectorAll<HTMLElement>('[data-widget]')) {
      tile.hidden = config.hidden.includes(tile.dataset.widget!);
    }
    for (const color of prefs.querySelectorAll<HTMLButtonElement>('[data-accent]')) {
      color.setAttribute('aria-pressed', String(config.accent === color.dataset.accent));
    }
    for (const input of prefs.querySelectorAll('input')) {
      input.checked = input.name === 'flipped' || input.name === 'reduced'
        ? config[input.name] : !config.hidden.includes(input.name);
    }
    if (save) {
      try { localStorage.setItem(key, JSON.stringify({ ...config, widgetVersion: 2 })); } catch { /* Session only. */ }
    }
  }

  function showPage(id: Section) {
    if (active !== id || stage.classList.contains('expanded')) {
      const backwards = pages.indexOf(id) < pages.indexOf(active);
      active = id;
      stage.classList.remove('expanded');
      stage.dataset.section = id;
      stage.setAttribute('aria-label', sections[id]);
      stage.style.setProperty('--shift', backwards ? '-25px' : '25px');
      stage.innerHTML = content(id);
      applyPreferences();
      updateClock();
    }
    viewport.scrollTop = 0;
  }

  function navigate(initial = false) {
    const hash = location.hash.slice(1);
    // Keep bookmarks from when education was part of the work page.
    const section = hash === 'work/education' ? 'education' : pages.find(id => id === hash);
    if (hash === 'work/education') history.replaceState(null, '', '#education');
    const reading = isEditor(hash);
    const live = !!section || reading;
    const wasLocked = desktop.inert;
    window.clearTimeout(unlockTimer);
    unlockTimer = undefined;
    if (detail.open) detail.close();
    if (resume.open) resume.close();
    if (prefs.open) prefs.close();
    desktop.inert = !live;
    hero.inert = live;
    desktop.classList.toggle('is-live', live);
    if (!live) {
      unlock.removeAttribute('aria-busy');
      unlock.setAttribute('aria-label', 'Unlock');
      if (initial) showPage('desktop');
      else unlock.focus({ preventScroll: true });
      return;
    }

    overviewSpace.inert = reading;
    editorSpace.inert = !reading;
    desktop.classList.toggle('in-editor', reading);
    const id = section ?? 'desktop';
    if (initial || (!reading && (!wasLocked || active !== id))) showPage(id);
    if (reading) {
      editor.open(hash);
      if (location.hash !== editor.href) history.replaceState(null, '', editor.href);
    }
    find('.space-name').textContent = reading ? 'Editor' : sections[id];
    for (const link of desktop.querySelectorAll<HTMLAnchorElement>('.spaces a, .dock a, .workspace-dock a')) {
      const current = switcher.contains(link)
        ? link.hash === (reading ? '#editor' : '#desktop')
        : !reading && link.hash === '#' + id;
      if (current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    resumeHash = location.hash;
    if (!reading && !initial) stage.focus({ preventScroll: true });
  }

  function showProject(index: number) {
    const focused = detail.querySelector<HTMLElement>(':focus')?.dataset.step;
    currentProject = (index + projects.length) % projects.length;
    const p = projects[currentProject];
    const dates = p.status === 'On hold'
      ? `Started ${formatMonth(p.period.start)}`
      : formatPeriod(p.period);
    detail.innerHTML = `<header><span>~/projects &nbsp; ${currentProject + 1} / ${projects.length}</span>
      ${button('close','Close project','data-close')}</header>
      ${thumbnail(p)}<h2>${p.title}</h2><p>${p.description}</p>
      <a class="read-file" href="${fileLink(p.id)}">${icon('editor', 17)} Open in editor ${icon('open', 14)}</a>
      <footer><span>${p.organization ?? 'Personal project'}${p.status ? ' · ' + p.status : ''}<br>${dates}</span>
        ${button('left','Previous project','data-step="-1"')}${button('right','Next project','data-step="1"')}</footer>`;
    if (!detail.open) detail.showModal();
    else find(focused ? `[data-step="${focused}"]` : '.detail [data-close]').focus({ preventScroll: true });
    detail.scrollTop = 0;
  }

  root.addEventListener('click', event => {
    const target = event.target as Element;
    if (target instanceof HTMLDialogElement) {
      const rect = target.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) target.close();
    }
    const link = target.closest('a');
    if (link?.protocol === 'mailto:') void copyEmail(link);
    if (link && link.hash && link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      event.preventDefault();
      navigate();
    }
    const btn = target.closest('button');
    if (!btn) return;
    const data = btn.dataset;
    if ('settings' in data) prefs.showModal();
    if (data.widget === 'resume') {
      // Isolate the printable document from the fixed desktop and WebGL canvas.
      sheet.srcdoc = resumeTemplate();
      resume.showModal();
    }
    if ('print' in data) sheet.contentWindow?.print();
    if ('close' in data) btn.closest('dialog')?.close();
    if ('audio' in data) sound.click();
    if ('lock' in data) location.hash = 'top';
    if ('expand' in data) {
      const expanded = stage.classList.toggle('expanded');
      btn.setAttribute('aria-label', btn.title = expanded ? 'Restore terminal' : 'Expand terminal');
      btn.setAttribute('aria-pressed', String(expanded));
      viewport.scrollTop = 0;
      if (!expanded) btn.focus({ preventScroll: true });
    }
    if (data.project) showProject(projects.findIndex(p => p.id === data.project));
    if (data.step) {
      showProject(currentProject + Number(data.step));
    }
    if (data.accent || 'reset' in data) {
      config = data.accent ? { ...config, accent: data.accent } : { ...defaults };
      applyPreferences(true);
    }
  }, { signal });

  prefs.addEventListener('change', event => {
    const { name, checked } = event.target as HTMLInputElement;
    if (name === 'flipped' || name === 'reduced') config[name] = checked;
    else config.hidden = checked ? config.hidden.filter(id => id !== name) : [...config.hidden, name];
    applyPreferences(true);
  });

  stage.addEventListener('submit', event => {
    event.preventDefault();
    const input = find<HTMLInputElement>('.prompt input');
    const output = find('output');
    const command = input.value.toLowerCase().trim();
    input.value = '';
    if (!command) return;
    const page = pages.find(id => id === command);
    if (page) location.hash = page;
    else if (command === 'eduction') location.hash = 'education';
    else if (command === 'details' || command === 'nvim' || command === 'zed') location.hash = 'editor';
    else if (command === 'settings') prefs.showModal();
    else if (command === 'clear' || command === 'neofetch') output.textContent = '';
    else if (command === 'whoami' || command === 'cat about.txt') output.textContent = profile.summary;
    else output.textContent = `${command === 'help' ? '' : 'Unknown command. Try '}whoami · details · ${pages.join(' · ')} · settings · clear`;
  });

  document.addEventListener('keydown', event => {
    if (resume.open) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'p') {
        event.preventDefault();
        sheet.contentWindow?.print();
      }
      return;
    }
    if (prefs.open) return;
    if (detail.open) {
      if (event.key === 'ArrowLeft') showProject(currentProject - 1);
      if (event.key === 'ArrowRight') showProject(currentProject + 1);
    } else if (!desktop.classList.contains('is-live')) return;
    else if (event.altKey && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
      event.preventDefault();
      location.hash = event.key === 'ArrowUp' ? 'desktop' : 'editor';
    } else if (overviewSpace.inert) editor.keydown(event);
    else if (event.key === 'Escape') {
      if (stage.classList.contains('expanded')) find('[data-expand]').click();
      else if (active !== 'desktop') location.hash = 'desktop';
    }
  }, { signal });
  window.addEventListener('hashchange', () => navigate(), { signal });
  reduce.addEventListener('change', () => applyPreferences(), { signal });
  sound.addEventListener('click', () => queueMicrotask(syncAudio), { signal });

  navigate(true);
  syncAudio();
  const clockTimer = window.setInterval(updateClock, 10_000);
  void loadLaplandTemp(root.querySelectorAll<HTMLElement>('[data-temp]'));

  return {
    hero,
    widgets,
    dispose() {
      events.abort();
      window.clearTimeout(unlockTimer);
      window.clearTimeout(mailTimer);
      window.clearInterval(clockTimer);
      root.innerHTML = '';
    },
  };
}
