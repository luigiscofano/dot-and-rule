// Textos localizados das páginas de progresso e cadernos, mantidos nos quatro idiomas.
const labels = {
  'hub-progress': ['Progress', 'Progresso', 'Progreso', 'Progression'],
  'hub-paper': ['On Paper', 'No Papel', 'En papel', 'Sur papier'],
  'progress-intro': [
    'See how far you’ve come.',
    'Veja onde você chegou.',
    'Mira tu avance.',
    'Suivez votre progression.'
  ],
  'progress-rhythm': ['Your rhythm', 'Seu ritmo', 'Tu ritmo', 'Votre rythme'],
  'progress-week': [
    'Last seven days',
    'Últimos sete dias',
    'Últimos siete días',
    'Sept derniers jours'
  ],
  'progress-day-played': [
    'Victory recorded',
    'Vitória registrada',
    'Victoria registrada',
    'Victoire enregistrée'
  ],
  'progress-day-empty': [
    'No victory recorded',
    'Sem vitória registrada',
    'Sin victoria registrada',
    'Aucune victoire enregistrée'
  ],
  'progress-campaign-count': ['levels', 'fases', 'niveles', 'niveaux'],
  'progress-campaign': ['Your campaign', 'Sua campanha', 'Tu campaña', 'Votre campagne'],
  'progress-daily-today': [
    'Today’s challenges',
    'Desafios de hoje',
    'Retos de hoy',
    'Défis du jour'
  ],
  'progress-of': ['of', 'de', 'de', 'sur'],
  'app-streak': ['Your streak', 'Sua sequência', 'Tu racha', 'Votre série'],
  'app-day': ['day', 'dia', 'día', 'jour'],
  'app-days': ['days', 'dias', 'días', 'jours'],
  'single-streak': ['day streak', 'dia de sequência', 'día de racha', 'jour de suite'],
  'app-streak-explain': [
    'Solve any puzzle each day to keep your streak.',
    'Resolva qualquer puzzle a cada dia para manter a sequência.',
    'Resuelve cualquier puzzle cada día para mantener tu racha.',
    'Résolvez une grille chaque jour pour maintenir votre série.'
  ],
  'app-streak-done': [
    'Today is complete',
    'Hoje concluído',
    'Hoy completado',
    'Aujourd’hui terminé'
  ],
  'app-streak-pending': [
    'Solve a puzzle today',
    'Resolva um puzzle hoje',
    'Resuelve un puzzle hoy',
    'Résolvez une grille aujourd’hui'
  ],
  'progress-overall': [
    'Overall progress',
    'Progresso geral',
    'Progreso general',
    'Progression générale'
  ],
  'progress-individual': [
    'Progress by game',
    'Progresso por jogo',
    'Progreso por juego',
    'Progression par jeu'
  ],
  'progress-daily-summary': [
    'Daily challenges completed today',
    'Desafios diários concluídos hoje',
    'Retos diarios completados hoy',
    'Défis du jour résolus aujourd’hui'
  ],
  'progress-solved': ['Solved', 'Concluídas', 'Resueltos', 'Résolus'],
  'progress-solo': ['Without help', 'Sem ajuda', 'Sin ayuda', 'Sans aide'],
  'progress-help': ['With help', 'Com ajuda', 'Con ayuda', 'Avec aide'],
  'progress-legacy': [
    'Help not recorded',
    'Assistência não registrada',
    'Ayuda no registrada',
    'Aide non enregistrée'
  ],
  'progress-reorder': ['Reorder', 'Reorganizar', 'Reordenar', 'Réorganiser'],
  'progress-reorder-help': [
    'Drag the handles or use the arrows to change the order of games.',
    'Arraste pelas alças ou use as setas para mudar a ordem dos jogos.',
    'Arrastra los controles o usa las flechas para cambiar el orden de los juegos.',
    'Faites glisser les poignées ou utilisez les flèches pour modifier l’ordre des jeux.'
  ],
  'progress-order-reset': ['Menu order', 'Ordem do menu', 'Orden del menú', 'Ordre du menu'],
  'progress-order-save': ['Save order', 'Salvar ordem', 'Guardar orden', 'Enregistrer l’ordre'],
  'progress-order-error': [
    'Could not save the order.',
    'Não foi possível salvar a ordem.',
    'No se pudo guardar el orden.',
    'Impossible d’enregistrer l’ordre.'
  ],
  'progress-up': ['Move up', 'Mover para cima', 'Mover arriba', 'Monter'],
  'progress-down': ['Move down', 'Mover para baixo', 'Mover abajo', 'Descendre'],
  'progress-drag': [
    'Drag to reorder',
    'Arrastar para reorganizar',
    'Arrastrar para reordenar',
    'Glisser pour réorganiser'
  ],
  'progress-all': [
    'All difficulties',
    'Todas as dificuldades',
    'Todas las dificultades',
    'Toutes les difficultés'
  ],
  'paper-hub-intro': [
    'Print and play at your own pace.',
    'Imprima e jogue no seu ritmo.',
    'Imprime y juega a tu ritmo.',
    'Imprimez et jouez à votre rythme.'
  ],
  'paper-intro': [
    'Build a puzzle booklet to print and solve in pencil.',
    'Monte seu caderno de puzzles para imprimir e resolver a lápis.',
    'Prepara un cuaderno de puzzles para imprimir y resolver con lápiz.',
    'Composez un carnet de grilles à imprimer et à résoudre au crayon.'
  ],
  'paper-answers': [
    'Answers on separate pages',
    'Gabaritos em páginas separadas',
    'Soluciones en páginas separadas',
    'Solutions sur des pages séparées'
  ],
  'paper-booklet': ['Your booklet', 'Seu caderno', 'Tu cuaderno', 'Votre carnet'],
  'paper-preview': ['Preview sheets', 'Visualizar folhas', 'Vista previa', 'Aperçu des grilles'],
  'paper-print': [
    'Print or save as PDF',
    'Imprimir ou salvar em PDF',
    'Imprimir o guardar en PDF',
    'Imprimer ou enregistrer en PDF'
  ],
  'paper-error': [
    'Could not prepare the booklet.',
    'Não foi possível preparar o caderno.',
    'No se pudo preparar el cuaderno.',
    'Impossible de préparer le carnet.'
  ],
  'paper-name': ['Booklet name', 'Nome do caderno', 'Nombre del cuaderno', 'Nom du carnet'],
  'paper-books': ['My booklets', 'Meus cadernos', 'Mis cuadernos', 'Mes carnets'],
  'paper-no-books': [
    'No booklets yet. Create one to start.',
    'Nenhum caderno ainda. Crie um para começar.',
    'Todavía no hay cuadernos. Crea uno para empezar.',
    'Aucun carnet pour le moment. Créez-en un pour commencer.'
  ],
  'paper-cancel': ['Cancel', 'Cancelar', 'Cancelar', 'Annuler'],
  'paper-delete': ['Delete booklet', 'Excluir caderno', 'Eliminar cuaderno', 'Supprimer le carnet'],
  'paper-delete-detail': [
    'This will delete this booklet and its saved levels. Your game progress will not change.',
    'Isso exclui este caderno e as fases nele guardadas. Seu progresso nos jogos não será alterado.',
    'Esto eliminará el cuaderno y sus niveles guardados. Tu progreso no cambiará.',
    'Ce carnet et ses niveaux enregistrés seront supprimés. Votre progression restera intacte.'
  ],
  'paper-content': [
    'Booklet contents',
    'Conteúdo do caderno',
    'Contenido del cuaderno',
    'Contenu du carnet'
  ],
  'paper-print-options': [
    'Print settings',
    'Opções de impressão',
    'Opciones de impresión',
    'Options d’impression'
  ],
  'paper-level-count': ['Levels', 'Fases', 'Niveles', 'Niveaux'],
  'paper-new': ['Create a booklet', 'Criar caderno', 'Crear cuaderno', 'Créer un carnet'],
  'paper-layout': ['Puzzles per page', 'Jogos por página', 'Juegos por página', 'Grilles par page'],
  'paper-filter': [
    'Include in preview and PDF',
    'Incluir na prévia e no PDF',
    'Incluir en la vista previa y el PDF',
    'Inclure dans l’aperçu et le PDF'
  ],
  'paper-all': ['All games', 'Todos os jogos', 'Todos los juegos', 'Tous les jeux'],
  'paper-game': ['Game', 'Jogo', 'Juego', 'Jeu'],
  'paper-add': ['Add level', 'Adicionar fase', 'Añadir nivel', 'Ajouter un niveau'],
  'paper-up': ['Move level up', 'Subir fase', 'Subir nivel', 'Monter le niveau'],
  'paper-down': ['Move level down', 'Descer fase', 'Bajar nivel', 'Descendre le niveau'],
  'paper-remove': ['Remove level', 'Remover fase', 'Quitar nivel', 'Retirer le niveau'],
  'paper-empty': [
    'Choose a game and level to start.',
    'Escolha um jogo e uma fase para começar.',
    'Elige un juego y un nivel para empezar.',
    'Choisis un jeu et un niveau pour commencer.'
  ],
  'paper-duplicate': [
    'This level is already in the booklet.',
    'Essa fase já está no caderno.',
    'Este nivel ya está en el cuaderno.',
    'Ce niveau est déjà dans le carnet.'
  ],
  'paper-unsaved': [
    'Changes could not be saved on this device.',
    'Não foi possível salvar as alterações neste dispositivo.',
    'No se pudieron guardar los cambios en este dispositivo.',
    'Impossible d’enregistrer les modifications sur cet appareil.'
  ],
  'paper-tab-ready': [
    'Ready-made booklets',
    'Cadernos prontos',
    'Cuadernos preparados',
    'Carnets prêts'
  ],
  'paper-shelf': ['My shelf', 'Minha estante', 'Mi estantería', 'Ma bibliothèque'],
  'paper-edit': ['Edit booklet', 'Editar caderno', 'Editar cuaderno', 'Modifier le carnet'],
  'paper-back': ['My booklets', 'Meus cadernos', 'Mis cuadernos', 'Mes carnets'],
  'paper-make': [
    'Build your booklet',
    'Monte seu caderno',
    'Prepara tu cuaderno',
    'Composez votre carnet'
  ],
  'paper-add-many': [
    'Add one or several levels',
    'Adicionar uma ou várias fases',
    'Añadir uno o varios niveles',
    'Ajouter une ou plusieurs grilles'
  ],
  'paper-until': ['Through level', 'Até a fase', 'Hasta el nivel', 'Jusqu’au niveau'],
  'paper-only-level': [
    'Just this level',
    'Só esta fase',
    'Solo este nivel',
    'Cette grille uniquement'
  ],
  'paper-special': [
    'Special editions',
    'Edições especiais',
    'Ediciones especiales',
    'Éditions spéciales'
  ],
  'paper-by-game': ['By game', 'Por jogo', 'Por juego', 'Par jeu'],
  'paper-explore': [
    'Explore ready-made magazines',
    'Explore as revistas prontas',
    'Explora las revistas preparadas',
    'Découvrez les revues prêtes'
  ],
  'paper-magazine-open': ['Open', 'Abrir', 'Abrir', 'Ouvrir'],
  'paper-preview-print': [
    'Preview and print',
    'Ver prévia e imprimir',
    'Ver e imprimir',
    'Aperçu et impression'
  ],
  'paper-range-invalid': [
    'Select a valid range.',
    'Selecione um intervalo válido.',
    'Selecciona un intervalo válido.',
    'Choisissez une plage valide.'
  ],
  'paper-added': ['Levels added', 'Fases adicionadas', 'Niveles añadidos', 'Grilles ajoutées'],
  'paper-partial': [
    'Repeated levels were skipped.',
    'Fases repetidas foram ignoradas.',
    'Se omitieron niveles repetidos.',
    'Les doublons ont été ignorés.'
  ],
  'paper-position': ['Positions', 'Posições', 'Posiciones', 'Positions'],
  'paper-lines': ['Lines', 'Traços', 'Trazos', 'Tracés'],
  'paper-patterns': ['Patterns', 'Padrões', 'Patrones', 'Motifs'],
  'paper-all-categories': ['All', 'Todos', 'Todos', 'Tous'],
  'paper-puzzle': ['Puzzle', 'Jogo', 'Juego', 'Grille'],
  'paper-puzzles': ['Puzzles', 'Jogos', 'Juegos', 'Grilles'],
  'paper-print-summary': [
    'Print preview',
    'Prévia para impressão',
    'Vista de impresión',
    'Aperçu avant impression'
  ],
  'paper-excluded': [
    'Not included in this preview',
    'Fora desta prévia',
    'Fuera de esta vista previa',
    'Absent de cet aperçu'
  ]
};

export const hubExtraCopy = (key, language) => labels[key]?.[language];
