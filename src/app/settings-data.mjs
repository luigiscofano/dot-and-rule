import {validSavedKey} from './session.mjs';
import {normalizePersonalBests,mergePersonalBests} from './personal-bests.mjs';
import {normalizeActivityDays,mergeActivityDays} from './activity-streak.mjs';
import {dailyFromKey,dailyPuzzle,dailyStreak} from './daily-menu.mjs';
import {readBooklets} from './paper-booklets.mjs';

export const preferenceCopy=(key,lang)=>({
  'settings-system':['System','Sistema','Sistema','Système'],
  'settings-experience':['Experience','Experiência','Experiencia','Expérience'],
  'settings-sound':['Paper sounds','Sons de papel','Sonidos de papel','Sons du papier'],
  'settings-sound-help':['Subtle feedback on moves','Feedback discreto nas jogadas','Sonido suave al jugar','Un son discret lors des coups'],
  'settings-vibrate':['Vibration','Vibração','Vibración','Vibration'],
  'settings-vibrate-help':['Only on supported devices','Somente em aparelhos compatíveis','Solo en dispositivos compatibles','Seulement sur les appareils compatibles'],
  'settings-timer':['Game timer','Cronômetro das partidas','Cronómetro de partidas','Chronomètre des parties'],
  'settings-timer-help':['Show elapsed time during each attempt, without a time limit.','Exibe o tempo decorrido de cada tentativa, sem limite.','Muestra el tiempo transcurrido de cada intento, sin límite.','Affiche le temps écoulé de chaque tentative, sans limite.'],
  'settings-timer-label':['Elapsed time','Tempo decorrido','Tiempo transcurrido','Temps écoulé'],
  'settings-motion':['Reduce motion','Reduzir movimento','Reducir movimiento','Réduire les animations'],
  'settings-motion-help':['Also respects your device’s accessibility setting','Respeita também a acessibilidade do aparelho','Respeta también la accesibilidad del dispositivo','Respecte aussi les réglages de l’appareil'],
  'settings-data':['Data and progress','Dados e progresso','Datos y progreso','Données et progression'],
  'settings-data-help':['Your completions, personal bests and notebooks stay on this device. Save a backup to move them.','Suas conclusões, recordes e cadernos ficam neste aparelho. Crie uma cópia para transferi-los.','Tus conclusiones, récords y cuadernos quedan en este dispositivo. Guarda una copia para transferirlos.','Vos grilles résolues, records et carnets restent sur cet appareil. Enregistrez une copie pour les transférer.'],
  'settings-export':['Export','Exportar','Exportar','Exporter'],
  'settings-import':['Import','Importar','Importar','Importer'],
  'settings-backup-confirm':['Import completions, personal bests and notebooks? Existing progress and notebooks will be preserved. In-progress drafts are not imported.','Importar conclusões, recordes e cadernos? O progresso e os cadernos atuais serão preservados. Rascunhos em andamento não são importados.','¿Importar conclusiones, récords y cuadernos? Se conservarán los datos actuales. No se importan partidas en curso.','Importer les grilles résolues, records et carnets ? Les données actuelles seront préservées. Les parties en cours ne sont pas importées.'],
  'settings-backup-ok':['Backup imported.','Cópia importada.','Copia importada.','Copie importée.'],
  'settings-backup-invalid':['Could not import this backup. No data was changed.','Não foi possível importar a cópia. Nenhum dado foi alterado.','No se pudo importar la copia. No se cambiaron los datos.','Impossible d’importer cette copie. Aucune donnée modifiée.'],
  'settings-backup-save-error':['Could not save the backup on this device.','Não foi possível salvar a cópia neste aparelho.','No se pudo guardar la copia en el dispositivo.','Impossible d’enregistrer la copie sur cet appareil.'],
  'settings-install':['Install the app','Como instalar o aplicativo','Instalar la aplicación','Installer l’application'],
  'settings-install-ios':['iPhone: in Safari, tap Share → Add to Home Screen.','iPhone: no Safari, toque em Compartilhar → Adicionar à Tela de Início.','iPhone: en Safari, Compartir → Añadir a pantalla de inicio.','iPhone : dans Safari, Partager → Sur l’écran d’accueil.'],
  'settings-install-others':['Android/desktop: use the browser’s Install app option when offered.','Android/computador: use Instalar aplicativo no navegador quando disponível.','Android/ordenador: usa Instalar aplicación en el navegador cuando esté disponible.','Android/ordinateur : choisissez Installer l’application dans le navigateur si disponible.'],
  'progress-daily':['Daily puzzles','Desafios diários','Retos diarios','Défis du jour'],
  'progress-streak':['day streak','dias de sequência','días de racha','jours de suite'],
  'progress-today':['completed today','concluídos hoje','completados hoy','résolus aujourd’hui'],
  'progress-next':['Next level','Próxima fase','Próximo nivel','Niveau suivant'],
  'progress-all-done':['All complete','Tudo concluído','Todo completado','Tout terminé'],
  'progress-total':['Completed levels','Fases concluídas','Niveles resueltos','Niveaux résolus'],
})[key]?.[lang];

// Usa a mesma data e chave de desafios do calendário; não estima partidas.
export function dailyProgress(completed,games,date=new Date()){
  const items=games.map(game=>({game,...dailyStreak(completed,dailyPuzzle(date,game.id))}));
  return {today:items.filter(item=>item.solved).length,items};
}

const modes=new Set([true,'unassisted','assisted']);
const validKey=k=>typeof k==='string'&&validSavedKey(k);
const grade=mark=>mark==='unassisted'?3:mark==='assisted'?2:mark===true?1:0;

// O arquivo é deliberadamente limitado a dados declarativos, sem importar
// objetos de tabuleiro arbitrários nem preferências executáveis.
export function backupData(save,booklets){
  return {format:'dot-and-rule-backup',version:1,
    completed:Object.fromEntries(Object.entries(save.completed).filter(([k,v])=>validKey(k)&&modes.has(v))),
    personalBests:normalizePersonalBests(save.personalBests,validKey),
    activityDays:normalizeActivityDays(save.activityDays),
    booklets:JSON.parse(JSON.stringify(booklets))};
}
export function parseBackup(source){
  if(typeof source!=='string'||source.length>5_000_000)throw Error('invalid backup');
  const backup=JSON.parse(source);
  if(backup?.format!=='dot-and-rule-backup'||backup.version!==1||
    !backup.completed||typeof backup.completed!=='object'||Array.isArray(backup.completed)||
    !Array.isArray(backup.booklets?.books)||backup.booklets.books.length>2000)throw Error('invalid backup');
  const entries=Object.entries(backup.completed);
  if(entries.length>50000||entries.some(([k,v])=>!validKey(k)||!modes.has(v)))throw Error('invalid completion');
  const seenIds=new Set();
  for(const b of backup.booklets.books){
    if(!Number.isSafeInteger(b?.id)||b.id<1||seenIds.has(b.id)||typeof b.name!=='string'||
      b.name.length>72||!Array.isArray(b.keys)||b.keys.length>10000||!b.keys.every(k=>typeof k==='string')||
      ![1,2,4].includes(b.layout)||typeof b.filter!=='string')throw Error('invalid notebook');
    seenIds.add(b.id);
  }
  const books=readBooklets({getItem:()=>JSON.stringify(backup.booklets)});
  if(books.books.length!==backup.booklets.books.length||
      books.books.some((book,i)=>book.keys.length!==backup.booklets.books[i].keys.length))throw Error('invalid notebook key');
  const personalBests=normalizePersonalBests(backup.personalBests,validKey,{strict:true});
  return {...backup,personalBests,activityDays:normalizeActivityDays(backup.activityDays,{strict:true}),booklets:books};
}
export function mergeBackup(save,booklets,backup){
  const completed={...save.completed};
  for(const [k,mark] of Object.entries(backup.completed))if(grade(mark)>grade(completed[k]))completed[k]=mark;
  const books=booklets.books.map(book=>({...book,keys:[...book.keys]}));
  let id=books.reduce((max,book)=>Math.max(max,book.id),0);
  for(const incoming of backup.booklets.books){
    const equal=book=>book.name===incoming.name&&book.layout===incoming.layout&&book.filter===incoming.filter&&JSON.stringify(book.keys)===JSON.stringify(incoming.keys);
    if(!books.some(equal))books.push({...incoming,id:++id,keys:[...incoming.keys]});
  }
  return {completed,activityDays:mergeActivityDays(save.activityDays,backup.activityDays),personalBests:mergePersonalBests(save.personalBests,backup.personalBests,validKey),
    booklets:{active:booklets.active??books[0]?.id??null,books}};
}
export function downloadBackup(save,books){
  const url=URL.createObjectURL(new Blob([JSON.stringify(backupData(save,books),null,2)],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download='dot-and-rule-backup.json';
  link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

let soundContext;
export function moveFeedback(save){
  if(save.vibration&&typeof navigator.vibrate==='function')try{navigator.vibrate(12);}catch{}
  if(!save.sound)return;
  const Audio=globalThis.AudioContext??globalThis.webkitAudioContext;
  if(!Audio)return;
  try{
    soundContext??=new Audio();
    if(soundContext.state==='suspended')soundContext.resume().catch(()=>{});
    const osc=soundContext.createOscillator(),gain=soundContext.createGain(),now=soundContext.currentTime;
    osc.type='triangle';osc.frequency.setValueAtTime(440,now);
    osc.frequency.exponentialRampToValueAtTime(220,now+.035);
    gain.gain.setValueAtTime(.025,now);gain.gain.exponentialRampToValueAtTime(.0001,now+.045);
    osc.connect(gain).connect(soundContext.destination);osc.start(now);osc.stop(now+.05);
  }catch{}
}
