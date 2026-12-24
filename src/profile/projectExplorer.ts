import { thumbnail } from './artwork';
import { formatMonth, formatPeriod, newestProjectFirst, projects, type ProjectItem } from './data';
import { fileLink } from './editor';
import { icon, type Icon } from './icons';
import '../styles/projectExplorer.css';

export const featuredProjects = projects.slice(0, 3);

const groups = [
  { title: 'All projects', symbol: 'projects', items: projects },
  { title: 'Featured', symbol: 'star', items: featuredProjects },
  { title: 'Professional', symbol: 'work', items: projects.filter(p => p.project_type === 'professional') },
  { title: 'Personal', symbol: 'person', items: projects.filter(p => p.project_type === 'personal') },
  { title: 'Academic', symbol: 'education', items: projects.filter(p => p.project_type === 'academic') },
] as const;

// Small monochrome emblems keep the folders distinguishable before previewing.
const emblems: Record<string, string> = {
  'project-cockpit': 'M3 17a9 9 0 1 1 18 0H3Zm9-3 5-6M6 12h1m5-6v1',
  'project-vito': 'M6 20h12M7 17l2-7-4-3 2-4h2v3h2V3h2v3h2V3h2l2 4-4 3 2 7ZM9 10h6',
  'project-zilu': 'M3 6h5l2-3h4l2 3h5v14H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  'project-beeven': 'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4ZM15 5v2m0 4v2m0 4v2',
  'project-mypsybot': 'M12 20 4 12C-2 5 7 0 12 7c5-7 14-2 8 5Z',
  'project-contour': 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
  'project-galileo': 'M7 10a7 7 0 0 0 7 7l-7-7Zm4 7-5 4h12M14 4q6 0 6 6m-6-2q2 0 2 2m-5 3 2-2',
  'project-careeroo': 'M5 2h10l4 4v16H5ZM9 9h3m-3 4h6m-6 4h4',
  'project-revontulet': 'M2 17c4-17 7 11 11-7s5 5 9-6M6 6h2M7 5v2m10 11h2m-1-1v2',
  'project-troubat': 'M1 20 9 6l3 5 4-8 7 17Zm11-9 3 5m-9-5 3 2 3-2',
  'project-portfolio': 'M3 4h18v16H3ZM3 9h18m-14-2.5h.2M8 9v11',
  'project-chartly': 'M4 3v17h17M9 15V9m5 6V4m5 11v-4',
  'project-rasputin-tribute': 'M3 4h18v16H3Zm7 4 6 4-6 4Z',
  'project-typ': 'M2 5h20v14H2Zm4 4h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8',
  'project-uhc': 'm3 7 9-5 9 5v10l-9 5-9-5Zm0 0 9 5 9-5m-9 5v10',
};

function folder(p: ProjectItem) {
  return `<svg class="project-folder" viewBox="0 0 80 68" aria-hidden="true">
    <path fill="#536fa8" d="M3 58V10q0-5 5-5h21q3 0 5 2l5 5h33q5 0 5 5v41Z"/>
    <rect x="7" y="16" width="66" height="32" rx="3" fill="#e1ecfd"/>
    <path fill="url(#folder-face)" d="M2 25q0-4 4-4h28q3 0 6-2l5-3q2-1 5-1h24q4 0 4 4l-1 39q0 5-5 5H8q-5 0-5-5Z"/>
    <path fill="none" stroke="#fff" opacity=".32" d="M3 25q0-3.5 3-3.5h28q3 0 6-2l5-3q2-1 5-1h24q3 0 3 3"/>
    <path d="${emblems[p.id] ?? ''}" transform="translate(28 30)" stroke="#304672"
      stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`;
}

function details(p: ProjectItem) {
  const held = p.status === 'On hold';
  return `${thumbnail(p)}
    <h2>${p.title}</h2><p>${p.description}</p>
    <dl>
      <dt>${held ? 'Started' : 'Period'}</dt><dd>${held ? formatMonth(p.period.start) : formatPeriod(p.period)}</dd>
      <dt>Type</dt><dd>${p.project_type}</dd>
      ${p.organization ? `<dt>Organization</dt><dd>${p.organization}</dd>` : ''}
      ${p.status ? `<dt>Status</dt><dd>${p.status}</dd>` : ''}
    </dl>
    <a class="read-file" href="${fileLink(p.id)}">${icon('editor', 17)}Open in editor${icon('open', 15)}</a>`;
}

function control(symbol: Icon, label: string, attrs: string) {
  return `<button type="button" aria-label="${label}" title="${label}" ${attrs}>${icon(symbol, 17)}</button>`;
}

export function mountProjectExplorer(root: HTMLElement, initial?: string) {
  root.innerHTML = `
    <svg width="0" height="0" aria-hidden="true" style="position:absolute">
      <linearGradient id="folder-face" x2="0" y2="100%">
        <stop stop-color="#acc8f6"/><stop offset="1" stop-color="#819fda"/>
      </linearGradient>
    </svg>
    <nav aria-label="Project collections">
      <strong>${icon('projects', 21)}Projects</strong>
      ${groups.map((g, i) => `${i === 2 ? '<h3>Project type</h3>' : ''}
        <button data-group="${i}">${icon(g.symbol, 17)}${g.title}<small>${g.items.length}</small></button>`).join('')}
    </nav>
    <header class="file-bar">
      <div class="file-path">
        <a href="#desktop" aria-label="Desktop">${icon('home', 17)}Desktop</a>${icon('right', 15)}
        <strong>Projects</strong>
      </div>
      <select aria-label="Project collection">
        ${groups.map(g => `<option>${g.title}</option>`).join('')}
      </select>
      <input type="search" aria-label="Search projects" placeholder="Search projects" hidden>
      ${control('search', 'Search projects', 'data-search aria-expanded="false"')}
      <div class="file-views">
        ${control('desktop', 'Grid view', 'data-view="grid" aria-pressed="true"')}
        ${control('list', 'List view', 'data-view="list" aria-pressed="false"')}
      </div>
      <a href="#desktop" aria-label="Close projects" title="Close projects">${icon('close', 14)}</a>
    </header>
    <div class="project-files" aria-label="Projects" role="group"></div>
    <aside aria-label="Project details" hidden>
      <header>Details${control('close', 'Close details', 'data-dismiss')}</header>
      <div class="file-preview" aria-live="polite" tabindex="0"></div>
    </aside>`;

  const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const files = find('.project-files');
  const pane = find('aside');
  const preview = find('.file-preview');
  const search = find<HTMLInputElement>('input');
  const collections = find<HTMLSelectElement>('select');
  const searchButton = find('[data-search]');
  let matches: ProjectItem[] = [];
  let selected: HTMLButtonElement | undefined;

  function select(file?: HTMLButtonElement) {
    selected?.setAttribute('aria-pressed', 'false');
    selected = file;
    pane.hidden = !file;
    preview.innerHTML = file ? details(matches[Number(file.dataset.file)]) : '';
    preview.scrollTop = 0;
    file?.setAttribute('aria-pressed', 'true');
    file?.scrollIntoView({ block: 'nearest' });
  }

  function renderFiles() {
    select();
    const group = collections.selectedIndex;
    for (const btn of root.querySelectorAll<HTMLButtonElement>('nav button')) {
      btn.setAttribute('aria-pressed', String(Number(btn.dataset.group) === group));
    }
    const query = search.value.trim().toLowerCase();
    matches = groups[group].items
      .filter(p => [p.title, p.organization, p.category].some(value => value?.toLowerCase().includes(query)))
      .sort(newestProjectFirst);
    files.innerHTML = matches.map((p, i) => `
      <button data-file="${i}" aria-pressed="false" title="${p.title}">
        ${folder(p)}<span>${p.title}</span><time>${formatMonth(p.period.start)}</time>
      </button>`).join('') || '<p role="status">No matching projects</p>';
    files.scrollTop = 0;
  }

  function dismiss() {
    const file = selected;
    select();
    file?.focus({ preventScroll: true });
    file?.scrollIntoView({ block: 'nearest' });
  }

  function toggleSearch() {
    search.hidden = !search.hidden;
    searchButton.setAttribute('aria-expanded', String(!search.hidden));
    if (!search.hidden) search.focus();
    else {
      searchButton.focus();
      if (search.value) {
        search.value = '';
        renderFiles();
      }
    }
  }

  search.addEventListener('input', renderFiles);
  collections.addEventListener('change', renderFiles);
  root.addEventListener('click', event => {
    if (event.target === files) dismiss();
    const btn = (event.target as Element).closest('button');
    if (!btn) return;
    const data = btn.dataset;
    if (data.group !== undefined) {
      collections.selectedIndex = Number(data.group);
      renderFiles();
    }
    if (data.view) {
      files.classList.toggle('as-list', data.view === 'list');
      for (const view of root.querySelectorAll('[data-view]')) {
        view.setAttribute('aria-pressed', String(view === btn));
      }
      selected?.scrollIntoView({ block: 'nearest' });
    }
    if ('search' in data) toggleSearch();
    if ('dismiss' in data) dismiss();
    if ('file' in data && selected !== btn) select(btn);
  });

  function keydown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target === collections) return false;
    const { key } = event;
    if (key === 'Escape') {
      if (selected && event.target !== search) dismiss();
      else if (!search.hidden) toggleSearch();
      else return false;
      return true;
    }
    if (key === '/' && search.hidden) {
      toggleSearch();
      return true;
    }
    if (event.target !== search && !key.startsWith('Arrow')) return false;
    const buttons = [...files.querySelectorAll('button')];
    if (!buttons.length) return false;
    if (event.target === search) {
      if (key !== 'Enter') return false;
      buttons[0].focus();
      select(buttons[0]);
      return true;
    }
    const focused = buttons.find(btn => btn === event.target);
    const current = focused ?? selected;
    if (!current) return false;
    const index = buttons.indexOf(current);
    let next: HTMLButtonElement;
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      const step = key === 'ArrowLeft' ? -1 : 1;
      next = buttons[(index + step + buttons.length) % buttons.length];
    } else {
      if (!focused) return false; // Let the preview scroll independently.
      const columns = buttons.filter(btn => btn.offsetTop === buttons[0].offsetTop).length;
      next = buttons[index + (key === 'ArrowUp' ? -columns : columns)];
      if (!next) return true;
    }
    next.focus({ preventScroll: true });
    select(next);
    return true;
  }

  renderFiles();
  const index = matches.findIndex(p => p.id === initial);
  if (index >= 0) select(find<HTMLButtonElement>(`[data-file="${index}"]`));
  return { keydown };
}
