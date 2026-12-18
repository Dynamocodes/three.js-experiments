// The Pont Saint-Pierre seen from the Garonne. Geometry extends past the
// viewBox so a taller tile reveals more sky and water without stretching the dome.
const spans = [52, 74, 112, 166];

function bridge() {
  let left = 181;
  return spans.map((width, i) => {
    const x = left;
    left += width;
    const height = 13 + 4 * i;
    const count = 6 + 2 * i;
    const step = width / count;
    const arch = `M0 ${height} Q${width / 2} ${8 - height} ${width} ${height}`;
    // Sample the lower arch at the foot of each truss.
    let truss = 'M0 0';
    for (let j = 0; j < count; j++) {
      const t = (j + .5) / count;
      truss += `L${(j + .5) * step} ${4 + (height - 4) * (1 - 2 * t) ** 2}L${(j + 1) * step} 0`;
    }
    const base = 20 + i * 10;
    const pier = 4 + i * 2;
    return `<g transform="translate(${x} ${122 - (x - 181) * .075})">
      <g transform="matrix(1 -.075 0 1 0 0)">
        <path d="M0 -6H${width}V2H0Z" fill="#192441"/>
        <path d="M0 -4H${width}" stroke="#44899c" stroke-width="3"/>
        <path d="M0 -6H${width}" stroke="#f2b497"/>
        <path d="${arch}" fill="none" stroke="#131d39" stroke-width="5"/>
        <path d="${arch}" fill="none" stroke="#5191a6" stroke-width="2.5"/>
        <path d="${truss}" fill="none" stroke="#32687e" stroke-width="1.8"/>
        <use href="#tls-lamp" transform="translate(${width * .53} -6) scale(${.65 + i * .16})"/>
      </g>
      <path d="M-${pier} -8H${pier}V${base}H-${pier}Z" fill="#252444"/>
      <path d="M${pier - 3} -8h3V${base}h-3Z" fill="#a26166"/>
      <path d="M-${pier + 3} ${base - 3}h${2 * pier + 6}v7H-${pier + 3}Z" fill="#171c37"/>
    </g>`;
  }).join('');
}

function rooftops() {
  return Array.from({ length: 19 }, (_, i) => {
    const x = 63 + i * 21;
    const y = 108 - (i * 13) % 17;
    return `<g transform="translate(${x} ${y})">
      <path d="M0 0h22v34H0Z" fill="${['#875474', '#b86672', '#734a71'][i % 3]}"/>
      <path d="M-1 0 4 -6H17L23 0Z" fill="#463961"/>
      <path d="M2 5h17M2 14h17" stroke="#48335a" stroke-dasharray="3 3" stroke-width="5"/>
      <path d="M${2 + (i % 3) * 6} 5h3" stroke="#ffbf82" stroke-width="5"/>
    </g>`;
  }).join('');
}

const stars = Array.from({ length: 68 }, (_, i) =>
  `<circle cx="${i * 83 % 439}" cy="${(i * i * 19) % 181 - 105}" r="${i % 7 ? .55 : 1}"/>`
).join('');

export const toulouseClock = `<svg class="alpine" viewBox="0 18 440 156" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
  <defs>
    <linearGradient id="tls-sky" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-12" y2="125">
      <stop stop-color="#17234b"/><stop offset=".45" stop-color="#635d9d"/>
      <stop offset=".78" stop-color="#e7959e"/><stop offset="1" stop-color="#ffc89e"/>
    </linearGradient>
    <linearGradient id="tls-water" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="134" y2="201">
      <stop stop-color="#ab7193"/><stop offset=".42" stop-color="#54538d"/><stop offset="1" stop-color="#19284b"/>
    </linearGradient>
    <radialGradient id="tls-halo">
      <stop stop-color="#ffce96" stop-opacity=".85"/><stop offset="1" stop-color="#ffb6a2" stop-opacity="0"/>
    </radialGradient>
    <g id="tls-lamp">
      <path d="M0 0v-12m-3 0h6l-3-3z" stroke="#142345" stroke-width="1.5"/>
      <circle cy="-10" r="7" fill="url(#tls-halo)"/><circle cy="-10" r="1.8" fill="#fff5c3"/>
    </g>
    <path id="tls-window" d="M-3 0v-11a3 3 0 0 1 6 0V0Z"/>
    <path id="tls-leaf" d="M0 0 -7 5 -4 5 -6 11 -3 10 0 17 2 10 6 11 4 5 7 5Z"/>
  </defs>

  <path d="M-600 -520H440V140H-600Z" fill="url(#tls-sky)"/>
  <g fill="#e1eaff" opacity=".8">${stars}</g>
  <circle cx="371" cy="64" r="86" fill="url(#tls-halo)"/>
  <circle cx="371" cy="64" r="27" fill="#ffe4ba"/>
  <path d="M202 81h78l-52 2zm119-8h57l-28 2zm54-13 37-3 28 3zm-30 20h60l-43 2z" fill="#ffccd7" opacity=".58"/>
  <path d="M-600 76 90 83 141 98 211 86 262 96 298 89 339 101 405 85 440 89V138H-600Z" fill="#554876"/>
  ${rooftops()}

  <!-- Copper dome and brick drum of La Grave -->
  <g transform="translate(301 83)">
    <path d="M-30 0H30V42H-30Z" fill="#c86d68"/>
    <path d="M-30 0H-6V42H-30Z" fill="#9a5266"/>
    <path d="M17 0H30V42H17Z" fill="#f09670"/>
    <g fill="#412e51">
      <use href="#tls-window" x="-21" y="21"/><use href="#tls-window" x="-7" y="21"/>
      <use href="#tls-window" x="7" y="21"/><use href="#tls-window" x="21" y="21"/>
    </g>
    <path d="M-30 25H30M-32 0H32" stroke="#ffac7e" stroke-width="3"/>
    <path d="M-32 2H32M-30 27H30" stroke="#743e59" stroke-width="2"/>
    <path d="M-30 -2Q-29 -27 -7 -35H7Q29 -27 30 -2Z" fill="#214361"/>
    <path d="M-13 -2Q-13 -27 -3 -35H7Q29 -27 30 -2Z" fill="#377387"/>
    <path d="M6 -35Q21 -26 22 -2H30Q29 -27 6 -35Z" fill="#98a5ac"/>
    <path d="M-21 -2Q-20 -26 -5 -35M-9 -2Q-9 -25 -2 -35M5 -2Q5 -25 2 -35M17 -2Q16 -26 4 -35" stroke="#204364" fill="none"/>
    <path d="M-9 -35H9M-6 -36V-47H6V-36M0 -48V-59" fill="#ffa97c" stroke="#1b304a" stroke-width="2"/>
    <path d="M-8 -47Q0 -59 8 -47Z" fill="#273c58"/>
    <path d="M-2 -46V-36M2 -46V-36" stroke="#263350" stroke-width="1.6"/>
  </g>

  <path fill="#243456" d="M136 125l9-21 17-6 15 7 6 16 22-4 8-14 8-2 9 6 10-18 17-3 12 16 6 19 29 3 24-9 10-19 14-4 12 6 7 15 21-1 9-17 18-11 21 3v46H136Z"/>
  <path fill="#462e51" d="M-600 125H440V138H-600Z"/>
  <path fill="#1e2343" d="M-600 132H440V138H-600Z"/>
  <path fill="url(#tls-water)" d="M-600 137H440V672H-600Z"/>
  <path fill="#282748" opacity=".58" d="M-600 137H340L303 140H177L97 149H-600ZM440 137H400L419 143 396 149 440 153Z"/>
  <path fill="#ffb782" opacity=".74" d="M347 139h48l-29 2zm9 5h34l-22 2zm-6 4h27l-17 2zm16 4h20l-8 2zm-5 5h16l-7 2zm5 5h11l-4 1zm-9 6h12l-6 1zM239 141h32l-25 2zm12 5h12l-4 2z"/>
  <path fill="#a493cb" d="M196 151h49l-34 2zm56 7h30l-22 2zm27-8h37l-20 1zm18 17h45l-36 2zm72-6h36l-11 1zm-46 17h24l-19 2zm56-4h52l-37 1z"/>
  ${bridge()}

  <!-- Plane tree leaves frame the right bank. -->
  <g fill="#162341">
    <path d="M440 -120V33L406 39 378 24 343 16 335 -120Z"/>
    <path d="M440 27 418 60 396 76 419 63 440 48Z"/>
    <use href="#tls-leaf" transform="translate(367 17) rotate(30) scale(.8)"/>
    <use href="#tls-leaf" transform="translate(396 25) rotate(-17) scale(1.2)"/>
    <use href="#tls-leaf" transform="translate(418 33) rotate(39) scale(1.3)"/>
    <use href="#tls-leaf" transform="translate(411 64) rotate(29)"/>
    <use href="#tls-leaf" transform="translate(432 48) rotate(-24) scale(1.3)"/>
    <use href="#tls-leaf" transform="translate(427 53) rotate(24) scale(1.5)"/>
  </g>
</svg>`;
