import type { Ressource } from '@/lib/ressources';
import { bloc, image, INSTALLER_UV, lien, typo } from '@/content/outils-ressource';

const D = '/ressources/markitdown';

export const markitdown: Ressource = {
  slug: 'markitdown',
  mots: ['LIMITE'],
  nom: 'Guide MarkItDown pour Claude',
  cree: '2026-12-28',
  titre: 'Arrête de gaspiller ta limite Claude',
  titreSurligne: 'avec tes PDF',
  accroche: 'MarkItDown, l’outil gratuit de Microsoft, transforme tes fichiers en texte léger avant que Claude les lise. Tu le branches une fois.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'Le branchement à Claude Code, en une commande',
    'Le branchement à l’application Claude sur ordinateur',
    'La bonne façon de lui donner un fichier',
    'Les cas où il vaut mieux garder le PDF',
    'Ma vidéo pour ne plus atteindre la limite sur Claude',
  ],
  bouton: 'Recevoir le guide et la vidéo',
  alertes: 5,
  miniature: { src: `${D}/couverture.webp`, alt: 'Une page de PDF : environ 4 570 tokens au maximum tel quel, environ 3 000 une fois convertie', legende: 'Calcul d’après la documentation d’Anthropic, pour une page très dense.' },
  videos: [{ type: 'youtube', id: '4XHz0zZkX3o', titre: 'La vidéo : ne plus jamais atteindre la limite sur Claude' }],
  contenu: typo(`
<h2>1. Comprendre pourquoi un PDF coûte cher</h2>
<p>Quand tu envoies un PDF, Claude reçoit deux choses pour chaque page : le texte, et une image de la page. ${lien('https://platform.claude.com/docs/en/build-with-claude/pdf-support', 'La documentation d’Anthropic')} donne les ordres de grandeur :</p>
<ul>
<li>le texte d’une page prend entre 1 500 et 3 000 tokens ;</li>
<li>son image en prend jusqu’à 1 568 de plus.</li>
</ul>
<p>Une page dense peut donc dépasser 4 500 tokens. Pour 20 pages, on arrive à environ 90 000. MarkItDown garde le texte et retire l’image : tu économises entre un tiers et la moitié.</p>
${image(`${D}/schema.webp`, 'Ton fichier, puis MarkItDown, puis un texte propre, puis Claude', 'Ce qui change quand tu passes par MarkItDown.', 860, 537)}

<h2>2. Installer uv</h2>
<p>C’est le petit programme qui lance MarkItDown. Si tu l’as déjà, passe à la suite.</p>
${INSTALLER_UV}

<h2>3. Brancher MarkItDown à Claude Code</h2>
<p>Une seule commande, à taper dans le terminal :</p>
${bloc('claude mcp add --scope user markitdown -- uvx markitdown-mcp')}
<p>Ouvre ensuite Claude Code et tape <code>/mcp</code>. Tu dois voir <strong>markitdown</strong> connecté. Le premier démarrage peut prendre une minute, le temps du téléchargement.</p>

<h2>4. Ou à l’application Claude</h2>
<ol>
<li>Dans le terminal, tape <code>which uvx</code> sur Mac, ou <code>where uvx</code> sur Windows. Copie le chemin affiché.</li>
<li>Dans l’application Claude, ouvre <strong>Settings</strong>, puis <strong>Developer</strong>, puis <strong>Edit Config</strong>.</li>
<li>Colle le texte ci-dessous dans le fichier. Remplace le chemin par le tien.</li>
<li>Quitte complètement l’application et rouvre-la.</li>
</ol>
${bloc(`{
  "mcpServers": {
    "markitdown": {
      "command": "/Users/ton-nom/.local/bin/uvx",
      "args": ["markitdown-mcp"]
    }
  }
}`)}
<p>Sur Windows, double chaque barre du chemin : <code>C:\\\\Users\\\\ton-nom\\\\.local\\\\bin\\\\uvx.exe</code>. Si ton fichier contient déjà d’autres outils, ajoute seulement la partie <strong>markitdown</strong> à côté d’eux.</p>

<h2>5. Lui donner un fichier</h2>
<blockquote><p><strong>Ne glisse pas le PDF dans la conversation.</strong> Claude le lirait à l’ancienne, avec les images. Donne-lui l’emplacement du fichier.</p></blockquote>
<p>Pour copier l’emplacement : sur Mac, fais un clic droit sur le fichier en maintenant <strong>Option</strong>, puis <strong>Copier en tant que nom de chemin</strong>. Sur Windows, clic droit puis <strong>Copier en tant que chemin</strong>.</p>
<p>Ton premier message :</p>
${bloc('Utilise MarkItDown pour lire ce fichier : /chemin/vers/mon-fichier.pdf\nRésume-le en 10 points, avec les chiffres importants.')}
<p>Pour un document que tu vas réutiliser, garde la version convertie. Tu ne paies la conversion qu’une fois :</p>
${bloc('Convertis tous les PDF de ce dossier en Markdown avec MarkItDown, sans lire leur contenu : /chemin/vers/mon-dossier\nEnregistre chaque texte à côté de son PDF, avec le même nom et l’extension .md. Utilise la ligne de commande : uvx --from "markitdown[all]" markitdown fichier.pdf -o fichier.md')}
<p>Ce second message est pour Claude Code. Pour qu’il y pense toujours, ajoute cette règle à ton fichier CLAUDE.md :</p>
${bloc('Pour lire un PDF, un Word, un Excel ou un PowerPoint, passe d’abord par MarkItDown. Lis le PDF directement seulement si j’ai besoin des images, des graphiques ou de la mise en page.')}

<h2>6. Savoir quand garder le PDF</h2>
<table>
<thead><tr><th>Ton fichier</th><th>Le bon choix</th></tr></thead>
<tbody>
<tr><td>Rapport, contrat, cours, livre</td><td>MarkItDown. Le texte suffit.</td></tr>
<tr><td>Word, Excel, PowerPoint</td><td>MarkItDown. Vérifie quand même les tableaux complexes.</td></tr>
<tr><td>Vidéo YouTube</td><td>MarkItDown récupère la transcription si la vidéo en a une. Il ne regarde pas les images.</td></tr>
<tr><td>Graphiques, plans, schémas</td><td>Le PDF d’origine. Claude a besoin de voir la page.</td></tr>
<tr><td>Document scanné</td><td>Le PDF d’origine. Sans vrai texte dans le fichier, MarkItDown ne sort presque rien.</td></tr>
</tbody>
</table>

<h2>7. Débloquer les problèmes fréquents</h2>
<table>
<thead><tr><th>Ce que tu vois</th><th>Ce que tu peux faire</th></tr></thead>
<tbody>
<tr><td>markitdown n’apparaît pas dans l’application</td><td>Vérifie le chemin complet de uvx et les virgules du fichier, puis quitte et rouvre Claude.</td></tr>
<tr><td>Le texte est vide</td><td>Ton PDF est sûrement un scan. Envoie-le directement à Claude.</td></tr>
<tr><td>Le tableau est cassé</td><td>Envoie seulement la page concernée en PDF.</td></tr>
</tbody>
</table>
<p>MarkItDown peut ouvrir tous les fichiers auxquels ton compte a accès. Utilise-le avec des documents dont tu connais l’origine.</p>
<p>Les liens : ${lien('https://github.com/microsoft/markitdown', 'Projet GitHub de Microsoft')} · ${lien('https://github.com/microsoft/markitdown/tree/main/packages/markitdown-mcp', 'Documentation du branchement')}</p>
<p>Guide rédigé le 28 décembre 2026 d’après la documentation de Microsoft et d’Anthropic.</p>
`),
};
