import {
  formatPeriod,
  hobbies,
  learning,
  profile,
  projects,
  skillGroups,
  work,
} from './data';

const NEOFETCH_ART = `
      .·:·.
   .·´  |  \`·.
  ·     |     ·
  │  ··:|:··  │
  │ ·´  |  \`· │
   ·.   |   .·
     \`·.|·´
`.trimEnd();

function windowChrome(title: string): string {
  return `
    <header class="win__bar">
      <span class="win__dots" aria-hidden="true">
        <i class="win__dot win__dot--close"></i>
        <i class="win__dot win__dot--min"></i>
        <i class="win__dot win__dot--max"></i>
      </span>
      <span class="win__title">${title}</span>
      <span class="win__spacer" aria-hidden="true"></span>
    </header>
  `.trim();
}

function buildDesktopMarkup(): string {
  const langLine = profile.languages.map(l => `${l.name} ${l.level}`).join(' · ');
  const skillLines = skillGroups
    .map(g => `  <span class="nf__key">${g.category}</span>  ${g.skills.join(', ')}`)
    .join('\n');

  const workRows = work
    .map(
      (job) => `
      <li class="timeline__item">
        <div class="timeline__meta">
          <span class="timeline__org">${job.organization}</span>
          <span class="timeline__when">${formatPeriod(job.period)}</span>
        </div>
        <h3 class="timeline__role">${job.title}</h3>
        ${job.category ? `<p class="timeline__tag">${job.category}</p>` : ''}
        <p class="timeline__desc">${job.description}</p>
      </li>`,
    )
    .join('');

  const projectCards = projects
    .slice(0, 8)
    .map(
      (p) => `
      <article class="proj">
        <div class="proj__top">
          <h3 class="proj__name">${p.title}</h3>
          <span class="proj__type">${p.project_type}</span>
        </div>
        <p class="proj__cat">${p.category ?? p.organization ?? ''}</p>
        <p class="proj__desc">${p.description}</p>
        <p class="proj__when">${formatPeriod(p.period)}</p>
      </article>`,
    )
    .join('');

  const skillChips = skillGroups
    .map(
      (g) => `
      <div class="skills__group">
        <h3 class="skills__label">${g.category}</h3>
        <div class="skills__chips">
          ${g.skills.map((s) => `<span class="chip">${s}</span>`).join('')}
        </div>
      </div>`,
    )
    .join('');

  const eduRows = learning
    .map(
      (e) => `
      <li class="edu__item">
        <div class="edu__meta">
          <span class="edu__school">${e.organization}</span>
          <span class="edu__when">${formatPeriod(e.period)}</span>
        </div>
        <h3 class="edu__title">${e.title}</h3>
        <p class="edu__desc">${e.description}</p>
      </li>`,
    )
    .join('');

  return `
    <div class="scene-scrim" aria-hidden="true"></div>
    <div class="scene-veil" aria-hidden="true"></div>

    <section class="hero" data-font="fira" aria-label="Introduction">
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
        <h1 class="hero__name">${profile.name}</h1>
        <p class="hero__role">${profile.role}</p>
      </div>
      <p class="hero__hint"><span>scroll to open desktop</span></p>
    </section>

    <section class="desktop-pin" id="desktop" aria-label="Profile desktop">
      <div class="desktop">
        <header class="waybar">
          <div class="waybar__left">
            <span class="waybar__logo" aria-hidden="true">◇</span>
            <nav class="waybar__workspaces" aria-label="Sections">
              <a href="#win-fetch" class="ws is-active">1 fetch</a>
              <a href="#win-work" class="ws">2 work</a>
              <a href="#win-projects" class="ws">3 projects</a>
              <a href="#win-stack" class="ws">4 stack</a>
            </nav>
          </div>
          <div class="waybar__center">${profile.host}</div>
          <div class="waybar__right">
            <a class="waybar__link" href="${profile.links.github}" target="_blank" rel="noreferrer">github</a>
            <a class="waybar__link" href="${profile.links.linkedin}" target="_blank" rel="noreferrer">linkedin</a>
            <a class="waybar__link" href="${profile.links.email}">mail</a>
            <time class="waybar__clock" datetime=""></time>
          </div>
        </header>

        <div class="desktop__stage">
          <article class="win win--fetch" id="win-fetch">
            ${windowChrome('~/.config/neofetch')}
            <div class="win__body nf">
              <pre class="nf__art" aria-hidden="true">${NEOFETCH_ART}</pre>
              <div class="nf__info">
                <p class="nf__host"><span class="nf__user">${profile.name.split(' ')[0].toLowerCase()}</span>@<span class="nf__machine">dynamo</span></p>
                <p class="nf__rule" aria-hidden="true">────────────────────</p>
                <p><span class="nf__key">Role</span>      ${profile.role}</p>
                <p><span class="nf__key">Based in</span>  ${profile.location}</p>
                <p><span class="nf__key">Company</span>   Dynamo Solutions</p>
                <p><span class="nf__key">Languages</span> ${langLine}</p>
                <p><span class="nf__key">Hobbies</span>   ${hobbies.join(', ')}</p>
                <p class="nf__rule" aria-hidden="true">────────────────────</p>
${skillLines}
                <p class="nf__prompt"><span class="nf__user">$</span> cat about.txt<span class="nf__cursor" aria-hidden="true"></span></p>
                <p class="nf__about">${profile.summary}</p>
              </div>
            </div>
          </article>

          <article class="win win--work" id="win-work">
            ${windowChrome('experience/ — journalctl')}
            <div class="win__body">
              <ul class="timeline">${workRows}</ul>
            </div>
          </article>

          <article class="win win--projects" id="win-projects">
            ${windowChrome('~/projects')}
            <div class="win__body proj-grid">${projectCards}</div>
          </article>

          <article class="win win--stack" id="win-stack">
            ${windowChrome('stack.json')}
            <div class="win__body">
              <div class="skills">${skillChips}</div>
              <div class="edu">
                <h3 class="edu__heading">education/</h3>
                <ul class="edu__list">${eduRows}</ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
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
    setAll('−18');
  }
}

function updateClock(el: HTMLTimeElement): void {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  el.textContent = `${hh}:${mm}`;
  el.dateTime = now.toISOString();
}

/**
 * Mounts the hero + riched Linux desktop overlay into `root`,
 * and drives blur / darken / reveal from scroll.
 */
export function mountProfileDesktop(root: HTMLElement): {
  dispose(): void;
  hero: HTMLElement;
  widgets: HTMLElement;
} {
  root.innerHTML = buildDesktopMarkup();

  const scrim = root.querySelector<HTMLElement>('.scene-scrim')!;
  const veil = root.querySelector<HTMLElement>('.scene-veil')!;
  const hero = root.querySelector<HTMLElement>('.hero')!;
  const widgets = root.querySelector<HTMLElement>('.hero__widgets')!;
  const desktop = root.querySelector<HTMLElement>('.desktop')!;
  const clock = root.querySelector<HTMLTimeElement>('.waybar__clock')!;
  const tempEls = root.querySelectorAll<HTMLElement>('[data-temp]');
  const workspaceLinks = [...root.querySelectorAll<HTMLAnchorElement>('.waybar__workspaces .ws')];

  // Production defaults: statusline widgets + Fira Code (favorited mono).
  // On :root so fixed chrome outside .hero (sound toggle) shares the face.
  document.documentElement.style.setProperty('--font-hero', '"Fira Code", ui-monospace, monospace');

  updateClock(clock);
  const clockTimer = window.setInterval(() => updateClock(clock), 30_000);
  void loadLaplandTemp(tempEls);

  let ticking = false;

  const syncScroll = () => {
    ticking = false;
    const vh = window.innerHeight || 1;
    const y = window.scrollY;

    // Hero holds briefly, then the soft scrim hands off to the desktop veil.
    const reveal = clamp01((y - vh * 0.08) / (vh * 0.55));
    const blurPx = reveal * 16;
    const dark = reveal * 0.78;

    // Crossfade: gradient wash out → full dark+blur in. No hard seam.
    scrim.style.opacity = String(1 - reveal);
    veil.style.opacity = String(reveal);
    veil.style.backdropFilter = `blur(${blurPx.toFixed(1)}px) saturate(${(1 + reveal * 0.4).toFixed(2)})`;
    veil.style.setProperty('-webkit-backdrop-filter', veil.style.backdropFilter);
    veil.style.background = `rgba(2, 6, 14, ${dark.toFixed(3)})`;

    const heroOut = clamp01(y / (vh * 0.45));
    hero.style.opacity = String(1 - heroOut);
    hero.style.transform = `translate3d(0, ${(-heroOut * 56).toFixed(1)}px, 0)`;
    hero.style.pointerEvents = heroOut > 0.85 ? 'none' : 'auto';

    desktop.style.opacity = String(reveal);
    desktop.style.transform = `translate3d(0, ${((1 - reveal) * 28).toFixed(1)}px, 0)`;
    desktop.classList.toggle('is-live', reveal > 0.35);
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(syncScroll);
  };

  const onWorkspaceClick = (event: Event) => {
    const link = event.currentTarget as HTMLAnchorElement;
    workspaceLinks.forEach((a) => a.classList.toggle('is-active', a === link));
  };

  workspaceLinks.forEach((a) => a.addEventListener('click', onWorkspaceClick));
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  syncScroll();

  return {
    hero,
    widgets,
    dispose() {
      window.clearInterval(clockTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      workspaceLinks.forEach((a) => a.removeEventListener('click', onWorkspaceClick));
      root.innerHTML = '';
    },
  };
}
