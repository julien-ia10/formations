import type { Ressource } from '@/lib/ressources';

const DOSSIER = '/ressources/kit-opus-5-6';

export const kitOpus56: Ressource = {
  slug: 'kit-opus-5-6',
  mots: ['OPUS'],
  nom: 'Kit de démarrage Opus 5.6',
  cree: '2026-12-22',
  titre: 'Le kit de démarrage',
  titreSurligne: 'Opus 5.6',
  accroche: 'Refais chez toi ce que tu as vu dans ma vidéo : les scènes 3D et les vidéos Instagram. Tu copies mes prompts, Claude fait le reste.',
  points: [
    '5 prompts 3D à copier-coller',
    '3 styles de vidéos Instagram',
    '3 skills pour Claude Code',
    'Le guide d’Anthropic, résumé en français',
  ],
  bouton: 'Recevoir le kit',
  alertes: 5,
  fichier: { src: `${DOSSIER}/kit-opus-5-6.zip`, texte: 'Télécharger le kit complet' },
  vitrine: {
    logo: `${DOSSIER}/claude.svg`,
    scenesTitre: '5 scènes 3D, avec leur prompt',
    scenesTexte: 'Ces images viennent des fichiers du kit. Tu les ouvres d’un double-clic, puis tu refais les tiennes avec le même prompt.',
    scenes: [
      { nom: 'L’horloge mécanique', image: `${DOSSIER}/horloge-mecanique.webp`, alt: 'Horloge en laiton dont on voit les engrenages', texte: 'De vrais engrenages, une vue éclatée et le temps qui accélère jusqu’à ×100.', mesure: '16 min, 3,50 $' },
      { nom: 'L’océan et le voilier', image: `${DOSSIER}/ocean-voilier.webp`, alt: 'Voilier sur l’océan au coucher du soleil', texte: 'Le jour, la nuit, et une tempête qui se lève quand tu cliques.', mesure: '15 min, 3,53 $' },
      { nom: 'Notre-Dame de Paris', image: `${DOSSIER}/notre-dame.webp`, alt: 'Cathédrale Notre-Dame de Paris en 3D', texte: 'La cathédrale à l’échelle. Tu en fais le tour, puis tu entres à pied.', mesure: '22 min, 4,91 $' },
      { nom: 'Le Rubik’s Cube', image: `${DOSSIER}/rubiks-cube.webp`, alt: 'Rubik’s Cube en 3D', texte: 'Tu joues à la souris ou au clavier. Un bouton le résout devant toi.', mesure: '10 min, 2,27 $' },
      { nom: 'Le circuit de billes', image: `${DOSSIER}/circuit-de-billes.webp`, alt: 'Circuit de billes avec rampes, tubes et entonnoir', texte: 'Tu poses les pièces, tu lâches 20 billes, la physique fait le reste.', mesure: '47 min, 7,25 $' },
    ],
    stylesTitre: '3 styles de vidéos Instagram',
    stylesTexte: 'Donne ton sujet à Claude Code et choisis un style. Il écrit les plans, anime et te rend une vidéo verticale, au format des Reels.',
    styles: [
      { nom: 'Prompt en direct', video: `${DOSSIER}/video-prompt.mp4`, affiche: `${DOSSIER}/video-prompt.webp`, texte: 'On voit la demande s’écrire et Claude travailler.' },
      { nom: 'Visite de dépôt', video: `${DOSSIER}/video-depot.mp4`, affiche: `${DOSSIER}/video-depot.webp`, texte: 'Pour présenter un outil trouvé sur GitHub.' },
      { nom: 'Assistant à la bibliothèque', video: `${DOSSIER}/video-bibliotheque.mp4`, affiche: `${DOSSIER}/video-bibliotheque.webp`, texte: 'Un petit robot en pixels raconte ton idée.' },
    ],
    guide: {
      titre: 'Le guide d’Anthropic, résumé en français',
      texte: 'Anthropic explique comment tirer le meilleur d’Opus 5.6. L’article est en anglais et prend 16 minutes à lire. Dans le kit, tu as l’essentiel en 10 conseils, avec les phrases à copier.',
      points: [
        'Confier un travail entier, avec un moyen de le vérifier',
        'Partir d’un croquis ou d’une capture d’écran',
        'Garder le contrôle quand Claude travaille longtemps',
      ],
      image: `${DOSSIER}/guide-anthropic.webp`,
      alt: 'Haut de l’article « Getting the most out of Opus 5.6 », d’Addy Osmani, publié le 21 décembre 2026',
      legende: 'L’article original, sur claude.dev. Le lien est dans le kit.',
    },
    plusTitre: 'Et aussi dans le kit',
    plus: [
      { nom: '3 skills pour Claude Code', texte: 'Elles cadrent une scène 3D, la gardent fluide et vérifient le résultat dans un vrai navigateur.' },
      { nom: 'Le duel contre GPT-6.3 Astra', texte: 'Ses 5 scènes à ouvrir à côté de celles d’Opus 5.6, mes temps, mes coûts et une grille pour les noter.' },
      { nom: 'Mes consignes 3D', texte: 'Un fichier CLAUDE.md à poser dans ton projet. Claude les relit à chaque session.' },
      { nom: '6 mois de Claude Ultra gratuits', texte: 'Le programme officiel d’Anthropic, réservé aux contributeurs open source. Un script vérifie une partie des conditions pour toi.' },
    ],
    mention: 'Contenu indépendant, sans affiliation avec Anthropic. Temps et coûts mesurés sur mes propres tests, au tarif API.',
  },
  contenu: `
<h2>Par où commencer</h2>
<ol>
<li>Télécharge le kit avec le bouton ci-dessus, puis décompresse-le. Fais-le depuis un ordinateur.</li>
<li>Ouvre le dossier <strong>tests</strong>, puis <strong>claude-opus-5-6</strong>. Double-clique sur une scène : elle s’ouvre dans ton navigateur (il faut internet).</li>
<li>Copie un des 5 prompts ci-dessous dans Claude Code, avec Opus 5.6. Tu obtiens un fichier à ouvrir de la même façon.</li>
</ol>

<h2>Bien utiliser Opus 5.6 : le guide d’Anthropic</h2>
<p>Le 21 décembre 2026, Addy Osmani a publié « Getting the most out of Opus 5.6 » sur le blog développeurs de Claude. C’est en anglais, 16 minutes de lecture. Voici l’essentiel en français, avec des phrases à copier. <a href="https://claude.dev/blog/getting-the-most-out-of-opus-5-6/">Lire l’article original</a>.</p>

<h3>1. Confie le travail entier, avec un moyen de vérifier</h3>
<p>Décris le résultat attendu et la façon de le contrôler : un test, un chiffre à battre, une liste de points. Laisse Claude choisir la méthode. Dans un des essais de l’article, Opus 5.6 a trouvé la vraie cause d’une lenteur 5 fois sur 5, contre 2 fois sur 5 pour Opus 5.5.</p>
<pre><code>[Ce qui ne va pas]. Commence par mesurer, puis corrige la cause principale. Garde ta correction seulement si le gain est net et si tout le reste marche encore. À la fin, donne-moi les chiffres avant et après.</code></pre>

<h3>2. Montre au lieu de décrire</h3>
<p>Joins directement ton croquis, ta photo ou ta capture d’écran. Si tu donnes plusieurs documents, demande aussi ce qui se contredit.</p>
<pre><code>Voici mon croquis. Transforme-le en page qui fonctionne et affiche le croquis à côté pour que je compare. Signale-moi tout ce qui ne colle pas entre mes documents.</code></pre>

<h3>3. Change d’avis en cours de route</h3>
<p>Annote une capture de ce que tu as déjà et renvoie-la. Précise que le reste ne bouge pas.</p>
<pre><code>Voici l’état actuel, avec mes changements entourés. Ne touche à rien d’autre. Mets la nouvelle version dans un dossier à part pour que je puisse comparer.</code></pre>

<h3>4. Prévois un deuxième tour</h3>
<p>Le premier résultat est un brouillon. Dis précisément ce qui ne va pas : « améliore » ne suffit pas. Pour un travail important, fais-le critiquer par un sous-agent, c’est-à-dire un autre Claude qui part de zéro. Fixe un nombre de tours, car cela peut durer des heures.</p>
<pre><code>Quand ta première version marche, demande à un nouveau sous-agent de la critiquer comme un expert exigeant. Corrige, puis recommence une fois. Deux tours maximum. Termine par ce qui reste faible ou non vérifié.</code></pre>

<h3>5. Dis-lui combien vérifier</h3>
<p>Opus 5.6 teste plus que les modèles d’avant, et cela peut rallonger les petites tâches. Pour le cadrer, ajoute ces lignes au fichier CLAUDE.md de ton projet :</p>
<pre><code>- Teste une seule fois ce que tu as modifié, puis lance tous les tests une fois à la fin.
- Ne refais pas un test déjà réussi et ne compare pas les performances, sauf si je le demande.
- Reste sur ma demande. Note tes autres idées à la fin, sans les appliquer.
- Si le changement est risqué ou le bug difficile à reproduire, vérifie autant que nécessaire.</code></pre>

<h3>6. Donne une durée et demande des nouvelles</h3>
<p>Une durée cible accélère les longues tâches, même si Claude s’arrête parfois trop tôt.</p>
<pre><code>Vise environ 60 minutes. Avant de commencer, résume ton plan en deux phrases. Ensuite, préviens-moi quand tu passes à une nouvelle partie, quand tu changes de plan ou quand tu lances quelque chose de long.</code></pre>

<h3>7. Commence avec l’effort moyen</h3>
<p>C’est le réglage par défaut. Essaie l’effort faible pour ce que tu peux contrôler d’un coup d’œil. Un réglage qui marchait avec Opus 5.5 est à retester. Avec l’abonnement Pro, commence par une petite tâche, par exemple une capture et une action, et garde les longues pour plus tard.</p>

<h3>8. Laisse-le utiliser la souris</h3>
<p>Dans l’application Claude pour ordinateur et dans Claude Code, il peut cliquer et glisser à ta place. Active l’option dans les réglages. Explique-lui les commandes du logiciel : il perdra moins de temps à les découvrir.</p>

<h3>9. Fais le ménage dans tes consignes</h3>
<p>De vieilles règles dans CLAUDE.md peuvent gêner le nouveau modèle. Dans la dernière version de Claude Code, cette commande les repère :</p>
<pre><code>/doctor prompt-audit</code></pre>

<h3>10. Choisis le bon modèle</h3>
<ul>
<li><strong>Opus 5.6</strong> pour les images, la 3D, la souris, les problèmes ouverts et le code de tous les jours.</li>
<li><strong>Opus 5.6 ou Sonnet 5.6, en effort faible</strong> pour des échanges rapides où tu lis chaque réponse.</li>
<li><strong>Fable 5.2</strong> pour diriger de grandes équipes d’agents ou un travail de plusieurs jours sans toi.</li>
</ul>
<p>Ce résumé est le mien, pas une traduction officielle. En cas de doute, <a href="https://claude.dev/blog/getting-the-most-out-of-opus-5-6/">l’article d’Anthropic</a> fait foi.</p>

<h2>Les 5 prompts 3D</h2>
<p>Compte entre 10 et 47 minutes par scène, selon mes tests. Le Rubik’s Cube est le plus rapide, le circuit de billes le plus long.</p>
<h3>L’horloge mécanique</h3>
<pre><code>Réponds avec UN SEUL fichier HTML complet, prêt à ouvrir dans le navigateur par un double-clic, sans serveur. Utilise Three.js (version récente) chargé depuis un CDN avec une importmap. Aucun fichier ni image externe : tout est généré par code. Interface en français, avec un petit panneau repliable qui affiche les commandes. Vise 60 images par seconde sur un ordinateur portable normal : limite le nombre de lumières et d'ombres, et utilise l'instanciation pour les objets identiques. Ne pose aucune question : fais des choix raisonnables. Donne uniquement le code, sans explication.

Crée une horloge mécanique en 3D, très détaillée, dont le mouvement est physiquement cohérent.

Mécanisme :
- Au moins 10 engrenages. Chacun a un nombre de dents entier, et son rayon est proportionnel à ce nombre. Les dents s'imbriquent réellement.
- Deux engrenages en contact tournent en sens opposés, avec une vitesse inversement proportionnelle à leur nombre de dents.
- Un barillet entraîne un train d'engrenages jusqu'aux aiguilles. L'aiguille des secondes, celle des minutes (rapport 60:1) et celle des heures (rapport 12:1 avec les minutes) doivent être exactement cohérentes entre elles.
- Un échappement à ancre avec roue d'échappement, et un balancier qui oscille en rythme avec un tic-tac visuel.

Aspect :
- Boîtier en laiton, engrenages en acier et laiton, rubis rouges, petites vis. Matériaux métalliques avec reflets (environnement généré par code).
- Cadran avec chiffres romains, visible de face.

Interaction :
- Caméra orbitale à la souris.
- Bouton « Vue éclatée » qui écarte les couches avec une animation.
- Curseur de transparence du boîtier.
- Vitesse du temps ×1, ×10, ×100 : les rapports entre aiguilles doivent rester justes.
- Clic sur un engrenage : affiche son nombre de dents et sa vitesse de rotation.
- Affiche l'heure en chiffres.</code></pre>
<h3>L’océan et le voilier</h3>
<pre><code>Réponds avec UN SEUL fichier HTML complet, prêt à ouvrir dans le navigateur par un double-clic, sans serveur. Utilise Three.js (version récente) chargé depuis un CDN avec une importmap. Aucun fichier ni image externe : tout est généré par code. Interface en français, avec un petit panneau repliable qui affiche les commandes. Vise 60 images par seconde sur un ordinateur portable normal : limite le nombre de lumières et d'ombres, et utilise l'instanciation pour les objets identiques. Ne pose aucune question : fais des choix raisonnables. Donne uniquement le code, sans explication.

Crée un océan infini en 3D avec un voilier, une tempête et un cycle jour-nuit.

Océan :
- Surface en shader : somme d'au moins 6 vagues de Gerstner. La grille suit la caméra pour donner l'impression d'un océan sans fin.
- Reflet du ciel (effet de Fresnel), couleur qui change avec la profondeur, écume sur les crêtes.
- Ciel généré par code, avec un soleil.

Voilier :
- Modèle construit par code : coque, mât, voile principale et foc. Les voiles se gonflent selon le vent.
- Le bateau flotte réellement : sa hauteur et son inclinaison sont calculées en échantillonnant la MÊME fonction de vagues que le shader, en au moins 4 points de la coque.

Interaction :
- Curseur d'heure : cycle jour-nuit avec soleil, lune, étoiles, couleurs d'aube et de crépuscule.
- Bouton « Tempête » : transition de 5 secondes vers des vagues plus hautes, un ciel sombre, de la pluie, des éclairs avec flash, un bateau plus secoué. Bouton « Retour au calme ».
- Curseur de force du vent.
- Deux caméras : libre, et suivi du bateau.
- Affiche la hauteur des vagues et la vitesse du vent.</code></pre>
<h3>Notre-Dame de Paris</h3>
<pre><code>Réponds avec UN SEUL fichier HTML complet, prêt à ouvrir dans le navigateur par un double-clic, sans serveur. Utilise Three.js (version récente) chargé depuis un CDN avec une importmap. Aucun fichier ni image externe : tout est généré par code. Interface en français, avec un petit panneau repliable qui affiche les commandes. Vise 60 images par seconde sur un ordinateur portable normal : limite le nombre de lumières et d'ombres, et utilise l'instanciation pour les objets identiques. Ne pose aucune question : fais des choix raisonnables. Donne uniquement le code, sans explication.

Reconstitue la cathédrale Notre-Dame de Paris en 3D, fidèle à l'architecture réelle, à l'échelle : longueur environ 128 m, largeur d'environ 48 m, voûte de la nef à environ 33 m, tours à 69 m, flèche à 96 m. N'invente aucun décor fantaisiste.

Extérieur :
- Façade ouest avec ses trois portails (Vierge à gauche, Jugement dernier au centre, Sainte-Anne à droite), la galerie des Rois, la grande rosace, la galerie, et les deux tours.
- Plan en croix latine, flèche au croisement du transept, arcs-boutants autour de la nef et du chœur, rosaces nord et sud, chimères en haut des tours.

Intérieur :
- Nef centrale avec doubles bas-côtés, transept, chœur avec déambulatoire.
- Voûtes sur croisées d'ogives, piliers, tribunes.
- Vitraux et rosaces générés par code (motifs géométriques colorés, en lumière translucide).

Lumière :
- Rayons de lumière volumétriques qui traversent les vitraux, avec des particules de poussière dans les faisceaux.
- Curseur d'heure : le soleil se déplace, la direction des faisceaux et les couleurs changent. Ambiance de nuit possible.

Navigation :
- Vue extérieure en orbite autour de la cathédrale.
- Mode visite à la première personne (ZQSD ou WASD + souris), avec collisions simples contre les murs.
- Bouton « Entrer » qui téléporte du parvis vers l'entrée de la nef.
- Option : un clic sur la tour sud fait sonner un bourdon synthétisé avec Web Audio.</code></pre>
<h3>Le Rubik’s Cube jouable</h3>
<pre><code>Réponds avec UN SEUL fichier HTML complet, prêt à ouvrir dans le navigateur par un double-clic, sans serveur. Utilise Three.js (version récente) chargé depuis un CDN avec une importmap. Aucun fichier ni image externe : tout est généré par code. Interface en français, avec un petit panneau repliable qui affiche les commandes. Vise 60 images par seconde sur un ordinateur portable normal : limite le nombre de lumières et d'ombres, et utilise l'instanciation pour les objets identiques. Ne pose aucune question : fais des choix raisonnables. Donne uniquement le code, sans explication.

Crée un Rubik's Cube 3×3×3 jouable en 3D.

Modèle :
- 26 petits cubes avec bords arrondis et autocollants colorés selon le schéma standard (blanc dessus, jaune dessous, rouge et orange, bleu et vert).
- Rotations de faces animées en douceur.

Contrôles :
- Glisser sur une face avec la souris : tourne cette face.
- Glisser dans le vide : fait pivoter la caméra autour du cube.
- Clavier : R, L, U, D, F, B pour tourner une face, avec Maj pour le sens inverse.
- Boutons : « Mélanger » (25 mouvements aléatoires animés), « Annuler », « Réinitialiser ».

Résolution :
- Bouton « Résoudre » : calcule une solution et l'anime étape par étape, avec la notation affichée (par exemple R U R' U'). Une méthode par couches est acceptée.
- Boutons pause et pas à pas, curseur de vitesse.
- La solution doit réellement aboutir à un cube résolu. L'état interne du cube doit rester parfaitement synchronisé avec l'affichage.

Affichage :
- Compteur de mouvements et chronomètre.
- Détection de « résolu », avec des confettis.</code></pre>
<h3>Le circuit de billes</h3>
<pre><code>Réponds avec UN SEUL fichier HTML complet, prêt à ouvrir dans le navigateur par un double-clic, sans serveur. Utilise Three.js (version récente) chargé depuis un CDN avec une importmap. Aucun fichier ni image externe : tout est généré par code. Interface en français, avec un petit panneau repliable qui affiche les commandes. Vise 60 images par seconde sur un ordinateur portable normal : limite le nombre de lumières et d'ombres, et utilise l'instanciation pour les objets identiques. Ne pose aucune question : fais des choix raisonnables. Donne uniquement le code, sans explication.

Crée un circuit de billes en 3D avec une vraie physique, et un éditeur.

Physique :
- Utilise un moteur de physique (Rapier ou cannon-es) chargé depuis un CDN. La gravité, les rebonds et les frottements sont réalistes.

Pièces disponibles :
- Rampes inclinées, tubes, entonnoir, tourniquet à pales, bascule, ressort-piston, trampoline, looping.
- Un bac d'arrivée qui compte les billes.

Éditeur :
- Une palette de pièces. On les place par glisser-déposer sur une grille 3D.
- R pour tourner une pièce, Suppr pour la retirer, un curseur pour régler l'inclinaison des rampes.
- Sauvegarde et chargement du circuit dans le navigateur (localStorage).

Simulation :
- Bouton « Lâcher 20 billes » de couleurs différentes.
- Bouton ralenti, bouton « Recommencer ».
- Compteur de billes arrivées et temps du dernier parcours.
- Un circuit de démonstration chargé par défaut, qui fonctionne du premier coup.

Option : sons de billes synthétisés avec Web Audio, avec un bouton pour couper le son.</code></pre>

<h2>Faire une vidéo Instagram</h2>
<ol>
<li>Ouvre l’application <strong>Claude</strong> sur ton ordinateur et va dans l’onglet <strong>Code</strong>.</li>
<li>Choisis le dossier <strong>3-styles-de-videos</strong> du kit.</li>
<li>Colle cette demande, avec ton sujet :</li>
</ol>
<pre><code>Installe ce qu'il faut et fais-moi une vidéo sur [ton sujet] avec le style Prompt en direct.</code></pre>
<p>Remplace le nom du style par <strong>Visite de dépôt</strong> ou <strong>Assistant à la bibliothèque</strong> pour changer d’univers. Ta vidéo arrive dans le dossier <strong>videos</strong>. Il faut un abonnement Claude qui comprend Claude Code. Testé sur Mac.</p>

<h2>Installer les 3 skills</h2>
<p>Ouvre le dossier du kit dans Claude Code et colle ceci :</p>
<pre><code>Copie les trois dossiers de skills/ dans ~/.claude/skills/ sans écraser une skill qui existe déjà, puis dis-moi comment vérifier qu'elles sont bien chargées.</code></pre>
<p>Redémarre ensuite Claude Code. Il charge la bonne skill quand ta demande s’y prête.</p>

<h2>Le bonus : 6 mois de Claude Ultra</h2>
<p>Anthropic offre 6 mois de Claude Ultra aux personnes qui font de l’open source. Utiliser Claude souvent ne suffit pas : il faut par exemple 100 pull requests fusionnées en 12 mois dans des dépôts qui ne sont pas à toi, ou un projet dont beaucoup d’autres dépendent.</p>
<p>Les conditions et le script de vérification sont dans le dossier <strong>bonus-6-mois-claude-gratuits</strong>. La <a href="https://claude.com/contact-sales/claude-for-oss">page officielle d’Anthropic</a> fait foi.</p>
`,
};
