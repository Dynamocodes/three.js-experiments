import type { ProjectItem } from './data';

function repeat(count: number, draw: (i: number) => string) {
  return Array.from({ length: count }, (_, i) => draw(i)).join('');
}

function forest(y: number, count: number, fill: string) {
  return `<g fill="${fill}">${repeat(count, i => {
    const height = 8 + (i * 43) % 29;
    const x = 440 * i / count;
    const base = y + 10 * Math.sin(i / 11) - 0.0007 * (x - 190) ** 2;
    return `<path transform="translate(${x} ${base}) scale(${height / 30})"
      d="M0-30l-5 14 2-1-5 11 3-1-5 9h20L5-7l3 1-5-11 2 1z"/><path d="M${x - 3} ${base}h8v110h-8z"/>`;
  })}</g>`;
}

const board = repeat(36, i => {
  const x = i % 6, y = Math.floor(i / 6);
  return (x + y) % 2 ? '' : `<rect x="${x * 26}" y="${y * 26}" width="26" height="26"/>`;
});

const orbit = repeat(3, i => `<ellipse rx="118" ry="38" transform="rotate(${i * 60})"/>`);
const reticle = '<path d="M94 61V36h25m82 0h25v25m0 58v25h-25m-82 0H94v-25" stroke="white" stroke-width="4" fill="none" stroke-linecap="round"/>';

const artwork: Record<string, [string, string, string]> = {
  'project-careeroo': ['Career archive', '#2f9686', `
    <g fill="none" stroke="#adfce2" stroke-width="3">
      <path d="M75 41v98M245 41v98M75 90h170"/>
      <path class="draw" pathLength="1" d="M75 42v48h170v48" stroke="#ffdb83" stroke-width="6"/>
    </g>
    ${repeat(4, i => `<g transform="translate(${i < 2 ? 75 : 245} ${i % 2 ? 135 : 45})">
      <rect x="-21" y="-16" width="42" height="32" rx="8" fill="#114550" stroke="#8fdccf" stroke-width="2"/>
      <path d="M-12-5h24M-12 5h16" stroke="#c1f9ea" stroke-width="4"/></g>`)}
    <g class="float">
      <rect x="114" y="31" width="92" height="118" rx="10" fill="#dcfff1"/>
      <circle cx="142" cy="59" r="13" fill="#38ab8a"/>
      <path d="M165 54h26m-26 10h17M130 87h60m-60 13h43m-43 13h59m-59 13h34" stroke="#175768" stroke-width="5"/>
    </g>`],
  'project-portfolio': ['Bilingual website', '#565ec9', `
    <rect x="45" y="29" width="207" height="115" rx="10" fill="#191f4d" stroke="#b3bbff" stroke-width="3"/>
    <path d="M45 51h207" stroke="#b3bbff" stroke-width="2"/>
    <path d="M58 40h1m8 0h1m8 0h1" stroke="#98a5ff" stroke-width="5" stroke-linecap="round"/>
    <path d="M69 77h64M69 93h52" stroke="white" stroke-width="7"/>
    <rect x="69" y="110" width="38" height="11" rx="5" fill="#91ebc9"/>
    <g transform="translate(193 96)" fill="none" stroke="#87c7ff" stroke-width="2.5">
      <circle r="32"/><ellipse rx="16" ry="32"/><path d="M-32 0h64m-59-17h54m-54 34h54"/>
    </g>
    <g class="float"><path d="M224 97h57v42h-15l-15 12v-12h-27Z" fill="#94f0cd"/>
      <path d="M240 129l10-23h4l10 23m-19-7h14" fill="none" stroke="#222e64" stroke-width="4"/></g>`],
  'project-chartly': ['Data visualization', '#c34a80', `
    <rect x="52" y="25" width="216" height="130" rx="12" fill="#43203e" stroke="#ffadc7" stroke-width="2"/>
    <path d="M72 55h175M72 92h175M72 129h175" stroke="#ee92a5" stroke-dasharray="4 5"/>
    ${repeat(7, i => `<path d="M${85 + i * 25} 129v-${[25,46,34,60,44,74,89][i]}" stroke="${i === 6 ? '#ffcf77' : '#f27997'}" stroke-width="16"/>`)}
    <path class="draw" pathLength="1" d="M84 91l26-19 25 7 28-28 25 14 26-21 25-8" stroke="#fff9dc" stroke-linecap="round" stroke-width="5" fill="none"/>
    <g class="float"><rect x="190" y="87" width="94" height="55" rx="9" fill="#fff3d4"/>
      <path d="M205 105h64m-64 19h64" stroke="#aa4263" stroke-width="4"/>
      <circle cx="222" cy="105" r="7" fill="#ab375a"/><circle cx="254" cy="124" r="7" fill="#ab375a"/></g>`],
  'project-rasputin-tribute': ['Video editing', '#b06427', `
    <g transform="translate(160 90) rotate(-8)">
      <rect x="-118" y="-61" width="236" height="122" rx="5" fill="#221d28"/>
      ${repeat(15, i => `<path d="M${i * 15 - 109}-49h8m-8 98h8" stroke="#ffc679" stroke-width="7"/>`)}
      ${repeat(3, i => `<rect x="${i * 77 - 112}" y="-37" width="70" height="74" rx="3" fill="#88502e"/>`)}
      ${repeat(42, i => `<path d="M${i*5-103} -${5+(i*19)%23}v${10+2*((i*19)%23)}" stroke="#ffa643" stroke-width="3"/>`)}
      <g class="float"><circle r="36" fill="#fff0bd"/><path d="M-9-18 20 0-9 18Z" fill="#602f32"/></g>
    </g>`],
  'project-typ': ['Typing practice', '#3384ba', `
    <g transform="translate(160 90)">
      <rect x="-109" y="-58" width="218" height="122" rx="15" fill="#152c58" stroke="#9be5ff" stroke-width="3"/>
      ${repeat(24, i => `<rect x="${i%8*24-94}" y="${Math.floor(i/8)*25-42}" width="20" height="20" rx="4" fill="${i < 11 ? '#81edd5' : '#627bbc'}"/>`)}
      <rect x="-60" y="34" width="120" height="15" rx="5" fill="#d0edff"/>
      <g class="float">
        <rect x="-8" y="-38" width="52" height="52" rx="10" fill="#fcda8e"/>
        <path d="M5-25h26M18-25V2" stroke="#102b58" stroke-width="7"/>
      </g>
    </g>`],
  'project-uhc': ['Multiplayer plugin', '#368465', `
    <path d="M160 87 81 47M160 87l79-40M160 87l-85 40m85-40 85 40" stroke="#a1ffd2" stroke-width="4" stroke-dasharray="6 6"/>
    ${repeat(4, i => `<g transform="translate(${i % 2 ? 245 : 75} ${i < 2 ? 48 : 128})">
      <circle r="23" fill="#17384b" stroke="${i % 2 ? '#f3a47c' : '#97caff'}" stroke-width="4"/>
      <circle cy="-5" r="7" fill="#edfff8"/><path d="M-12 11q12-19 24 0Z" fill="#edfff8"/></g>`)}
    <g class="float"><path d="m160 25 45 18v44q0 34-45 63-45-29-45-63V43Z" fill="#ffe2a1" stroke="#1b3646" stroke-width="5"/>
      <path d="M160 37v100q34-22 34-49V50Z" fill="#efa753"/>
      <path d="m160 56 8 18 20 2-15 14 4 19-17-10-17 10 4-19-15-14 20-2Z" fill="#244654"/></g>`],
  'project-cockpit': ['Accounting', '#367cf5', `
    <g transform="translate(160 90) skewY(-9)">
      <rect x="-78" y="-59" width="172" height="108" rx="12" fill="#abcfff" opacity=".45"/>
      <rect x="-89" y="-49" width="170" height="108" rx="12" fill="#101e52" stroke="#99ceff" stroke-width="2"/>
      <path d="M-89-26H81M-55-26v85" stroke="#6595f4"/>
      <path d="M-76-37h1m8 0h1m8 0h1" stroke="#c3e6ff" stroke-width="5" stroke-linecap="round"/>
      <path d="M-79-11h14m-14 11h10m-10 11h13m-13 11h8" stroke="#7ea2ed" stroke-width="4"/>
      ${repeat(8, i => `<path d="M${i * 14 - 38} 44v-${[21,30,22,32,28,40,36,49][i]}" stroke="#3766bb" stroke-width="9"/>`)}
      <path class="draw" pathLength="1" d="m-43 25 23-19L-5 14 16-6l12 8 35-22" fill="none" stroke="#8ff6ee" stroke-width="4"/>
      <g class="float"><rect x="42" y="12" width="61" height="52" rx="9" fill="#e2f2ff"/>
      <circle cx="72" cy="38" r="15" stroke="#92bbff" stroke-width="7" fill="none"/>
      <path d="M72 23a15 15 0 1 1-14 21" stroke="#2955cc" stroke-width="7" fill="none"/></g>
    </g>`],
  'project-vito': ['Social gaming', '#d67137', `
    <g transform="matrix(1 .38 -1 .38 160 63)">
      <rect width="156" height="156" fill="#412437"/><rect width="156" height="156" y="-7" x="-7" fill="#854138"/>
      <g transform="translate(-7 -7)" fill="#ffcd90">${board}</g>
    </g>
    <ellipse cx="160" cy="122" rx="52" ry="15" fill="#36182c" opacity=".6"/>
    <g class="float" stroke-linejoin="round">
      <path d="M122 114q0-24 26-41l-16 5-11-12 24-33-2-15 17 9q51 3 35 87Z" fill="#ffdfae" stroke="#44202c" stroke-width="4"/>
      <path d="M171 34q29 17 9 65h-41q40-23 27-48l-8 12-24 9 23-1q-3 10-19 19l-9 19h64q14-62-22-75" fill="#d47a46"/>
      <circle cx="147" cy="48" r="4" fill="#44202c"/>
      <path d="M119 125v-8l9-10h64l9 10v8z" fill="#ffd7a3" stroke="#44202c" stroke-width="4"/>
    </g>`],
  'project-zilu': ['Photo challenges', '#9460ea', `
    ${reticle}
    <g transform="translate(160 90)">
      <g class="spin" fill="#c6a2ff">${repeat(12, i => `<rect x="-22" y="-60" width="44" height="120" rx="20" transform="rotate(${i * 30})"/>`)}</g>
      <circle r="47" fill="#5626ae"/><circle r="41" fill="#6935de" stroke="#ad80fc" stroke-width="2"/>
      <path class="draw" pathLength="1" d="M-23 0l16 16 32-34" stroke="white" fill="none" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <path d="m66 39 4 13 12 4-12 4-4 13-4-13-12-4 12-4zm188 66 5 16 14 4-14 4-5 16-5-16-14-4 14-4z" fill="#ffe397"/>`],
  'project-beeven': ['Student events', '#e64b85', `
    <g transform="translate(160 90) rotate(-13)">
      <path fill="#ffdfac" d="M-100-50h200v38a12 12 0 0 0 0 24v38h-200V12a12 12 0 0 0 0-24Z"/>
      <path stroke="#b04055" d="M9-50V50" stroke-dasharray="4 4" stroke-width="3"/>
      <path class="float" d="m-46-30 9 19 23 3-16 16 4 22-20-10-20 10 4-22-16-16 23-3Z" fill="#ce3672"/>
      ${repeat(81, i => i % 7 < 4 ? `<rect x="${22 + (i % 9) * 7}" y="${Math.floor(i / 9) * 7 - 32}" width="7" height="7" fill="#571944"/>` : '')}
    </g>`],
  'project-mypsybot': ['AI wellbeing', '#219b8b', `
    <path fill="#123d49" d="M112 74h130v84l-25-16H112Z"/>
    <path fill="#b9ffcf" d="M70 32h142v76H92l-22 18z"/>
    <g class="float" fill="#126c71"><circle cx="119" cy="60" r="6"/><circle cx="163" cy="60" r="6"/>
    <path d="M124 76q17 19 34 0" fill="none" stroke="#126c71" stroke-width="6" stroke-linecap="round"/></g>
    <path stroke="#b9ffcf" stroke-width="6" stroke-linecap="round" d="M135 125h1m14 0h1m14 0h1"/>`],
  'project-contour': ['Radiotherapy', '#288795', `
    <g transform="translate(160 90)" fill="none" stroke="#94f0e2">
      ${repeat(9, i => `<path d="M0-73C84-73 94 52 50 56S24 71 0 71s-10-22-55-20S-79-73 0-73Z" transform="scale(${1-i*.082}) rotate(${i*11})"/>`)}
      <ellipse class="draw" pathLength="1" cx="26" cy="-12" rx="16" ry="22" stroke-width="4" stroke="#ffc098"/>
    </g>${reticle}`],
  'project-galileo': ['Satellite navigation', '#544ca7', `
    <g transform="translate(160 90)" fill="none" stroke="#bebcfb">
      <g class="spin">${orbit}<circle cx="118" r="7" fill="#fff"/><circle cx="-59" cy="102" r="5" fill="#ffba6c"/></g>
      <circle r="45" fill="#292881" stroke-width="3"/><ellipse rx="21" ry="45"/><path d="M-45 0h90m-82-23h74m-74 46h74"/>
    </g>`],
  'project-revontulet': ['Three.js landscape', '#128980', `
    <g class="float">${repeat(32, i => `<path d="M${i * 11} 0v${60 + Math.sin(i*.32)*26}" opacity=".45" stroke="#7effd3" stroke-width="10"/>`)}</g>
    <path fill="#bfdfff" d="M0 145l111-76 65 54 68-36 76 47v46H0Z"/><path fill="#4a5999" d="m111 69 65 54-68 37 25-32zm133 18 76 47v46l-80-32 19-20z"/>
    ${forest(175, 72, '#0f1d3d')}`],
  'project-troubat': ['3D climbing topo', '#b86745', `
    <path fill="#ffbc85" d="M10 180 109 40l55-11 29 27 38 3 69 121z"/>
    <path fill="#8a403b" d="m109 40 14 47-27 56 23 37H10zm55-11 14 66 38 21 15-57 69 121H145l28-38-37-64z"/>
    <path class="draw" pathLength="1" d="M133 174 114 135 145 100 131 68 152 33" stroke="#fffad1" stroke-width="5" fill="none"/>
    <g fill="#eaff8e"><circle cx="114" cy="135" r="6"/><circle cx="145" cy="100" r="6"/><circle cx="131" cy="68" r="6"/></g>`],
};

export function thumbnail(project: ProjectItem) {
  const [label, tint, drawing] = artwork[project.id] ?? [project.category, '#566ddd', ''];
  return `<span class="poster" style="--tint:${tint}">
    <svg viewBox="0 0 320 180" aria-hidden="true">${drawing}</svg></span>
    <span class="project-label">${label}</span>`;
}
