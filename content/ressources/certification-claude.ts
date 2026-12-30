import type { Ressource } from '@/lib/ressources';
import { bloc, image, lien, typo } from '@/content/outils-ressource';

const D = '/ressources/certification-claude';
const A = 'https://academy.claude.com/courses';

export const certificationClaude: Ressource = {
  slug: 'certification-claude',
  mots: ['CERTIF', 'CERTIFICATION'],
  nom: 'Le parcours certification Claude',
  cree: '2026-12-31',
  titre: 'Prépare gratuitement',
  titreSurligne: 'la certification Claude',
  accroche: 'Les cours d’Anthropic dans le bon ordre, avec les liens, les durées et ce qu’il faut savoir sur l’examen avant de payer.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'Les cours gratuits à suivre, du débutant au développeur',
    'Trois parcours, selon ce que tu veux faire de Claude',
    'Un prompt pour suivre les cours en français',
    'Un prompt pour t’entraîner à l’examen',
    'Le prix, les conditions et qui peut le passer',
  ],
  bouton: 'Recevoir le parcours',
  alertes: 5,
  miniature: { src: `${D}/couverture.webp`, alt: 'Les quatre étapes : Claude Academy, l’API, les agents, l’examen' },
  contenu: typo(`
<p>Anthropic donne gratuitement presque toute la formation. L’examen, lui, est payant et réservé à certaines entreprises. Tu peux quand même suivre les cours, garder les compétences et obtenir des badges de fin de cours.</p>
${image(`${D}/schema.webp`, 'Claude Academy, puis l’API, puis les agents et MCP, puis l’examen', 'Tu peux t’arrêter à l’étape qui te suffit.', 860, 537)}

<h2>1. Choisis ton parcours</h2>
<table>
<thead><tr><th>Ton objectif</th><th>Ce que tu suis</th><th>Durée des cours</th></tr></thead>
<tbody>
<tr><td>Mieux utiliser Claude au quotidien</td><td>Étape 2</td><td>Environ 6 h 30</td></tr>
<tr><td>Créer tes outils avec Claude Code</td><td>Étapes 2 et 4</td><td>Environ 13 h</td></tr>
<tr><td>Viser l’examen de développeur</td><td>Étapes 2 à 6</td><td>Environ 32 h avec le cours de freeCodeCamp</td></tr>
</tbody>
</table>
<p>Tous les cours sont en anglais. Le prompt de l’étape 5 te permet de les suivre en français.</p>

<h2>2. Commence par les bases</h2>
<p>Un compte Claude gratuit suffit. Quelques démonstrations, comme Cowork, demandent un abonnement.</p>
<ul>
<li>${lien(`${A}/claude-101`, 'Claude 101')}, 2 h 30 : les fonctions de Claude, avec un quiz et un badge de fin de cours.</li>
<li>${lien(`${A}/ai-fluency-framework-foundations`, 'AI Fluency')}, 4 h : bien déléguer, décrire et vérifier son travail avec l’IA.</li>
</ul>

<h2>3. Apprends à utiliser l’API</h2>
<p>L’API sert à mettre Claude dans ta propre application. Il faut des bases en Python pour le second cours.</p>
<ul>
<li>${lien(`${A}/claude-platform-101`, 'Claude Platform 101')}, 1 h 30 : la vue d’ensemble.</li>
<li>${lien(`${A}/building-with-the-claude-api`, 'Building with the Claude API')}, 9 h : le cours principal, avec 8 quiz et une évaluation finale.</li>
<li>${lien('https://platform.claude.com/docs/en/home', 'La documentation de l’API')}, à garder ouverte à côté.</li>
</ul>
<blockquote><p><strong>Le cours est gratuit, l’API ne l’est pas.</strong> Les exercices demandent une clé, et chaque appel est facturé. Fixe une petite limite de dépense avant de commencer.</p></blockquote>

<h2>4. Passe aux agents</h2>
<ul>
<li>${lien(`${A}/claude-code-101`, 'Claude Code 101')}, 1 h 30.</li>
<li>${lien(`${A}/claude-code-in-action`, 'Claude Code in action')}, 1 h.</li>
<li>${lien(`${A}/introduction-to-agent-skills`, 'Introduction to agent skills')}, 1 h.</li>
<li>${lien(`${A}/introduction-to-subagents/what-are-subagents`, 'Introduction to subagents')}, 30 minutes.</li>
<li>${lien(`${A}/build-an-mcp-server/choose-how-claude-reaches-your-system`, 'Build an MCP server')}, 2 h 30 : MCP relie Claude à tes outils.</li>
<li>${lien('https://code.claude.com/docs/en/agent-sdk/quickstart', 'Agent SDK, premiers pas')} : la documentation pour créer ton premier agent. Je n’ai pas trouvé de cours dédié sur Claude Academy.</li>
</ul>

<h2>5. Suis les cours en français</h2>
<p>Ouvre un projet dans Claude et colle ce prompt. Copie ensuite le texte de chaque leçon.</p>
${bloc(`Tu es mon professeur pour les cours de Claude Academy, qui sont en anglais. Je suis français.

À chaque leçon que je colle :
1. Explique-la en français simple, en 10 lignes maximum. Garde les termes techniques anglais entre parenthèses.
2. Donne un exemple lié à mon métier. Demande-le-moi la première fois.
3. Propose un exercice de 10 minutes à faire dans Claude.
4. Pose-moi 3 questions, une par une. Attends ma réponse, puis corrige-la.

Si une information manque dans la leçon, dis-le au lieu de l'inventer. À la fin, note en une ligne ce que je dois revoir.`)}
<p>Pour t’organiser, demande un planning adapté à ton temps :</p>
${bloc(`Voici les cours que je veux suivre, avec leur durée : [colle la liste]
J'ai [3] heures par semaine, surtout le [mardi soir et samedi matin].
Fais-moi un planning semaine par semaine, avec des séances de 45 minutes maximum et une séance de révision toutes les deux semaines.`)}

<h2>6. Prépare l’examen de développeur</h2>
<p>Il s’appelle Claude Certified Developer, Foundations (CCDV-F). freeCodeCamp propose ${lien('https://www.freecodecamp.org/news/unlock-the-power-of-ai-agents-with-the-new-claude-certified-developer-foundations-course/', 'un cours gratuit d’environ 8 heures')} pour le préparer.</p>
<p>Les sujets et leur poids, d’après ${lien('https://www.aicodex.to/articles/claude-developer-foundations-exam', 'AI Codex')} (version du 7 décembre 2026) :</p>
<table>
<thead><tr><th>Sujet</th><th>Poids</th></tr></thead>
<tbody>
<tr><td>Applications et intégration</td><td>20 %</td></tr>
<tr><td>Agents et workflows</td><td>17 %</td></tr>
<tr><td>Prompts et contexte</td><td>15 %</td></tr>
<tr><td>Choix et optimisation des modèles</td><td>12 %</td></tr>
<tr><td>Évaluation, tests et débogage</td><td>10 %</td></tr>
<tr><td>Outils et MCP</td><td>10 %</td></tr>
<tr><td>Claude Code</td><td>8 %</td></tr>
<tr><td>Sécurité</td><td>8 %</td></tr>
</tbody>
</table>
<p>Pour t’entraîner :</p>
${bloc(`Entraîne-moi à l'examen Claude Certified Developer, Foundations.

Utilise uniquement la documentation officielle de Claude : cherche la page utile avant chaque question et donne-moi son lien.
Pose-moi 10 questions en anglais, comme à l'examen : une situation concrète, puis 4 réponses possibles. Une question à la fois.
Après chaque réponse, explique en français pourquoi c'est juste ou faux.
À la fin, donne mon score par sujet et les 3 pages à relire.

Ce sont des questions d'entraînement : ne prétends pas qu'elles viennent du vrai examen.`)}

<h2>7. Lis ceci avant de payer</h2>
<table>
<thead><tr><th>La règle</th><th>Le détail</th></tr></thead>
<tbody>
<tr><td>Prix</td><td>125 dollars par tentative. Les partenaires de certains niveaux ont 50 % de réduction.</td></tr>
<tr><td>Qui peut le passer</td><td>Les personnes qui travaillent dans une entreprise du Claude Partner Network. Une adresse e-mail personnelle est refusée.</td></tr>
<tr><td>Âge et identité</td><td>18 ans minimum, avec une pièce d’identité officielle.</td></tr>
<tr><td>Format</td><td>120 minutes, sous surveillance, sans documents ni aide. En anglais uniquement.</td></tr>
<tr><td>En cas d’échec</td><td>14 jours d’attente, puis 30, puis 90. Quatre essais maximum en 12 mois, à payer à chaque fois.</td></tr>
<tr><td>Validité</td><td>12 mois.</td></tr>
</tbody>
</table>
<p>Ton entreprise n’est pas partenaire ? Elle peut déposer une demande sur ${lien('https://claude.com/partners', 'la page du réseau')}. L’adhésion est gratuite, mais elle doit être acceptée. Vérifie toujours ${lien('https://anthropic-partners.skilljar.com/page/certification-eligibility', 'les conditions')} et ${lien('https://anthropic-partners.skilljar.com/page/faq-certifications', 'la FAQ d’Anthropic')} avant de t’inscrire.</p>
<p>Un badge de Claude Academy prouve que tu as fini un cours. Ce n’est pas la certification : sur ton CV ou LinkedIn, écris le nom exact du cours.</p>
<p>Parcours rédigé le 30 décembre 2026 d’après les pages d’Anthropic. Les cours et les règles peuvent changer.</p>
`),
};
