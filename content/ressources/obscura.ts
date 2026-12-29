import type { Ressource } from '@/lib/ressources';
import { bloc, image, lien, typo } from '@/content/outils-ressource';

const D = '/ressources/obscura';
const DEPOT = 'https://github.com/h4ckf0r0day/obscura';
const fichier = (nom: string) => `${DEPOT}/releases/latest/download/${nom}`;

export const obscura: Ressource = {
  slug: 'obscura',
  mots: ['OBSCURA'],
  nom: 'Guide Obscura pour Claude',
  cree: '2026-12-28',
  titre: 'Donne à Claude',
  titreSurligne: 'son propre navigateur',
  accroche: 'Obscura est un navigateur gratuit et open source, fait pour les IA. Claude ouvre les sites, lit les pages et clique, sans passer par Chrome.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'L’installation sur Mac et Windows',
    'Le branchement à Claude Code et à l’application Claude',
    'Le message prêt à copier pour comparer des prix',
    'Trois autres usages à essayer',
    'Les limites et les précautions',
  ],
  bouton: 'Recevoir le guide',
  alertes: 5,
  miniature: { src: `${D}/couverture.webp`, alt: 'Temps de chargement d’une page simple : 500 ms pour Chrome, 51 ms pour Obscura' },
  contenu: typo(`
<p>Chrome est construit pour des humains : une fenêtre, des onglets, des extensions. Obscura garde seulement ce qui sert à une IA. Il charge la page, exécute son code et donne le contenu à Claude, sans rien afficher à l’écran.</p>
${image(`${D}/schema.webp`, 'Toi, puis Claude, puis Obscura, puis ta réponse', 'Tu demandes, Claude pilote, Obscura ouvre les pages.', 860, 537)}
<p>Les liens : ${lien(DEPOT, 'Projet GitHub')} · ${lien(`${DEPOT}/tree/main/docs`, 'Documentation')}</p>

<h2>1. Ce que valent les chiffres</h2>
<p>Dans le test du projet, une page simple se charge en 51 millisecondes, contre environ 500 pour Chrome. Sur 997 pages, Obscura met 4,67 secondes et Chrome 35,70.</p>
${image(`${D}/mesures.webp`, 'Temps pour parcourir 997 pages : Obscura 4,67 s, Blood Browser 5,94 s, Lightpanda 7,40 s, Chrome 35,70 s', 'Le graphique officiel. Ces mesures viennent du projet lui-même.', 1344, 468)}
<p>Dans la vraie vie, tu attendras surtout les réponses de Claude et des sites. Le gain se voit quand il ouvre beaucoup de pages.</p>

<h2>2. Installe-le avec Claude Code</h2>
<p>C’est la voie la plus simple. Ouvre Claude Code et colle ce message :</p>
${bloc(`Installe Obscura et branche-le à Claude Code, depuis le projet officiel : https://github.com/h4ckf0r0day/obscura

1. Lis la page docs/Installation.md du projet.
2. Télécharge la version standard pour mon système, uniquement depuis les Releases de ce projet.
3. Range les fichiers dans un dossier « obscura » de mon dossier personnel, et garde-les ensemble.
4. Teste avec : obscura fetch https://example.com --eval "document.title"
5. Ajoute-le à Claude Code pour tous mes projets, avec le chemin complet : claude mcp add --scope user obscura -- <chemin complet> mcp
6. Demande-moi mon accord avant chaque installation, puis dis-moi quand redémarrer.`)}

<h2>3. Ou installe-le à la main</h2>
<table>
<thead><tr><th>Ta machine</th><th>Fichier</th></tr></thead>
<tbody>
<tr><td>Mac avec puce Apple</td><td>${lien(fichier('obscura-aarch64-macos.tar.gz'), 'obscura-aarch64-macos.tar.gz')}</td></tr>
<tr><td>Mac Intel</td><td>${lien(fichier('obscura-x86_64-macos.tar.gz'), 'obscura-x86_64-macos.tar.gz')}</td></tr>
<tr><td>Windows 64 bits</td><td>${lien(fichier('obscura-x86_64-windows.zip'), 'obscura-x86_64-windows.zip')}</td></tr>
</tbody>
</table>
<p>Décompresse l’archive et garde tous les fichiers dans le même dossier. Sur Mac, si le système bloque le fichier, ouvre le Terminal dans ce dossier et lance :</p>
${bloc('xattr -d com.apple.quarantine ./obscura')}
<p>Branche-le ensuite à Claude Code, avec le vrai chemin du fichier :</p>
${bloc('claude mcp add --scope user obscura -- /Users/ton-nom/obscura/obscura mcp')}
<h3>Dans l’application Claude</h3>
<p>Ouvre <strong>Settings</strong>, <strong>Developer</strong>, puis <strong>Edit Config</strong>. Colle ce texte, mets ton chemin, puis quitte et rouvre l’application :</p>
${bloc(`{
  "mcpServers": {
    "obscura": {
      "command": "/Users/ton-nom/obscura/obscura",
      "args": ["mcp"]
    }
  }
}`)}

<h2>4. Vérifie que ça marche</h2>
${bloc('Avec Obscura, ouvre https://example.com, donne-moi le titre de la page et fais une capture.')}
<p>Claude doit répondre « Example Domain ». S’il utilise un autre outil, redis-lui « avec Obscura ».</p>

<h2>5. Compare les prix de tes concurrents</h2>
<p>Remplace les liens et envoie :</p>
${bloc(`Avec Obscura, ouvre la page de tarifs de ces concurrents :
- [lien 1]
- [lien 2]
- [lien 3]

Fais un tableau avec : le nom de l'offre, le prix, la durée d'engagement, ce qui est inclus et le lien de la page.
Recopie seulement les prix affichés. Si un prix est absent ou flou, écris « non affiché ».
Termine par trois différences avec mon offre : [décris ton offre en une phrase].`)}

<h2>6. Trois autres usages</h2>
<h3>Suivre des pages qui changent</h3>
${bloc('Avec Obscura, ouvre ces pages : [liens]. Compare-les avec le fichier veille.md s’il existe, dis-moi seulement ce qui a changé, puis mets le fichier à jour avec la date.')}
<h3>Vérifier ton propre site</h3>
${bloc('Avec Obscura, parcours mon site [adresse]. Relève les liens cassés, les pages sans titre et les textes encore en anglais. Classe-les du plus gênant au moins gênant.')}
<h3>Rassembler des informations</h3>
${bloc('Avec Obscura, ouvre ces 10 pages : [liens]. Pour chacune, note l’idée principale et un chiffre utile avec son lien. Fais-en une synthèse d’une page.')}

<h2>7. Garde les bons réflexes</h2>
<ul>
<li><strong>Ne lui confie pas tes comptes.</strong> Reste sur des pages publiques : pas de banque, pas de mots de passe.</li>
<li><strong>Respecte les sites.</strong> Lis leurs conditions avant de collecter beaucoup de données, et n’enregistre pas d’informations personnelles.</li>
<li><strong>Méfie-toi des pages inconnues.</strong> Une page peut contenir des consignes cachées pour tromper une IA. Relis avant de valider une action.</li>
<li><strong>Garde Chrome à côté.</strong> Obscura est jeune : certains sites s’affichent mal ou le bloquent.</li>
</ul>
<p>Guide rédigé le 28 décembre 2026 d’après la documentation officielle. Graphique des mesures : projet Obscura, licence Apache 2.0.</p>
`),
};
