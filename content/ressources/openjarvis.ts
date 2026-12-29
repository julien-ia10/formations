import type { Ressource } from '@/lib/ressources';
import { bloc, image, lien, typo } from '@/content/outils-ressource';

const D = '/ressources/openjarvis';
const DOC = 'https://open-jarvis.github.io/OpenJarvis';

export const openjarvis: Ressource = {
  slug: 'openjarvis',
  mots: ['JARVIS'],
  nom: 'Guide OpenJarvis',
  cree: '2026-12-28',
  titre: 'Installe ton Jarvis',
  titreSurligne: 'sur ton ordinateur',
  accroche: 'OpenJarvis est un assistant gratuit et open source, créé à Stanford. Claude Code l’installe pour toi, et chaque matin il te résume ta journée à voix haute.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'Le message à coller dans Claude Code pour tout installer',
    'Le réglage de la voix avec ElevenLabs',
    'La connexion à Gmail et à ton agenda',
    'La configuration pour un résumé en français',
    'Ce qui est gratuit, et ce qui peut devenir payant',
  ],
  bouton: 'Recevoir le guide',
  alertes: 5,
  miniature: { src: `${D}/couverture.webp`, alt: 'L’interface d’OpenJarvis avec une conversation' },
  contenu: typo(`
<p>OpenJarvis est un assistant personnel qui fait tourner une IA directement sur ton ordinateur. Il est développé par des chercheurs de Stanford, gratuit et open source. Sa fonction la plus parlante est le résumé du matin : il lit tes mails et ton agenda, puis te raconte ta journée.</p>
${image(`${D}/schema.webp`, 'Tes comptes, puis OpenJarvis, puis ElevenLabs, puis toi', 'Le résumé du matin, étape par étape.', 860, 576)}
<p>Les liens : ${lien('https://github.com/open-jarvis/OpenJarvis', 'Projet GitHub')} · ${lien('https://openjarvis.stanford.edu/', 'Site de Stanford')} · ${lien(`${DOC}/`, 'Documentation')}</p>

<h2>1. Vérifie ce qu’il te faut</h2>
<ul>
<li>Un Mac, un PC Windows 10 ou 11, ou Linux.</li>
<li>Environ 5 Go d’espace libre, et plus si tu choisis un gros modèle.</li>
<li>Claude Code, si tu veux qu’il fasse l’installation à ta place.</li>
</ul>
<p>Plus ton ordinateur a de mémoire, plus le modèle local peut être bon. Sur une machine modeste, attends-toi à des réponses lentes et plus simples que celles de Claude.</p>

<h2>2. Laisse Claude Code l’installer</h2>
<p>Ouvre Claude Code et colle ce message :</p>
${bloc(`Installe OpenJarvis sur mon ordinateur depuis le projet officiel : https://github.com/open-jarvis/OpenJarvis

1. Lis la page d'installation officielle pour mon système.
2. Télécharge le script d'installation, lis-le et résume-moi ce qu'il va faire. Attends mon accord avant de le lancer.
3. Installe, puis lance « jarvis doctor » et corrige ce qui bloque.
4. Dis-moi quel modèle a été choisi et s'il convient à la mémoire de ma machine.
5. Termine en m'expliquant comment ouvrir l'interface.`)}
<p>Si tu préfères le faire toi-même, voici les commandes officielles. Sur Mac et Linux :</p>
${bloc('curl -fsSL https://open-jarvis.github.io/OpenJarvis/install.sh | bash')}
<p>Sur Windows, dans PowerShell :</p>
${bloc('irm https://open-jarvis.github.io/OpenJarvis/install.ps1 | iex')}
<p>Il existe aussi une application classique à télécharger sur ${lien('https://github.com/open-jarvis/OpenJarvis/releases/latest', 'la page des versions')}.</p>
<p>Pour lui parler, tape simplement :</p>
${bloc('jarvis')}
${image(`${D}/interface.webp`, 'Interface d’OpenJarvis : une question et sa réponse détaillée', 'L’interface graphique. À droite, il compare le coût local avec celui des IA en ligne.', 968, 608)}

<h2>3. Donne-lui une voix</h2>
<ol>
<li>Crée un compte sur ${lien('https://elevenlabs.io', 'ElevenLabs')}.</li>
<li>Choisis une voix qui parle français et copie son identifiant (Voice ID).</li>
<li>Crée une clé dans ${lien('https://elevenlabs.io/app/settings/api-keys', 'la page des clés API')}.</li>
</ol>
<blockquote><p><strong>Ne colle pas ta clé dans la conversation.</strong> Demande à Claude dans quel fichier la mettre, puis colle-la toi-même. Le nom attendu est <code>ELEVENLABS_API_KEY</code>.</p></blockquote>
<p>L’offre gratuite d’ElevenLabs est limitée, et certaines voix demandent un abonnement. Le texte de ton résumé part aussi chez ElevenLabs pour être lu. Si tu veux tout garder chez toi, OpenJarvis accepte une voix locale, Kokoro.</p>

<h2>4. Branche Gmail et ton agenda</h2>
<p>Une seule connexion Google couvre Gmail, l’agenda et les tâches. C’est l’étape la plus longue : Google te demande de créer une petite application à ton nom. Fais-toi guider avec ce message :</p>
${bloc(`Aide-moi à connecter mon compte Google à OpenJarvis, pour Gmail, l'agenda et les tâches.

Suis la documentation officielle : https://open-jarvis.github.io/OpenJarvis/user-guide/morning-digest/
Guide-moi un clic à la fois dans Google Cloud, et attends que je te dise « fait » avant l'étape suivante.
Quand j'ai mon identifiant et mon code secret, lance « jarvis connect gdrive » et laisse-moi les coller moi-même.`)}
<h3>Et WhatsApp ou Telegram ?</h3>
<p>Les deux sont possibles, mais ils demandent plus de réglages :</p>
<ul>
<li><strong>Telegram</strong> passe par un bot, que tu crées gratuitement dans l’application avec @BotFather.</li>
<li><strong>WhatsApp</strong> se connecte avec un QR code, par un outil qui n’est pas fourni par WhatsApp. Évite de le faire avec ton numéro professionnel.</li>
</ul>
<p>Commence par Google, puis demande à Claude de lire ${lien(`${DOC}/user-guide/channels/`, 'la page des messageries')}.</p>

<h2>5. Règle le résumé du matin en français</h2>
<p>Par défaut, Jarvis parle anglais. Ce message lui crée une personnalité française et programme le résumé à 7 h :</p>
${bloc(`Configure le résumé du matin d'OpenJarvis (morning digest) :

- Crée une personnalité dans ~/.openjarvis/prompts/personas/francais.md. Elle parle uniquement en français, tutoie, reste calme avec une pointe d'humour, et n'invente jamais une information absente des données.
- Dans ~/.openjarvis/config.toml, section [digest] : persona = "francais", timezone = "Europe/Paris", schedule = "0 7 * * *".
- Garde seulement les parties messages, agenda et météo.
- Voix : tts_backend = "elevenlabs", avec l'identifiant de voix que je vais te donner.
- Fais une sauvegarde du fichier avant de le modifier.

Ensuite, lance « jarvis digest --fresh » et vérifie que le texte est bien en français.`)}
<p>Pour l’écouter quand tu veux :</p>
${bloc('jarvis digest --fresh')}
<p>Tu peux aussi simplement lui écrire « Good morning » dans la conversation. Pour le résumé automatique, ton ordinateur doit être allumé à l’heure prévue.</p>

<h2>6. Sache ce qui est gratuit</h2>
<table>
<thead><tr><th>Élément</th><th>Prix</th></tr></thead>
<tbody>
<tr><td>OpenJarvis et le modèle local</td><td>Gratuit. Le projet est sous licence Apache 2.0.</td></tr>
<tr><td>La voix ElevenLabs</td><td>Gratuite dans une certaine limite, puis payante.</td></tr>
<tr><td>Claude Code</td><td>Il sert à l’installation. OpenJarvis fonctionne ensuite sans lui.</td></tr>
</tbody>
</table>

<h2>7. Débloque les problèmes fréquents</h2>
<table>
<thead><tr><th>Ce que tu vois</th><th>Ce que tu peux faire</th></tr></thead>
<tbody>
<tr><td>« command not found: jarvis »</td><td>Ferme et rouvre le terminal.</td></tr>
<tr><td>Une partie du résumé est vide</td><td>Lance <code>jarvis connect --list</code> pour voir quel compte est déconnecté.</td></tr>
<tr><td>Pas de son</td><td>Vérifie ta clé ElevenLabs et tes crédits. <code>jarvis digest --text-only</code> affiche le texte.</td></tr>
<tr><td>C’est trop lent</td><td>Demande à Claude Code de choisir un modèle plus petit.</td></tr>
<tr><td>Tu veux tout enlever</td><td>Lance <code>jarvis-uninstall</code>.</td></tr>
</tbody>
</table>
<p>Guide rédigé le 28 décembre 2026 d’après la documentation officielle. Image de l’interface : projet OpenJarvis, licence Apache 2.0.</p>
`),
};
