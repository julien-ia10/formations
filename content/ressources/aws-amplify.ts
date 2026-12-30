import type { Ressource } from '@/lib/ressources';
import { bloc, image, lien, typo } from '@/content/outils-ressource';

const D = '/ressources/aws-amplify';
const DOC = 'https://docs.aws.amazon.com/amplify/latest/userguide';

export const awsAmplify: Ressource = {
  slug: 'aws-amplify',
  mots: ['AWS'],
  nom: 'Guide AWS Amplify',
  cree: '2026-12-31',
  titre: 'Mets ton site en ligne',
  titreSurligne: 'avec AWS Amplify',
  accroche: 'Ton site créé avec Claude dort sur ton ordinateur ? Voici comment le publier sur le plan gratuit d’Amazon, depuis GitHub ou avec Claude Code.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'Les étapes pour publier depuis GitHub',
    'Le message à coller dans Claude Code pour qu’il le fasse',
    'L’ajout d’une base de données et d’une connexion',
    'Les vraies limites du plan gratuit',
    'Le piège des 6 mois, et comment l’éviter',
  ],
  bouton: 'Recevoir le guide',
  alertes: 5,
  miniature: { src: `${D}/couverture.webp`, alt: 'Plan gratuit : 25 applications, 100 Go de trafic par mois, 2 bases de données' },
  contenu: typo(`
<p>AWS Amplify réunit l’hébergement, une base de données et la connexion des utilisateurs. Amazon l’a relancé fin novembre 2026, avec un plan gratuit appelé Basic.</p>
<p>Les liens : ${lien('https://aws.amazon.com/about-aws/whats-new/2026/11/reintroducing-aws-amplify-for-web-apps/', 'Annonce d’Amazon')} · ${lien('https://aws.amazon.com/amplify/pricing/', 'Prix')} · ${lien(`${DOC}/welcome.html`, 'Documentation')}</p>

<h2>1. Lis ceci avant de commencer</h2>
<blockquote><p><strong>Le compte AWS gratuit dure 6 mois au maximum.</strong> Il s’arrête plus tôt si tu épuises tes crédits de départ. Ton compte est alors suspendu, et ton site avec. Tu as 90 jours pour passer en compte payant, sinon tout est effacé.</p></blockquote>
<p>Le plan Amplify Basic, lui, coûte 0 dollar et existe aussi sur un compte payant. Pour garder ton site :</p>
<ol>
<li>Note une alerte dans ton agenda, 5 mois après la création du compte.</li>
<li>Si tu veux garder le site, passe en compte payant et ajoute une carte.</li>
<li>Crée tout de suite une limite ou une alerte de dépense dans la partie facturation.</li>
</ol>
<p>Sur un compte payant, l’hébergement reste à 0 dollar dans les limites du plan. Les autres services d’Amazon que tu ajoutes, comme le nom de domaine ou les journaux au-delà de leur quota gratuit, sont facturés à part. Les règles sont dans ${lien('https://aws.amazon.com/free/faqs/', 'la FAQ d’AWS')}.</p>

<h2>2. Regarde ce que le plan gratuit contient</h2>
<table>
<thead><tr><th>Élément</th><th>Limite du plan Basic</th></tr></thead>
<tbody>
<tr><td>Applications</td><td>25</td></tr>
<tr><td>Trafic</td><td>100 Go et 1 million de requêtes par mois</td></tr>
<tr><td>Bases de données (backends)</td><td>2, avec 1 Go chacune</td></tr>
<tr><td>Calcul, mises en ligne comprises</td><td>5 heures de processeur par mois</td></tr>
<tr><td>Sauvegarde de la base</td><td>Aucun retour en arrière possible</td></tr>
</tbody>
</table>
<p>Une page affichée compte pour plusieurs requêtes, car chaque image en fait une. Pour un site vitrine ou un premier projet, c’est large.</p>

<h2>3. Crée ton compte</h2>
<ol>
<li>Va sur ${lien('https://aws.amazon.com/start-here/', 'la page d’inscription d’AWS')}. Tu peux utiliser ton compte Google, GitHub, Apple ou Amazon.</li>
<li>La plupart des nouveaux clients n’ont pas besoin de carte. AWS peut quand même en demander une pour vérifier ton identité. Si tu as déjà eu un compte AWS, tu n’as pas droit au compte gratuit.</li>
<li>Active la double authentification dès la première connexion.</li>
</ol>

<h2>4. Publie depuis GitHub</h2>
<p>Choisis cette méthode si ton projet est déjà sur GitHub.</p>
${image(`${D}/schema.webp`, 'Ton projet sur GitHub, puis Amplify, puis ton site en ligne, puis la mise à jour automatique', 'Ensuite, chaque modification envoyée sur GitHub met le site à jour.', 860, 537)}
<ol>
<li>Ouvre ${lien('https://console.aws.amazon.com/amplify/', 'la console Amplify')} et choisis <strong>Deploy from GitHub</strong>.</li>
<li>Installe Amplify sur ton compte GitHub. Prends <strong>Only select repositories</strong> pour ne donner accès qu’à ce projet.</li>
<li>Choisis ton projet, puis la branche principale (souvent <strong>main</strong>).</li>
<li>Donne un nom à l’application, en minuscules.</li>
<li>Laisse les autres réglages comme Amplify les a détectés, puis clique sur <strong>Create and Deploy</strong>.</li>
</ol>
<p>À la fin, tu reçois une adresse en <code>amplify.app</code>. Elle est ouverte à tout le monde : ne publie rien de confidentiel.</p>

<h2>5. Ou demande à Claude Code</h2>
<p>Choisis cette méthode si ton site est seulement sur ton ordinateur. Il te faut Node.js 24 ou plus récent. Ouvre Claude Code dans le dossier du site et colle ce message :</p>
${bloc(`Mets ce site en ligne avec AWS Amplify, sur le plan gratuit Basic.
Suis la documentation officielle : https://docs.aws.amazon.com/amplify/latest/userguide/deploy-with-ai-agents.md

1. Regarde le projet. Dis-moi s'il peut être publié tel quel, et vérifie qu'aucun mot de passe ni clé ne sera envoyé.
2. Vérifie que l'outil AWS CLI et Node.js 24 sont installés. Sinon, explique-moi quoi installer et attends mon accord.
3. Lance « aws login » et laisse-moi me connecter moi-même dans le navigateur.
4. Déploie d'abord en preview et donne-moi le lien pour que je vérifie.
5. Attends mon « ok » avant de publier en production.

Reste sur le plan Basic. N'ajoute aucun autre service AWS sans me dire s'il est payant.`)}
<p>La version preview sert à vérifier. L’adresse finale est celle de production.</p>

<h2>6. Ajoute une base de données et une connexion</h2>
<p>Pour cette étape, Claude Code teste d’abord sur ton ordinateur. Il faut installer Docker et le démarrer. Ensuite, colle ce message en l’adaptant :</p>
${bloc(`Ajoute à ce site une base de données et une connexion par e-mail et mot de passe, avec le backend d'Amplify.

Ce que je veux enregistrer : [par exemple, les notes de chaque utilisateur].
Règle importante : chaque utilisateur voit seulement ses propres données.

1. Montre-moi les tables et les règles d'accès, expliquées simplement.
2. Lance tout en local et crée deux utilisateurs de test. Prouve-moi que l'un ne voit pas les données de l'autre.
3. Déploie en preview, puis attends mon accord pour la production.`)}
<p>Si tu gardes des données de clients, choisis une région en Europe : l’Irlande, Londres ou Stockholm. Fais aussi des copies régulières de ta base, car le plan gratuit n’en garde pas.</p>

<h2>7. Comprends ce qui met ton site en pause</h2>
<table>
<thead><tr><th>Ce qui arrive</th><th>Ce qui se passe</th></tr></thead>
<tbody>
<tr><td>Tu dépasses le trafic du mois</td><td>Le site s’arrête jusqu’au mois suivant, ou jusqu’à ce que tu prennes un plan payant.</td></tr>
<tr><td>Tu dépasses le calcul du mois</td><td>Les parties dynamiques s’arrêtent et tu ne peux plus publier de mise à jour.</td></tr>
<tr><td>Ta base atteint 1 Go</td><td>Elle se met en pause. Attendre le mois suivant ne suffit pas.</td></tr>
<tr><td>Personne n’utilise ta base pendant 7 jours</td><td>Elle se met en pause et ne repart pas toute seule. Tes données sont gardées.</td></tr>
</tbody>
</table>
<p>Le plan Basic ne facture pas les dépassements. Pour relancer une base en pause, demande à Claude Code de lancer cette commande, avec le nom de ton application :</p>
${bloc('aws amplifygen3 backend resume --app mon-app')}
<p>Pour un site qui te rapporte de l’argent, regarde le plan Pro, à 20 dollars par mois. Amazon présente Basic comme un plan pour les prototypes et les premières applications.</p>

<h2>8. Supprime ce qui ne sert plus</h2>
<p>Supprimer une application efface aussi sa base et ses utilisateurs, sans retour possible. Demande-le à Claude Code en donnant le nom exact, et relis la commande avant d’accepter.</p>
<p>Guide rédigé le 30 décembre 2026 d’après la documentation d’AWS. Les limites et les prix peuvent changer : vérifie ${lien(`${DOC}/pricing.html`, 'la page des plans')}.</p>
`),
};
