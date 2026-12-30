// Entrega a marcação já construída à impressão nativa e remove a folha temporária.
import { printablePhase } from './print-publications.mjs';

const printCSS = [
  '.paper-print { display:none }',
  '@page { size:A4; margin:14mm }',
  '@media print {',
  'html:has(body.paper-print-active), body.paper-print-active { background:#fff!important; color:#000!important; margin:0!important; color-scheme:light; display:block!important; height:auto!important; overflow:visible!important }',
  'body.paper-print-active > :not(.paper-print) { display:none!important }',
  'body.paper-print-active > .paper-print { display:block; color:#000; background:#fff; font:12pt/1.45 Arial,sans-serif }',
  '.paper-print-sheet { break-inside:avoid; color:#000; background:#fff }',
  '.paper-print-sheet + .paper-print-sheet { break-before:page; page-break-before:always }',
  '.paper-print-sheet h1 { font:700 26pt Georgia,serif; margin:4mm 0; color:#000 }',
  '.paper-print-kicker { font:700 10pt Arial,sans-serif; letter-spacing:.06em; text-transform:uppercase }',
  '.paper-print-rules { max-width:160mm; margin:0 0 6mm }',
  '.paper-print-sheet svg { display:block; width:135mm; max-width:100%; max-height:175mm; margin:0 0 6mm }',
  '.paper-print-page { break-inside:avoid; background:#fff; color:#000 }',
  '.paper-print-page + .paper-print-page { break-before:page }',
  '.paper-print-page[data-per-page="2"], .paper-print-page[data-per-page="4"] { display:grid; gap:5mm }',
  '.paper-print-page[data-per-page="4"] { grid-template-columns:repeat(2,minmax(0,1fr)) }',
  '.paper-print-page[data-per-page]:not([data-per-page="1"]) .paper-print-sheet { break-before:auto; page-break-before:auto; border:1px solid #999; padding:3mm }',
  '.paper-print-page[data-per-page]:not([data-per-page="1"]) h1 { font-size:15pt; margin:1mm 0 }',
  '.paper-print-page[data-per-page]:not([data-per-page="1"]) p { font-size:9pt; line-height:1.25; margin:0 0 2mm }',
  '.paper-print-page[data-per-page]:not([data-per-page="1"]) svg { width:min(78mm,100%); max-height:75mm; margin:0 auto 2mm }',
  '.paper-print-credit { font-size:9pt }',
  '.magazine-cover { height:245mm; padding:7mm 4mm 5mm; box-sizing:border-box; display:flex; flex-direction:column; justify-content:space-between; print-color-adjust:exact; --red:#a52f1b }',
  '.edition-brand { display:grid; justify-items:center; color:#000; gap:2mm; border:0; padding:0 }',
  '.edition-brand .brand { font-size:31pt; color:#000 }',
  '.edition-brand > span:last-child { font:12pt Georgia,serif; letter-spacing:.1em }',
  '.edition-cover-title { border-top:1px solid #b5b5b5; padding-top:12mm }',
  '.edition-cover-title h1 { font:700 36pt/1.08 Georgia,serif; margin:3mm 0; overflow-wrap:anywhere }',
  '.edition-kicker { font:700 10pt Arial,sans-serif; text-transform:uppercase; letter-spacing:.08em }',
  '.edition-cover-title p { margin:2mm 0; font-size:11pt }',
  '.edition-cover-art { display:block; width:100%; max-height:92mm; margin:0 auto }',
  '.magazine-cover-credit { color:#000; font:9pt/1.5 Arial,sans-serif; border:0; display:block; padding:0 }',
  '.magazine-rules { --ink:#000; --red:#111; --paper:#fff; --fine:#999; --wash:#eee; --structure:#888; --fade:#555; --rule-link:#000; --rule-positive:#000; --rule-good-wash:#fff; --rule-bad-wash:#fff; --rule-link-wash:#fff; box-sizing:border-box; height:256mm; display:flex; flex-direction:column; font:9pt/1.23 Arial,sans-serif; print-color-adjust:exact }',
  '.magazine-rules > h2 { font:700 21pt Georgia,serif; margin:0 0 3mm; border-bottom:1px solid #999; padding-bottom:2mm }',
  '.magazine-rules > h2 small { font:10pt Arial,sans-serif; float:right }',
  '.edition-rule-grid { flex:1; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); grid-template-rows:repeat(5,minmax(0,1fr)); column-gap:6mm; min-height:0 }',
  '.edition-rule { min-width:0; min-height:0; display:flex; flex-direction:column; border-bottom:1px solid #ddd; padding:2mm 0 1.5mm; break-inside:avoid }',
  '.edition-rule h3 { font:700 13pt Georgia,serif; margin:0 0 1mm }',
  '.edition-rule p { font:8.5pt/1.24 Arial,sans-serif; margin:0 0 1mm }',
  '.edition-rule-diagrams { flex:1; min-height:0; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:2mm; align-items:center }',
  '.edition-rule-diagrams figure { display:flex; flex-direction:column; align-items:center; margin:0; min-width:0; min-height:0; height:100% }',
  '.edition-rule-diagrams figcaption { font:700 10pt/1 Arial,sans-serif; margin:0 }',
  '.edition-rule-diagrams svg { display:block; width:100%; height:0; flex:1; max-height:38mm; background:#fff; overflow:visible }',
  '.paper-puzzle-count { font:700 12pt/1.2 Arial,sans-serif; margin:1mm 0 2mm }',
  '.magazine-page { position:relative; padding-bottom:8mm; box-sizing:border-box }',
  '.magazine-page-number { grid-column:1/-1; display:block; color:#000; border:0; padding:0; text-align:right; font-size:9pt; margin-top:3mm }',
  '.magazine-answer-title { grid-column:1/-1; font:700 18pt Georgia,serif; margin:0 }',
  '.paper-print-page.magazine-answers[data-per-page] .paper-print-sheet { padding:2mm; border:0; margin:0 }',
  '.paper-print-page.magazine-answers[data-per-page] .paper-print-sheet svg { width:60mm; max-width:100%; max-height:60mm; margin:0 auto }',
  '.paper-print-page.magazine-answers[data-per-page] .paper-print-sheet h1 { font-size:11pt; margin:1mm 0 }',
  '.paper-print-page.magazine-answers[data-per-page] .paper-print-kicker { font-size:8pt }',
  '.paper-print-page.magazine-puzzles[data-per-page="4"] .paper-print-sheet svg { max-height:68mm }',
  '.magazine-puzzles .paper-print-sheet svg,.magazine-answers .paper-print-sheet svg { background:#fff }',
  '}'
].join('\n');

export function printPhase(key, level, language) {
  return printSheets(printablePhase(key, level, language));
}

export function printSheets(markup) {
  if (!markup) return false;
  document.querySelector('body > .paper-print')?.remove();
  const paper = document.createElement('section');
  paper.className = 'paper-print';
  paper.innerHTML = '<style>' + printCSS + '</style>' + markup;
  document.body.append(paper);
  document.body.classList.add('paper-print-active');
  const clean = () => {
    paper.remove();
    document.body.classList.remove('paper-print-active');
  };
  window.addEventListener('afterprint', clean, { once: true });
  try {
    window.print();
  } catch {
    window.removeEventListener('afterprint', clean);
    clean();
    return false;
  }
  return true;
}
