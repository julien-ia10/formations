import type { Ressource } from '@/lib/ressources';
import { bloc, image, lien, typo } from '@/content/outils-ressource';

const D = '/ressources/magnitude';
const DOC = 'https://docs.magnitude.dev';

export const magnitude: Ressource = {
  slug: 'magnitude',
  mots: ['LOCAL'],
  nom: 'Guide Magnitude',
  cree: '2026-12-31',
  titre: 'Fais tourner de grosses IA',
  titreSurligne: 'sur ton ordinateur',
  accroche: 'Magnitude est gratuit et open source. Il répartit un gros modèle entre ta carte graphique, ta mémoire et ton disque, puis se branche à Claude Code.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'Le lien et l’installation sur Mac, Windows et Linux',
    'Comment choisir un modèle adapté à ta machine',
    'Le branchement à Claude Code, et comment revenir en arrière',
    'Les vitesses mesurées, machine par machine',
    'Ce qu’il vaut mieux garder sur Claude',
  ],
  bouton: 'Recevoir le guide',
  alertes: 5,
  miniature: { src: `${D}/couverture.webp`, alt: 'Un modèle de 66 Go réparti entre la carte graphique, la mémoire et le disque' },
  contenu: typo(`
<p>Magnitude fait tourner des modèles d’IA ouverts directement sur ton ordinateur. Rien ne part sur Internet une fois le modèle téléchargé, et tu ne paies aucun token.</p>
<p>Les liens : ${lien('https://github.com/magnitudedev/magnitude', 'Projet GitHub')} · ${lien('https://magnitude.dev', 'Site officiel')} · ${lien(`${DOC}/introduction`, 'Documentation')}</p>

<h2>1. Comprendre l’astuce</h2>
<p>Les gros modèles récents sont découpés en centaines de petites parties, appelées experts. Pour chaque mot, environ 5 % des experts travaillent. Magnitude s’en sert pour ranger le modèle à trois endroits :</p>
${image(`${D}/schema.webp`, 'Les experts les plus utilisés sur la carte graphique, les suivants dans la mémoire, le reste sur le disque', 'Magnitude devine les experts dont il aura besoin et les prépare à l’avance.', 860, 560)}
<p>Plus tu as de mémoire, plus c’est rapide. Un disque SSD NVMe récent aide aussi, quand une partie du modèle reste dessus.</p>

<h2>2. Savoir ce que ta machine peut faire</h2>
<p>Magnitude fonctionne sur Mac (macOS 15 ou plus récent), Windows et Linux, avec une carte Apple Silicon, NVIDIA, AMD ou Intel. Sans carte graphique, il utilise le processeur : reste alors sur de petits modèles.</p>
<p>Voici des vitesses publiées par Magnitude, sur des modèles compressés :</p>
<table>
<thead><tr><th>Machine</th><th>Modèle</th><th>Vitesse</th></tr></thead>
<tbody>
<tr><td>PC, RTX 3090 (24 Go) et 64 Go de mémoire</td><td>Qwen 3.8 Flash Next (66 Go)</td><td>79 tokens par seconde</td></tr>
<tr><td>Mac mini M5 Pro, 48 Go</td><td>Qwen 3.8 Flash Next (66 Go)</td><td>56 tokens par seconde</td></tr>
<tr><td>PC, RTX 5090 (32 Go) et 64 Go de mémoire</td><td>DeepSeek V4.1 Flash (249 Go)</td><td>31 tokens par seconde</td></tr>
</tbody>
</table>
<p>Ces chiffres viennent du développeur, pas d’un test indépendant. Regarde bien la mémoire : ces machines sont plus puissantes qu’un ordinateur de bureau classique. ${lien('https://magnitude.dev/benchmarks', 'Voir toutes les mesures')}.</p>

<h2>3. Installer Magnitude</h2>
<ol>
<li>Ouvre ${lien('https://magnitude.dev/download', 'la page de téléchargement')} et prends la version de ton système.</li>
<li>Installe l’application, puis ouvre-la.</li>
<li>Elle analyse ton ordinateur et te propose jusqu’à trois modèles.</li>
<li>Choisis-en un et clique sur le bouton de téléchargement. L’onglet <strong>Chat</strong> s’ouvre quand il est prêt.</li>
</ol>
<p>Vérifie ton espace disque avant : un modèle pèse souvent plusieurs dizaines de gigaoctets. Pour ton premier essai, prends le plus léger des trois.</p>
<p>Sur Mac, tu peux aussi l’installer avec Homebrew :</p>
${bloc('brew install --cask magnitude')}

<h2>4. Brancher Magnitude à Claude Code</h2>
<ol>
<li>Dans Magnitude, ouvre <strong>Connections</strong>, puis <strong>Claude Code</strong>.</li>
<li>Clique sur <strong>Connect</strong> et choisis le modèle que tu as téléchargé.</li>
<li>Clique sur la commande affichée pour la copier.</li>
<li>Ouvre un terminal dans le dossier de ton projet et colle-la.</li>
</ol>
<p>La commande ressemble à celle-ci, avec le nom de ton modèle à la fin :</p>
${bloc('claude --model anthropic-local/NOM-DU-MODELE')}
<blockquote><p><strong>Garde Magnitude ouvert.</strong> Tant que la connexion est active, toutes les demandes de Claude Code passent par lui, même celles qui vont aux modèles Claude.</p></blockquote>
<p>Pour revenir comme avant, ouvre <strong>Connections</strong>, déconnecte Claude Code, puis redémarre-le. Codex, OpenCode, Cline, Hermes et OpenClaw se branchent de la même façon.</p>

<h2>5. Faire un premier test utile</h2>
<p>Travaille sur une copie d’un dossier, pas sur l’original. Colle ce message dans Claude Code :</p>
${bloc(`Lis les fichiers de ce dossier, sans rien modifier.

1. Dis-moi en cinq phrases à quoi sert ce projet.
2. Propose trois petites améliorations, de la plus simple à la plus longue.
3. Attends mon choix avant de toucher à un fichier.`)}
<p>Refais ensuite le même test avec Claude. Tu verras tout de suite quelles tâches tu peux garder en local.</p>

<h2>6. Choisir entre local et Claude</h2>
<table>
<thead><tr><th>Ta tâche</th><th>Le bon choix</th></tr></thead>
<tbody>
<tr><td>Documents confidentiels à résumer ou trier</td><td>Local. Rien ne sort de ton ordinateur.</td></tr>
<tr><td>Petites tâches répétées en grand nombre</td><td>Local, si la vitesse te convient.</td></tr>
<tr><td>Travail sans connexion Internet</td><td>Local, une fois le modèle téléchargé.</td></tr>
<tr><td>Gros projet, code complexe</td><td>Claude. Un modèle local compressé se trompe plus souvent.</td></tr>
</tbody>
</table>
<p>Zéro token ne veut pas dire zéro coût : ton ordinateur consomme de l’électricité et chauffe pendant qu’il travaille.</p>

<h2>7. Débloquer les problèmes fréquents</h2>
<table>
<thead><tr><th>Ce que tu vois</th><th>Ce que tu peux faire</th></tr></thead>
<tbody>
<tr><td>La première réponse est lente</td><td>C’est normal, le modèle se charge. Il se décharge après une heure sans demande.</td></tr>
<tr><td>Toutes les réponses sont lentes</td><td>Prends un modèle plus petit et ferme les applications lourdes.</td></tr>
<tr><td>Le modèle ne se charge pas</td><td>Lis l’erreur, libère de la mémoire ou choisis une version plus légère.</td></tr>
<tr><td>Claude Code ne voit pas le modèle</td><td>Dans <strong>Connections</strong>, clique sur <strong>Repair</strong>, puis redémarre Claude Code.</td></tr>
<tr><td>La mise à jour échoue</td><td>Télécharge la dernière version sur le site. Les versions 0.3.21 et 0.3.22 ont ce défaut.</td></tr>
</tbody>
</table>
<p>D’autres cas sont dans ${lien(`${DOC}/troubleshooting`, 'la page de dépannage')}.</p>
<p>Guide rédigé le 30 décembre 2026 d’après la documentation officielle. Projet sous licence Apache 2.0.</p>
`),
};
