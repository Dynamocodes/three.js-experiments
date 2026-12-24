const paths = {
  home: 'm3 10 9-8 9 8v11h-6v-8H9v8H3z',
  list: 'M4 5h.2M4 12h.2M4 19h.2M9 5h11M9 12h11M9 19h11',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
  star: 'm12 2 3 6.5 7 .9-5.2 5 1.3 7-6.1-3.5-6.1 3.5 1.3-7L2 9.4l7-.9Z',
  print: 'M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6zM18 11h.5',
  lock: 'M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Zm1 0V7a5 5 0 0 1 10 0v3m-5 4v3',
  editor: 'M6 2h8l5 5v15H5V2zm8 0v6h5m-9 4-2 3 2 3m4-6 2 3-2 3',
  panel: 'M3 4h18v16H3zM9 4v16',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zm-2 5 6 6',
  markdown: 'M2 5h20v14H2zM6 15V9l3 4 3-4v6m5-6v6m-2-2 2 2 2-2',
  edit: 'm4 16 13-13 4 4-13 13-5 1zM14 6l4 4',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1zm0 0v14',
  undo: 'M3 10h12a6 6 0 0 1 0 12h-2M9 4l-6 6 6 6',
  branch: 'M6 3v12m0 0a3 3 0 1 0 0 6 3 3 0 1 0 0-6Zm3 3q9 0 9-9m0 0a3 3 0 1 0 0-6 3 3 0 1 0 0 6Z',
  mountain: 'M1 20 9 5l3 6 3-8 8 17-8-4-3 3-4-4z',
  desktop: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  projects: 'M2 7V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7Zm0 3h20',
  work: 'M4 7h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Zm4 0V5q0-2 2-2h4q2 0 2 2v2M2 11q10 5 20 0M12 12v3',
  stack: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  contact: 'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM2 7l10 7L22 7',
  settings: 'M3 7h4m6 0h8M3 17h8m6 0h4M7 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M11 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  terminal: 'm5 5 7 7-7 7m8 0h7',
  right: 'm9 6 6 6-6 6',
  left: 'm15 6-6 6 6 6',
  up: 'M5 12l7-7 7 7M12 5v15',
  open: 'M6 18 18 6M6 6h12v12',
  close: 'M5 5l14 14m0-14L5 19',
  expand: 'M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4',
  education: 'm2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v7',
  github: 'M9 22v-3q-4 1-5-2l-1-1m12 6v-3q0-2-1-2.5c4-.5 7-2 7-7a6 6 0 0 0-1.6-4A6 6 0 0 0 19 2q-2 0-4 1.5a12 12 0 0 0-6 0Q7 2 5 2a6 6 0 0 0-.4 3.5A6 6 0 0 0 3 10q0 5.5 7 6.5Q9 17 9 19',
  linkedin: 'M4 9v11M4 4v.5M10 20V9m0 5c0-6 10-7 10 0v6',
  check: 'm4 12 5 5L20 6',
};

export type Icon = keyof typeof paths;
export function icon(name: Icon, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${name === 'mountain' ? 'currentColor' : 'none'}"
    stroke="currentColor" stroke-width="${name === 'linkedin' ? 3.4 : 1.8}" stroke-linejoin="round" stroke-linecap="round"
    aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}

// A small selection of the technologies in the full stack view.
const atom = [0, 60, 120].map(a =>
  `<ellipse cx="12" cy="12" rx="11" ry="4.3" transform="rotate(${a} 12 12)"/>`).join('');

const marks = {
  TypeScript: '<rect width="24" height="24" rx="4" fill="#408ee8"/><text x="4" y="21" font-family="Arial" font-size="15" font-weight="bold" fill="white">TS</text>',
  React: `<g stroke="#70ddff" fill="none">${atom}</g><circle cx="12" cy="12" r="2" fill="#70ddff"/>`,
  'Next.js': '<circle cx="12" cy="12" r="11.5" fill="#f3f5ff"/><path d="M7 17V7l11 15M16 7v7" stroke-width="1.7" fill="none" stroke="#101323"/>',
  'Three.js': '<path d="M2 2l20 5L8 22zM5 12l7-7 3 10zM3.5 7l10 2.5L6.5 17ZM12 5 8 8.5l5 1L12 5m3 10-5-1.5 3.5-4 1.5 5.5" fill="none" stroke="#d3d9ef" stroke-linejoin="round"/>',
  'Node.js': '<path d="M12 1 22 6.5v11L12 23 2 17.5v-11Z" fill="none" stroke="#92d883" stroke-width="1.8"/><text x="5" y="16" font-family="Arial" font-size="10" font-weight="bold" fill="#92d883">JS</text>',
  Docker: '<path fill="#48b7fc" d="M0 12h17q2 0 2-1-2-2-1-5 3 2 3 4 2-1 3 0-1 3-4 3Q17 21 9 21 1 21 0 12m2-4h3v3H2zm4 0h3v3H6zm4 0h3v3h-3zm4 0h3v3h-3zM6 4h3v3H6zm4 0h3v3h-3zm0-4h3v3h-3z"/>',
};

export const techMarks = Object.entries(marks).map(([name, svg]) =>
  `<svg viewBox="0 0 24 24" width="30" height="30" role="img" aria-label="${name}"><title>${name}</title>${svg}</svg>`).join('');
