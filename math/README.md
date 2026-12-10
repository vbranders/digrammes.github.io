# Je calcule — Les petits nombres

Atelier de calcul pour un enfant de maternelle, inspiré de l'organisation du site « Je lis les digrammes » fourni par le parent : préparation, carte d'exercice, série finie, plein écran facultatif, fichiers statiques. Les graphismes et le moteur sont nouveaux et les images sont des SVG générés localement.

## Version 5 — Rangement de gauche à droite

- Dans toutes les corrections qui déplacent des objets vers un tableau (dénombrement, réunion, addition et doubles), les objets sont pris selon leur abscisse initiale croissante, indépendamment de leur ordre de création. À abscisse égale, celui du haut passe en premier. La règle est identique avec les briques, les ronds et les étoiles, avec ou sans son ou animation. La synchronisation orale et les positions de destination sont inchangées.

## Version 4 — Voix mathématique, avance et code parent

- La voix privilégie automatiquement la meilleure voix française locale disponible, sans option de choix de voix. Les fichiers de secours sont toujours issus d’une synthèse eSpeak, donc moins naturels. Le canal audio unique et les fondus de 25 ms limitent les claquements ; un bruit de l’appareil ou de la synthèse native reste possible. Les nombres et les messages courts disposent de fichiers avec fondus et silence de bord.
- Dans les corrections qui rangent des objets, chaque déplacement commence avec la prononciation du nombre correspondant ; le nombre suivant attend la fin de la parole et un intervalle minimal de 560 ms. On dit « zéro » uniquement lorsque la collection est vide. Pour les cartes éclair, on annonce le résultat sans compter chaque objet. Les félicitations sont courtes (« Bravo ! »), y compris à la fin de la série. Les consignes utiles sont conservées.
- L’exemple guidé est décoché par défaut.
- Par défaut, pour toutes les activités, trois secondes après la fin de la correction et de la mini-fête, la question suivante arrive. Le bouton Suite se remplit progressivement ; il est cliquable immédiatement. Le bouton adjacent Ⅱ suspend le compte à rebours pour cette question seulement, et ▶ le reprend. Le réglage « Au clic » désactive cette avance pour toute la série. Les dialogues et la mise en arrière-plan suspendent aussi le compte à rebours. La dernière question mène à l’écran de fin, jamais à une nouvelle série.
- Code parent : `1234`. Il est demandé à l’ouverture pour accéder à la préparation, pour quitter la série, changer le son ou le plein écran pendant le jeu, et pour les actions de fin de série. La pause et le bouton Suite ne demandent pas le code. Ce verrou local évite les sorties accidentelles ; il n’est pas un mécanisme de sécurité et ne peut pas empêcher l’usage des commandes du navigateur, la fermeture de l’onglet ou le rechargement. Le code est dans `app.js`.

## Version 2 — Continuité visuelle et commandes simples (historique)

- **Combien en tout ?** : des briques bleues remplacent les ronds. À la correction, le cadre apparaît et chaque brique existante rejoint sa case, une par une (aucun remplacement du dessin). La fête intervient après la manipulation.
- **Fabriquer une collection** : les boutons + et − sont dans la zone de travail. Le bouton Fini confirme la quantité. Une réussite est suivie d’une fête de 0,95 seconde, puis d’une seconde de calme avant le prochain exercice (ou le bilan). Si les animations sont désactivées, seule la seconde de calme reste. Après deux erreurs, la correction reste visible jusqu’au bouton Suite. La pause suspend l’avancement automatique.
- **Cartes éclair** : un volet découvre puis masque la même carte ; sa position reste fixe. Le temps choisi correspond approximativement à la durée où les points sont entièrement visibles.
- Les autres activités privilégient la continuité : réunion des groupes dans un cadre, compléments qui apparaissent dans les cases, cache unique pour le gobelet, symbole ou nombre manquant complété, supports de calcul qui apparaissent sous l’énoncé sans l’effacer. La comparaison et l’association gardent leurs choix visibles. Les nouvelles questions remplacent naturellement le contenu, mais le cadre de travail reste fixe autant que possible.
- Libellés plus courts (Fini, Suite, Voir, Vu, Cache) et étoile de fin de série. Les autres activités gardent une avancée manuelle après la correction, pour laisser le temps de regarder.

## Démarrer en une minute

Décompresser l'archive et ouvrir `index.html`. Pour publier, copier tous les fichiers, y compris `audio/`, sur un hébergement statique (par exemple GitHub Pages ou le même hébergeur que le site de lecture). Aucun framework, serveur applicatif, compte ou compilation n'est nécessaire. Les fichiers peuvent aussi être utilisés localement avec un navigateur compatible. En cas de restrictions sur `file://`, servir le dossier avec `python3 -m http.server 8000`, puis ouvrir `http://localhost:8000`.

## Guide pédagogique

**Principe :** une quantité réelle avant un symbole, les relations entre quantités avant les procédures, la compréhension avant l'automatisation. Les étapes sont des repères flexibles, non des prérequis obligatoires, et le site se limite au nombre et au calcul. Il ne couvre pas toute la géométrie, les grandeurs, les mesures, les motifs ou le repérage spatial.

| Étape | Activités | Vérification hors écran |
|---|---|---|
| 1. Compter et construire | Compter, fabriquer une collection | Va chercher exactement 4 Lego ; combien en tout ? |
| 2. Reconnaître d'un coup d'œil | Cartes éclair, groupes structurés | Montre 2 à 4 doigts ou un dé, cache, demande ce qu'il a vu. |
| 3. Chiffres et quantités | Associer les collections, nombre entendu | Associer une carte « 5 » à 5 objets. |
| 4. Relations | Comparer, avant/après, suite | Ajouter une unité à une tour et comparer. |
| 5. Composer jusqu'à 5 | Groupes, complément, gobelet | Répartir 5 cubes entre deux bols. |
| 6. Composer jusqu'à 10 | Groupes, complément, gobelet, doubles | Boîte de 10 œufs et jetons. |
| 7. Ajouter et enlever | Ajouter, retirer, problèmes oraux | Garage : 3 voitures, puis 2 arrivent. |
| 8. Calcul mental | Addition, soustraction, complément | Expliquer sa stratégie, doigts autorisés. |
| 9. Dizaines et unités | Paquets de dix, unités libres | Grouper dix bâtonnets, puis ajouter des unités. |
| 10. Enrichissement | Calculs jusqu'à 20 | Compléter d'abord 10 avec un cadre. |

### Pour un enfant de presque cinq ans

- Premier jour : tester l'étape 1 sur 0–5, puis l'étape 2 sur 1–3. Ne pas tout faire en une séance. Si les chiffres ne sont pas connus, lire les réponses avec lui : les jeux à choix nécessitent leur reconnaissance.
- Ensuite : associer chiffres et quantités, comparer et explorer le nombre suivant/précédent. Revenir aux objets si nécessaire.
- Cœur de l'entraînement : étape 5, en particulier le gobelet et les compléments. Travailler 3 puis 4 puis 5, en alternant activités. Faire de même jusqu'à 6 puis 8 et 10 lorsque l'enfant est prêt.
- L'étape 7 peut commencer très tôt avec de petites quantités, en parallèle des décompositions. Ne pas attendre toutes les étapes pour raconter de petits problèmes.
- Les étapes 8 à 10 ne sont pas des objectifs obligatoires en M3. Les nombres jusqu'à 10 bien compris valent mieux qu'une avancée précipitée vers 20.

### Comment faire une séance

1. Choisir une seule activité et 6 exercices. 10 ou 15 sont possibles si l'enfant le souhaite. Si nécessaire, activer et faire l'exemple avec lui : lire/écouter, montrer les commandes, chercher une réponse, voir la correction.
2. Laisser l'enfant utiliser ses doigts, appuyer sur les grandes réponses ou construire avec + et −. L'exemple ne compte pas dans les résultats. Pour les cartes éclair, le temps réglable est uniquement un temps d'observation, jamais un délai de réponse. « Sans limite » laisse l'enfant masquer les points lorsqu'il est prêt.
3. Après une erreur, une indication permet de retenter. Le bouton « Un indice » peut afficher une représentation, parfois la solution : c'est un apprentissage accompagné. Après deux erreurs, la solution est montrée sans sanction et la série continue. Les corrections sont expliquées en mots et, lorsque pertinent, avec des objets représentés.
4. Après une réussite, un bref encouragement et une animation facultative accompagnent la correction. Pas de score enfant, pas de chronomètre de réponse, de séries quotidiennes, de niveaux verrouillés, de classement, de monnaie, de récompenses à collectionner, ni de relance automatique d’une nouvelle série. Le passage entre exercices est réglable. La séance peut être interrompue sans perdre le bilan déjà réalisé.
5. Refaire une partie de la tâche avec de vrais objets, hors écran. Le résultat du QCM peut être obtenu par hasard, par élimination ou grâce aux aides ; ce n'est pas une preuve de maîtrise. Observer aussi le raisonnement oral et la réussite quelques jours plus tard.

### Bilan parental

Le site conserve jusqu'à 100 séries sur l'appareil (localStorage si autorisé). « Seul » signifie réponse correcte du premier coup sans indice demandé ; « Aidé », réussite après aide ou erreur ; « Corrigé », correction après deux erreurs. Une série interrompue ne compte que les exercices terminés. Les exemples sont exclus. On peut exporter le CSV ou tout effacer. Aucune donnée n'est envoyée par l'application ; un hébergeur web peut néanmoins avoir ses propres journaux techniques. Sur fichier local, le comportement du stockage varie selon le navigateur. Les séries en cours ne sont pas restaurées après un rechargement.

### Pourquoi ces choix ?

Les exercices privilégient les petites collections, la reconnaissance directe des petites quantités, les représentations variées, la composition/décomposition, la verbalisation et les liens entre manipulation et abstraction. Le site n'est pas un programme validé expérimentalement, ni un bilan standardisé. Il est conçu comme complément à des activités avec un adulte et des objets réels. Le soroban n'est pas inclus dans cette version : les conventions de valeur de ses boules sont mieux abordées en parallèle, une fois les quantités comprises.

Ressources pédagogiques qui ont éclairé la conception :
- Éduscol, [Acquérir les premiers outils mathématiques — cycle 1](https://eduscol.education.gouv.fr/4674/acquerir-les-premiers-outils-mathematiques-cycle-1), notamment composition et décomposition et collections jusqu'à 10.
- Education Endowment Foundation, [Improving Mathematics in the Early Years and Key Stage 1](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/early-maths/), et [Teaching the association between number and quantity](https://educationendowmentfoundation.org.uk/early-years/evidence-store/early-mathematics/teaching-association-between-number-and-quantity).
- EEF, [Use manipulatives and representations to develop understanding](https://educationendowmentfoundation.org.uk/early-years/maths/use-manipulatives-and-representations-to-develop-understanding/).

Ces ressources éclairent les principes pédagogiques ; elles ne certifient pas le site ni son efficacité pour un enfant particulier.

## Architecture et maintenance

- `index.html` : écrans et commandes HTML.
- `style.css` : interface tactile, responsive, contraste, mouvement réduit.
- `exercices.js` : catalogue des 10 étapes, 26 activités (21 types de générateurs), difficultés, génération aléatoire et dessins SVG. Chaque problème contient une réponse exacte, les distracteurs, un indice et une correction. Le tirage essaie d'éviter les répétitions immédiates lorsque le domaine de nombres le permet.
- `scene.js` : scènes stables et animations pédagogiques (SVG et CSS), sans bibliothèque.
- `voice.js` et `number-audio.js` : lecture synchronisée, voix locale automatique, fichiers courts intégrés et fondus.
- `app.js` : déroulement des séries, exemple, son, corrections, progression, bilan local, clavier (1/2/3 pour la position des réponses ; Entrée pour avancer hors bouton actif ; Échap pour pause).
- `audio.js` et `audio/` : dictionnaire et 1 511 phrases synthétiques MP3 créées avec eSpeak, voix française de Belgique, et LAME. Une voix française locale du navigateur est préférée quand elle existe. Si la synthèse ou le son sont bloqués, les consignes restent visibles ; le parent doit lire pour un enfant non lecteur. Aucun appel vers un service de voix distant.
- `build-audio.js`, `build-audio.py` : régénérer les sons après modification des textes, avec Node.js, Python 3, eSpeak et LAME. Les fichiers audio sont déjà fournis, ces dépendances ne sont pas nécessaires pour jouer. Exécuter `python3 build-audio.py` depuis le dossier. Le catalogue est obtenu par tirages déterministes nombreux ; une modification des plages numériques demande de retester la couverture.

Le plein écran est facultatif et dépend du navigateur ; aucun verrouillage parental ne contraint l'enfant à rester dans le jeu. Les réglages principaux se trouvent à l'accueil et les données de bilan sont accessibles depuis cet écran. Une préférence système « réduire les animations » est respectée.

## Vérifications réalisées

Contrôle de syntaxe JavaScript, 85 000 problèmes générés (réponse unique, limites, présence des indices/corrections et correspondance des phrases audio), navigation sur chaque activité, essais avec indice et erreurs, fin de série et interruption, affichage simulé sur 390 × 844, 667 × 375, 768 × 1024 et 1024 × 768 dans Chromium. Le navigateur de test interdit la navigation locale et le plein écran par politique système : l'interface et les scripts ont été chargés directement dans une page de test. L'audio MP3 a été généré et un fichier contrôlé par ffprobe ; l'écoute réelle sur l'appareil de l'enfant, Safari/iOS, les interactions physiques et les effets pédagogiques n'ont pas été testés. Prévoir une première séance accompagnée.


### Vérifications de la version 2
Navigation sur les 26 activités, identité des éléments SVG avant et après correction, déplacement séquentiel des briques, volet des cartes éclair, série de construction avec erreur puis correction, enchaînement automatique et suspension/reprise pendant l’exemple guidé, contrôle de débordement sur les trois formats d’écran. Tests réalisés dans Chromium, y compris avec la préférence de mouvement réduit ; pas de test physique ni Safari/iPad.


## Version 3 — Choix des objets et volet coulissant

Le parent choisit les briques Lego, les ronds ou les étoiles dans les réglages. Le choix reste identique pendant toute la série et est mémorisé sur l’appareil si le stockage local est disponible. Les formes sont utilisées dans les scènes, les réponses illustrées et les corrections ; les consignes textuelles et vocales sont adaptées. Les couleurs et les positions mathématiques ne changent pas selon la forme. `objects.js` centralise les formes et les libellés.

Le volet opaque des cartes éclair coulisse verticalement en 380 ms dans chaque direction ; le dessin reste immobile derrière lui et n’est jamais fondu ni remplacé pendant l’ouverture/fermeture. Le temps d’observation choisi commence après l’ouverture complète. Les réponses numériques ne sont proposées qu’après fermeture complète. Le réglage système de mouvement réduit est respecté (volet instantané). Le choix de 380 ms est une hypothèse ergonomique, à ajuster en observant l’enfant.

Vérifications V3 : navigation sur les 26 activités pour les trois formes (78 parcours), absence d’erreurs JavaScript, absence de débordement horizontal sur téléphone simulé, contrôle de l’opacité et de la position intermédiaire du volet, identité DOM du dessin après ouverture/fermeture et indice. Tests Chromium uniquement. 2 166 clips audio dans le dictionnaire, dont les variantes des trois formes ; pas d’écoute exhaustive ni d’essai sur iPad réel. `build-audio.js` génère les variantes lors d’une reconstruction du catalogue audio ; `extend-audio.js` liste les variantes manquantes d’un catalogue existant.
