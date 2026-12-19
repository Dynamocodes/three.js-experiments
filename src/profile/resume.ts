import { formatPeriod, learning, profile, skillGroups, work } from './data';
import styles from '../styles/resume.css?inline';

// Draft content follows the portfolio until the formal CV is ready.
export function resumeTemplate() {
  const { name, role, location, links, summary, languages } = profile;
  return `<!doctype html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <title>${name} - CV</title>
      <style>${styles}</style>
    </head>
    <body>
      <header>
        <div><h1>${name}</h1><strong>${role}</strong></div>
        <address>
          ${location}
          ${Object.values(links).map(url => `<a href="${url}" target="_blank" rel="noreferrer">${url.replace(/^(mailto:|https:\/\/(www\.)?)|\/$/g, '')}</a>`).join('')}
        </address>
      </header>
      <p>${summary}</p>
      <h2>Experience</h2>
      ${work.map(job => `<section>
        <div><h3>${job.organization} <span>${job.title}</span></h3><time>${formatPeriod(job.period)}</time></div>
        <p>${job.description}</p>
      </section>`).join('')}
      <h2>Education</h2>
      ${learning.map(item => `<section>
        <div><h3>${item.organization}</h3><time>${formatPeriod(item.period)}</time></div>
        <p>${item.title}</p>
      </section>`).join('')}
      <h2>Technical skills</h2>
      <dl>${skillGroups.map(group => `<dt>${group.category}</dt><dd>${group.skills.join(', ')}</dd>`).join('')}</dl>
      <h2>Languages</h2>
      <p>${languages.map(l => `<strong>${l.name}</strong> ${l.level}`).join(' &nbsp; · &nbsp; ')}</p>
    </body>
    </html>`;
}
