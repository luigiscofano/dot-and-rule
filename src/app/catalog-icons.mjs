// Símbolos editoriais: cada objeto remete à regra, sem reproduzir o tabuleiro.
// As chaves são os IDs estáveis, não a posição exibida no catálogo.
const shapes = Object.freeze({
  '31': `<path d="M4 8l6 5 6-9 6 9 6-5-3 15H7zM8 27h16"/>`,
  '32': `<path d="M4 4h24v24H4zM16 4v7m0 10v7M4 16h7m10 0h7M16 11l5 5-5 5-5-5z"/>`,
  '01': `<path d="M16 5v22m0-13C12 6 4 6 4 13c0 4 5 5 7 4-4 2-3 7 1 7 2 0 3-2 4-5m0-5c4-8 12-8 12-1 0 4-5 5-7 4 4 2 3 7-1 7-2 0-3-2-4-5"/>`, // Mirror Line
  '02': `<path fill="currentColor" stroke="none" d="m10 23-5-5a3 3 0 0 1 0-4L16 4a3 3 0 0 1 4 0l7 7a3 3 0 0 1 0 4l-8 8Zm2-13-6 6 6 5h6l3-3Z"/><path d="M11 24h11m3 3h3m-9 1h2"/>`, // Blackout
  '03': `<path fill="currentColor" stroke="none" d="M16 3c2.3 4.4 6 7 6 11.4a6 6 0 0 1-12 0C10 10 13.7 7.4 16 3Zm-3 10.9a3.2 3.2 0 0 0 3 3.2v-1.6c-1 .1-1.7-.6-1.7-1.6Z"/><path d="M8 17.5c-3.4 1-5.5 2.7-5.5 4.5 0 3.4 6 6 13.5 6s13.5-2.6 13.5-6c0-1.8-2.1-3.5-5.5-4.5M9 22c1.6.9 4.2 1.5 7 1.5s5.4-.6 7-1.5"/>`, // Ripple
  '04': `<path fill="currentColor" stroke="none" d="M5 10h22a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3Zm6 3a3 3 0 0 0 0 6h10a3 3 0 0 0 0-6Zm-5 2v2h2v-2Zm18 0v2h2v-2Z"/><ellipse cx="19" cy="16" rx="2.7" ry="1.6" fill="currentColor" stroke="none"/>`, // Rigid Line
  '17': `<path d="M7 3h12l6 6v20H7zM19 3v6h6M12 4v24"/><path d="M15.5 14H21m-5.5 4H21m-5.5 4H20"/><path d="M3.5 12h5m-5 7h5"/>`, // Margin
  '24': `<path d="M12 16C8 11 3 8 3 16c0 7 5 5 9 1m8-1c4-5 9-8 9 0 0 7-5 5-9 1m-5 2-4 7-1-3-4 .5m11-4.5 4 7 1-3 4 .5"/><path d="m16 12 4 4-4 4-4-4Z" fill="currentColor" stroke="none"/>`, // Halfway — laço
  '27': `<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M3.4 16.5 7 7.4a3.5 3.5 0 0 1 6.6 1.3v4.6a5 5 0 0 1 4.8 0V8.7A3.5 3.5 0 0 1 25 7.4l3.6 9.1A6.4 6.4 0 1 1 17.1 22h-2.2a6.4 6.4 0 1 1-11.5-5.5ZM5.5 20a4 4 0 1 0 8 0 4 4 0 0 0-8 0Zm13 0a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z"/>`, // Sight Line
  '28': `<path d="M10 17c3-4 5-8 6-13 2 6 4 10 7 13M16 4c2-1 6-.5 8 2-3 2-6 1-8-2"/><circle cx="9.5" cy="22" r="5.4" fill="currentColor" stroke="none"/><circle cx="23" cy="22" r="5.4" fill="currentColor" stroke="none"/>`, // Tandem — cerejas
  '06': `<path d="M3 11h15c5 0 8 3 8 8v1h-5v-1c0-2-1-3-3-3H3zm8 0V6m-4 0h8M3 9v9"/><path d="M23.5 22.5c-.7 1.5-2.8 3.1-2.8 4.6a2.8 2.8 0 0 0 5.6 0c0-1.5-2.1-3.1-2.8-4.6Z" fill="currentColor" stroke="none"/>`, // Inflow — torneira
  '07': `<path d="M16 3 29 16 16 29 3 16Z"/><path d="M9 16h14m-7-7v4m0 6v4"/><circle cx="16" cy="16" r="1.15" fill="currentColor" stroke="none"/>`, // Underpass — sinal de passagem
  '13': `<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M9 24 23 4a3.1 3.1 0 0 1 5 3.7L13 25l-7 4Zm12-13 4-4-1-1-4 4Z"/><path d="M25 7c-3-4-9-3-10 1-1 5 5 4 2 9-1.7 2.5-4 1-8 1-4 0-6 3-5 6"/>`, // Seams
  '22': `<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M4 4h4a2 2 0 0 0 4 0h2a2 2 0 0 0 4 0h2a2 2 0 0 0 4 0h4v4a2 2 0 0 0 0 4v2a2 2 0 0 0 0 4v2a2 2 0 0 0 0 4v4h-4a2 2 0 0 0-4 0h-2a2 2 0 0 0-4 0h-2a2 2 0 0 0-4 0H4v-4a2 2 0 0 0 0-4v-2a2 2 0 0 0 0-4v-2a2 2 0 0 0 0-4Zm5 5v14h14V9Z"/><path d="M12 19v-5h7v5z"/>`, // Perforate
  '23': `<g fill="currentColor" stroke="none"><path transform="rotate(-25 9 21)" d="M5 22v-4a4 4 0 0 1 8 0l-.7 4Zm.8 2h6.3l-.4 3a2.7 2.7 0 0 1-5.4 0Z"/><path transform="rotate(25 23 10)" d="M19 11V7a4 4 0 0 1 8 0l-.7 4Zm.8 2h6.3l-.4 3a2.7 2.7 0 0 1-5.4 0Z"/></g>`, // Stride
  '25': `<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M16 27 3 10c7-6.5 19-6.5 26 0Zm-1-4L8 9l-2 1.5Zm1-2 1.3-13h-2.6Zm1 2 9-12.5L24 9Z"/><circle cx="16" cy="27" r="2.3" fill="currentColor" stroke="none"/>`, // Slantwise
  '11': `<path fill="currentColor" stroke="none" d="M4 26v-5h9V10h8V5l9 7.5-9 7.5v-5h-3v11Z"/><circle cx="4" cy="13" r="1.5" fill="currentColor" stroke="none"/><path d="M4 7h5"/>`, // Skip Turn
  '08': `<path fill="currentColor" stroke="none" d="M3 5h10c4 0 7 3 7 7v2c0 2 1 3 3 3h6v4h-7c-3 0-6-3-6-6v-2c0-2-1-4-4-4H3Zm0 7h9v4c0 5 3 9 8 9v3H3Z"/><path d="M23 25h6m-5 4h4"/>`, // Cascade
  '10': `<path fill="currentColor" stroke="none" d="m6 16 20 4-1 5-20-4Zm5 0c1-2 2-4 2-6a4.2 4.2 0 1 1 8.2 1.6c-1 1.7-.7 3.8-.5 6.3Z"/><path d="M4 28h7m6 0h11"/><circle cx="14" cy="26" r="1.5" fill="currentColor" stroke="none"/>`, // Misprint
  '20': `<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M3 8c3-5 23-5 26 0l-1 5-6-1-.5-3h-11L10 12l-6 1Zm7 4h12l5 7v8H5v-8Zm6 2.7a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z"/><circle cx="16" cy="20" r="2.5" fill="currentColor" stroke="none"/>`, // Dial
  '21': `<path d="M3 9h4v14H3zm22 0h4v14h-4zM7 10l5 3 4-3 4 3 5-3M7 22l5-3 4 3 4-3 5 3m-13-9v6m4-9v12m4-9v6"/>`, // Wave — sanfona
  '26': `<path d="M3 13l26 7M4 11.8l-.7 2.7M28.7 18.7l-.7 2.8M16 16.5 10.8 26h10.4L16 16.5M7 27h18"/><circle cx="7.2" cy="9.2" r="3.4"/><circle cx="24.8" cy="13.8" r="3.4" fill="currentColor"/>`, // Odd Tracks — gangorra
  '29': `<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M4 16h24v12H4Zm6 3v2h12v-2Z"/><path d="m10 16-2-7 12-5 5 12m-13-4 2 1 3-4"/>`, // Split Vote
  '30': `<path fill="currentColor" fill-rule="evenodd" stroke="none" d="m6 27 5-20h10l5 20Zm4-4h12L19 9h-6Z"/><path d="m16 22 7-14"/><g fill="currentColor" stroke="none"><circle cx="6" cy="5" r="1.45"/><circle cx="16" cy="3" r="1.45"/><circle cx="26" cy="5" r="1.45"/></g>`, // Backbeat
  '12': `<path d="m12 7 1-4h6l1 4m-8 18 1 4h6l1-4"/><circle cx="16" cy="16" r="10"/><path d="M8 16h4l2-4 3 8 2-4h5"/>`, // Pulse Ring
});

export function catalogIcon(id) {
  if (!Object.hasOwn(shapes,id)) return '';
  return `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${shapes[id]}</svg>`;
}
