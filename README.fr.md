**[Jouer sur mobile](https://luigiscofano.github.io/dot-and-rule/)** · **[Jouer sur ordinateur](https://luigiscofano.github.io/dot-and-rule/)**

Jouez dans le navigateur, sans compte. Sur iPhone, ouvrez Safari ; pour installer, touchez Partager → Sur l’écran d’accueil.

<p align="center"><img src="assets/wordmark.svg" width="350" alt="Dot and Rule."></p>

[English](README.md) · [Português brasileiro](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md)

# Dot & Rule.

Collection éditoriale de logique visuelle, de déduction et de reconnaissance de motifs. **Luigi Scofano de Araujo.**

[![Tandem · Captures réelles](docs/galeria/jogos/28-desktop-light.webp)](docs/galeria/jogos/28-desktop-light.webp)

La référence approuvée contient 145 plateaux. L’application relie 29 moteurs à dix plateaux de campagne par jeu et quatre niveaux avec graine (Facile, Moyen, Difficile et Très difficile ; [comment la difficulté est vérifiée](docs/engenharia/dificuldade-muito-dificil.md)). Un plateau jouable peut rester candidat pour la difficulté.

Les nouvelles parties Très difficile sont comparées au niveau 10 de chaque jeu selon la taille du plateau et la complexité des indices ou des trajets.

Le dépôt n’est pas déployé publiquement.

[Jouez en local](#play) · [Collection de jeux](#games) · [Livres](#books) · [Guides et vérification](#verification)

<a id="play"></a>
## Jouez en local

Exécutez la commande depuis une copie du dépôt et ouvrez l’adresse locale. Sous Windows, utilisez `py` au lieu de `python3`. Jouez sans compte, configuration ni données personnelles.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

[http://127.0.0.1:8765/](http://127.0.0.1:8765/)

<details>
<summary>Interface, langues, installation et thèmes</summary>

La progression reste dans le navigateur. Sur localhost ou HTTPS, utilisez l’installation si elle est disponible ; dans Safari sur iPhone, Partager → Sur l’écran d’accueil. Une première visite complète est requise avant le jeu hors ligne.

L’anglais est la langue initiale ; le portugais brésilien, l’espagnol et le français sont disponibles. La marque et les noms des jeux ne changent pas. Les thèmes clair et sombre ont leurs palettes. Navigation et libellés ne dépendent ni de la langue ni de la couleur.

L’application s’ouvre sur le menu, pas sur un plateau. Choisissez un style ou parcourez tous les jeux, puis sélectionnez un titre. Le bouton Menu revient au catalogue sans effacer la progression. L’ouverture respecte la préférence de réduction des animations. Le logo complet reste visible un instant avant de laisser place au menu.

Le mode libre est le mode par défaut. Activez Mode assisté dans le jeu pour bloquer un coup qui rend le plateau impossible à résoudre, sans révéler la solution. Si la vérification ne permet pas de conclure, le jeu le signale. Indice, Annuler et Rétablir restent des commandes distinctes.

[Mode hors ligne](docs/engenharia/pwa.md)

Utilisez Retour au menu pour changer de jeu. Le niveau aléatoire se trouve à côté du sélecteur de campagne. Une animation discrète confirme la victoire et révèle les flèches du niveau précédent et suivant.

Dans la campagne, un contour plein signale une victoire sans mode assisté, un contour pointillé son utilisation, et une simple coche une victoire ancienne dont le mode est inconnu. L’état de réussite figure sur le bouton du niveau, sans légende séparée dans le jeu.

</details>

<a id="games"></a>
## Collection de jeux

<details>
<summary>01 · Mirror Line</summary>

**Position. Symétrie perpendiculaire**

**Règles et objectif:** Marquez le reflet de chaque point imprimé de l’autre côté de l’axe rouge.

**Symboles et indices:** Axe rouge : miroir ; points sombres : source imprimée ; nouveaux points : reflet.

**Commandes:** Touchez plusieurs fois : marque → × (note) → vide. Touchez une case pour la marquer. Le point imprimé et son reflet doivent être à la même distance de l’axe. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Tracez une perpendiculaire à l’axe. Reportez la même distance de l’autre côté ; ne tournez pas le motif.

**Erreur courante:** Ne tournez pas toute la figure ; seul l’écart perpendiculaire change de côté.

**Stratégie avancée:** Sur un axe diagonal, un point réfléchi peut changer de ligne et de colonne. Comparez les distances perpendiculaires et commencez par les points les plus proches de l’axe.

**Progression:** Un axe diagonal empêche de comparer simplement une colonne à la fois.

[![Diagramme indépendant d’entraînement: Mirror Line](docs/edition/01-mirror-line/practice.png)](docs/edition/01-mirror-line/practice.png)

<a href="docs/galeria/jogos/01-desktop-light.webp"><img src="docs/galeria/jogos/01-desktop-light.webp" width="225" alt="Mirror Line · Captures réelles"></a>
<a href="docs/galeria/jogos/01-mobile-dark.webp"><img src="docs/galeria/jogos/01-mobile-dark.webp" width="225" alt="Mirror Line · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | points d’origine | |
|---|---|---:|---|
| 01 | 4 × 4 | 3 | Référence |
| 02 | 4 × 4 | 4 | Plateau avec graine |
| 03 | 4 × 4 | 5 | Référence |
| 04 | 4 × 4 | 5 | Plateau avec graine |
| 05 | 5 × 5 | 7 | Référence |
| 06 | 6 × 6 | 9 | Plateau avec graine |
| 07 | 6 × 6 | 11 | Référence |
| 08 | 7 × 7 | 11 | Plateau avec graine |
| 09 | 7 × 7 | 15 | Référence |
| 10 | 8 × 8 | 16 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | points d’origine | |
|---|---|---:|---|
| Facile | 4 × 4 | 4 |  |
| Moyen | 6 × 6 | 9 |  |
| Difficile | 8 × 8 | 16 |  |

[Manuel PDF](docs/edition/01-mirror-line/manual.pdf) · [README](docs/edition/01-mirror-line/README.md) · [Code](src/logic/prints.mjs)

</details>

<details>
<summary>02 · Blackout</summary>

**Position. Comparaison et annulation**

**Règles et objectif:** Marquez les cases qui portent un point sur une seule des deux impressions. Deux points qui coïncident s’annulent.

**Symboles et indices:** Feuilles supérieures : entrées ; feuille du bas : cases qui diffèrent.

**Commandes:** Touchez plusieurs fois : marque → × (note) → vide. Comparez les impressions ligne par ligne, puis touchez les cases différentes sur la grille du bas. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Comparez la même position sur les deux feuilles. Deux marques s’annulent ; seule une différence laisse une trace.

**Erreur courante:** Un point sur les deux feuilles laisse la case correspondante vide.

**Stratégie avancée:** Si les impressions se ressemblent, examinez une bande horizontale à la fois. Ne comptez les marques de la bande qu’après avoir annulé les coïncidences par paires.

**Progression:** Des impressions plus grandes et davantage de coïncidences compliquent la comparaison d’un coup d’œil.

[![Diagramme indépendant d’entraînement: Blackout](docs/edition/02-blackout/practice.png)](docs/edition/02-blackout/practice.png)

<a href="docs/galeria/jogos/02-desktop-light.webp"><img src="docs/galeria/jogos/02-desktop-light.webp" width="225" alt="Blackout · Captures réelles"></a>
<a href="docs/galeria/jogos/02-mobile-dark.webp"><img src="docs/galeria/jogos/02-mobile-dark.webp" width="225" alt="Blackout · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | marques communes | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 4 × 4 | 2 | Plateau avec graine |
| 03 | 4 × 4 | 4 | Référence |
| 04 | 4 × 4 | 4 | Plateau avec graine |
| 05 | 5 × 5 | 7 | Référence |
| 06 | 6 × 6 | 9 | Plateau avec graine |
| 07 | 6 × 6 | 11 | Référence |
| 08 | 6 × 6 | 11 | Plateau avec graine |
| 09 | 7 × 7 | 14 | Référence |
| 10 | 8 × 8 | 23 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | marques communes | |
|---|---|---:|---|
| Facile | 4 × 4 | 4 |  |
| Moyen | 6 × 6 | 11 |  |
| Difficile | 8 × 8 | 25 |  |

[Manuel PDF](docs/edition/02-blackout/manual.pdf) · [README](docs/edition/02-blackout/README.md) · [Code](src/logic/prints.mjs)

</details>

<details>
<summary>03 · Ripple</summary>

**Position. Distance et exclusion**

**Règles et objectif:** Trouvez les points cachés. Chaque indice donne la distance jusqu’au point le plus proche, en passant par les côtés, même sur les indices.

**Symboles et indices:** Nombres : distances au point le plus proche ; croix : cases impossibles ; compteur : points trouvés.

**Commandes:** Touchez plusieurs fois : marque → × (note) → vide. Un point ne peut pas être plus proche d’un indice que la distance indiquée. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Comptez la distance par lignes et colonnes, sans diagonale. Comparez les positions possibles les plus proches de chaque indice chiffré.

**Erreur courante:** Un indice n’est ni un mur ni une case où placer un point caché.

**Stratégie avancée:** Un grand indice exclut toute case plus proche que son nombre. Croisez ces zones interdites avant de chercher un point satisfaisant deux indices à la fois.

**Progression:** Les bandes de distance superposées exigent de combiner les déductions de plusieurs indices.

[![Diagramme indépendant d’entraînement: Ripple](docs/edition/03-ripple/practice.png)](docs/edition/03-ripple/practice.png)

<a href="docs/galeria/jogos/03-desktop-light.webp"><img src="docs/galeria/jogos/03-desktop-light.webp" width="225" alt="Ripple · Captures réelles"></a>
<a href="docs/galeria/jogos/03-mobile-dark.webp"><img src="docs/galeria/jogos/03-mobile-dark.webp" width="225" alt="Ripple · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | points cachés | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 4 × 4 | 3 | Plateau avec graine |
| 03 | 4 × 4 | 3 | Référence |
| 04 | 5 × 5 | 3 | Plateau avec graine |
| 05 | 5 × 5 | 4 | Référence |
| 06 | 5 × 5 | 4 | Plateau avec graine |
| 07 | 6 × 6 | 4 | Référence |
| 08 | 6 × 6 | 4 | Plateau avec graine |
| 09 | 6 × 6 | 5 | Référence |
| 10 | 6 × 6 | 5 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | points cachés | |
|---|---|---:|---|
| Facile | 4 × 4 | 3 |  |
| Moyen | 5 × 5 | 4 |  |
| Difficile | 6 × 6 | 6 |  |

[Manuel PDF](docs/edition/03-ripple/manual.pdf) · [README](docs/edition/03-ripple/README.md) · [Code](src/logic/deductions.mjs)

</details>

<details>
<summary>04 · Rigid Line</summary>

**Position. Croisez les contraintes dans deux directions**

**Règles et objectif:** Placez un point par colonne. En haut, les indices donnent l’écart de hauteur entre colonnes voisines. À gauche, ils comptent les points par ligne. Évitez les hachures.

**Symboles et indices:** En haut : écarts absolus de hauteur ; à gauche : totaux par ligne ; hachures : cases interdites.

**Commandes:** Touchez plusieurs fois : marque → × (note) → vide. Commencez par les colonnes qui ont le moins de cases libres. Les points de colonnes voisines sont reliés automatiquement. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Un écart nul place les deux points sur la même ligne. Sinon, envisagez de monter ou de descendre avant de marquer.

**Erreur courante:** Un écart de deux permet de monter ou descendre de deux lignes, pas d’ajouter deux marques.

**Stratégie avancée:** Lorsque plusieurs colonnes voisines partagent une hauteur, traitez le groupe comme une décision. Le tronçon doit tenir dans le total d’une ligne ; une seule case hachurée exclut cette hauteur pour tout le groupe.

**Progression:** Sur un plateau plus large, des totaux lointains peuvent contraindre les premiers choix.

[![Diagramme indépendant d’entraînement: Rigid Line](docs/edition/04-rigid-line/practice.png)](docs/edition/04-rigid-line/practice.png)

<a href="docs/galeria/jogos/04-desktop-light.webp"><img src="docs/galeria/jogos/04-desktop-light.webp" width="225" alt="Rigid Line · Captures réelles"></a>
<a href="docs/galeria/jogos/04-mobile-dark.webp"><img src="docs/galeria/jogos/04-mobile-dark.webp" width="225" alt="Rigid Line · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | changements de hauteur | |
|---|---|---:|---|
| 01 | 4 × 3 | 3 | Référence |
| 02 | 5 × 3 | 4 | Plateau avec graine |
| 03 | 5 × 4 | 4 | Référence |
| 04 | 6 × 5 | 3 | Plateau avec graine |
| 05 | 6 × 5 | 5 | Référence |
| 06 | 7 × 5 | 5 | Plateau avec graine |
| 07 | 7 × 5 | 6 | Référence |
| 08 | 7 × 6 | 6 | Plateau avec graine |
| 09 | 7 × 6 | 6 | Référence |
| 10 | 8 × 6 | 6 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | changements de hauteur | |
|---|---|---:|---|
| Facile | 4 × 3 | 1 |  |
| Moyen | 6 × 5 | 4 |  |
| Difficile | 8 × 6 | 7 |  |

[Manuel PDF](docs/edition/04-rigid-line/manual.pdf) · [README](docs/edition/04-rigid-line/README.md) · [Code](src/logic/rigid-line.mjs)

</details>

<details>
<summary>05 · Beacon Run</summary>

**Lignes. Suivez le trajet et ses contacts latéraux**

**Règles et objectif:** Reliez le cercle au carré par les cases voisines de côté. Ne repassez pas par une case et évitez les nombres. Chaque nombre compte ses voisines latérales sur le trajet, extrémités comprises.

**Symboles et indices:** Cercle : départ ; carré : arrivée ; nombres : contacts orthogonaux avec le trajet.

**Commandes:** Touchez la case suivante près de l’extrémité. Les indices soulignés ont déjà assez de voisines. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Comptez les contacts du trajet avec chaque indice en avançant. Gardez des possibilités pour les indices encore éloignés.

**Erreur courante:** Ne traversez pas la balise et comptez également les deux extrémités du trajet.

**Stratégie avancée:** Si une balise a déjà assez de contacts, un détour ne doit pas la toucher de nouveau. Avant de franchir un passage étroit, comptez les contacts encore disponibles autour d’une balise incomplète.

**Progression:** Les dernières étapes permettent des détours qui prennent un contact nécessaire à une autre balise.

[![Diagramme indépendant d’entraînement: Beacon Run](docs/edition/05-beacon-run/practice.png)](docs/edition/05-beacon-run/practice.png)

<a href="docs/galeria/jogos/05-desktop-light.webp"><img src="docs/galeria/jogos/05-desktop-light.webp" width="225" alt="Beacon Run · Captures réelles"></a>
<a href="docs/galeria/jogos/05-mobile-dark.webp"><img src="docs/galeria/jogos/05-mobile-dark.webp" width="225" alt="Beacon Run · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | pas du trajet | |
|---|---|---:|---|
| 01 | 4 × 3 | 7 | Référence |
| 02 | 4 × 4 | 8 | Plateau avec graine |
| 03 | 4 × 4 | 8 | Référence |
| 04 | 4 × 5 | 13 | Plateau avec graine |
| 05 | 5 × 5 | 16 | Référence |
| 06 | 5 × 5 | 18 | Plateau avec graine |
| 07 | 5 × 5 | 18 | Référence |
| 08 | 5 × 6 | 21 | Plateau avec graine |
| 09 | 6 × 6 | 22 | Référence |
| 10 | 6 × 6 | 22 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | pas du trajet | |
|---|---|---:|---|
| Facile | 4 × 4 | 8 |  |
| Moyen | 5 × 5 | 10 |  |
| Difficile | 6 × 6 | 22 |  |

[Manuel PDF](docs/edition/05-beacon-run/manual.pdf) · [README](docs/edition/05-beacon-run/README.md) · [Code](src/logic/trails.mjs)

</details>

<details>
<summary>06 · Inflow</summary>

**Lignes. Suivez les distances dans un graphe orienté**

**Règles et objectif:** Orientez tous les nœuds vers le zéro en suivant les canaux. Chaque nombre indique le nombre exact d’arêtes jusqu’au zéro.

**Symboles et indices:** Zéro : seule destination ; canaux : arêtes permises ; flèches : sens ; nombres : distances exactes.

**Commandes:** Touchez un nœud pour parcourir ses canaux dans le sens horaire, ou sélectionnez deux nœuds voisins pour les relier. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Trouvez d’abord la route des nœuds proches du zéro. Deux routes qui se rejoignent partagent toutes les arêtes restantes.

**Erreur courante:** Atteindre le zéro est nécessaire, mais ne satisfait pas l’indice quatre si le parcours compte trois ou cinq arêtes.

**Stratégie avancée:** À une jonction, raisonnez à rebours depuis le zéro. Deux parcours réunis partagent la distance restante ; une direction qui contredit l’un des indices ne convient pas.

**Progression:** Davantage de jonctions couplent des longueurs de trajet apparemment indépendantes.

[![Diagramme indépendant d’entraînement: Inflow](docs/edition/06-inflow/practice.png)](docs/edition/06-inflow/practice.png)

<a href="docs/galeria/jogos/06-desktop-light.webp"><img src="docs/galeria/jogos/06-desktop-light.webp" width="225" alt="Inflow · Captures réelles"></a>
<a href="docs/galeria/jogos/06-mobile-dark.webp"><img src="docs/galeria/jogos/06-mobile-dark.webp" width="225" alt="Inflow · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | jonctions | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Référence |
| 02 | 3 × 3 | 4 | Plateau avec graine |
| 03 | 4 × 3 | 7 | Référence |
| 04 | 4 × 3 | 5 | Plateau avec graine |
| 05 | 4 × 3 | 4 | Référence |
| 06 | 4 × 4 | 6 | Plateau avec graine |
| 07 | 4 × 4 | 8 | Référence |
| 08 | 5 × 4 | 14 | Plateau avec graine |
| 09 | 5 × 5 | 14 | Référence |
| 10 | 6 × 5 | 17 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | jonctions | |
|---|---|---:|---|
| Facile | 3 × 3 | 2 |  |
| Moyen | 4 × 4 | 6 |  |
| Difficile | 5 × 5 | 14 |  |

[Manuel PDF](docs/edition/06-inflow/manual.pdf) · [README](docs/edition/06-inflow/README.md) · [Code](src/logic/inflow.mjs)

</details>

<details>
<summary>07 · Underpass</summary>

**Lignes. Comptez les extrémités incidentes et propagez les limites**

**Règles et objectif:** Remplissez les cases vides de traits horizontaux ou verticaux. Chaque indice compte les extrémités voisines pointées vers lui.

**Symboles et indices:** Nombres : totaux d’extrémités ; traits : orientation horizontale ou verticale.

**Commandes:** Actionnez la même case pour alterner : horizontal, vertical, puis vide. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Un trait peut toucher deux indices. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Vérifiez quelles positions voisines peuvent compter pour l’indice. Une orientation qui ne le touche pas ne compte pas.

**Erreur courante:** Un trait voisin ne compte que si son extrémité pointe vers l’indice.

**Stratégie avancée:** Lorsque deux indices partagent un choix, vérifiez l’effet du trait à ses deux extrémités. Si un indice est satisfait, aucune case voisine libre ne doit pointer vers lui.

**Progression:** Davantage de voisins partagés transforment un choix en chaîne de contraintes.

[![Diagramme indépendant d’entraînement: Underpass](docs/edition/07-underpass/practice.png)](docs/edition/07-underpass/practice.png)

<a href="docs/galeria/jogos/07-desktop-light.webp"><img src="docs/galeria/jogos/07-desktop-light.webp" width="225" alt="Underpass · Captures réelles"></a>
<a href="docs/galeria/jogos/07-mobile-dark.webp"><img src="docs/galeria/jogos/07-mobile-dark.webp" width="225" alt="Underpass · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | cases liées à plusieurs indices | |
|---|---|---:|---|
| 01 | 3 × 3 | 4 | Référence |
| 02 | 3 × 3 | 5 | Plateau avec graine |
| 03 | 4 × 4 | 8 | Référence |
| 04 | 4 × 4 | 7 | Plateau avec graine |
| 05 | 5 × 5 | 12 | Référence |
| 06 | 5 × 5 | 11 | Plateau avec graine |
| 07 | 6 × 6 | 18 | Référence |
| 08 | 7 × 7 | 18 | Plateau avec graine |
| 09 | 7 × 7 | 24 | Référence |
| 10 | 8 × 8 | 29 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | cases liées à plusieurs indices | |
|---|---|---:|---|
| Facile | 4 × 4 | 6 |  |
| Moyen | 5 × 5 | 10 |  |
| Difficile | 6 × 6 | 13 |  |

[Manuel PDF](docs/edition/07-underpass/manual.pdf) · [README](docs/edition/07-underpass/README.md) · [Code](src/logic/covers.mjs)

</details>

<details>
<summary>08 · Cascade</summary>

**Motifs. Déduisez une règle locale dans les deux sens**

**Règles et objectif:** Chaque forme dépend des deux au-dessus. Si elles diffèrent, prenez la forme manquante. Si elles sont identiques, avancez dans le cycle.

**Symboles et indices:** Point, triangle et carré : cycle ; symboles fixes : indices ; cases vides : valeurs à choisir.

**Commandes:** Actionnez la même case pour alterner : point, triangle, carré, puis vide. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Les formes imprimées donnent aussi des indices vers le haut. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Lisez les deux parents et la pièce juste dessous. S’ils sont identiques, prenez le symbole suivant ; sinon, prenez le symbole manquant.

**Erreur courante:** Des entrées identiques ne se recopient pas : prenez le symbole suivant du cycle.

**Stratégie avancée:** Lorsqu’un symbole inférieur est fixé, listez les paires qui le produisent. Croisez cette liste avec les paires permises par son voisin avant de proposer un symbole supérieur.

**Progression:** Des rangées supérieures peu remplies invitent à déduire à partir des indices du bas.

[![Diagramme indépendant d’entraînement: Cascade](docs/edition/08-cascade/practice.png)](docs/edition/08-cascade/practice.png)

<a href="docs/galeria/jogos/08-desktop-light.webp"><img src="docs/galeria/jogos/08-desktop-light.webp" width="225" alt="Cascade · Captures réelles"></a>
<a href="docs/galeria/jogos/08-mobile-dark.webp"><img src="docs/galeria/jogos/08-mobile-dark.webp" width="225" alt="Cascade · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | cases vides | |
|---|---|---:|---|
| 01 | 3 rangées | 3 | Référence |
| 02 | 4 rangées | 5 | Plateau avec graine |
| 03 | 4 rangées | 6 | Référence |
| 04 | 4 rangées | 6 | Plateau avec graine |
| 05 | 5 rangées | 10 | Référence |
| 06 | 5 rangées | 10 | Plateau avec graine |
| 07 | 6 rangées | 14 | Référence |
| 08 | 7 rangées | 18 | Plateau avec graine |
| 09 | 7 rangées | 20 | Référence |
| 10 | 8 rangées | 28 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | cases vides | |
|---|---|---:|---|
| Facile | 4 rangées | 5 |  |
| Moyen | 5 rangées | 9 |  |
| Difficile | 7 rangées | 20 |  |

[Manuel PDF](docs/edition/08-cascade/manual.pdf) · [README](docs/edition/08-cascade/README.md) · [Code](src/logic/deductions.mjs)

</details>

<details>
<summary>09 · Offset</summary>

**Position. Croisez deux permutations**

**Règles et objectif:** Placez un point par ligne et par colonne. À gauche, l’indice donne l’écart de colonnes entre les points de deux lignes voisines. En haut, il donne l’écart de lignes entre les points de deux colonnes voisines.

**Symboles et indices:** Nombres à gauche : écart de colonnes entre lignes ; en haut : écart de lignes entre colonnes ; les points fixes comptent.

**Commandes:** Touchez plusieurs fois : marque → × (note) → vide. Les points imprimés comptent ; comparez les écarts indiqués sur les deux axes. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Appliquez séparément les contraintes de ligne et de colonne. Une case valable pour sa ligne peut contredire sa colonne.

**Erreur courante:** Un écart horizontal à gauche n’indique pas lequel des deux points est plus à droite.

**Stratégie avancée:** Un écart de N−1 utilise les deux positions extrêmes de l’axe. Vérifiez quelle orientation respecte aussi les indices de l’autre axe ; l’écart seul ne donne pas le sens.

**Progression:** Des indices manquants et une largeur accrue laissent plus d’options à écarter en croisant les axes.

[![Diagramme indépendant d’entraînement: Offset](docs/edition/09-offset/practice.png)](docs/edition/09-offset/practice.png)

<a href="docs/galeria/jogos/09-desktop-light.webp"><img src="docs/galeria/jogos/09-desktop-light.webp" width="225" alt="Offset · Captures réelles"></a>
<a href="docs/galeria/jogos/09-mobile-dark.webp"><img src="docs/galeria/jogos/09-mobile-dark.webp" width="225" alt="Offset · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | écarts cachés | |
|---|---|---:|---|
| 01 | 3 × 3 | 0 | Référence |
| 02 | 4 × 4 | 0 | Plateau avec graine |
| 03 | 4 × 4 | 0 | Référence |
| 04 | 4 × 4 | 1 | Plateau avec graine |
| 05 | 5 × 5 | 0 | Référence |
| 06 | 5 × 5 | 2 | Plateau avec graine |
| 07 | 6 × 6 | 0 | Référence |
| 08 | 6 × 6 | 1 | Plateau avec graine |
| 09 | 7 × 7 | 0 | Référence |
| 10 | 7 × 7 | 3 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | écarts cachés | |
|---|---|---:|---|
| Facile | 4 × 4 | 1 |  |
| Moyen | 5 × 5 | 2 |  |
| Difficile | 7 × 7 | 3 |  |

[Manuel PDF](docs/edition/09-offset/manual.pdf) · [README](docs/edition/09-offset/README.md) · [Code](src/logic/placement.mjs)

</details>

<details>
<summary>10 · Misprint</summary>

**Motifs. Identifiez une exception après rotation**

**Règles et objectif:** Chaque tirage tourné a gagné ou perdu un point. Marquez l’erreur de chacun.

**Symboles et indices:** Quatre impressions tournées ; les angles distinguent les copies ; un contour marque une erreur.

**Commandes:** Touchez plusieurs fois : marque → × (note) → vide. Alignez les tirages ou agrandissez une copie. Touchez le point en trop ou la case vide. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Alignez les quatre impressions avant de comparer les positions. Distinguez le motif commun d’une marque isolée d’une impression.

**Erreur courante:** La position divergente peut être vide ; ne cherchez pas seulement parmi les points imprimés.

**Stratégie avancée:** Alignez les impressions avant de juger un dessin presque symétrique. Une marque manquante est aussi une erreur : sélectionnez sa case vide sur cette copie, pas un point voisin.

**Progression:** Davantage d’encre et de quasi-symétries compliquent la comparaison avant l’alignement.

[![Diagramme indépendant d’entraînement: Misprint](docs/edition/10-misprint/practice.png)](docs/edition/10-misprint/practice.png)

<a href="docs/galeria/jogos/10-desktop-light.webp"><img src="docs/galeria/jogos/10-desktop-light.webp" width="225" alt="Misprint · Captures réelles"></a>
<a href="docs/galeria/jogos/10-mobile-dark.webp"><img src="docs/galeria/jogos/10-mobile-dark.webp" width="225" alt="Misprint · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | marques visibles | |
|---|---|---:|---|
| 01 | 2 × 2 | 8 | Référence |
| 02 | 3 × 3 | 10 | Plateau avec graine |
| 03 | 3 × 3 | 16 | Référence |
| 04 | 3 × 3 | 20 | Plateau avec graine |
| 05 | 4 × 4 | 28 | Référence |
| 06 | 5 × 5 | 34 | Plateau avec graine |
| 07 | 5 × 5 | 52 | Référence |
| 08 | 6 × 6 | 54 | Plateau avec graine |
| 09 | 6 × 6 | 72 | Référence |
| 10 | 7 × 7 | 64 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | marques visibles | |
|---|---|---:|---|
| Facile | 3 × 3 | 14 |  |
| Moyen | 5 × 5 | 38 |  |
| Difficile | 7 × 7 | 68 |  |

[Manuel PDF](docs/edition/10-misprint/manual.pdf) · [README](docs/edition/10-misprint/README.md) · [Code](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>11 · Skip Turn</summary>

**Lignes. Planifiez des pas alternés en gardant les deux étapes en vue.**

**Règles et objectif:** Reliez le cercle vide au point plein en vous arrêtant sur les deux losanges. Alternez des pas d’une et de deux cases, en commençant par un. Tournez de 90° après chaque pas sans réutiliser de point.

**Symboles et indices:** Cercle vide : départ ; point plein : arrivée ; losanges : arrêts obligatoires ; contour : bout du trajet.

**Commandes:** Touchez la case d’arrivée du pas. Un pas de deux cases ne peut ni croiser le trajet précédent ni sauter un losange ou l’arrivée. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Vérifiez la case intermédiaire à chaque pas de deux cases. Un pas long ne peut sauter ni un losange ni l’arrivée.

**Erreur courante:** Traverser un losange en deux cases ne compte pas comme arrêt ; ce saut est interdit.

**Stratégie avancée:** Raisonnez à rebours depuis chaque losange avec les deux longueurs et comparez les arrivées qui laissent de la place pour tourner.

**Progression:** Les longs trajets rendent plus difficile la conciliation de l’ordre des losanges et de l’alternance des longueurs.

[![Diagramme indépendant d’entraînement: Skip Turn](docs/edition/11-skip-turn/practice.png)](docs/edition/11-skip-turn/practice.png)

<a href="docs/galeria/jogos/11-desktop-light.webp"><img src="docs/galeria/jogos/11-desktop-light.webp" width="225" alt="Skip Turn · Captures réelles"></a>
<a href="docs/galeria/jogos/11-mobile-dark.webp"><img src="docs/galeria/jogos/11-mobile-dark.webp" width="225" alt="Skip Turn · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | pas du trajet | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Référence |
| 02 | 4 × 4 | 5 | Plateau avec graine |
| 03 | 5 × 5 | 8 | Référence |
| 04 | 5 × 5 | 8 | Plateau avec graine |
| 05 | 5 × 5 | 8 | Référence |
| 06 | 6 × 6 | 12 | Plateau avec graine |
| 07 | 7 × 7 | 15 | Référence |
| 08 | 7 × 7 | 16 | Plateau avec graine |
| 09 | 7 × 7 | 19 | Référence |
| 10 | 8 × 8 | 23 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | pas du trajet | |
|---|---|---:|---|
| Facile | 5 × 5 | 5 |  |
| Moyen | 6 × 6 | 10 |  |
| Difficile | 7 × 7 | 12 |  |

[Manuel PDF](docs/edition/11-skip-turn/manual.pdf) · [README](docs/edition/11-skip-turn/README.md) · [Code](src/logic/trails.mjs)

</details>

<details>
<summary>12 · Pulse Ring</summary>

**Motifs. Déduisez les sources d’impulsions à partir des contraintes d’émission et de réception.**

**Règles et objectif:** Activez quatre positions. Chacune envoie une impulsion aux deux suivantes dans le sens horaire et à l’opposée. Atteignez les cibles.

**Symboles et indices:** Les positions allumées émettent ; les fractions indiquent les impulsions reçues sur la cible. Sans nombre, il n’y a pas de cible imprimée.

**Commandes:** Touchez plusieurs fois : marque → × (note) → vide. Choisissez au plus quatre émetteurs. La fraction indique les impulsions reçues sur le total visé. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Une cible à zéro exclut tout interrupteur qui lui enverrait une impulsion. Comptez les impulsions reçues, pas les interrupteurs voisins.

**Erreur courante:** Une cible ne compte pas tous les émetteurs proches : seules les deux positions précédentes et l’opposée peuvent lui envoyer une impulsion.

**Stratégie avancée:** Croisez deux cibles partageant un émetteur et comptez combien des quatre activations restent à placer.

**Progression:** La difficulté dépend des cibles visibles et des sources communes, non de la taille de l’anneau.

[![Diagramme indépendant d’entraînement: Pulse Ring](docs/edition/12-pulse-ring/practice.png)](docs/edition/12-pulse-ring/practice.png)

<a href="docs/galeria/jogos/12-desktop-light.webp"><img src="docs/galeria/jogos/12-desktop-light.webp" width="225" alt="Pulse Ring · Captures réelles"></a>
<a href="docs/galeria/jogos/12-mobile-dark.webp"><img src="docs/galeria/jogos/12-mobile-dark.webp" width="225" alt="Pulse Ring · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | cibles cachées | |
|---|---|---:|---|
| 01 | 12 positions | 0 | Référence |
| 02 | 12 positions | 1 | Plateau avec graine |
| 03 | 12 positions | 3 | Référence |
| 04 | 12 positions | 4 | Plateau avec graine |
| 05 | 12 positions | 5 | Référence |
| 06 | 12 positions | 5 | Plateau avec graine |
| 07 | 12 positions | 6 | Référence |
| 08 | 12 positions | 6 | Plateau avec graine |
| 09 | 12 positions | 7 | Référence |
| 10 | 12 positions | 8 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | cibles cachées | |
|---|---|---:|---|
| Facile | 12 positions | 2 |  |
| Moyen | 12 positions | 5 |  |
| Difficile | 12 positions | 6 |  |

[Manuel PDF](docs/edition/12-pulse-ring/manual.pdf) · [README](docs/edition/12-pulse-ring/README.md) · [Code](src/logic/rings.mjs)

</details>

<details>
<summary>13 · Seams</summary>

**Lignes. Associez les voisins en conciliant des comptages locaux superposés.**

**Règles et objectif:** Reliez chaque point à un voisin par un côté. Chaque indice compte les paires entières dans les quatre cases voisines.

**Symboles et indices:** Les points sont des extrémités ; un trait forme une paire ; chaque nombre au croisement concerne les quatre cases autour.

**Commandes:** Touchez deux voisins par un côté pour les relier. Touchez le premier à nouveau pour annuler. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** L’indice compte les paires entières dans ses quatre cases, pas les extrémités seules. Vérifiez que votre paire ne bloque pas une autre jointure nécessaire.

**Erreur courante:** Une paire ne compte que si ses deux extrémités sont dans les quatre cases, pas si une seule y figure.

**Stratégie avancée:** Une paire interne commune à deux fenêtres consomme une unité dans les deux indices et occupe ses deux extrémités.

**Progression:** Avec plus d’extrémités et de fenêtres superposées, des paires localement possibles se disputent les voisins.

[![Diagramme indépendant d’entraînement: Seams](docs/edition/13-seams/practice.png)](docs/edition/13-seams/practice.png)

<a href="docs/galeria/jogos/13-desktop-light.webp"><img src="docs/galeria/jogos/13-desktop-light.webp" width="225" alt="Seams · Captures réelles"></a>
<a href="docs/galeria/jogos/13-mobile-dark.webp"><img src="docs/galeria/jogos/13-mobile-dark.webp" width="225" alt="Seams · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | indices d’intersection | |
|---|---|---:|---|
| 01 | 3 × 2 | 1 | Référence |
| 02 | 6 × 2 | 3 | Plateau avec graine |
| 03 | 4 × 3 | 3 | Référence |
| 04 | 4 × 4 | 5 | Plateau avec graine |
| 05 | 4 × 4 | 4 | Référence |
| 06 | 6 × 4 | 8 | Plateau avec graine |
| 07 | 5 × 6 | 6 | Référence |
| 08 | 6 × 6 | 15 | Plateau avec graine |
| 09 | 6 × 6 | 8 | Référence |
| 10 | 6 × 6 | 10 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | indices d’intersection | |
|---|---|---:|---|
| Facile | 4 × 4 | 6 |  |
| Moyen | 6 × 4 | 7 |  |
| Difficile | 8 × 6 | 14 |  |

[Manuel PDF](docs/edition/13-seams/manual.pdf) · [README](docs/edition/13-seams/README.md) · [Code](src/logic/covers.mjs)

</details>

<details>
<summary>14 · Quarter Turn</summary>

**Motifs. Transformez quatre pièces et conciliez les contraintes de toute la mosaïque.**

**Règles et objectif:** Tournez les pièces. Utilisez chaque angle une fois et respectez les totaux des lignes et colonnes entières.

**Symboles et indices:** Les points tournent avec la pièce, les boutons indiquent l’angle et les totaux soulignés correspondent déjà.

**Commandes:** Touchez une pièce ou son angle pour la tourner de 90° vers la droite. Un total atteint est souligné. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Suivez les marques quand la tuile tourne. Un demi-tour vaut deux quarts de tour ; tourner n’est pas réfléchir.

**Erreur courante:** Ne comptez pas la pièce isolément : une ligne ou colonne annotée traverse deux pièces.

**Stratégie avancée:** Si deux angles conviennent à un total, croisez un autre indice ou réservez l’angle imposé par une autre pièce.

**Progression:** Des totaux moins nombreux et de plus grandes pièces obligent à croiser les totaux et l’utilisation unique de chaque angle.

[![Diagramme indépendant d’entraînement: Quarter Turn](docs/edition/14-quarter-turn/practice.png)](docs/edition/14-quarter-turn/practice.png)

<a href="docs/galeria/jogos/14-desktop-light.webp"><img src="docs/galeria/jogos/14-desktop-light.webp" width="225" alt="Quarter Turn · Captures réelles"></a>
<a href="docs/galeria/jogos/14-mobile-dark.webp"><img src="docs/galeria/jogos/14-mobile-dark.webp" width="225" alt="Quarter Turn · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | totaux cachés | |
|---|---|---:|---|
| 01 | 2 × 2 | 0 | Référence |
| 02 | 3 × 3 | 2 | Plateau avec graine |
| 03 | 3 × 3 | 4 | Référence |
| 04 | 3 × 3 | 6 | Plateau avec graine |
| 05 | 3 × 3 | 7 | Référence |
| 06 | 4 × 4 | 4 | Plateau avec graine |
| 07 | 4 × 4 | 12 | Référence |
| 08 | 5 × 5 | 9 | Plateau avec graine |
| 09 | 5 × 5 | 17 | Référence |
| 10 | 5 × 5 | 17 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | totaux cachés | |
|---|---|---:|---|
| Facile | 3 × 3 | 3 |  |
| Moyen | 4 × 4 | 9 |  |
| Difficile | 5 × 5 | 14 |  |

[Manuel PDF](docs/edition/14-quarter-turn/manual.pdf) · [README](docs/edition/14-quarter-turn/README.md) · [Code](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>15 · Overprint</summary>

**Motifs. Inversez une union visuelle en distinguant marques nécessaires et possibilités.**

**Règles et objectif:** Retrouvez l’original à partir des totaux. L’impression réunit l’original et sa copie tournée de 90° vers la droite.

**Symboles et indices:** Les cercles vides de l’impression attendent de l’encre, les points pleins sont des cibles atteintes et les totaux portent sur l’original.

**Commandes:** Touchez plusieurs fois : marque → × (note) → vide. Touchez la grille originale : les deux marques apparaissent dans l’impression. Un cercle vide reste à encrer. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Une marque s’imprime à sa place et dans sa copie tournée. Deux marques superposées ne s’effacent pas.

**Erreur courante:** Deux marques sur la même case imprimée comptent pour un seul point.

**Stratégie avancée:** Remontez d’une marque cible aux deux sources possibles et tranchez grâce aux totaux de ligne et de colonne.

**Progression:** Les grandes impressions cachent plus de superpositions : remplir tous les cercles ne suffit pas sans respecter les totaux de l’original.

[![Diagramme indépendant d’entraînement: Overprint](docs/edition/15-overprint/practice.png)](docs/edition/15-overprint/practice.png)

<a href="docs/galeria/jogos/15-desktop-light.webp"><img src="docs/galeria/jogos/15-desktop-light.webp" width="225" alt="Overprint · Captures réelles"></a>
<a href="docs/galeria/jogos/15-mobile-dark.webp"><img src="docs/galeria/jogos/15-mobile-dark.webp" width="225" alt="Overprint · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | superpositions possibles | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Référence |
| 02 | 3 × 3 | 4 | Plateau avec graine |
| 03 | 3 × 3 | 6 | Référence |
| 04 | 4 × 4 | 9 | Plateau avec graine |
| 05 | 4 × 4 | 10 | Référence |
| 06 | 5 × 5 | 13 | Plateau avec graine |
| 07 | 5 × 5 | 15 | Référence |
| 08 | 6 × 6 | 19 | Plateau avec graine |
| 09 | 6 × 6 | 24 | Référence |
| 10 | 6 × 6 | 27 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | superpositions possibles | |
|---|---|---:|---|
| Facile | 4 × 4 | 5 |  |
| Moyen | 5 × 5 | 16 |  |
| Difficile | 6 × 6 | 17 |  |

[Manuel PDF](docs/edition/15-overprint/manual.pdf) · [README](docs/edition/15-overprint/README.md) · [Code](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>16 · Fold</summary>

**Position. Raisonnez en distances réfléchies tout en gardant un point par ligne et par colonne dans chaque moitié.**

**Règles et objectif:** Placez un point par ligne et par colonne dans chaque moitié. Pliez le long de l’axe rouge. L’indice donne la distance entre les points de la ligne après le pliage.

**Symboles et indices:** Axe rouge : pli ; nombre de ligne : écart après pliage ; cercle double sur le schéma : points superposés.

**Commandes:** Touchez plusieurs fois : marque → × (note) → vide. La petite grille reflète les deux moitiés pendant la partie. Un double cercle indique que deux points se superposent. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Comparez les positions correspondantes au pli. Mesurez l’écart après le pli, pas sur le plateau ouvert.

**Erreur courante:** Ne mesurez pas sur la grille ouverte : comptez les colonnes depuis le pli de chaque côté, puis prenez l’écart.

**Stratégie avancée:** Gardez les deux décalages possibles pour un indice non nul jusqu’à ce qu’une colonne occupée en élimine un.

**Progression:** Quand les moitiés s’élargissent, les écarts acceptent plus de colonnes candidates et les lignes se les disputent.

[![Diagramme indépendant d’entraînement: Fold](docs/edition/16-fold/practice.png)](docs/edition/16-fold/practice.png)

<a href="docs/galeria/jogos/16-desktop-light.webp"><img src="docs/galeria/jogos/16-desktop-light.webp" width="225" alt="Fold · Captures réelles"></a>
<a href="docs/galeria/jogos/16-mobile-dark.webp"><img src="docs/galeria/jogos/16-mobile-dark.webp" width="225" alt="Fold · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | distances distinctes | |
|---|---|---:|---|
| 01 | 6 × 3 | 2 | Référence |
| 02 | 6 × 3 | 2 | Plateau avec graine |
| 03 | 6 × 3 | 2 | Référence |
| 04 | 8 × 4 | 2 | Plateau avec graine |
| 05 | 8 × 4 | 3 | Référence |
| 06 | 8 × 4 | 3 | Plateau avec graine |
| 07 | 10 × 5 | 4 | Référence |
| 08 | 10 × 5 | 5 | Plateau avec graine |
| 09 | 12 × 6 | 3 | Référence |
| 10 | 12 × 6 | 5 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | distances distinctes | |
|---|---|---:|---|
| Facile | 8 × 4 | 2 |  |
| Moyen | 10 × 5 | 4 |  |
| Difficile | 12 × 6 | 3 |  |

[Manuel PDF](docs/edition/16-fold/manual.pdf) · [README](docs/edition/16-fold/README.md) · [Code](src/logic/placement.mjs)

</details>

<details>
<summary>17 · Margin</summary>

**Position. Partagez un total entre deux intervalles perpendiculaires sans répéter les points sur une ligne ou colonne.**

**Règles et objectif:** Placez un point par ligne et par colonne sans couvrir les indices. Un indice additionne les cases strictement entre lui et le point de sa ligne, puis entre lui et le point de sa colonne.

**Symboles et indices:** Les cases numérotées sont des indices et ne reçoivent pas de point ; les cases vides sont jouables.

**Commandes:** Touchez plusieurs fois : marque → × (note) → vide. Un indice ne peut pas porter de point, mais les autres indices peuvent compter comme cases intermédiaires. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Repérez la zone de chaque indice avant de compter. Un zéro peut exclure plusieurs cases à la fois.

**Erreur courante:** Excluez les extrémités de l’intervalle, pas les autres indices qui se trouvent entre elles.

**Stratégie avancée:** Envisagez les décompositions d’un petit indice positif et comparez-les aux lignes et colonnes occupées.

**Progression:** Sur de grandes grilles, les totaux admettent plus de décompositions et se croisent via la règle du point unique.

[![Diagramme indépendant d’entraînement: Margin](docs/edition/17-margin/practice.png)](docs/edition/17-margin/practice.png)

<a href="docs/galeria/jogos/17-desktop-light.webp"><img src="docs/galeria/jogos/17-desktop-light.webp" width="225" alt="Margin · Captures réelles"></a>
<a href="docs/galeria/jogos/17-mobile-dark.webp"><img src="docs/galeria/jogos/17-mobile-dark.webp" width="225" alt="Margin · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | indices chiffrés | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 4 × 4 | 5 | Plateau avec graine |
| 03 | 4 × 4 | 2 | Référence |
| 04 | 5 × 5 | 6 | Plateau avec graine |
| 05 | 5 × 5 | 3 | Référence |
| 06 | 6 × 6 | 6 | Plateau avec graine |
| 07 | 6 × 6 | 3 | Référence |
| 08 | 7 × 7 | 10 | Plateau avec graine |
| 09 | 7 × 7 | 5 | Référence |
| 10 | 8 × 8 | 12 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | indices chiffrés | |
|---|---|---:|---|
| Facile | 4 × 4 | 7 |  |
| Moyen | 5 × 5 | 9 |  |
| Difficile | 7 × 7 | 13 |  |

[Manuel PDF](docs/edition/17-margin/manual.pdf) · [README](docs/edition/17-margin/README.md) · [Code](src/logic/placement.mjs)

</details>

<details>
<summary>18 · Reverse</summary>

**Lignes. Anticipez les lignes droites imposées et gardez les virages qui ouvrent des issues utiles.**

**Règles et objectif:** Allez du coin supérieur gauche au coin inférieur droit, un pas latéral à la fois. Si les deux derniers cercles sont identiques, continuez tout droit ; sinon, tournez de 90°. Ne repassez pas sur une case.

**Symboles et indices:** Comparez le cercle vide ou plein au précédent ; le contour marque le bout du trajet.

**Commandes:** La case marquée est l’extrémité. Comparez son cercle à celui d’avant avant de choisir une direction. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Comparez les deux derniers cercles, pas le suivant. Égaux : allez tout droit ; différents : tournez à angle droit.

**Erreur courante:** Des cercles identiques imposent de continuer dans le même sens, pas de repartir en arrière sur le même axe.

**Stratégie avancée:** Au virage, suivez mentalement chaque branche le long des segments droits imposés jusqu’à un prochain choix ou une impasse.

**Progression:** Un trajet plus long permet à un virage précoce de bloquer une issue distante après plusieurs segments imposés.

[![Diagramme indépendant d’entraînement: Reverse](docs/edition/18-reverse/practice.png)](docs/edition/18-reverse/practice.png)

<a href="docs/galeria/jogos/18-desktop-light.webp"><img src="docs/galeria/jogos/18-desktop-light.webp" width="225" alt="Reverse · Captures réelles"></a>
<a href="docs/galeria/jogos/18-mobile-dark.webp"><img src="docs/galeria/jogos/18-mobile-dark.webp" width="225" alt="Reverse · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | virages du trajet | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Référence |
| 02 | 4 × 4 | 3 | Plateau avec graine |
| 03 | 4 × 4 | 5 | Référence |
| 04 | 5 × 5 | 6 | Plateau avec graine |
| 05 | 5 × 5 | 9 | Référence |
| 06 | 6 × 6 | 10 | Plateau avec graine |
| 07 | 6 × 6 | 10 | Référence |
| 08 | 6 × 6 | 12 | Plateau avec graine |
| 09 | 7 × 7 | 12 | Référence |
| 10 | 8 × 8 | 14 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | virages du trajet | |
|---|---|---:|---|
| Facile | 4 × 4 | 3 |  |
| Moyen | 5 × 5 | 5 |  |
| Difficile | 7 × 7 | 7 |  |

[Manuel PDF](docs/edition/18-reverse/manual.pdf) · [README](docs/edition/18-reverse/README.md) · [Code](src/logic/trails.mjs)

</details>

<details>
<summary>19 · Core</summary>

**Motifs. Croisez l’unicité sur les lignes et les sommes qui ignorent les valeurs répétées.**

**Règles et objectif:** Utilisez chaque chiffre de 1 à la largeur de la grille une fois par ligne et colonne. Un cercle additionne seulement les chiffres présents une seule fois dans les quatre cases autour.

**Symboles et indices:** Les chiffres en case sont les entrées, les chiffres imprimés restent fixes et un cercle au croisement décrit les quatre cases voisines.

**Commandes:** Actionnez la même case pour alterner : 1 jusqu’au plus grand chiffre, puis vide. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Les chiffres identiques en diagonale ne comptent pas ; deux paires donnent zéro. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Dans le bloc de quatre cases, excluez les deux copies d’un chiffre répété. Vérifiez aussi les lignes et colonnes entières.

**Erreur courante:** Un chiffre présent deux fois contribue zéro à l’indice, pas une copie de sa valeur.

**Stratégie avancée:** Si un candidat se répète sur une diagonale, retirez les deux occurrences de la somme et examinez la contribution des cases restantes.

**Progression:** Plus de chiffres et de blocs superposés multiplient les possibilités d’annulation avant de trancher par unicité.

[![Diagramme indépendant d’entraînement: Core](docs/edition/19-core/practice.png)](docs/edition/19-core/practice.png)

<a href="docs/galeria/jogos/19-desktop-light.webp"><img src="docs/galeria/jogos/19-desktop-light.webp" width="225" alt="Core · Captures réelles"></a>
<a href="docs/galeria/jogos/19-mobile-dark.webp"><img src="docs/galeria/jogos/19-mobile-dark.webp" width="225" alt="Core · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | sommes des blocs | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 3 × 3 | 3 | Plateau avec graine |
| 03 | 4 × 4 | 4 | Référence |
| 04 | 4 × 4 | 5 | Plateau avec graine |
| 05 | 4 × 4 | 4 | Référence |
| 06 | 5 × 5 | 6 | Plateau avec graine |
| 07 | 5 × 5 | 7 | Référence |
| 08 | 5 × 5 | 7 | Plateau avec graine |
| 09 | 5 × 5 | 6 | Référence |
| 10 | 6 × 6 | 9 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | sommes des blocs | |
|---|---|---:|---|
| Facile | 3 × 3 | 2 |  |
| Moyen | 4 × 4 | 5 |  |
| Difficile | 5 × 5 | 10 |  |

[Manuel PDF](docs/edition/19-core/manual.pdf) · [README](docs/edition/19-core/README.md) · [Code](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>20 · Dial</summary>

**Motifs. Combinez des paires arithmétiques et la géométrie des segments sans croisement.**

**Règles et objectif:** Reliez les nombres par paires pour obtenir les sommes de la liste sans croiser de lignes.

**Symboles et indices:** Les nombres du cercle sont des extrémités, les traits sont des paires et la liste séparée donne les sommes à atteindre.

**Commandes:** Touchez deux positions pour les relier. Touchez à nouveau la première pour annuler. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Soustrayez la valeur d’une extrémité de la cible pour trouver l’autre. Vérifiez si la corde en croiserait une autre.

**Erreur courante:** Une somme correcte ne suffit pas si le segment croise un lien ou laisse des groupes impairs d’extrémités libres.

**Stratégie avancée:** Pour chaque segment candidat, comptez les extrémités libres sur les deux arcs : les deux comptes doivent être pairs avant de vérifier les sommes.

**Progression:** Avec davantage d’extrémités, plus de sommes partagent un nombre ou créent des segments concurrents dans un même arc.

[![Diagramme indépendant d’entraînement: Dial](docs/edition/20-dial/practice.png)](docs/edition/20-dial/practice.png)

<a href="docs/galeria/jogos/20-desktop-light.webp"><img src="docs/galeria/jogos/20-desktop-light.webp" width="225" alt="Dial · Captures réelles"></a>
<a href="docs/galeria/jogos/20-mobile-dark.webp"><img src="docs/galeria/jogos/20-mobile-dark.webp" width="225" alt="Dial · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | paires atteignant un total | |
|---|---|---:|---|
| 01 | 4 positions | 2 | Référence |
| 02 | 6 positions | 5 | Plateau avec graine |
| 03 | 6 positions | 7 | Référence |
| 04 | 6 positions | 7 | Plateau avec graine |
| 05 | 8 positions | 12 | Référence |
| 06 | 10 positions | 13 | Plateau avec graine |
| 07 | 10 positions | 21 | Référence |
| 08 | 12 positions | 26 | Plateau avec graine |
| 09 | 12 positions | 29 | Référence |
| 10 | 12 positions | 27 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | paires atteignant un total | |
|---|---|---:|---|
| Facile | 6 positions | 4 |  |
| Moyen | 8 positions | 8 |  |
| Difficile | 12 positions | 21 |  |

[Manuel PDF](docs/edition/20-dial/manual.pdf) · [README](docs/edition/20-dial/README.md) · [Code](src/logic/rings.mjs)

</details>

<details>
<summary>21 · Wave</summary>

**Motifs. Croisez les changements d’orientation sur deux axes.**

**Règles et objectif:** Remplissez avec des traits verticaux ou horizontaux. Chaque indice du bord compte les changements entre voisins dans sa ligne ou sa colonne.

**Symboles et indices:** Traits verticaux et horizontaux ; les nombres au bord comptent les changements de leur ligne ou colonne.

**Commandes:** Actionnez la même case pour alterner : vertical, horizontal, puis vide. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Comptez les changements, pas les traits. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Comptez les changements entre traits consécutifs, pas les traits d’un seul sens. Un zéro impose une ligne uniforme.

**Erreur courante:** Deux traits horizontaux voisins n’ajoutent aucun changement ; un horizontal à côté d’un vertical en ajoute un.

**Stratégie avancée:** Servez-vous de la parité aux extrémités : si l’indice est pair, les premier et dernier traits ont la même orientation ; s’il est impair, ils diffèrent. Croisez ce constat avec un indice perpendiculaire. Dans une suite de traits identiques, seules les limites de cette suite apportent des changements.

**Progression:** Passez des lignes uniformes aux croisements dont les totaux admettent plusieurs suites. Repérez le début et la fin des suites, pas seulement le nombre de cases remplies.

[![Diagramme indépendant d’entraînement: Wave](docs/edition/21-wave/practice.png)](docs/edition/21-wave/practice.png)

<a href="docs/galeria/jogos/21-desktop-light.webp"><img src="docs/galeria/jogos/21-desktop-light.webp" width="225" alt="Wave · Captures réelles"></a>
<a href="docs/galeria/jogos/21-mobile-dark.webp"><img src="docs/galeria/jogos/21-mobile-dark.webp" width="225" alt="Wave · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | cases vides | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Référence |
| 02 | 4 × 4 | 8 | Plateau avec graine |
| 03 | 4 × 4 | 11 | Référence |
| 04 | 5 × 5 | 14 | Plateau avec graine |
| 05 | 5 × 5 | 18 | Référence |
| 06 | 5 × 5 | 21 | Plateau avec graine |
| 07 | 6 × 6 | 27 | Référence |
| 08 | 7 × 7 | 32 | Plateau avec graine |
| 09 | 7 × 7 | 37 | Référence |
| 10 | 8 × 8 | 44 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | cases vides | |
|---|---|---:|---|
| Facile | 3 × 3 | 4 |  |
| Moyen | 5 × 5 | 12 |  |
| Difficile | 7 × 7 | 23 |  |

[Manuel PDF](docs/edition/21-wave/manual.pdf) · [README](docs/edition/21-wave/README.md) · [Code](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>22 · Perforate</summary>

**Lignes. Recouvrez un espace sans laisser de trous.**

**Règles et objectif:** Utilisez un point plein et un cercle vide comme coins opposés. Couvrez la grille de rectangles sans chevauchement ni marque supplémentaire.

**Symboles et indices:** Point plein et cercle vide forment des coins opposés ; les rectangles ombrés indiquent les cases occupées.

**Commandes:** Touchez les marques opposées dans n’importe quel ordre. Un rectangle peut faire une seule case de large ou de haut. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Lisez chaque paire proposée comme partie d’un rectangle. Vérifiez l’espace qu’il réserve avant de choisir une autre paire.

**Erreur courante:** Une bande large d’une seule case est un rectangle valable. Couvrir les marques ne suffit pas : chaque case doit être couverte exactement une fois.

**Stratégie avancée:** Examinez les coins du plateau et les bandes étroites encore libres avant le centre. Relevez les paires de coins opposés dont les rectangles atteignent chacune de ces zones sans enfermer une autre marque. Si un seul rectangle atteint une case, vérifiez les espaces qu’il laisserait avant de valider.

**Progression:** Commencez par les coins à associer sans ambiguïté ; plus tard, les rectangles se disputent les bandes étroites et les conséquences apparaissent dans l’espace restant.

[![Diagramme indépendant d’entraînement: Perforate](docs/edition/22-perforate/practice.png)](docs/edition/22-perforate/practice.png)

<a href="docs/galeria/jogos/22-desktop-light.webp"><img src="docs/galeria/jogos/22-desktop-light.webp" width="225" alt="Perforate · Captures réelles"></a>
<a href="docs/galeria/jogos/22-mobile-dark.webp"><img src="docs/galeria/jogos/22-mobile-dark.webp" width="225" alt="Perforate · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | rectangles | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Référence |
| 02 | 4 × 4 | 5 | Plateau avec graine |
| 03 | 4 × 4 | 5 | Référence |
| 04 | 5 × 5 | 5 | Plateau avec graine |
| 05 | 5 × 5 | 6 | Référence |
| 06 | 6 × 6 | 8 | Plateau avec graine |
| 07 | 6 × 6 | 8 | Référence |
| 08 | 7 × 7 | 10 | Plateau avec graine |
| 09 | 7 × 7 | 11 | Référence |
| 10 | 8 × 8 | 14 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | rectangles | |
|---|---|---:|---|
| Facile | 4 × 4 | 6 |  |
| Moyen | 6 × 6 | 8 |  |
| Difficile | 8 × 8 | 10 |  |

[Manuel PDF](docs/edition/22-perforate/manual.pdf) · [README](docs/edition/22-perforate/README.md) · [Code](src/logic/covers.mjs)

</details>

<details>
<summary>23 · Stride</summary>

**Lignes. Suivez une suite ordonnée en anticipant les issues.**

**Règles et objectif:** Partez du cercle vide. Visitez chaque point une fois en suivant les distances indiquées. Avancez en ligne ou en colonne sans sauter de point.

**Symboles et indices:** Le cercle vide est le départ ; les points pleins sont les arrêts ; la liste imprimée fixe l’ordre des distances.

**Commandes:** Touchez le prochain point et comptez les écarts entre centres de cases. Les points déjà visités bloquent aussi le passage. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Comptez les intervalles de centre à centre, dans l’ordre. Un point déjà visité bloque encore le saut.

**Erreur courante:** Comptez la distance entre centres, pas les cases vides intermédiaires. Les points déjà visités bloquent encore un segment.

**Stratégie avancée:** Comparez deux distances successives avant de choisir entre plusieurs arrivées autorisées. Examinez aussi les dernières distances à rebours : un point avec peu de voisins accessibles devra parfois être visité tôt ou gardé pour la fin. Il est interdit de franchir un point intermédiaire, même déjà visité.

**Progression:** Les parcours courts enseignent la distance et le passage libre. Les listes plus longues répètent des distances et rendent plusieurs arrivées plausibles jusqu’à l’examen des pas suivants.

[![Diagramme indépendant d’entraînement: Stride](docs/edition/23-stride/practice.png)](docs/edition/23-stride/practice.png)

<a href="docs/galeria/jogos/23-desktop-light.webp"><img src="docs/galeria/jogos/23-desktop-light.webp" width="225" alt="Stride · Captures réelles"></a>
<a href="docs/galeria/jogos/23-mobile-dark.webp"><img src="docs/galeria/jogos/23-mobile-dark.webp" width="225" alt="Stride · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | plus grand saut | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 4 × 4 | 3 | Plateau avec graine |
| 03 | 4 × 4 | 2 | Référence |
| 04 | 4 × 4 | 3 | Plateau avec graine |
| 05 | 5 × 5 | 2 | Référence |
| 06 | 6 × 6 | 4 | Plateau avec graine |
| 07 | 6 × 6 | 3 | Référence |
| 08 | 7 × 7 | 6 | Plateau avec graine |
| 09 | 7 × 7 | 4 | Référence |
| 10 | 8 × 8 | 7 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | plus grand saut | |
|---|---|---:|---|
| Facile | 4 × 4 | 2 |  |
| Moyen | 5 × 5 | 3 |  |
| Difficile | 7 × 7 | 6 |  |

[Manuel PDF](docs/edition/23-stride/manual.pdf) · [README](docs/edition/23-stride/README.md) · [Code](src/logic/paired-routes.mjs)

</details>

<details>
<summary>24 · Halfway</summary>

**Position. Associez les extrémités par symétrie centrale exacte.**

**Règles et objectif:** Reliez chaque point plein à un cercle vide. Chaque lien doit avoir un losange en son milieu exact. Utilisez chaque losange une fois. Les liens peuvent se croiser.

**Symboles et indices:** Points pleins et cercles vides sont les extrémités ; les losanges sont les milieux obligatoires, pas des étapes.

**Commandes:** Sélectionnez une extrémité, puis une autre du type opposé. Le lien peut avoir n’importe quelle inclinaison. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Le losange doit se trouver au milieu exact du segment, pas seulement dessus. Le segment peut être diagonal.

**Erreur courante:** Traverser un losange ne suffit pas s’il est décentré. Croiser un autre segment n’enfreint pas la règle.

**Stratégie avancée:** Pour chaque losange, imaginez le symétrique d’un point plein par rapport à lui et vérifiez si son image est un cercle vide encore libre. Si deux segments convoitent un losange ou une extrémité, voyez si l’un possède une autre possibilité. Les segments peuvent se croiser, mais pas partager d’extrémité ni de milieu.

**Progression:** Commencez par réfléchir les extrémités autour de losanges isolés. Ensuite, plusieurs paires convoitent le même milieu ; réserver des extrémités et des losanges libres devient déterminant.

[![Diagramme indépendant d’entraînement: Halfway](docs/edition/24-halfway/practice.png)](docs/edition/24-halfway/practice.png)

<a href="docs/galeria/jogos/24-desktop-light.webp"><img src="docs/galeria/jogos/24-desktop-light.webp" width="225" alt="Halfway · Captures réelles"></a>
<a href="docs/galeria/jogos/24-mobile-dark.webp"><img src="docs/galeria/jogos/24-mobile-dark.webp" width="225" alt="Halfway · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | paires | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 4 × 4 | 3 | Plateau avec graine |
| 03 | 4 × 4 | 4 | Référence |
| 04 | 4 × 4 | 5 | Plateau avec graine |
| 05 | 5 × 5 | 6 | Référence |
| 06 | 6 × 6 | 9 | Plateau avec graine |
| 07 | 6 × 6 | 8 | Référence |
| 08 | 6 × 6 | 10 | Plateau avec graine |
| 09 | 7 × 7 | 11 | Référence |
| 10 | 8 × 8 | 15 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | paires | |
|---|---|---:|---|
| Facile | 4 × 4 | 3 |  |
| Moyen | 6 × 6 | 6 |  |
| Difficile | 7 × 7 | 10 |  |

[Manuel PDF](docs/edition/24-halfway/manual.pdf) · [README](docs/edition/24-halfway/README.md) · [Code](src/logic/paired-routes.mjs)

</details>

<details>
<summary>25 · Slantwise</summary>

**Lignes. Propagez les contraintes par les sommets partagés.**

**Règles et objectif:** Tracez une diagonale par case. Chaque nombre indique combien d’extrémités se rejoignent à ce sommet.

**Symboles et indices:** Les deux inclinaisons sont les choix de la case ; les nombres aux sommets comptent les extrémités qui les touchent.

**Commandes:** Actionnez la même case pour alterner : descendante, montante, puis vide. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Un sommet à zéro exclut toute diagonale qui le toucherait. Vérifiez les deux extrémités de chaque nouveau trait.

**Erreur courante:** Une diagonale touche deux sommets, pas quatre. N’écartez pas une boucle pour elle-même : les règles exigent un trait par case et le respect des comptes affichés.

**Stratégie avancée:** À un sommet numéroté, retranchez de l’indice les extrémités déjà tracées et comptez les cases indécises encore capables de l’atteindre. Si les deux nombres coïncident, toutes doivent contribuer ; s’il ne manque aucune extrémité, écartez toutes les diagonales restantes du sommet. Vérifiez ensuite l’autre extrémité de chaque trait imposé.

**Progression:** Commencez par les coins et les bords avec peu de cases voisines. Ensuite, reliez les déductions par les sommets intérieurs auxquels plusieurs cases indécises peuvent encore contribuer.

[![Diagramme indépendant d’entraînement: Slantwise](docs/edition/25-slantwise/practice.png)](docs/edition/25-slantwise/practice.png)

<a href="docs/galeria/jogos/25-desktop-light.webp"><img src="docs/galeria/jogos/25-desktop-light.webp" width="225" alt="Slantwise · Captures réelles"></a>
<a href="docs/galeria/jogos/25-mobile-dark.webp"><img src="docs/galeria/jogos/25-mobile-dark.webp" width="225" alt="Slantwise · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | déductions du solveur | |
|---|---|---:|---|
| 01 | 2 × 2 | 4 | Référence |
| 02 | 3 × 3 | 9 | Plateau avec graine |
| 03 | 3 × 3 | 9 | Référence |
| 04 | 4 × 4 | 16 | Plateau avec graine |
| 05 | 4 × 4 | 16 | Référence |
| 06 | 5 × 5 | 25 | Plateau avec graine |
| 07 | 5 × 5 | 25 | Référence |
| 08 | 6 × 6 | 36 | Plateau avec graine |
| 09 | 6 × 6 | 36 | Référence |
| 10 | 7 × 7 | 49 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | déductions du solveur | |
|---|---|---:|---|
| Facile | 3 × 3 | 9 |  |
| Moyen | 4 × 4 | 16 |  |
| Difficile | 5 × 5 | 25 |  |

[Manuel PDF](docs/edition/25-slantwise/manual.pdf) · [README](docs/edition/25-slantwise/README.md) · [Code](src/logic/deductions.mjs)

</details>

<details>
<summary>26 · Odd Tracks</summary>

**Motifs. Raisonnez sur la parité de pistes qui se croisent.**

**Règles et objectif:** Remplissez tous les cercles. Chaque flèche inverse les cercles sur sa trajectoire jusqu’au bord. Deux inversions sur un cercle s’annulent.

**Symboles et indices:** Les flèches extérieures activent les pistes ; les cercles sont pleins ou vides ; un bouton fléché rempli indique une piste active.

**Commandes:** Touchez une flèche. Un bouton plein signale une trajectoire active ; touchez de nouveau pour l’éteindre. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Suivez la flèche jusqu’au bord. Les pistes peuvent se superposer ; deux inversions rétablissent l’état précédent du cercle.

**Erreur courante:** Une piste inverse les cercles au lieu de les remplir définitivement. Une seconde piste active qui traverse le même cercle peut le vider de nouveau.

**Stratégie avancée:** Un cercle atteint par une seule piste fixe l’état de cette piste. Aux croisements, deux pistes actives s’annulent : étudiez la parité des autres. Un cercle initialement vide demande un nombre impair d’inversions ; un cercle initialement plein, un nombre pair.

**Progression:** Lisez d’abord les pistes isolées. Dans les plateaux plus denses, les croisements peuvent obliger à compenser une inversion utile par une autre ailleurs.

[![Diagramme indépendant d’entraînement: Odd Tracks](docs/edition/26-odd-tracks/practice.png)](docs/edition/26-odd-tracks/practice.png)

<a href="docs/galeria/jogos/26-desktop-light.webp"><img src="docs/galeria/jogos/26-desktop-light.webp" width="225" alt="Odd Tracks · Captures réelles"></a>
<a href="docs/galeria/jogos/26-mobile-dark.webp"><img src="docs/galeria/jogos/26-mobile-dark.webp" width="225" alt="Odd Tracks · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | intersections | |
|---|---|---:|---|
| 01 | 2 × 2 | 2 | Référence |
| 02 | 3 × 3 | 5 | Plateau avec graine |
| 03 | 3 × 3 | 6 | Référence |
| 04 | 4 × 4 | 10 | Plateau avec graine |
| 05 | 4 × 4 | 9 | Référence |
| 06 | 5 × 5 | 18 | Plateau avec graine |
| 07 | 5 × 5 | 20 | Référence |
| 08 | 6 × 6 | 26 | Plateau avec graine |
| 09 | 6 × 6 | 27 | Référence |
| 10 | 7 × 7 | 34 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | intersections | |
|---|---|---:|---|
| Facile | 3 × 3 | 3 |  |
| Moyen | 5 × 5 | 11 |  |
| Difficile | 7 × 7 | 29 |  |

[Manuel PDF](docs/edition/26-odd-tracks/manual.pdf) · [README](docs/edition/26-odd-tracks/README.md) · [Code](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>27 · Sight Line</summary>

**Position. Combinez des lignes de visée qui se croisent.**

**Règles et objectif:** Trouvez les points cachés. Chaque flèche compte les points jusqu’au bord dans sa direction, même au-delà des autres indices.

**Symboles et indices:** Les flèches donnent la direction et leur nombre indique le total de points sur le rayon ; un indice souligné a déjà atteint son compte.

**Commandes:** Touchez plusieurs fois : marque → × (note) → vide. Un indice souligné voit déjà le nombre de points demandé. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Suivez chaque rayon dans le sens de sa flèche. Allez jusqu’au bord : les autres indices ne bloquent pas le rayon.

**Erreur courante:** Les autres indices n’arrêtent jamais un rayon, mais leurs cases n’abritent pas de points cachés. Un point peut satisfaire plusieurs flèches.

**Stratégie avancée:** Lorsqu’un rayon satisfait déjà son indice, ses autres cases ne peuvent pas contenir de point. Éliminez-les des possibilités de tous les rayons qui le croisent. Une flèche diagonale conserve sa direction jusqu’au bord ; une autre flèche sur son trajet ne fait pas obstacle.

**Progression:** Commencez par les rayons dont les cases disponibles se comptent facilement. Les dispositions plus complexes croisent les directions, si bien qu’une exclusion sur un rayon en restreint un autre à distance.

[![Diagramme indépendant d’entraînement: Sight Line](docs/edition/27-sight-line/practice.png)](docs/edition/27-sight-line/practice.png)

<a href="docs/galeria/jogos/27-desktop-light.webp"><img src="docs/galeria/jogos/27-desktop-light.webp" width="225" alt="Sight Line · Captures réelles"></a>
<a href="docs/galeria/jogos/27-mobile-dark.webp"><img src="docs/galeria/jogos/27-mobile-dark.webp" width="225" alt="Sight Line · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | directions | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 3 × 3 | 2 | Plateau avec graine |
| 03 | 4 × 4 | 5 | Référence |
| 04 | 4 × 4 | 3 | Plateau avec graine |
| 05 | 5 × 5 | 6 | Référence |
| 06 | 5 × 5 | 6 | Plateau avec graine |
| 07 | 5 × 5 | 4 | Référence |
| 08 | 5 × 5 | 6 | Plateau avec graine |
| 09 | 6 × 6 | 3 | Référence |
| 10 | 6 × 6 | 4 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | directions | |
|---|---|---:|---|
| Facile | 4 × 4 | 5 |  |
| Moyen | 5 × 5 | 5 |  |
| Difficile | 6 × 6 | 5 |  |

[Manuel PDF](docs/edition/27-sight-line/manual.pdf) · [README](docs/edition/27-sight-line/README.md) · [Code](src/logic/deductions.mjs)

</details>

<details>
<summary>28 · Tandem</summary>

**Position. Éliminez les paires incompatibles de part et d’autre des frontières.**

**Règles et objectif:** Placez deux points côte à côte dans chaque région délimitée par un trait épais. Les paires de régions différentes ne peuvent se toucher qu’en diagonale.

**Symboles et indices:** Les contours épais délimitent les régions ; un trait unit les points voisins ; une croix note une hypothèse.

**Commandes:** Actionnez la même case pour alterner : point, croix, puis vide ; la croix n’est qu’une note. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Les points fixes comptent ; un trait relie une paire complète. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Considérez les cases voisines par paires dans chaque région. Avant de marquer, vérifiez que le point ne bloque pas la région de l’autre côté de la frontière.

**Erreur courante:** Entre deux régions, le contact en diagonale est autorisé, pas par un côté. Dans une même région, les deux points doivent se toucher par un côté, pas par un coin.

**Stratégie avancée:** Comparez des paires entières, pas des points isolés. Si toutes les paires possibles d’une région occupent la même case de frontière, les cases de l’autre région qui partagent un côté avec elle sont exclues. Un point fixe compte dans la paire ; une case barrée est une note personnelle, pas un indice imprimé.

**Progression:** Commencez par les points fixes et les régions étroites. Ensuite, les paires concurrentes sur plusieurs frontières imposent de vérifier les conséquences chez les voisins avant de marquer.

[![Diagramme indépendant d’entraînement: Tandem](docs/edition/28-tandem/practice.png)](docs/edition/28-tandem/practice.png)

<a href="docs/galeria/jogos/28-desktop-light.webp"><img src="docs/galeria/jogos/28-desktop-light.webp" width="225" alt="Tandem · Captures réelles"></a>
<a href="docs/galeria/jogos/28-mobile-dark.webp"><img src="docs/galeria/jogos/28-mobile-dark.webp" width="225" alt="Tandem · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | régions indécises | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Référence |
| 02 | 4 × 4 | 2 | Plateau avec graine |
| 03 | 4 × 4 | 2 | Référence |
| 04 | 5 × 5 | 4 | Plateau avec graine |
| 05 | 5 × 5 | 5 | Référence |
| 06 | 7 × 7 | 5 | Plateau avec graine |
| 07 | 6 × 6 | 7 | Référence |
| 08 | 7 × 7 | 8 | Plateau avec graine |
| 09 | 7 × 7 | 10 | Référence |
| 10 | 8 × 8 | 11 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | régions indécises | |
|---|---|---:|---|
| Facile | 4 × 4 | 2 |  |
| Moyen | 5 × 5 | 2 |  |
| Difficile | 7 × 7 | 3 |  |

[Manuel PDF](docs/edition/28-tandem/manual.pdf) · [README](docs/edition/28-tandem/README.md) · [Code](src/logic/tandem.mjs)

</details>

<details>
<summary>29 · Split Vote</summary>

**Motifs. Comparez les quotas de blocs de quatre cases qui se recouvrent.**

**Règles et objectif:** Remplissez la grille avec ● et △. Chaque indice concerne les quatre cases voisines : trois du symbole indiqué, ou deux de chaque pour =.

**Symboles et indices:** Remplissez avec ● ou △ ; un indice cercle ou triangle demande trois de son symbole ; = en demande deux de chaque.

**Commandes:** Actionnez la même case pour alterner : point, triangle, puis vide. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

**Première approche:** Comparez deux indices qui se recouvrent. Retranchez mentalement les cases communes pour isoler ce que dit chaque indice sur ses cases propres.

**Erreur courante:** Le signe égal s’applique au bloc entier de quatre cases ; il n’impose ni diagonales identiques ni disposition particulière.

**Stratégie avancée:** Exprimez chaque indice en nombre de cercles pleins parmi quatre cases : cercle signifie trois, triangle signifie un, égal signifie deux. Soustrayez les objectifs de deux indices adjacents : les cases communes s’annulent. Un écart de deux impose des cercles dans les deux cases propres au bloc le plus riche en cercles, et des triangles dans les deux autres.

**Progression:** Commencez par compléter un indice presque satisfait. Ensuite, plusieurs cases de blocs superposés restent libres à la fois ; comparer les quotas peut imposer des symboles loin des données initiales.

[![Diagramme indépendant d’entraînement: Split Vote](docs/edition/29-split-vote/practice.png)](docs/edition/29-split-vote/practice.png)

<a href="docs/galeria/jogos/29-desktop-light.webp"><img src="docs/galeria/jogos/29-desktop-light.webp" width="225" alt="Split Vote · Captures réelles"></a>
<a href="docs/galeria/jogos/29-mobile-dark.webp"><img src="docs/galeria/jogos/29-mobile-dark.webp" width="225" alt="Split Vote · Captures réelles"></a>

**Dix positions de campagne**

| # | Taille | cases vides | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Référence |
| 02 | 4 × 4 | 7 | Plateau avec graine |
| 03 | 4 × 4 | 10 | Référence |
| 04 | 4 × 4 | 11 | Plateau avec graine |
| 05 | 4 × 4 | 12 | Référence |
| 06 | 5 × 5 | 16 | Plateau avec graine |
| 07 | 5 × 5 | 20 | Référence |
| 08 | 6 × 6 | 26 | Plateau avec graine |
| 09 | 6 × 6 | 32 | Référence |
| 10 | 7 × 7 | 39 | Plateau avec graine |

**Exemple avec la graine 2026**

| # | Taille | cases vides | |
|---|---|---:|---|
| Facile | 3 × 3 | 4 |  |
| Moyen | 4 × 4 | 9 |  |
| Difficile | 5 × 5 | 16 |  |

[Manuel PDF](docs/edition/29-split-vote/manual.pdf) · [README](docs/edition/29-split-vote/README.md) · [Code](src/logic/split-vote.mjs)

</details>

<a id="books"></a>
## Livres

<a href="docs/edition/books/concept.pdf"><img src="docs/edition/books/concept-cover.png" width="100" alt="Concept et sélection"></a> [Concept et sélection](docs/edition/books/concept.pdf)

<a href="docs/edition/books/brand.pdf"><img src="docs/edition/books/brand-cover.png" width="100" alt="Manuel de marque"></a> [Manuel de marque](docs/edition/books/brand.pdf)

<a href="docs/edition/books/interface.pdf"><img src="docs/edition/books/interface-cover.png" width="100" alt="Interface et accessibilité"></a> [Interface et accessibilité](docs/edition/books/interface.pdf)

<a href="docs/edition/books/games.pdf"><img src="docs/edition/books/games-cover.png" width="100" alt="Compagnon de tous les jeux"></a> [Compagnon de tous les jeux](docs/edition/books/games.pdf)

<a href="docs/edition/books/levels.pdf"><img src="docs/edition/books/levels-cover.png" width="100" alt="Carnet de conception des niveaux"></a> [Carnet de conception des niveaux](docs/edition/books/levels.pdf)

<a href="docs/edition/books/generation.pdf"><img src="docs/edition/books/generation-cover.png" width="100" alt="Génération et indices"></a> [Génération et indices](docs/edition/books/generation.pdf)

<a id="verification"></a>
## Guides et vérification

<details>
<summary>Guides et vérification</summary>

Dans `src/app` figurent le rendu, les libellés accessibles et la progression ; `src/logic` regroupe les moteurs indépendants ; `tools` reproduit campagnes, documents et ressources hors ligne ; `tests` vérifie règles et parcours ; `docs/referencia` conserve la référence approuvée. Consultez les notes d’ingénierie pour preuves et limites. Aucun droit sur des ressources externes n’est présumé.

- [Documentation](docs/README.md)
- [Édition pour les joueurs](docs/edition/README.md)
- [Ingénierie](docs/engenharia/README.md)
- [Matrice](docs/engenharia/matriz.csv)
- [Mode hors ligne](docs/engenharia/pwa.md)
- [Révision de difficulté](docs/engenharia/dificuldade.md)
- [Tutoriels](docs/engenharia/tutoriais.md)
- [Indices](docs/engenharia/dicas.md)
- [Paquet original](docs/referencia/Dot-and-Rule-Prompt.md)
- [Tests](tests/README.md)

```sh
node docs/referencia/testes/campanha.cjs
node docs/referencia/testes/inflow.cjs
node --test tests/*.test.mjs
node tools/build-campaign.mjs --check
node tools/build-tutorials.mjs --check
node tools/build-offline.mjs --check
node tools/generator-audit.mjs
python3 tools/check-edition.py
```

</details>
