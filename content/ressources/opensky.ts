import type { Ressource } from '@/lib/ressources';

const DOSSIER = '/ressources/opensky';
const DEPOT = 'https://github.com/saadkamal/opensky';
const VERSION = '0.9.13';
const fichier = (nom: string) => `${DEPOT}/releases/download/v${VERSION}/Opensky-${VERSION}-${nom}`;
const doc = (chemin: string) => `${DEPOT}/blob/main/${chemin}`;
const lien = (url: string, texte: string) => `<a href="${url}">${texte}</a>`;
const image = (nom: string, alt: string, legende: string, l: number, h: number) =>
  `<figure><img src="${DOSSIER}/${nom}.webp" alt="${alt}" width="${l}" height="${h}"><figcaption>${legende}</figcaption></figure>`;

// Espaces insécables de la typographie française, sauf dans les blocs à copier.
const typo = (html: string) =>
  html.split(/(<pre>[\s\S]*?<\/pre>)/).map((t, i) => (i % 2 ? t : t.replace(/« /g, '«\u00a0').replace(/ ([»:;?!])/g, '\u00a0$1'))).join('');

export const opensky: Ressource = {
  slug: 'opensky',
  mots: ['SKY'],
  nom: 'Guide Opensky',
  cree: '2026-12-24',
  titre: 'Contrôle ton ordinateur',
  titreSurligne: 'à la voix',
  accroche: 'Opensky ouvre tes applis, clique et écrit à ta place quand tu lui parles. L’application est gratuite et open source. Voici le guide pour l’installer et bien démarrer.',
  points: [
    'L’installation sur Mac, Windows et Linux',
    'Quelle IA choisir, et ce que ça coûte',
    'Les commandes à copier, dont celles en français',
    'Les réglages pour garder la main',
    'Le guide complet en PDF',
  ],
  bouton: 'Recevoir le guide',
  alertes: 5,
  pdf: `${DOSSIER}/guide-opensky.pdf`,
  ciel: {
    logo: `${DOSSIER}/icone.webp`,
    fond: `${DOSSIER}/fond.webp`,
    demo: {
      src: `${DOSSIER}/demo.mp4`,
      affiche: `${DOSSIER}/demo.webp`,
      soustitres: `${DOSSIER}/demo-fr.vtt`,
      titre: 'Des courses en ligne, sans toucher la souris',
      legende: 'Démo officielle du projet, 33 secondes, sous-titrée en français. La séquence réelle a duré 73 secondes : l’auteur a coupé les pauses et ajouté une voix de synthèse.',
    },
    images: [
      { src: `${DOSSIER}/montre.webp`, alt: 'Opensky encadre deux lignes d’un tableau de budget', texte: 'Tu poses une question sur ton écran, il te montre la réponse.', largeur: 1000, hauteur: 900 },
      { src: `${DOSSIER}/installation-ia.webp`, alt: 'Écran de choix de l’IA : ChatGPT, en local, clé API ou serveur', texte: 'Tu choisis ton IA : ton compte ChatGPT, une clé, ou tout en local.', largeur: 1440, hauteur: 1192 },
      { src: `${DOSSIER}/demander-avant.webp`, alt: 'Réglage Ask before, qui définit quand Opensky demande ton accord', texte: 'Tu décides quand il doit te demander ton accord.', largeur: 704, hauteur: 532 },
    ],
    projet: {
      titre: 'Un projet ouvert, sur GitHub',
      src: `${DOSSIER}/github.webp`,
      alt: 'Page GitHub du projet Opensky, avec 8 100 étoiles',
      legende: 'La page GitHub du projet, avec environ 8 100 étoiles le 24 décembre 2026.',
      largeur: 1368,
      hauteur: 534,
    },
    mention: 'Opensky est un projet indépendant de Saad Kamal, sous licence MIT. Images (captures et maquettes) et vidéo : dépôt GitHub du projet.',
  },
  contenu: typo(`
<p>Opensky est une application gratuite et open source qui agit sur ton ordinateur quand tu lui parles ou que tu lui écris. Elle ouvre une appli, te montre un bouton, clique, fait défiler et tape du texte.</p>
<p>Dans ce guide, tu l’installes, tu lances ta première commande sans créer de compte, puis tu branches une IA pour les demandes plus longues.</p>
${image('site-officiel', 'Page d’accueil du site officiel d’Opensky', 'Le site officiel du projet.', 1440, 900)}
${image('github', 'Page GitHub du projet Opensky, avec 8 100 étoiles', 'La page GitHub du projet, le 24 décembre 2026. C’est là que se trouvent le code et les téléchargements.', 1368, 534)}
<p>Les liens : ${lien(DEPOT, 'Projet GitHub')} · ${lien('https://saadkamal.github.io/opensky/', 'Site officiel')} · ${lien(doc('docs/languages/fr.md'), 'Présentation officielle en français')}</p>

<h2>1. Comprendre ce que tu installes</h2>
<p>Opensky est une petite barre qui s’affiche par-dessus tes fenêtres. Il traite tes demandes de deux façons :</p>
<ul>
<li><strong>Les commandes intégrées</strong>, comme « scroll down » ou « open downloads ». Elles s’exécutent sur ton ordinateur, sans IA et sans frais.</li>
<li><strong>Les demandes libres</strong>, comme « montre-moi le bouton pour couper le micro ». Une IA regarde ton écran et décide des étapes. C’est toi qui choisis cette IA.</li>
</ul>
<p>Le projet se présente comme une alternative à Skydive, l’outil d’OpenAI. Voici les différences, d’après sa documentation :</p>
<table>
<thead><tr><th>Critère</th><th>Opensky et Skydive</th></tr></thead>
<tbody>
<tr><td>Ordinateurs</td><td>Opensky : Mac, Windows et Linux. Skydive : l’application ChatGPT sur macOS 26 ou plus récent.</td></tr>
<tr><td>Accès</td><td>Opensky : gratuit, licence MIT. Skydive : certains abonnements ChatGPT Pro et Business Premium.</td></tr>
<tr><td>IA</td><td>Opensky : ChatGPT, Gemini, d’autres services ou un modèle local. Skydive : les modèles d’OpenAI.</td></tr>
</tbody>
</table>

<h2>2. Télécharger et installer</h2>
<p>Prends le fichier de ta machine. Ces liens pointent vers la version ${VERSION}, publiée sur GitHub.</p>
<table>
<thead><tr><th>Ta machine</th><th>Fichier et installation</th></tr></thead>
<tbody>
<tr><td>Mac avec puce Apple (M1 ou plus récent)</td><td>${lien(fichier('mac-arm64.dmg'), 'Télécharger le .dmg')}. Ouvre-le et glisse Opensky dans Applications.</td></tr>
<tr><td>Windows 64 bits (x64)</td><td>${lien(fichier('win-x64-Setup.exe'), 'Télécharger Setup.exe')}. Lance-le et suis les étapes.</td></tr>
<tr><td>Linux x64</td><td>${lien(fichier('linux-x64.AppImage'), 'Télécharger l’AppImage')}. Installe d’abord les outils de ${lien(doc('docs/linux.md'), 'la page Linux')}, puis rends le fichier exécutable.</td></tr>
</tbody>
</table>
<p>Les fichiers pèsent entre 130 et 190 Mo. Les versions Mac et Windows sont signées. Si une version plus récente est sortie, tu la trouves sur ${lien(`${DEPOT}/releases/latest`, 'la page des versions')}. Il n’y a pas de version pour les Mac Intel.</p>
<p>Sur Linux, les commandes pour lancer l’AppImage depuis ton dossier de téléchargement :</p>
<pre><code>chmod +x Opensky-${VERSION}-linux-x64.AppImage
./Opensky-${VERSION}-linux-x64.AppImage</code></pre>

<h2>3. Suivre l’assistant de démarrage</h2>
<p>Au premier lancement, un assistant t’accompagne. Il est en anglais, comme le reste de l’interface.</p>
${image('installation-accueil', 'Premier écran de l’assistant Opensky', 'Le premier écran. Clique sur « Set up Opensky ».', 1440, 1192)}
<ol>
<li><strong>Le micro.</strong> Il te demande l’accès et fait un essai avec toi.</li>
<li><strong>L’IA.</strong> Si tu veux juste tester, clique sur <strong>Decide later</strong>. L’étape suivante du guide t’aide à choisir.</li>
<li><strong>Les autorisations.</strong> Il lui faut le droit de cliquer et taper, et le droit de voir ton écran. Sur Mac, tu les actives dans les Réglages Système. Relance l’application après.</li>
<li><strong>Trois exercices.</strong> Une action, un bouton à repérer, puis une demande d’accord.</li>
</ol>
${image('exercice', 'Exercice où Opensky demande l’accord avant de déplacer neuf captures', 'Le troisième exercice : il demande ton accord avant de ranger des fichiers (maquette officielle).', 1000, 900)}

<h2>4. Choisir ton IA</h2>
${image('installation-ia', 'Les quatre choix d’IA proposés par Opensky', 'Les quatre options proposées par l’assistant.', 1440, 1192)}
<table>
<thead><tr><th>Option</th><th>Pour qui, et à quel prix</th></tr></thead>
<tbody>
<tr><td>Decide later</td><td>Pour tester tout de suite. Gratuit, sans compte. Tu as seulement les commandes intégrées.</td></tr>
<tr><td>Use ChatGPT</td><td>Le plus simple. Tu te connectes avec ton compte ChatGPT, sans clé. Tes demandes comptent dans les limites de ton abonnement.</td></tr>
<tr><td>Keep it on this Mac / this PC</td><td>Le plus privé. Tout reste sur ta machine, même hors ligne. Gratuit après un téléchargement de 1,9 Go. Prévois 8 Go de mémoire. Le modèle convient aux questions et aux étapes simples.</td></tr>
<tr><td>Use an API key</td><td>Si tu as déjà une clé OpenAI, Google, OpenRouter, Vercel, DeepSeek ou TrustedRouter. Tu paies ce service à l’usage.</td></tr>
<tr><td>Connect your own server</td><td>Si tu utilises déjà Ollama, LM Studio ou un autre serveur compatible.</td></tr>
</tbody>
</table>
<p><strong>Mon conseil :</strong> commence par <strong>Decide later</strong>, fais les essais de l’étape 5, puis branche ChatGPT si tu as un compte. Tu peux changer à tout moment dans <strong>Settings → Your AI</strong>.</p>
<p>Avec une clé API, l’auteur a estimé le coût d’une heure à 30 commandes vocales : environ 0,02 $ avec DeepSeek (heures creuses), 0,55 $ avec Gemini par OpenRouter et 1,33 $ avec OpenAI en temps réel. Ce sont ses calculs, pas une facture. ${lien(doc('docs/costs.md'), 'Le détail des coûts')}</p>

<h2>5. Lancer tes premières commandes</h2>
<p>Ouvre la barre avec <strong>Ctrl + Espace</strong>, sur Mac comme sur Windows. Tape une commande, puis appuie sur Entrée.</p>
${image('barre', 'La barre Opensky avec une question tapée', 'La barre. Tu tapes, ou tu cliques sur le micro pour parler.', 640, 84)}
<p>Pour vérifier que tout marche, affiche une étiquette sur ton écran :</p>
<pre><code>label Bonjour</code></pre>
<p>Ouvre ton dossier Téléchargements :</p>
<pre><code>open downloads</code></pre>
<p>Place ta souris sur une page longue et fais-la défiler :</p>
<pre><code>scroll down</code></pre>
<p>Copie une capture d’écran dans le presse-papiers. Elle remplace ce que tu avais copié :</p>
<pre><code>screenshot</code></pre>
<h3>Les autres commandes utiles</h3>
<p>Elles marchent toutes sans IA. Envoie-les une par une.</p>
<table>
<thead><tr><th>Commande</th><th>Ce qui se passe</th></tr></thead>
<tbody>
<tr><td><code>open browser</code></td><td>Ouvre ton navigateur.</td></tr>
<tr><td><code>new tab</code> · <code>next tab</code></td><td>Ouvre un onglet, passe au suivant.</td></tr>
<tr><td><code>zoom in</code> · <code>reset zoom</code></td><td>Agrandit la page, puis revient à la taille normale.</td></tr>
<tr><td><code>find on page</code></td><td>Ouvre la recherche dans la page.</td></tr>
<tr><td><code>type Hello</code></td><td>Écrit « Hello » dans la fenêtre active.</td></tr>
<tr><td><code>select all</code> · <code>copy selection</code></td><td>Sélectionne tout, puis copie.</td></tr>
<tr><td><code>show numbers</code> puis <code>click 2</code></td><td>Numérote les boutons de la fenêtre, puis clique sur le numéro 2 après ton accord. Sur Mac, Windows et Linux X11.</td></tr>
<tr><td><code>record 3</code></td><td>Filme ton écran 3 secondes, sans le son.</td></tr>
</tbody>
</table>
<p>${lien(doc('docs/commands.md'), 'La liste complète des commandes')}</p>

<h2>6. Lui parler en français</h2>
<p>Les menus sont en anglais, mais tu peux parler français. Va dans <strong>Settings → Voice → Language</strong> et choisis le français. <strong>Automatic</strong> marche aussi si tu alternes entre plusieurs langues.</p>
<p>Ces phrases sont reconnues sans IA :</p>
<ul>
<li>« Défile vers le bas »</li>
<li>« Défile vers le haut »</li>
<li>« Ouvre la calculatrice »</li>
<li>« Ouvre le navigateur »</li>
</ul>
<p>Avec une IA branchée, parle normalement. Quelques idées à essayer :</p>
<pre><code>Montre-moi le bouton pour couper le micro.</code></pre>
<pre><code>Où est-ce que je dépasse mon budget dans ce tableau ?</code></pre>
<pre><code>Range mes captures d’écran dans un dossier.</code></pre>
<p>Pour les autres commandes intégrées, garde l’anglais. Et dire « Hey Opensky » n’allume pas le micro : ouvre d’abord la barre.</p>
${image('montre', 'Opensky encadre deux lignes d’un tableau de budget', 'Il peut encadrer ce dont il parle, directement sur ton écran (maquette officielle).', 1000, 900)}

<h2>7. Garder la main</h2>
<ul>
<li><strong>Pour l’arrêter :</strong> clique sur <strong>Stop</strong> ou appuie sur <strong>Échap</strong>. Ce qui est déjà cliqué ou envoyé ne s’annule pas.</li>
<li><strong>Pour reprendre la main :</strong> tape au clavier, il se met en pause. Sur Mac et Windows, bouger la souris ne l’arrête pas.</li>
<li><strong>Pour valider :</strong> avant d’envoyer, d’acheter, de supprimer ou de déplacer, il te montre l’action et attend ton <strong>Allow</strong>. Sans réponse en 24 secondes, il annule. Pour payer ou supprimer, la voix ne suffit pas : il faut un clic ou une touche.</li>
</ul>
${image('autorisation', 'Opensky demande l’accord avant d’envoyer un message à Sam', 'Il montre le texte exact avant de l’envoyer (maquette officielle).', 1000, 900)}
<p>Tu règles ce niveau dans <strong>Settings → Ask before</strong> :</p>
${image('demander-avant', 'Les trois niveaux du réglage Ask before', 'Le premier niveau est choisi par défaut.', 704, 532)}
<blockquote><p><strong>Au début, choisis « Every click and keystroke ».</strong> Il demande ton accord presque à chaque clic. C’est plus lent, mais tu vois comment il travaille. Évite « Never » : la documentation prévient qu’une page piégée ou une demande mal comprise peut alors déclencher une action que tu ne voulais pas.</p></blockquote>

<h2>8. Protéger ta vie privée</h2>
<table>
<thead><tr><th>Ton choix</th><th>Ce qui sort de ton ordinateur</th></tr></thead>
<tbody>
<tr><td>Commandes intégrées</td><td>Rien n’est envoyé à une IA.</td></tr>
<tr><td>IA en local</td><td>Rien, une fois le modèle téléchargé.</td></tr>
<tr><td>ChatGPT ou clé API</td><td>Le texte de ta demande et des captures de ton écran. Sur Mac et Windows, ta voix est transcrite sur place par défaut.</td></tr>
<tr><td>Conversation en direct</td><td>Ta voix et ton écran, en continu, même quand tu te tais. Clique sur Stop quand tu as fini.</td></tr>
</tbody>
</table>
<p>Si tu colles une clé Google, la conversation en direct est choisie au départ. Tu peux la couper dans <strong>Settings → Your AI</strong>. Google peut aussi utiliser ce que tu envoies avec son offre gratuite pour améliorer ses produits.</p>
${image('voix', 'Réglages Voice d’Opensky, avec la transcription sur le Mac activée', 'Settings → Voice montre où part ta voix.', 704, 532)}
<p>Avant de commencer, ferme ta banque, tes mots de passe et tes conversations privées : ce qui est à l’écran peut partir dans une capture. ${lien(doc('SECURITY.md'), 'La page sécurité du projet')}</p>

<h2>9. Débloquer les problèmes fréquents</h2>
<table>
<thead><tr><th>Ce que tu vois</th><th>Ce que tu peux faire</th></tr></thead>
<tbody>
<tr><td>La barre ne s’ouvre pas</td><td>Une autre appli utilise peut-être Ctrl + Espace. Clique sur <strong>Ask Opensky</strong> dans la barre des menus ou près de l’horloge, puis change le raccourci dans <strong>Settings → Shortcut</strong>.</td></tr>
<tr><td>Il ne t’entend pas</td><td>Va dans <strong>Settings → Access → Microphone</strong>. Sur Linux, la reconnaissance vocale n’est pas fournie : il faut ${lien(doc('docs/local.md#add-voice-with-whisper'), 'ajouter Whisper')} ou une IA qui comprend la voix.</td></tr>
<tr><td>Il ne clique pas</td><td>Va dans <strong>Settings → Access → Check my computer</strong>. Sur Mac, relance l’application après avoir donné les autorisations.</td></tr>
<tr><td>Il agit dans la mauvaise fenêtre</td><td>Clique sur <strong>Stop</strong>, remets la bonne fenêtre devant, puis essaie une seule commande courte.</td></tr>
<tr><td>Une commande part vers l’IA</td><td>Écris-la exactement comme dans ce guide. Une phrase non reconnue est envoyée à l’IA que tu as branchée.</td></tr>
</tbody>
</table>
<p>L’application cherche une nouvelle version une fois par jour et l’installe quand tu la quittes. Tu peux couper ça dans <strong>Settings → More → Updates</strong>.</p>
<p>Guide rédigé le 24 décembre 2026 d’après la documentation officielle de la version ${VERSION}. Opensky évolue vite : si un écran a changé, la ${lien(DEPOT, 'page GitHub')} fait foi. Images : projet Opensky, Saad Kamal et contributeurs, licence MIT.</p>
`),
};
