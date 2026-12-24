import { formatMonth, formatPeriod, newestProjectFirst, projects, work } from './data';
import { icon } from './icons';
import '../styles/editor.css';

// Only curated portfolio copy ships with the site. Dates and roles come from data.ts.
const notes = import.meta.glob<string>('./notes/*/*.md', { query: '?raw', import: 'default', eager: true });
const files = [
  ...work.map(job => ({
    id: job.id, title: job.organization,
    link: undefined,
    folder: 'experiences',
    context: [job.title, job.location, formatPeriod(job.period)],
    description: job.description,
  })),
  ...[...projects].sort(newestProjectFirst).map(project => ({
    id: project.id, title: project.title,
    link: project.link,
    folder: project.project_type === 'professional' ? 'professional' : 'personal',
    context: [
      project.organization ?? 'Personal project',
      project.status,
      project.status === 'On hold' ? `Started ${formatMonth(project.period.start)}` : formatPeriod(project.period),
    ],
    description: project.description,
  })),
].map(item => {
  // The tree groups projects virtually so published links and note paths stay stable.
  const folder = item.folder === 'experiences' ? 'experiences' : 'projects';
  const name = item.id.slice(item.id.indexOf('-') + 1) + '.md';
  const path = `${folder}/${name}`;
  const body = notes[`./notes/${path}`]?.trim() ?? item.description;
  const text = `# ${item.title}\n> ${item.context.filter(Boolean).join(' · ')}\n\n${body}`;
  return { ...item, name, text, href: `#editor/${path}` };
});

type FileEntry = typeof files[number];
const related: Record<string, string[]> = {
  'exp-dynamo': ['project-vito', 'project-mypsybot', 'project-zilu', 'project-beeven', 'project-cockpit'],
  'exp-mvision': ['project-contour'],
  'exp-capgemini': ['project-galileo'],
};

export function fileLink(id: string) {
  return files.find(file => file.id === id)!.href;
}

export function isEditor(hash: string) {
  return hash === 'editor' || hash.startsWith('editor/');
}

function connections(file: FileEntry) {
  return files.filter(other => related[file.id]?.includes(other.id) || related[other.id]?.includes(file.id));
}

function escapeText(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

// A deliberately small Markdown subset. Draft text never supplies tags, URLs or attributes.
function preview(file: FileEntry, source: string) {
  const rows: string[] = [];
  let inList = false;
  function row(content: string, bullet = false) {
    if (bullet !== inList) rows.push(bullet ? '<ul>' : '</ul>');
    inList = bullet;
    const tag = bullet ? 'li' : 'div';
    rows.push(`<${tag} class="note-line">${content}</${tag}>`);
  }

  for (const line of source.split(/\r?\n/)) {
    const text = escapeText(line).replace(/\x60([^\x60]+)\x60|\*\*([^*]+)\*\*/g,
      (_, code, bold) => code ? `<code>${code}</code>` : `<strong>${bold}</strong>`);
    if (text.startsWith('# ')) row(`<h2>${text.slice(2)}</h2>`);
    else if (text.startsWith('## ')) row(`<h3>${text.slice(3)}</h3>`);
    else if (text.startsWith('&gt; ')) row(`<div class="note-meta">${text.slice(5)}</div>`);
    else if (text.startsWith('- ')) row(`<p>${icon('right', 14)}${text.slice(2)}</p>`, true);
    else row(text ? `<p>${text}</p>` : '');
  }
  if (file.link) {
    row('');
    row(`<div><a href="${file.link.href}" target="_blank" rel="noreferrer">${file.link.label}${icon('open', 13)}</a></div>`);
  }
  const links = connections(file);
  if (links.length) {
    row('');
    row('<h3>Related files</h3>');
    row(`<div class="note-links">${links.map(item =>
      `<a href="${item.href}">${icon('markdown', 16)}${item.name}</a>`).join('')}</div>`);
  }
  if (inList) rows.push('</ul>');
  return rows.join('');
}

function folderSummary(name: string, count: number) {
  return `<summary>${icon('right', 14)}${icon('projects', 17)}${name}<small>${count}</small></summary>`;
}

function fileGroup(folder: string) {
  const group = files.filter(file => file.folder === folder);
  return `<details open>
    ${folderSummary(folder, group.length)}
    ${group.map(file => `<a href="${file.href}" title="${file.title}">${icon('markdown', 16)}${file.name}</a>`).join('')}
  </details>`;
}

function markup() {
  return `<div class="editor-frame">
    <header class="editor-bar">
      <span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>
      <button class="tree-toggle" aria-label="Toggle file tree" aria-controls="file-tree" title="Toggle file tree">
        ${icon('panel', 17)}<span>Files</span>
      </button>
      <span class="editor-path"></span>
      <button class="reset-note" title="Discard changes to this file" aria-label="Discard changes" hidden>${icon('undo', 16)}</button>
      <button class="edit-note"></button>
    </header>
    <div class="editor-body">
      <aside class="tree" id="file-tree" aria-label="Portfolio files">
        <label class="file-search">${icon('search', 16)}
          <input type="search" aria-label="Find files" placeholder="Find files" autocomplete="off" spellcheck="false">
          <kbd>/</kbd>
        </label>
        <div class="tree-list">
          ${fileGroup('experiences')}
          <details open>
            ${folderSummary('projects', projects.length)}
            ${fileGroup('professional')}
            ${fileGroup('personal')}
          </details>
          <p class="no-files" role="status" hidden>No matching files</p>
        </div>
      </aside>
      <div class="document-pane">
        <nav class="file-tabs" aria-label="Open files"></nav>
        <article class="note-preview" tabindex="0"></article>
        <div class="note-editor" hidden>
          <div class="source-lines" aria-hidden="true"></div>
          <textarea class="note-source" aria-label="Edit Markdown draft" spellcheck="false"></textarea>
        </div>
      </div>
    </div>
    <footer class="editor-status">
      <b></b><span>${icon('branch', 14)} portfolio</span>
      <span class="draft-hint" hidden>Edits last until reload</span>
      <span class="file-format">Markdown</span><span class="encoding">UTF-8</span>
      <span class="file-position"></span>
    </footer>
  </div>`;
}

export function mountEditor(root: HTMLElement, signal: AbortSignal) {
  root.innerHTML = markup();
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const article = get('.note-preview');
  const editor = get('.note-editor');
  const lines = get('.source-lines');
  const source = get<HTMLTextAreaElement>('.note-source');
  const search = get<HTMLInputElement>('.file-search input');
  const tree = get('.tree');
  const toggle = get('.tree-toggle');
  const tabs = get('.file-tabs');
  const narrow = matchMedia('(max-width: 760px)');
  const drafts = new Map<FileEntry, string>();
  const positions = new Map<FileEntry, number>();
  const opened: FileEntry[] = [];
  let active = files[0];
  let editing = false;

  function setTree(open: boolean) {
    tree.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    get('.document-pane').inert = narrow.matches && open;
  }

  function filter() {
    const query = search.value.toLowerCase().trim();
    for (const link of tree.querySelectorAll('a')) {
      link.hidden = !`${link.title} ${link.textContent}`.toLowerCase().includes(query);
    }
    tree.querySelectorAll('details').forEach(group => {
      const count = group.querySelectorAll('a:not([hidden])').length;
      group.querySelector('small')!.textContent = String(count);
      group.hidden = !count;
      if (query && !group.hidden) group.open = true;
    });
    get('.no-files').hidden = !!tree.querySelector('details:not([hidden])');
  }

  function renderTabs() {
    tabs.innerHTML = opened.map(file => `<div class="file-tab">
      <a href="${file.href}" ${active === file ? 'aria-current="page"' : ''}>
        ${icon('markdown', 16)}${file.name}${drafts.has(file) ? ' •' : ''}
      </a>
      ${opened.length > 1 ? `<button data-tab="${file.id}" aria-label="Close ${file.name}">${icon('close', 13)}</button>` : ''}
    </div>`).join('');
    revealActiveTab();
  }

  function revealActiveTab() {
    const selected = get('.file-tab:has([aria-current])');
    if (!selected) return;
    if (selected.offsetLeft < tabs.scrollLeft || selected.offsetLeft + selected.offsetWidth > tabs.scrollLeft + tabs.clientWidth) {
      tabs.scrollLeft = selected.offsetLeft;
    }
  }

  // Mirror the textarea's wrapping so only real newlines advance the gutter.
  function updateLines() {
    lines.replaceChildren(...source.value.split('\n').map(line => {
      const row = document.createElement('div');
      row.textContent = line;
      return row;
    }));
  }

  function updatePosition() {
    const area = editing ? source : article;
    if (editing) lines.scrollTop = source.scrollTop;
    const range = area.scrollHeight - area.clientHeight;
    get('.file-position').textContent = range > 0 ? Math.round(area.scrollTop * 100 / range) + '%' : 'All';
  }

  function updateDraftState() {
    get('.reset-note').hidden = !drafts.has(active);
    get('.draft-hint').hidden = !editing && !drafts.has(active);
    get('.editor-status b').textContent = editing ? 'INSERT' : drafts.has(active) ? 'DRAFT' : 'NORMAL';
    renderTabs();
  }

  function display(edit: boolean) {
    editing = edit;
    const text = drafts.get(active) ?? active.text;
    editor.hidden = !editing;
    article.hidden = editing;
    if (editing) {
      source.value = text;
      updateLines();
      source.focus({ preventScroll: true });
    } else {
      article.setAttribute('aria-label', active.title);
      article.innerHTML = preview(active, text);
      article.scrollTop = positions.get(active) ?? 0;
    }
    get('.edit-note').innerHTML = editing ? `${icon('book', 15)} Preview` : `${icon('edit', 15)} Edit`;
    updateDraftState();
    updatePosition();
  }

  function open(hash: string) {
    const file = files.find(item => item.href === '#' + hash) ?? active;
    if (file !== active || !opened.length) {
      if (!editing) positions.set(active, article.scrollTop);
      active = file;
      if (!opened.includes(file)) opened.push(file);
      const arrow = icon('right', 13);
      const folder = file.folder === 'experiences' ? file.folder : `projects ${arrow} ${file.folder}`;
      get('.editor-path').innerHTML = `<span>~/portfolio ${arrow} ${folder} ${arrow}</span>${file.name}`;
      display(false);
    }
    search.value = '';
    filter();
    tree.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const link = get(`.tree a[href="${active.href}"]`);
    link.setAttribute('aria-current', 'page');
    for (const folder of tree.querySelectorAll('details')) {
      if (folder.contains(link)) folder.open = true;
    }
    if (narrow.matches) setTree(false);
    if (!tree.hidden) {
      const list = get('.tree-list');
      if (link.offsetTop < list.scrollTop || link.offsetTop + link.offsetHeight > list.scrollTop + list.clientHeight) {
        list.scrollTop = link.offsetTop - list.clientHeight / 2;
      }
    }
    (editing ? source : article).focus({ preventScroll: true });
  }

  toggle.addEventListener('click', () => {
    setTree(tree.hidden);
    if (!tree.hidden) search.focus({ preventScroll: true });
  });
  search.addEventListener('input', filter);
  search.addEventListener('keydown', event => {
    if (event.key === 'Enter') tree.querySelector<HTMLAnchorElement>('a:not([hidden])')?.click();
  });
  tabs.addEventListener('click', event => {
    const id = (event.target as Element).closest('button')?.dataset.tab;
    if (!id) return;
    const index = opened.findIndex(file => file.id === id);
    const [closed] = opened.splice(index, 1);
    if (closed === active) location.hash = opened[Math.max(0, index - 1)].href;
    else renderTabs();
  });
  get('.edit-note').addEventListener('click', () => {
    if (!editing) positions.set(active, article.scrollTop);
    if (narrow.matches) setTree(false);
    display(!editing);
  });
  source.addEventListener('input', () => {
    updateLines();
    const wasDraft = drafts.has(active);
    if (source.value === active.text) drafts.delete(active);
    else drafts.set(active, source.value);
    if (wasDraft !== drafts.has(active)) updateDraftState();
    updatePosition();
  });
  get('.reset-note').addEventListener('click', () => {
    drafts.delete(active);
    display(editing);
  });
  for (const area of [article, source]) area.addEventListener('scroll', updatePosition);
  narrow.addEventListener('change', () => setTree(!narrow.matches), { signal });
  window.addEventListener('resize', () => {
    revealActiveTab();
    updatePosition();
  }, { signal });
  setTree(!narrow.matches);

  function keydown(event: KeyboardEvent) {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
        event.target !== source && event.target !== search) {
      event.preventDefault();
      setTree(true);
      search.focus({ preventScroll: true });
    } else if (event.key === 'Escape') {
      if (event.target === search || (narrow.matches && !tree.hidden)) {
        search.value = '';
        filter();
        if (narrow.matches) setTree(false);
        (editing ? source : article).focus({ preventScroll: true });
      } else if (editing) display(false);
      else location.hash = 'desktop';
    }
  }

  return { open, keydown, get href() { return active.href; } };
}
