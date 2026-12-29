import type { Ressource } from '@/lib/ressources';

const lien = (url: string, texte: string) => `<a href="${url}">${texte}</a>`;

export const claudeCodeGratuit: Ressource = {
  slug: 'claude-code-gratuit',
  mots: ['GRATUIT'],
  nom: 'Claude Code gratuit : les 3 méthodes',
  cree: '2026-12-28',
  titre: 'Utilise Claude Code',
  titreSurligne: 'sans payer',
  accroche: 'La vidéo complète et le guide pas à pas pour brancher Claude Code sur un modèle gratuit.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'La vidéo complète : 3 méthodes testées en 14 minutes',
    'Le pas à pas OpenRouter, celui du Reel',
    'Le choix du modèle gratuit, et quoi faire quand il ne répond plus',
    'La méthode à choisir selon ton ordinateur',
  ],
  bouton: 'Recevoir la vidéo et le guide',
  alertes: 5,
  miniature: { src: 'https://i.ytimg.com/vi/gtFOucWCnQI/maxresdefault.jpg', alt: 'Miniature de la vidéo YouTube de Julien : Claude Code gratuit' },
  videos: [
    { type: 'youtube', id: 'gtFOucWCnQI', titre: 'La vidéo complète : 3 façons d’avoir Claude Code gratuitement' },
    {
      type: 'loom',
      id: '6485abe75020491b93540785a1820c62',
      titre: 'La vidéo d’installation : le tuto pas à pas',
      note: 'Dans ce tuto de 16 minutes, tourné sur Mac, j’installe les 3 méthodes avec toi. Ollama est au début, OpenRouter à 7 min 54 et DeepSeek Harness à 11 min 45.',
    },
  ],
  contenu: `
<p>Le principe : tu gardes l’outil Claude Code, avec tes skills et tes commandes, et tu le branches sur un modèle gratuit au lieu des modèles d’Anthropic. Le résultat est un cran en dessous de Claude, mais tu peux continuer à coder quand ta limite est atteinte.</p>

<h2>Quelle méthode choisir</h2>
<table>
<thead><tr><th>Méthode</th><th>Pour toi si…</th></tr></thead>
<tbody>
<tr><td>1. OpenRouter</td><td>Tu veux garder Claude Code et ton ordinateur est modeste. C’est la méthode du Reel.</td></tr>
<tr><td>2. Ollama, en local</td><td>Ton ordinateur est puissant, tes tâches sont petites et tes données doivent rester chez toi.</td></tr>
<tr><td>3. DeepSeek Harness + Gemini</td><td>Tu acceptes de changer d’outil. C’est celle qui a donné le meilleur résultat gratuit dans mes tests.</td></tr>
</tbody>
</table>

<h2>Méthode 1 : OpenRouter, pas à pas</h2>
<p>Dans la vidéo, cette méthode commence à 6 min 32.</p>
<h3>1. Crée ta clé OpenRouter</h3>
<ol>
<li>Crée un compte sur ${lien('https://openrouter.ai', 'openrouter.ai')}.</li>
<li>Ouvre la page ${lien('https://openrouter.ai/settings/keys', 'des clés API')} et crée une nouvelle clé.</li>
<li>Copie-la dans ton gestionnaire de mots de passe. Ne la partage avec personne.</li>
</ol>
<h3>2. Installe Claude Code Router</h3>
<p>C’est le projet GitHub qui fait le pont entre Claude Code et OpenRouter. Télécharge l’application pour Mac, Windows ou Linux sur ${lien('https://github.com/musistudio/claude-code-router/releases', 'la page officielle du projet')}, puis ouvre-la. Claude Code doit déjà être installé sur ton ordinateur.</p>
<h3>3. Ajoute OpenRouter</h3>
<ol>
<li>Va dans <strong>Providers</strong>, puis <strong>Add Provider</strong>, et choisis OpenRouter.</li>
<li>Colle ta clé API.</li>
<li>Sélectionne un modèle dont le nom finit par <code>:free</code>. Ceux-là sont gratuits.</li>
<li>Clique sur <strong>Check Connection</strong>, puis enregistre.</li>
</ol>
<p>Le modèle de la vidéo, Nemotron 3 Ultra :</p>
<pre><code>nvidia/nemotron-3-ultra-550b-a55b:free</code></pre>
<p>Si Nemotron ne répond pas, prends GLM 5.3. Il est gratuit lui aussi, avec la même fenêtre d’environ 1 million de tokens :</p>
<pre><code>z-ai/glm-5.3:free</code></pre>
<blockquote><p><strong>Vérifie avant de choisir.</strong> Un modèle gratuit peut tomber en panne ou disparaître. Le 28 décembre 2026, Nemotron 3 Ultra gratuit ne répondait plus sur OpenRouter depuis trois jours, alors que GLM 5.3 fonctionnait. Regarde la ligne « Availability » sur la page du modèle.</p></blockquote>
<h3>4. Branche Claude Code</h3>
<ol>
<li>Dans <strong>Server</strong>, clique sur <strong>Start</strong>.</li>
<li>Dans <strong>Agent Config</strong>, clique sur <strong>Add profile</strong> et choisis <strong>Claude Code</strong>.</li>
<li>Pour <strong>Effect scope</strong>, choisis <strong>Only opened from CCR</strong>. Ton Claude Code habituel reste intact.</li>
<li>Dans <strong>Model</strong>, sélectionne ton modèle gratuit et enregistre.</li>
<li>Ouvre Claude Code avec le bouton du profil.</li>
</ol>
<h3>5. Vérifie que ça marche</h3>
<p>Envoie ce message :</p>
<pre><code>Réponds simplement OK.</code></pre>
<p>Ouvre ensuite <strong>Logs</strong> dans Claude Code Router : tu dois y voir ta demande, avec OpenRouter et le modèle gratuit.</p>
<h3>Les limites à connaître</h3>
<ul>
<li>50 requêtes par jour, et 20 par minute au maximum. Une seule tâche peut en consommer plusieurs.</li>
<li>1 000 requêtes par jour si tu as déjà acheté au moins 10 dollars de crédits.</li>
<li>Les demandes qui échouent comptent aussi dans ton quota.</li>
</ul>
<blockquote><p><strong>Protège tes données.</strong> Avec Nemotron gratuit, NVIDIA enregistre tes échanges pour améliorer ses produits. N’y mets ni données de clients, ni mots de passe, ni projet confidentiel.</p></blockquote>
<p>Les liens : ${lien('https://openrouter.ai/collections/free-models', 'Modèles gratuits d’OpenRouter')} · ${lien('https://ccrdesk.top/en/configuration/agents/claude-code/', 'Documentation de Claude Code Router')}</p>

<h2>Méthode 2 : Ollama, sur ton ordinateur</h2>
<p>Dans la vidéo, cette méthode commence à 0 min 35. Le modèle tourne chez toi : pas de quota, et ça marche même sans internet. En échange, il est plus lent et moins doué.</p>
<ol>
<li>Installe ${lien('https://ollama.com', 'Ollama')} et laisse-le ouvert.</li>
<li>Télécharge Qwen 3.5 en version 9B avec la commande ci-dessous.</li>
<li>Dans les réglages d’Ollama, monte la fenêtre de contexte à 64k au minimum.</li>
<li>Lance Claude Code avec la seconde commande.</li>
</ol>
<pre><code>ollama pull qwen3.5:9b</code></pre>
<pre><code>ollama launch claude --model qwen3.5:9b</code></pre>
<p>Dans la vidéo, je passe par l’application de bureau et son mode développeur. Ces commandes font la même chose dans le terminal, en plus simple. ${lien('https://docs.ollama.com/integrations/claude-code', 'Documentation d’Ollama')}</p>

<h2>Méthode 3 : DeepSeek Harness et Gemini</h2>
<p>Dans la vidéo, cette méthode commence à 9 min 36. Ici, tu remplaces Claude Code par DeepSeek Harness, un outil du même genre, et tu le branches sur Gemini 3.5 Flash-Lite.</p>
<ol>
<li>Installe ${lien('https://www.deepseek.com/en/harness/', 'DeepSeek Harness')}. Mon ${lien('https://julienmassey.com/gratuit/deepseek-superagent', 'guide gratuit')} t’accompagne.</li>
<li>Crée une clé API gratuite dans ${lien('https://aistudio.google.com', 'Google AI Studio')}.</li>
<li>Dans Harness, ouvre <strong>Settings</strong> puis <strong>Models</strong>, et ajoute ta clé Google.</li>
<li>Choisis Gemini 3.5 Flash-Lite.</li>
</ol>
<p>La limite gratuite dépend de ton projet Google, pas de ta clé : créer plusieurs clés ne l’augmente pas. Ton quota exact s’affiche dans Google AI Studio.</p>
<blockquote><p><strong>Même règle pour tes données.</strong> Avec l’offre gratuite de Gemini, Google peut utiliser tes échanges pour améliorer ses produits.</p></blockquote>
`,
};
