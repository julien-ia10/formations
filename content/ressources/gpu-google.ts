import type { Ressource } from '@/lib/ressources';
import { bloc, image, INSTALLER_UV, lien, typo } from '@/content/outils-ressource';

const D = '/ressources/gpu-google';

export const gpuGoogle: Ressource = {
  slug: 'gpu-google',
  mots: ['GPU'],
  nom: 'Guide GPU Google pour Claude Code',
  cree: '2026-12-28',
  titre: 'Fais tourner tes calculs sur',
  titreSurligne: 'un GPU de Google',
  accroche: 'Google Colab te prête une carte graphique à distance. Ce guide te montre comment l’activer et la brancher à Claude Code.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'Quelle carte tu peux avoir avec ton abonnement',
    'Les clics pour l’activer dans Google Colab',
    'La commande pour brancher Claude Code',
    'Trois demandes à copier pour commencer',
    'Les réflexes pour ne pas gaspiller tes crédits',
  ],
  bouton: 'Recevoir le guide',
  alertes: 5,
  miniature: { src: `${D}/couverture.webp`, alt: 'Mémoire comparée : 96 Go pour la RTX PRO 6000, 32 Go pour la RTX 5090' },
  contenu: typo(`
<p>Google Colab est un site où tu écris du code qui s’exécute sur les ordinateurs de Google. Tu peux y choisir une carte graphique, puis laisser Claude Code travailler dessus. Ton ordinateur reste libre.</p>
${image(`${D}/schema.webp`, 'Claude Code, puis Colab MCP, puis le notebook Colab, puis la carte graphique', 'Le trajet de ta demande.', 860, 537)}

<h2>1. Vérifie la carte que tu peux avoir</h2>
<p>La carte du Reel s’appelle <strong>G4</strong> dans Colab. C’est une NVIDIA RTX PRO 6000 avec 96\u00a0Go de mémoire. Son accès change selon les offres et les périodes.</p>
<table>
<thead><tr><th>Ton offre</th><th>Ce que tu peux attendre, au 28 décembre 2026</th></tr></thead>
<tbody>
<tr><td>Colab gratuit</td><td>Une T4 (16 Go), selon la disponibilité.</td></tr>
<tr><td>Google AI Pro ou Colab Pro</td><td>Des cartes plus puissantes, selon la disponibilité. Google AI Pro donne ${lien('https://support.google.com/googleone/answer/14534406?hl=en', '200 unités de calcul par mois')}, hors essai gratuit. La G4 n’est pas garantie.</td></tr>
<tr><td>Colab Pro+</td><td>L’offre pour laquelle Google a confirmé la G4. Elle peut quand même être indisponible.</td></tr>
</tbody>
</table>
<blockquote><p><strong>Ne prends pas un abonnement seulement pour la G4.</strong> Le 10 août 2026, l’équipe de Colab a écrit que la G4 était ${lien('https://github.com/googlecolab/colabtools/issues/6076', 'réservée à Colab Pro+ « pour le moment »')}, avec l’intention de la rendre aux abonnés Pro. Je n’ai pas trouvé d’annonce de retour. Teste d’abord avec l’étape 2 : la suite du guide marche avec n’importe quelle carte.</p></blockquote>

<h2>2. Active la carte dans Colab</h2>
<ol>
<li>Ouvre ${lien('https://colab.research.google.com', 'Google Colab')} et connecte-toi avec le compte Google de ton abonnement.</li>
<li>Crée un nouveau notebook.</li>
<li>Clique sur <strong>Exécution</strong>, puis sur <strong>Modifier le type d’exécution</strong>.</li>
<li>Choisis <strong>G4</strong> si elle est proposée. Sinon, prends A100, L4 ou T4.</li>
<li>Clique sur <strong>Enregistrer</strong>.</li>
</ol>
<p>Colab peut te donner une autre carte que celle demandée. Pour voir la vraie, colle cette ligne dans une cellule et lance-la :</p>
${bloc('!nvidia-smi')}
<p>Le nom de la carte et sa mémoire s’affichent dans le tableau.</p>

<h2>3. Branche Claude Code</h2>
<p>Google fournit un outil gratuit, ${lien('https://github.com/googlecolab/colab-mcp', 'Colab MCP')}. Il laisse Claude Code écrire et lancer des cellules dans ton notebook. Il faut que Claude Code soit installé sur ton ordinateur.</p>
<h3>Installe uv</h3>
<p>C’est le programme qui lance Colab MCP. Si tu l’as déjà, passe à la suite.</p>
${INSTALLER_UV}
<h3>Ajoute Colab MCP</h3>
${bloc('claude mcp add --scope user colab-mcp -- uvx git+https://github.com/googlecolab/colab-mcp')}
<h3>Connecte le notebook</h3>
<ol>
<li>Lance Claude Code avec la commande <code>claude</code>.</li>
<li>Envoie-lui le message ci-dessous.</li>
<li>Un onglet Colab s’ouvre. Accepte la connexion dans la minute, sinon il faut recommencer.</li>
<li>Dans cet onglet, refais le choix de la carte vu à l’étape 2.</li>
</ol>
${bloc('Ouvre la connexion avec Google Colab. Quand elle est active, lance nvidia-smi dans une cellule et dis-moi quelle carte graphique j’ai et combien de mémoire elle a.')}

<h2>4. Donne-lui un vrai travail</h2>
<p>Garde l’onglet Colab ouvert pendant que Claude travaille. Tu vois les cellules apparaître une par une.</p>
<h3>Transcrire une longue vidéo</h3>
${bloc('Dans mon notebook Colab, installe Whisper et prépare une cellule pour que j’envoie un fichier audio. Transcris-le en français sur la carte graphique, puis donne-moi un fichier texte avec les horodatages.')}
<h3>Essayer un modèle d’IA ouvert</h3>
${bloc('Regarde la mémoire disponible sur la carte graphique de mon notebook Colab. Propose-moi trois modèles de langage ouverts qui tiennent dedans, avec leur licence et la taille du téléchargement. Attends mon choix avant d’en installer un.')}
<h3>Lancer un rendu 3D</h3>
${bloc('Dans mon notebook Colab, installe Blender en ligne de commande. Crée une scène simple avec un objet en verre posé sur une table, puis fais un rendu avec Cycles sur la carte graphique. Affiche l’image et le temps de calcul.')}

<h2>5. Économise tes unités de calcul</h2>
<ul>
<li><strong>Surveille ton solde.</strong> En décembre 2026, des utilisateurs ont relevé entre 10 et 12 unités par heure pour la G4. À ce rythme, 200 unités durent entre 16 et 20 heures.</li>
<li><strong>Éteins la machine quand tu as fini.</strong> Elle consomme même quand elle ne calcule rien. Clique sur <strong>Exécution</strong>, puis sur <strong>Déconnecter et supprimer l’environnement d’exécution</strong>.</li>
<li><strong>Récupère tes fichiers avant.</strong> Tout ce qui est sur la machine disparaît à la déconnexion.</li>
<li><strong>Commence petit.</strong> Teste ton code sur une T4, puis passe à une carte plus puissante.</li>
</ul>
<p>Quand ton solde est vide, ${lien('https://research.google.com/colaboratory/faq.html', 'Colab te repasse aux conditions gratuites')}. Tu ne reçois donc pas de facture surprise, sauf si tu achètes toi-même des unités.</p>

<h2>6. Débloque les problèmes fréquents</h2>
<table>
<thead><tr><th>Ce que tu vois</th><th>Ce que tu peux faire</th></tr></thead>
<tbody>
<tr><td>La G4 est grisée ou absente</td><td>Ton offre n’y donne pas accès aujourd’hui. Prends une autre carte.</td></tr>
<tr><td>« Le GPU sélectionné n’est pas disponible »</td><td>Google n’en a plus de libre. Réessaie plus tard, ou continue avec la carte donnée.</td></tr>
<tr><td>Claude ne voit pas Colab</td><td>Tape <code>/mcp</code> dans Claude Code pour vérifier que colab-mcp est connecté, puis redemande la connexion.</td></tr>
<tr><td>La connexion expire</td><td>Tu as 60 secondes pour accepter dans l’onglet Colab. Relance la demande.</td></tr>
</tbody>
</table>
<p>Guide rédigé le 28 décembre 2026 d’après la documentation de Google et les échanges publics de l’équipe Colab.</p>
`),
};
