# Je lis les digrammes

**Je lis les digrammes** est un outil pédagogique gratuit d'entraînement à la lecture en français, destiné aux enfants qui connaissent les lettres et découvrent les digrammes. Il peut être utilisé en classe, à la maison ou dans le cadre d'un accompagnement individuel.

L'objectif est de favoriser le décodage des mots avant d'en découvrir le sens grâce à une illustration. Le projet a été développé avec l'assistance de l'intelligence artificielle, sans objectif commercial.

## Fonctionnalités

- 7 digrammes à travailler : **ou, on, ch, an, in, oi, ai**.
- 95 mots illustrés dans la version actuelle.
- Sélection d'un ou de plusieurs digrammes.
- Affichage en minuscules ou en majuscules, coloration facultative des digrammes et lettres muettes grisées.
- Mélange facultatif des mots et suivi de la progression.
- Révélation de l'illustration après la lecture, pour permettre l'autovérification.
- Mode plein écran et accès aux réglages protégé par un code parental.
- Galerie des mots et illustrations, fiches A4 et livrets imprimables.

Un mot contenant plusieurs digrammes de la banque n'est proposé que si tous ces digrammes sont sélectionnés.

## Utilisation

1. Choisir les digrammes à travailler et les options d'affichage.
2. Cliquer sur **Commencer**, puis activer le plein écran si souhaité.
3. Lire le mot affiché.
4. Cliquer sur **Vérifier** ou appuyer sur la barre d'espace pour découvrir l'illustration.
5. Passer au mot suivant.

| Action | Raccourci clavier |
| --- | --- |
| Vérifier / Suivant | Espace |
| Mot précédent | Flèche gauche |
| Mot suivant (après vérification) | Flèche droite |
| Relire (masquer l'illustration) | R |

Le code parental par défaut est `1234`. Il permet de limiter les manipulations accidentelles, mais ne constitue pas un dispositif de sécurité ni de verrouillage de l'appareil.

Le site ne reconnaît pas la voix et n'évalue pas automatiquement la lecture. Il ne nécessite ni compte ni connexion Internet pour une utilisation locale. La progression peut être conservée dans le stockage de session du navigateur.

## Version papier

La galerie accessible depuis l'accueil permet également d'accéder aux documents imprimables :

- fiches A4 pour chaque digramme ;
- livrets pour chaque digramme ;
- recueil A4 de tous les mots, sans doublons.

Pour les livrets : imprimer en A4 paysage, recto-verso (bord court), à taille réelle, sans activer un mode livret supplémentaire. Plier ensuite les feuilles ensemble.

## Installation et hébergement

Le site utilise HTML, CSS et JavaScript, sans dépendance JavaScript externe ni serveur applicatif.

Pour l'utiliser localement, télécharger le dépôt, extraire l'archive et ouvrir `index.html` dans un navigateur. Conserver les fichiers et dossiers ensemble.

Pour le publier sur GitHub Pages, placer les fichiers du site à la racine du dépôt et sélectionner la branche de publication dans les réglages Pages. Le site doit notamment conserver `mots.js`, `controle-images.html`, `images/` et `pdf/`, ainsi que les fichiers HTML, CSS, JavaScript et de crédits associés.

## Modifier ou enrichir le projet

La banque de mots est organisée dans des fichiers texte, un par digramme (`ou.txt`, `on.txt`, etc.). Les illustrations sont rangées dans les sous-dossiers correspondants de `images/`.

Pour ajouter un mot :

1. Ajouter le mot dans le fichier texte approprié, une ligne par mot.
2. Ajouter son illustration dans le dossier correspondant.
3. Placer les lettres muettes entre parenthèses dans le fichier texte (par exemple `lou(p)` et `loup.svg`).
4. Si le mot contient plusieurs digrammes déclarés, l'ajouter dans chaque liste concernée avec la même annotation et la même illustration.
5. Régénérer les fichiers et vérifier la galerie.

Les digrammes, leurs exemples et leurs couleurs sont définis dans `digrammes.json`. Le repérage repose sur les lettres écrites et non sur une analyse phonétique : les mots et les lettres muettes doivent donc être vérifiés manuellement.

### Régénération

Python 3 est nécessaire uniquement pour modifier et régénérer les fichiers, pas pour jouer.

Pour contrôler les sources sans les modifier :

```sh
python3 actualiser.py --verifier
```

Pour régénérer le site sans générer les PDF :

```sh
python3 actualiser.py --sans-pdf
```

Pour régénérer le site et les PDF, installer les dépendances suivantes (de préférence dans un environnement virtuel) :

```sh
python3 -m pip install reportlab svglib Pillow
python3 actualiser.py
```

Sur Windows, utiliser `python` ou `py` si nécessaire.

Ne pas modifier `mots.js` directement : il est généré automatiquement. Après chaque mise à jour, vérifier les mots et illustrations dans `controle-images.html` et tester une nouvelle série. Voir également `IMPRESSION.txt` pour les instructions d'impression.

## Licence

Le code original et les contributions propres à ce projet sont mis à disposition sous licence [MIT](LICENSE), dans la mesure des droits détenus par leurs auteurs.

**Les illustrations, pictogrammes et autres ressources provenant de tiers sont expressément exclus de cette licence MIT.** Cette exclusion s'applique également à ces ressources lorsqu'elles sont intégrées aux PDF ou à d'autres fichiers générés.

Ces éléments restent soumis à leurs licences respectives. Leur présence dans ce dépôt ne constitue pas une autorisation générale de les copier, de les modifier ou de les redistribuer.

## Crédits et droits d'auteur

Une partie des illustrations est issue de [Twemoji](https://github.com/twitter/twemoji) (Twitter, Inc. et contributeurs), sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Certaines illustrations ont été converties en SVG et recadrées.

D'autres illustrations proviennent de sources externes, notamment [Flaticon](https://www.flaticon.com/). Leurs auteurs et conditions d'utilisation doivent être identifiés et vérifiés individuellement. Les crédits existants figurent dans [CREDITS.txt](CREDITS.txt) et doivent être complétés pour couvrir les ressources ajoutées depuis sa rédaction.

Les droits des auteurs des ressources tierces sont réservés conformément à leurs licences respectives.

Si vous constatez une erreur, une illustration inadaptée ou un problème d'attribution ou de droits d'auteur, vous pouvez le signaler dans la section **Issues** du dépôt GitHub.

## Contributions

Les suggestions pédagogiques, corrections, propositions de nouveaux mots et améliorations du code sont les bienvenues. Toute illustration proposée doit être accompagnée de sa source, de son auteur et d'une licence compatible avec sa publication et sa redistribution.
