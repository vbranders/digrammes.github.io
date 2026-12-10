# Je lis les digrammes — V3.1

Exercices de lecture pour un enfant qui connaît les lettres et découvre les digrammes (dès 4–5 ans, selon son niveau).

**Pas de compte, pas de publicité, pas de connexion nécessaire en local.**

## 1. Je veux simplement utiliser le jeu (1 minute)

Si vous avez reçu un lien Internet : ouvrez-le. Rien à installer.

Si vous avez reçu un fichier ZIP :

1. Clic droit sur le ZIP → Extraire tout (sur Mac, double-clic).
2. Ouvrez le dossier `lecture-digrammes`.
3. Double-cliquez sur `index.html`.

Si vous avez reçu le fichier HTML autonome, double-cliquez simplement dessus. Gardez le dossier entier pour la version ZIP : ne déplacez pas `index.html` seul.

### Préparer une séance

- Cochez les sons que l'enfant connaît ou travaille.
- Laissez « Colorer les digrammes » et « Mélanger les mots » cochés si cela lui convient.
- Cliquez sur **Commencer**, puis **Plein écran** si disponible.
- L'enfant lit le mot, appuie sur Espace pour voir l'image, puis Espace pour continuer. À la souris, Vérifier et Suivant sont au même endroit.
- Le bouton Relire masque l'image ; Précédent revient au mot précédent sans réponse.

| Commande | Clavier |
|---|---|
| Vérifier / Suivant | Espace |
| Précédent | Flèche gauche |
| Suivant (après vérification) | Flèche droite |
| Relire | R |

**Code parental : 1234.** Il protège les réglages et la sortie du plein écran depuis le jeu. Si le navigateur quitte le plein écran pendant une séance, le jeu se met en pause. Reprendre le plein écran ne demande pas de code. Continuer en mode fenêtre en demande un.

Attention : le site ne verrouille pas l'appareil (Échap, F11, fermeture de l'onglet, etc.). Certains navigateurs mobiles ne proposent pas le plein écran. Un adulte reste responsable du cadre d'utilisation. Le jeu n'enregistre pas la voix et ne juge pas la lecture : l'enfant compare le mot lu à l'image. Le stockage de session peut conserver la progression dans le même onglet, selon le navigateur.

## 2. Je veux partager le jeu

**Le plus simple : envoyer un lien.** Le destinataire n'a besoin d'aucune compétence technique.

Pour un usage local sur ordinateur : envoyez le HTML autonome (un seul fichier). Certaines messageries bloquent les pièces jointes HTML : dans ce cas préférez un lien ou l'archive ZIP.

Pour un site hébergé : utilisez un hébergement de fichiers statiques. Par exemple, Netlify Drop (https://app.netlify.com/drop) accepte un dossier de publication. Vérifiez les conditions et quotas en vigueur. Un compte peut être demandé au propriétaire du site, pas aux lecteurs.

Préparez un dossier de publication contenant uniquement :

- `index.html`
- `style.css`
- `app.js`
- `mots.js`
- `images/` (avec tous ses sous-dossiers)
- `CREDITS.txt` (attribution des illustrations)

Déposez ce dossier sur l'hébergement. Vérifiez le lien obtenu dans un autre navigateur, puis partagez-le. Pour une mise à jour, redéployez sur **le même site** ; le lien reste identique. Le site n'est pas préhébergé dans cette archive. Conservez les fichiers sources ailleurs pour les prochaines mises à jour.

## 3. Je veux ajouter un mot (5 minutes après installation de Python)

### Une seule fois : installer Python 3

Téléchargez Python 3 depuis https://www.python.org/downloads/ si vous ne l'avez pas. Sur Windows, cochez « Add Python to PATH » si proposé. Aucune bibliothèque supplémentaire n'est nécessaire.

Ouvrez un terminal dans le dossier `lecture-digrammes` : sur Windows, ouvrez le dossier, tapez `cmd` dans la barre d'adresse et validez ; sur macOS/Linux, ouvrez un terminal puis utilisez `cd` suivi du chemin du dossier (entre guillemets si nécessaire).

### À chaque ajout

Exemple : ajouter `goutt(e)` dans `ou.txt`.

1. Ouvrez `ou.txt` avec un éditeur de texte simple (Bloc-notes, TextEdit en texte brut, VS Code). Ajoutez `goutt(e)` sur sa propre ligne. Enregistrez en UTF-8.
2. Ajoutez une image claire de goutte dans `images/ou/`, nommée `goutte.png` (ou `.svg`, `.jpg`, `.jpeg`, `.webp`). Les parenthèses ne font pas partie du nom de fichier. Extensions en minuscules ; accents conservés.
3. Dans le terminal, lancez :

   ```sh
   python actualiser.py
   ```

   Sur Windows si `python` est absent : `py actualiser.py`. Sur macOS/Linux : `python3 actualiser.py`.

4. Si le script annonce `OK`, ouvrez `controle-images.html` et vérifiez les images. Puis ouvrez `index.html`, lancez une nouvelle série et vérifiez le nouveau mot.
5. Si vous utilisez la version autonome, régénérez-la aussi :

   ```sh
   python actualiser.py --autonome ../je-lis-les-digrammes.html
   ```

6. Si vous avez publié le jeu, redéployez les fichiers mis à jour sur le même site.

**Ne modifiez jamais `mots.js` à la main.** Il est généré automatiquement. Modifier uniquement le fichier TXT ne met pas le jeu à jour.

### Lettres muettes et mots mixtes

Une ligne = un mot, sans espace ni ponctuation autre que les parenthèses.

| À écrire | Image |
|---|---|
| `lou(p)` | `loup.svg` |
| `(h)ibou` | `hibou.svg` |
| `cha(t)` | `chat.svg` |
| `bouch(e)` | `bouche.svg` |
| `ours` | `ours.svg` |

Les lettres entre parenthèses sont grisées, sans afficher les parenthèses. Annotations manuelles selon la prononciation du mot isolé. Ne grisez pas une lettre prononcée ni une lettre appartenant à un digramme actif.

Un mot contenant plusieurs digrammes déclarés doit figurer **dans toutes les listes correspondantes**, avec exactement la même annotation. Exemple : `mouton` dans `ou.txt` et `on.txt`, avec `mouton.svg` dans `images/ou/` et `images/on/`. Copiez la même image dans les deux dossiers. Le jeu ne présente ce mot qu'une fois, lorsque tous ses digrammes sont sélectionnés.

### Choisir un bon mot et une bonne image

- Mot court, connu, concret, facile à décoder avec les sons déjà appris.
- Préférer les noms au singulier, sans lettres ou graphies non maîtrisées.
- Éviter les mots où la suite de lettres ne produit pas le son attendu (ex. `on` dans « bonne », `ch` dans « chorale »).
- Dessin ou photo isolée, fond neutre, sans texte ni autre objet qui prête à confusion.
- Vérifier l'image avec l'enfant ou un adulte ; utiliser une illustration dont vous avez les droits de diffusion.

## 4. Je veux vérifier avant de publier

Pour contrôler sans régénérer :

```sh
python actualiser.py --verifier
```

| Vérification | Automatique ? |
|---|---|
| Liste absente, vide ou mot dupliqué | Oui |
| Parenthèses incorrectes, caractères invalides | Oui |
| Mot absent d'une liste requise / dans une mauvaise liste | Oui |
| Annotations différentes pour un mot mixte | Oui |
| Image manquante ou plusieurs formats pour le même mot | Oui |
| SVG XML mal formé ou certains éléments actifs | Oui |
| Signatures/structure minimale PNG, JPEG, WebP | Oui, contrôle partiel |
| Images inutilisées ou copies différentes | Avertissement |
| Décodage réel dans le navigateur | Planche de contrôle, après régénération |
| Orthographe, prononciation, lettres muettes, sens de l'image | Non, à contrôler par un adulte |

En cas d'erreur, le script liste les problèmes et ne régénère pas les fichiers. Le jeu précédemment généré reste disponible, sauf si ses images ont été supprimées/renommées. Corrigez d'abord les erreurs. Si une image ne peut pas se charger pendant le jeu, « Image indisponible » s'affiche à la place ; la navigation reste possible.

**Avant toute diffusion :**

- [ ] Le script annonce OK.
- [ ] `controle-images.html` : aucune image rouge ou invisible, chaque image correspond au mot.
- [ ] Les mots et lettres muettes sont justes.
- [ ] Nouvelle série testée avec les sons concernés, navigation et code parental.
- [ ] Version autonome ou site publié mis à jour, selon le format utilisé.

Les contrôles de fichiers ne sont pas un antivirus et ne garantissent pas que tous les SVG ou images sont sûrs. Utilisez des fichiers de confiance. La planche de contrôle est destinée aux adultes et n'est pas liée depuis le jeu.

## 5. Je veux ajouter un digramme (exemple : « oi »)

La V3.1 permet d'ajouter un digramme **sans modifier HTML, CSS ou JavaScript**.

1. Dans `digrammes.json`, ajoutez un objet à la liste, séparé du précédent par une virgule. Exemple complet :

   ```json
   [
     {"son": "ou", "exemple": "loup", "couleur": "#a14422"},
     {"son": "on", "exemple": "ballon", "couleur": "#245f99"},
     {"son": "ch", "exemple": "chat", "couleur": "#7752a0"},
     {"son": "oi", "exemple": "poire", "couleur": "#347044"}
   ]
   ```

2. Créez `oi.txt`, par exemple avec `poir(e)` sur une ligne.
3. Créez le dossier `images/oi/` et ajoutez `poire.png` ou `poire.svg`.
4. Vérifiez **tous** les anciens mots contenant `oi` : ils doivent aussi apparaître dans `oi.txt`, avec leur image dans `images/oi/`. Vérifiez que `oi` y est réellement prononcé comme prévu.
5. Exécutez `python actualiser.py` et corrigez les éventuelles erreurs. La nouvelle case, la couleur et la sélection sont générées automatiquement. L'exemple doit figurer dans la liste du digramme.
6. Testez seul et en combinaison, puis redéployez ou régénérez le HTML autonome.

**Limite importante :** la version actuelle identifie les digrammes par leurs deux lettres écrites. Elle ne connaît pas la phonétique. Elle ne gère pas les trigrammes ni les graphèmes qui se chevauchent ; elle bloque ces chevauchements plutôt que d'afficher une coloration incohérente. Ajouter un son comme `an` peut obliger à revoir des mots existants. Ne pas ajouter mécaniquement tous les mots ayant la même graphie.

## 6. Pour les technophiles

| Fichier | Rôle |
|---|---|
| `index.html`, `style.css`, `app.js` | Interface et logique du jeu |
| `digrammes.json` | Configuration des digrammes, exemples, couleurs |
| `ou.txt`, `on.txt`, `ch.txt` | Banque éditable, UTF-8 |
| `images/<digramme>/` | Illustrations, nom exact du mot |
| `actualiser.py` | Validation, génération, export autonome |
| `mots.js` | Banque et configuration générées |
| `controle-images.html` | Galerie de vérification générée |
| `CREDITS.txt` | Origine et licence des illustrations |

Application statique sans dépendance JS, sans requête distante nécessaire. Le fichier TXT n'est pas lu directement par le navigateur pour éviter les restrictions de `file://`. Modifier le PIN : `PARENT_PIN` dans `app.js` (quatre chiffres). Régénérez le HTML autonome ensuite. Le PIN côté client est une protection contre les manipulations accidentelles, pas un mécanisme d'authentification sécurisé.

Pour tester via HTTP local, si souhaité : `python -m http.server 8000`, puis ouvrir `http://localhost:8000`. Arrêter avec Ctrl+C. Une PWA n'est pas incluse.

### Dépannage rapide

- **Le nouveau mot n'apparaît pas :** relancez `actualiser.py`, sélectionnez tous ses digrammes et démarrez une nouvelle série (une ancienne session peut être restaurée). Rechargez la page ; si hébergée, vérifiez le redéploiement.
- **Image manquante :** vérifiez le dossier, l'extension, les accents et le nom exact sans parenthèses.
- **Python introuvable :** essayez `py` ou `python3`, ou installez Python 3.
- **Le plein écran ne marche pas :** essayez un autre navigateur ou utilisez le mode fenêtre avec un adulte.
- **Je veux repartir de zéro :** accédez aux Réglages avec le code parental et lancez une nouvelle série.

## 7. Illustrations et état initial

47 mots distincts, 57 fichiers images (certains dupliqués pour les mots mixtes). Les 57 SVG de départ ont été rendus lors de l'audit de cette version. Les dessins ont été revus visuellement ; certains peuvent rester ambigus pour un enfant : melon (peut évoquer une pastèque), biche (peut évoquer un cerf), bijou (bague), mouton (bélier), bouton (bouton de vêtement), poche (flèche vers la poche). Aucun test auprès d'enfants n'a été réalisé.

Illustrations Twemoji (Twitter, Inc. et contributeurs), CC BY 4.0, et dessins vectoriels originaux. Voir `CREDITS.txt`. Pour une diffusion publique, respectez aussi les licences des nouvelles illustrations. Les droits des illustrations Twemoji ne sont pas transférés par ce projet.
