import { catalogIcon } from './catalog-icons.mjs';
import { wordmark } from './entrance.mjs';
import { usesCellCycle } from './cell-cycles.mjs';

const labels = {
  'try-first': [
    'First time? Try level 1.',
    'Primeira vez? Experimente a fase 1.',
    '¿Primera vez? Prueba el nivel 1.',
    'Première fois ? Essayez le niveau 1.'
  ],
  'share-result': [
    'Share result',
    'Compartilhar resultado',
    'Compartir resultado',
    'Partager le résultat'
  ],
  'share-no-spoilers': [
    'A card without revealing the puzzle.',
    'Um cartão sem revelar a solução.',
    'Una tarjeta sin revelar la solución.',
    'Une carte sans révéler la solution.'
  ],
  'share-copy': ['Copy text', 'Copiar texto', 'Copiar texto', 'Copier le texte'],
  'share-save': ['Save image', 'Salvar imagem', 'Guardar imagen', 'Enregistrer l’image'],
  'share-copied': ['Result copied.', 'Resultado copiado.', 'Resultado copiado.', 'Résultat copié.'],
  'share-error': [
    'Could not share. You can select and copy the text below.',
    'Não foi possível compartilhar. Selecione e copie o texto abaixo.',
    'No se pudo compartir. Selecciona y copia el texto de abajo.',
    'Impossible de partager. Sélectionnez et copiez le texte ci-dessous.'
  ],
  'share-solo': [
    'Solved without help',
    'Resolvido sem ajuda',
    'Resuelto sin ayuda',
    'Résolu sans aide'
  ],
  'share-help': [
    'Solved with help',
    'Resolvido com ajuda',
    'Resuelto con ayuda',
    'Résolu avec aide'
  ],
  'share-legacy': [
    'Solved · help not recorded',
    'Resolvido · ajuda não registrada',
    'Resuelto · ayuda no registrada',
    'Résolu · aide non enregistrée'
  ],
  'keys-help': [
    'Keyboard: arrows to move; 1–3 to place; 0 to erase; U undo, H hint, R restart.',
    'Teclado: setas para mover; 1–3 para marcar; 0 para apagar; U desfazer, H dica, R reiniciar.',
    'Teclado: flechas para mover; 1–3 para marcar; 0 para borrar; U deshacer, H pista, R reiniciar.',
    'Clavier : flèches pour bouger ; 1–3 pour marquer ; 0 pour effacer ; U annuler, H indice, R recommencer.'
  ],
  'keys-general': [
    'Keyboard: arrows to move; Enter to play; U undo, H hint, R restart.',
    'Teclado: setas para mover; Enter para jogar; U desfazer, H dica, R reiniciar.',
    'Teclado: flechas para mover; Intro para jugar; U deshacer, H pista, R reiniciar.',
    'Clavier : flèches pour bouger ; Entrée pour jouer ; U annuler, H indice, R recommencer.'
  ],
  'assist-short': [
    'Prevents a move that makes the puzzle impossible.',
    'Impede jogadas que tornam o tabuleiro impossível.',
    'Impide jugadas que hacen imposible el tablero.',
    'Empêche les coups qui rendent la grille impossible.'
  ]
};
export const playPolishCopy = (key, language) => labels[key]?.[language];
export const firstCampaign = (save, id, levels) =>
  !levels.some(({ number }) => {
    const key = id + ':' + number,
      session = save.sessions[key];
    return save.completed[key] || session?.undo?.length;
  });
export const boardWidth = ({ w, h }) =>
  Math.max(350, Math.min(660, 80 * Math.max(w ?? 4, h ?? w ?? 4) + 30));

// Os atalhos diretos respeitam o mesmo ciclo e passam pelo motor de validação.
// Só existem nos jogos em que o usuário pode escolher símbolos numa casa.
export function directKey(id, key) {
  if (!usesCellCycle(id) || !['0', '1', '2', '3'].includes(key)) return undefined;
  if (key === '0') return null;
  if (['31', '32'].includes(id)) return key === '3' && id === '31' ? undefined : Number(key);
  if (key === '3' && id !== '08') return undefined;
  return Number(key) - 1;
}
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
const category = { position: '#a52f1b', lines: '#346bac', patterns: '#ebbd43' };
const shareIcon =
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 16V3m-5 5 5-5 5 5M7 11H4v10h16V11h-3"/></svg>';
export { shareIcon };

export function shareText({ game, phase, mode, link }) {
  return `Dot and Rule. · ${game.title}\n${phase}\n${mode}\n${link}`;
}

// Exporta somente a identidade e o resultado; não inclui o mapa, a semente,
// o histórico de jogadas ou dados do armazenamento do navegador.
async function resultImage({ game, phase, mode }) {
  const color = category[game.group],
    fg = game.group === 'patterns' ? '#25231e' : '#fffdf6';
  const rawGlyph = await fetch(new URL('../../assets/ampersand.svg', import.meta.url)).then((r) => {
    if (!r.ok) throw Error('glyph');
    return r.text();
  });
  const glyph = new DOMParser()
    .parseFromString(rawGlyph, 'image/svg+xml')
    .querySelector('path')
    ?.getAttribute('d');
  if (!glyph) throw Error('glyph');
  const icon = catalogIcon(game.id)
    .replace('viewBox="0 0 32 32"', 'x="57" y="178" width="82" height="82" viewBox="0 0 32 32"')
    .replaceAll('currentColor', fg);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="780" height="440" viewBox="0 0 780 440"><rect width="780" height="440" fill="#fffdf6"/><rect x="18" y="18" width="744" height="404" rx="18" stroke="#ded8c9" fill="none"/><g font-family="Georgia, serif" font-weight="bold" fill="#25231e"><text x="46" y="84" font-size="48">Dot</text><svg x="127" y="49" width="37" height="45" viewBox="-0.94 -14.97 15.67 18.93"><path fill="#a52f1b" d="${esc(glyph)}"/></svg><text x="170" y="84" font-size="48">Rule<tspan fill="#a52f1b">.</tspan></text><text x="175" y="209" font-size="36">${esc(game.title)}</text></g><g fill="#6d675d" font-family="Arial,sans-serif"><text x="48" y="108" font-size="18">Pencil Puzzles</text><text x="175" y="243" font-size="20">${esc(phase)}</text><text x="46" y="373" font-size="17">© 2026 Luigi Scofano de Araujo</text></g><path d="M46 128H734 M46 132H734" stroke="#c9c5ba"/><rect x="46" y="165" width="104" height="104" rx="19" fill="${color}"/>${icon}<circle cx="69" cy="314" r="18" fill="none" stroke="#a52f1b" stroke-width="2"/><path d="m60 314 6 6 12-13" fill="none" stroke="#a52f1b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="102" y="322" fill="#25231e" font-family="Arial,sans-serif" font-weight="bold" font-size="25">${esc(mode)}</text></svg>`;
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = 780;
    canvas.height = 440;
    canvas.getContext('2d').drawImage(image, 0, 0);
    return await new Promise((resolve, reject) =>
      canvas.toBlob(
        (blob) =>
          blob
            ? resolve(new File([blob], 'dot-and-rule-result.png', { type: 'image/png' }))
            : reject(Error('PNG')),
        'image/png'
      )
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}
export function openShareResult({ game, phase, mode, link, t, opener }) {
  if (document.querySelector('.share-result-dialog[open]')) return;
  const text = shareText({ game, phase, mode, link });
  const dialog = document.createElement('dialog');
  dialog.className = 'share-result-dialog';
  dialog.setAttribute('aria-labelledby', 'share-result-title');
  dialog.innerHTML = `<header><h2 id="share-result-title" tabindex="-1">${t('share-result')}</h2><button type="button" data-close aria-label="${t('close')}">×</button></header><p>${t('share-no-spoilers')}</p><article class="share-result-card"><div class="share-brand">${wordmark()}<span lang="en">Pencil Puzzles</span></div><div class="share-game"><span class="share-emblem" data-category="${game.group}">${catalogIcon(game.id)}</span><div><strong>${esc(game.title)}</strong><span>${esc(phase)}</span></div></div><strong class="share-mode"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m7 12 3 3 7-7"/></svg>${esc(mode)}</strong><small>© 2026 Luigi Scofano de Araujo</small></article><div class="share-actions"><button type="button" class="primary" data-share>${shareIcon}${t('share-result')}</button><button type="button" data-copy>${t('share-copy')}</button></div><textarea class="share-fallback" hidden readonly aria-label="${t('share-copy')}">${esc(text)}</textarea><div class="share-status" role="status"></div>`;
  document.body.append(dialog);
  const imagePromise = resultImage({ game, phase, mode }).catch(() => null);
  const fallback = (message) => {
    dialog.querySelector('.share-status').textContent = message;
    const area = dialog.querySelector('textarea');
    area.hidden = false;
    area.select();
  };
  const download = (file) => {
    const u = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = u;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  };
  dialog.querySelector('[data-share]').addEventListener('click', async () => {
    const file = await imagePromise;
    try {
      if (navigator.share && file && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text });
        return;
      }
      if (file) {
        download(file);
        return;
      }
      if (navigator.share) {
        await navigator.share({ text });
        return;
      }
      fallback(t('share-error'));
    } catch (e) {
      if (e.name !== 'AbortError') {
        if (file) download(file);
        else fallback(t('share-error'));
      }
    }
  });
  dialog.querySelector('[data-copy]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      dialog.querySelector('.share-status').textContent = t('share-copied');
    } catch {
      fallback(t('share-error'));
    }
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener(
    'close',
    () => {
      dialog.remove();
      opener?.focus({ preventScroll: true });
    },
    { once: true }
  );
  dialog.showModal();
  dialog.querySelector('h2').focus({ preventScroll: true });
}
