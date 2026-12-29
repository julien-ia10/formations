import type { Ressource } from '@/lib/ressources';

const DEPOT = 'https://github.com/deepseek-ai/dsh-superagent-prototype';
const DEPLOIEMENT = `${DEPOT}/blob/main/docs/006-deployment.md`;
const lien = (url: string, texte: string) => `<a href="${url}">${texte}</a>`;

const PROMPT_INSTALLATION = `Aide-moi à installer DeepSeek Harness et le prototype dsh-superagent sur cet ordinateur pour traiter les issues d'un dépôt GitHub privé.

Clone le dépôt de référence :
https://github.com/deepseek-ai/dsh-superagent-prototype.git

Lis son SETUP.md et suis sa procédure. Pose-moi une seule question à la fois, avec ta recommandation.

Avant tout, adapte-toi à mon système (dis-moi lequel tu détectes) et vérifie les prérequis : Node.js 22.19+ ou 24+, pnpm, git 2.32+, tmux, Python 3.8+, GitHub CLI 2.48+ et DeepSeek Harness. Si un prérequis manque ou n'existe pas sur mon système, dis-le-moi avant d'installer quoi que ce soit.

Vérifie aussi la version de Harness compatible avec le prototype (consulte docs/006-deployment.md). Si elle diffère de la version déjà installée sur ma machine, ne remplace pas ma version globale sans me demander : propose-moi d'abord une option qui ne touche pas à mon installation actuelle.

Si un profil Superagent existe déjà, conserve sa configuration et son historique.

Utilise cette configuration pour le premier test :
- GitHub comme seule source.
- Un seul dépôt GitHub, que je te préciserai.
- Deux identités GitHub distinctes : mon compte humain pour les demandes et un compte agent avec accès en écriture au dépôt. Si le compte agent n'existe pas encore, guide-moi pour le créer et pour l'inviter sur le dépôt.
- Une configuration GitHub CLI séparée pour le compte agent.
- Seul mon compte humain est autorisé à demander du travail.
- Un profil Web dédié « superagent », sur 127.0.0.1:3082 si le port est libre, et un dossier d'état dédié.
- Un checkout de travail séparé pour chaque ticket.
- Mode d'acceptation proactive « observe » et fusion manuelle des PR.

Montre-moi le plan avant de modifier la machine, puis attends ma confirmation.

Rappelle-moi que les workers s'exécutent avec mon utilisateur système sans demande d'approbation, et dis-moi comment limiter l'exposition (dépôt de test, aucun secret dans le dépôt, utilisateur ou machine dédiés si possible).

Guide-moi pour accepter l'invitation GitHub et connecter le bon compte dans le navigateur. Indique-moi où saisir la clé API DeepSeek dans l'interface locale. Ne me demande jamais de coller une clé ou un jeton dans ce chat.

À la fin, vérifie :
- que \`scripts/dsh-superagent status\` retourne 0 ;
- le modèle dans le profil Superagent ;
- l'identité GitHub du compte agent ;
- le dépôt surveillé ;
- les auteurs autorisés ;
- l'état de la source GitHub.

Indique-moi comment ouvrir l'URL authentifiée et où suivre la première mission. Laisse-moi poster moi-même le commentaire qui déclenchera le test.`;

export const deepseekSuperagent: Ressource = {
  slug: 'deepseek-superagent',
  mots: ['DEEPSEEK', 'SUPERAGENT'],
  nom: 'Guide DeepSeek Harness + Superagent',
  cree: '2026-12-22',
  titre: 'Installe l’agent DeepSeek qui',
  titreSurligne: 'code à ta place',
  accroche: 'Tu décris une tâche dans une issue GitHub. Superagent la prend en charge et ouvre une pull request que tu relis. Voici tout pour l’installer.',
  pointsTitre: 'Dans le guide offert',
  points: [
    'Le tutoriel vidéo de l’installation',
    'Le prompt à coller dans Claude Code ou Codex, qui s’occupe des commandes',
    'Les réglages exacts pour ton premier test',
    'Le commentaire qui lance ta première mission',
    'Les 6 blocages les plus fréquents, avec leur solution',
    'Le guide complet en PDF',
  ],
  bouton: 'Recevoir le guide',
  miniature: { src: 'https://i.ytimg.com/vi/MyqW_SqbjKc/maxresdefault.jpg', alt: 'Miniature de la vidéo YouTube de Julien sur DeepSeek', legende: 'Ma vidéo YouTube sur DeepSeek, vue plus de 100 000 fois' },
  pdf: '/ressources/guide-deepseek-superagent.pdf',
  videos: [
    { type: 'loom', id: '471bb4d8709448809ab1589033c76f5e', titre: 'Le tutoriel : installer Superagent et DeepSeek Harness' },
    { type: 'youtube', id: 'MyqW_SqbjKc', titre: 'La vidéo YouTube : ce que DeepSeek Harness change' },
  ],
  contenu: `
<p>Dans ce guide, tu vas installer DeepSeek Harness sur ton ordinateur, connecter le modèle DeepSeek, puis demander à Superagent de traiter une issue GitHub. Le test est réussi quand l’agent répond sur l’issue, travaille sur sa propre branche et ouvre une pull request que tu peux relire.</p>
<p>Je te conseille d’utiliser Claude Code ou Codex en local pour l’installation. Tu colles le prompt ci-dessous et l’assistant s’occupe des commandes. Tu interviens pour connecter tes comptes, saisir ta clé API et valider la configuration.</p>

<h2>1. Comprendre ce que tu installes</h2>
<ul>
<li><strong>DeepSeek API</strong> fournit le modèle. Les appels API sont facturés selon l’usage.</li>
<li><strong>DeepSeek Harness</strong> est l’application locale dans laquelle tu peux discuter avec le modèle et lui donner accès à un projet.</li>
<li><strong>Superagent</strong> est un prototype publié par DeepSeek qui s’ajoute à Harness. Il surveille un dépôt GitHub, reçoit les demandes autorisées et peut travailler sur une issue jusqu’à proposer une pull request.</li>
</ul>
<p>Les liens : ${lien('https://www.deepseek.com/en/harness/', 'DeepSeek Harness')} · ${lien(DEPOT, 'Dépôt Superagent')} · ${lien('https://api-docs.deepseek.com/quick_start/pricing', 'Tarifs API DeepSeek')}</p>

<h2>2. Préparer ce qu’il te faut</h2>
<p>Ce parcours correspond à la configuration testée sur Mac. Les dépendances à vérifier sont Node.js 22.19+ ou 24+, pnpm, Git 2.32+, Python 3.8+, tmux et GitHub CLI 2.48+. Le prompt d’installation demande à ton assistant de vérifier ce qui est déjà installé.</p>
<p>Pour le premier test, prépare :</p>
<ul>
<li><strong>Un dépôt GitHub privé de test</strong> avec du code déjà poussé sur <code>main</code>. Note son nom complet, par exemple <code>mon-compte/mon-projet</code>.</li>
<li><strong>Deux comptes GitHub distincts.</strong> Ton compte humain crée les issues et relit les PR. Le compte agent reçoit les demandes, pousse des branches et ouvre les PR.</li>
<li><strong>Un accès à la plateforme API DeepSeek</strong> pour créer une clé et vérifier ton solde.</li>
</ul>
<blockquote><p><strong>Le piège des deux comptes.</strong> Superagent ignore les messages écrits par le compte avec lequel il est connecté. Si tu crées l’issue et postes la mention avec ce même compte, il ne démarrera pas. Le compte humain doit avoir accès au dépôt et figurer dans la liste des auteurs autorisés. Le compte agent doit avoir accès en écriture au dépôt.</p></blockquote>
<p>Les liens : ${lien(DEPLOIEMENT, 'Documentation de déploiement')} · ${lien(`${DEPOT}/blob/main/SETUP.md`, 'Configuration officielle')}</p>

<h2>3. Coller le prompt dans Claude Code ou Codex</h2>
<p>Ouvre Claude Code ou Codex en local, dans un dossier où tu veux installer les outils. Colle le prompt suivant. Si tu connais déjà les deux pseudos GitHub et le nom du dépôt, ajoute-les à la fin.</p>
<pre><code>${PROMPT_INSTALLATION}</code></pre>
<h3>Ce que tu fais pendant l’installation</h3>
<ol>
<li>Donne à ton assistant le nom complet du dépôt et les deux pseudos GitHub.</li>
<li>Vérifie que son plan prévoit un profil Web Superagent dédié.</li>
<li>Valide les installations nécessaires et effectue les connexions dans le navigateur quand il te les demande.</li>
</ol>
<p>L’assistant doit s’appuyer sur la version de Harness indiquée par le prototype. Pour référence, la configuration de la démo utilisait <code>@deepseek-ai/dsh@0.2.1-rc.3</code>. ${lien(DEPLOIEMENT, 'Procédure officielle d’installation')}</p>

<h2>4. Créer et connecter ta clé API DeepSeek</h2>
<h3>Créer la clé</h3>
<ol>
<li>Connecte-toi à la ${lien('https://platform.deepseek.com/api_keys', 'plateforme API DeepSeek')}.</li>
<li>Ouvre la section <strong>API Keys</strong> et crée une clé dédiée, par exemple <code>superagent-test</code>.</li>
<li>Copie la clé dans ton gestionnaire de mots de passe.</li>
<li>Vérifie ton solde API et ajoute du crédit si nécessaire.</li>
</ol>
<h3>Connecter la clé à Harness</h3>
<ol>
<li>Ouvre l’interface Web de Harness avec l’URL complète fournie au démarrage.</li>
<li>Va dans <strong>Settings → Models</strong>.</li>
<li>Renseigne ta clé dans la configuration DeepSeek et enregistre.</li>
<li>Sélectionne un modèle disponible. Pour un premier essai, tu peux choisir DeepSeek Flash.</li>
<li>Dans le profil Web utilisé par Superagent, vérifie que le modèle est disponible. Fais un test court dans une session standard, avec un workspace sélectionné. Par exemple, demande :</li>
</ol>
<pre><code>Réponds simplement OK.</code></pre>
<p>Les liens : ${lien('https://api-docs.deepseek.com/', 'Documentation et modèles de l’API DeepSeek')} · ${lien('https://deepseek-harness.github.io/deepseek-harness/en/guide/quickstart', 'Guide Web de Harness')}</p>

<h2>5. Connecter GitHub</h2>
<h3>Donner accès au compte agent</h3>
<ol>
<li>Depuis ton compte humain, ouvre les paramètres du dépôt GitHub.</li>
<li>Invite le compte agent comme collaborateur avec un accès en écriture.</li>
<li>Connecte-toi au compte agent et accepte l’invitation.</li>
<li>Lance la connexion GitHub CLI avec la commande indiquée par ton assistant. Si le script s’appelle <code>gh-agent</code>, utilise la première commande ci-dessous.</li>
<li>Vérifie l’identité avec la seconde. Le résultat doit afficher le pseudo de l’agent.</li>
</ol>
<pre><code>gh-agent auth login</code></pre>
<pre><code>gh-agent api user --jq .login</code></pre>
<h3>Configurer Superagent</h3>
<p>Dans l’interface locale, clique sur <strong>Superagent</strong> dans la barre latérale et vérifie les réglages suivants.</p>
<table>
<thead><tr><th>Réglage</th><th>Valeur pour le premier test</th></tr></thead>
<tbody>
<tr><td>Source GitHub</td><td>Activée, avec le bon dépôt <code>propriétaire/nom-du-dépôt</code></td></tr>
<tr><td>CLI GitHub</td><td>Le script configuré pour le compte agent</td></tr>
<tr><td>Policy</td><td>Ton compte humain dans la liste des auteurs autorisés</td></tr>
<tr><td>Execution</td><td>Un dossier de travail dédié par ticket</td></tr>
<tr><td>Overview</td><td>Traitement actif. Clique sur <strong>Resume processing</strong> si le traitement est en pause</td></tr>
<tr><td>Fusion des PR</td><td>Manuelle, après ta relecture</td></tr>
</tbody>
</table>
<p>Attends que la source GitHub soit prête. Ce statut confirme que la connexion fonctionne. Le commentaire de l’étape suivante vérifie que l’agent reçoit effectivement tes demandes. ${lien(DEPLOIEMENT, 'Configuration GitHub de Superagent')}</p>

<h2>6. Lancer la première mission</h2>
<h3>Créer une issue facile à vérifier</h3>
<p>Depuis ton compte humain, crée une issue dans le dépôt surveillé. Choisis une tâche courte avec un résultat visible. Pour une démo, une petite amélioration du produit est idéale.</p>
<p>Voici un exemple sur une application de transcription. Le titre :</p>
<pre><code>Rechercher un mot dans une transcription</code></pre>
<p>Le résultat attendu :</p>
<pre><code>Ajouter un champ de recherche sur l'écran de résultat. Surligner les occurrences, afficher leur nombre et permettre de passer au résultat suivant. Vérifier le comportement avec une transcription de test et décrire les vérifications dans la PR.</code></pre>
<h3>Poster le commentaire qui déclenche l’agent</h3>
<p>Ajoute un nouveau commentaire sur l’issue. Remplace <code>@pseudo-de-ton-agent</code> par le vrai pseudo GitHub du compte agent.</p>
<pre><code>@pseudo-de-ton-agent Prends en charge cette issue. Vérifie le résultat, puis ouvre une pull request avec un résumé et les étapes de test. Laisse la PR ouverte pour relecture.</code></pre>
<p>Dans notre test, la création de l’issue seule n’a pas lancé de mission. Le nouveau commentaire avec la mention a déclenché la prise en charge. L’agent a répondu sur GitHub, puis la mission est passée en cours dans <strong>Superagent → Execution</strong>. Compte environ une minute pour la détection, puis le temps nécessaire au développement. ${lien(`${DEPOT}/blob/main/SETUP.md`, 'Procédure de test du prototype')}</p>
<h3>Suivre le résultat</h3>
<ol>
<li><strong>GitHub → Issue</strong> pour voir si le compte agent confirme la prise en charge.</li>
<li><strong>Superagent → Execution</strong> pour suivre la mission.</li>
<li><strong>GitHub → Pull requests</strong> pour lire le diff et vérifier les tests.</li>
<li>Relis et teste la PR avant de la fusionner.</li>
</ol>

<h2>7. Dépanner les blocages les plus fréquents</h2>
<table>
<thead><tr><th>Ce que tu vois</th><th>Ce que tu peux faire</th></tr></thead>
<tbody>
<tr><td>Chrome affiche <code>dsh web authentication required</code></td><td>Rouvre l’URL complète imprimée par la commande de démarrage. L’adresse <code>127.0.0.1:3082</code> seule peut renvoyer une 401 dans un navigateur qui n’a pas encore de session. Si besoin, retrouve l’URL dans le journal indiqué par le script de lancement.</td></tr>
<tr><td>Le modèle ne répond pas</td><td>Vérifie la clé, le solde API et le modèle choisi dans le profil Superagent. Refais un test court avant de relancer une mission.</td></tr>
<tr><td>GitHub affiche une 404 sur le dépôt privé</td><td>Vérifie le compte connecté. Côté agent, confirme son identité avec <code>gh-agent api user --jq .login</code>, puis vérifie que l’invitation au dépôt a été acceptée.</td></tr>
<tr><td>La source GitHub passe en <code>Failing</code> après un changement de dépôt</td><td>Vérifie si l’erreur cite un ancien fil, par exemple <code>github:3</code>. Dans notre test, Superagent essayait de relire une PR de l’ancien dépôt dans le nouveau. Demande à ton assistant d’identifier les anciens abonnements et de retirer uniquement ceux qui pointent vers l’ancien dépôt.</td></tr>
<tr><td>GitHub est prêt, mais l’issue ne démarre pas</td><td>Vérifie le dépôt surveillé, le traitement actif, le pseudo de l’auteur autorisé et la mention du compte agent dans un nouveau commentaire. Vérifie aussi que l’auteur et l’agent utilisent deux comptes distincts.</td></tr>
<tr><td>L’agent a répondu, mais il n’y a pas encore de PR</td><td>Ouvre <strong>Execution</strong>. Si la mission est en cours, attends la fin. Si elle a échoué, lis l’erreur avant de poster une autre demande.</td></tr>
</tbody>
</table>

<h2>8. Relancer Superagent plus tard</h2>
<p>Depuis le dossier du prototype, avec le même profil et la même configuration qu’à l’installation :</p>
<pre><code>scripts/dsh-superagent start
scripts/dsh-superagent status</code></pre>
<p>Pour l’arrêter proprement :</p>
<pre><code>scripts/dsh-superagent stop</code></pre>
<p>Superagent tourne sur la machine qui l’héberge. Pour qu’il continue à recevoir les demandes GitHub, laisse la machine et le service actifs. Si ton assistant a créé un script de lancement pour un <code>DSH_HOME</code> ou un port personnalisé, réutilise ce script. ${lien(DEPLOIEMENT, 'Commandes de démarrage et d’arrêt')}</p>
<blockquote><p><strong>Protège tes fichiers.</strong> Pour ton premier test, utilise un dépôt sans données sensibles. Les workers du prototype s’exécutent avec les droits de ton utilisateur système. Un profil séparé et un checkout dédié séparent le travail, mais n’isolent pas l’accès aux fichiers de la machine. ${lien(DEPLOIEMENT, 'Permissions et isolation')}</p></blockquote>
`,
};
