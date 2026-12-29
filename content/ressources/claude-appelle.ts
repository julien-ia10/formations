import type { Ressource } from '@/lib/ressources';
import { bloc, image, lien, typo } from '@/content/outils-ressource';

const D = '/ressources/claude-appelle';

export const claudeAppelle: Ressource = {
  slug: 'claude-appelle',
  mots: ['APPEL'],
  nom: 'Guide : Claude t’appelle au téléphone',
  cree: '2026-12-28',
  titre: 'Donne un téléphone',
  titreSurligne: 'à Claude',
  accroche: 'Avec le service Bland, Claude Code peut passer de vrais appels, y compris vers la France. Voici l’installation et les messages à copier.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'Les deux commandes d’installation',
    'Ton premier appel de test, en français',
    'Les messages pour réserver une table ou attendre un opérateur',
    'La règle pour qu’il t’appelle quand il bloque',
    'Le vrai prix, et les précautions à prendre',
  ],
  bouton: 'Recevoir l’installation',
  alertes: 5,
  miniature: { src: `${D}/couverture.webp`, alt: 'Un téléphone affiche un appel entrant de Claude' },
  contenu: typo(`
<p>Claude ne sait pas téléphoner tout seul. Il passe par <strong>Bland</strong>, un service d’appels par IA. Claude prépare la consigne, Bland appelle et parle, puis Claude lit la transcription.</p>
${image(`${D}/schema.webp`, 'Toi, puis Claude Code, puis Bland, puis le résultat', 'Qui fait quoi pendant un appel.', 860, 615)}

<h2>1. Regarde le prix avant de commencer</h2>
<table>
<thead><tr><th>Élément</th><th>Prix, au 28 décembre 2026</th></tr></thead>
<tbody>
<tr><td>Créer un compte (offre Start)</td><td>Gratuit</td></tr>
<tr><td>Un appel</td><td>0,14 $ par minute de communication, avec un minimum de 0,015 $ par tentative. Le tarif précis vers la France n’est pas affiché dans la documentation : regarde ton solde après le premier appel.</td></tr>
<tr><td>Un numéro à toi</td><td>En option, avec un abonnement. Il n’en faut pas pour que Claude appelle.</td></tr>
</tbody>
</table>
<p>${lien('https://docs.bland.ai/platform/billing', 'La page des tarifs')} fait foi. Bland autorise ${lien('https://docs.bland.ai/platform/international-calling', 'les appels vers la France')} dès l’ouverture du compte, comme vers l’Espagne, l’Allemagne, les États-Unis et le Canada. Pour la Belgique, la Suisse ou un autre pays, il faut d’abord acheter des crédits.</p>
<blockquote><p><strong>Le numéro affiché est américain.</strong> Par défaut, Bland appelle avec un de ses numéros aux États-Unis. Ton correspondant voit donc un appel étranger, et certains ne décrocheront pas.</p></blockquote>

<h2>2. Installe Bland dans Claude Code</h2>
<ol>
<li>Crée un compte sur ${lien('https://app.bland.ai', 'app.bland.ai')}.</li>
<li>Ouvre le terminal et colle la première commande.</li>
<li>Colle la seconde : ton navigateur s’ouvre, tu te connectes et tu acceptes.</li>
</ol>
${bloc('claude mcp add --scope user --transport http bland https://api.bland.ai/v1/mcp')}
${bloc('claude mcp login bland')}
<p>Sur la page d’autorisation, laisse cochée la permission de passer des appels. Vérifie ensuite dans Claude Code avec <code>/mcp</code> : <strong>bland</strong> doit être connecté. ${lien('https://docs.bland.ai/integrations/mcp/clients/claude-code', 'La documentation officielle')}</p>
<p>L’application Claude marche aussi : ajoute un connecteur personnalisé avec l’adresse <code>https://api.bland.ai/v1/mcp</code>.</p>

<h2>3. Fais ton premier appel</h2>
<p>Mets ton numéro au format international : le 06 12 34 56 78 devient +33612345678.</p>
${bloc(`Avec Bland, appelle-moi au +33XXXXXXXXX et dis bonjour.

- Utilise send_call avec language = "fr".
- Attends que je parle avant de commencer (wait_for_greeting).
- Présente-toi comme l'assistant IA de [ton prénom], demande-moi comment se passe ma journée, puis raccroche poliment.
- Durée maximum : 2 minutes.
Montre-moi la consigne avant d'appeler, puis résume-moi l'appel et donne-moi son coût s'il est indiqué.`)}
<p>Claude te demande ton accord avant d’appeler. Garde toujours cette confirmation : chaque appel est réel et payant.</p>

<h2>4. Les messages à copier</h2>
<h3>Réserver une table</h3>
${bloc(`Avec Bland, appelle ce restaurant : [nom], +33XXXXXXXXX. Langue : français.

Réserve une table pour [2] personnes, [samedi] à [20 h], au nom de [nom].
Si c'est complet, accepte entre [19 h 30] et [21 h]. Au-delà, ne réserve rien et demande les disponibilités.
Annonce dès le début que tu es un assistant IA qui appelle pour moi.
Ne donne ni carte bancaire ni autre information personnelle.
Fais répéter la date, l'heure et le nom avant de raccrocher, puis résume-moi l'appel.`)}
<h3>Attendre un opérateur à ta place</h3>
${bloc(`Avec Bland, appelle le service client de [opérateur] au +33XXXXXXXXX. Langue : français.

Objectif : [exemple : savoir quand mon intervention est prévue].
Suis le menu vocal et patiente pendant la musique.
Règle la durée maximum de l'appel sur 60 minutes.
Dès qu'un conseiller répond, annonce que tu es un assistant IA et pose ma question.
Ne valide aucun changement de contrat, aucun achat et aucune résiliation.
Si on te demande de vérifier mon identité, dis que je rappellerai moi-même.`)}
<p>Pense à la durée : par défaut, Bland coupe un appel au bout de 30 minutes. Une attente de 40 minutes coûte environ 5,60 $. Les numéros courts et surtaxés, comme le 3900, ne sont pas au format international : cherche le numéro classique du service.</p>
<h3>Te faire appeler quand il bloque</h3>
<p>Ajoute cette règle au fichier CLAUDE.md de ton projet :</p>
${bloc(`Quand une tâche longue est bloquée par une décision que tu ne peux pas prendre seul, appelle-moi avec Bland au +33XXXXXXXXX, en français.
Explique le problème en deux phrases, propose deux options et demande laquelle je choisis.
Durée maximum : 3 minutes. Un seul appel par blocage, jamais entre 21 h et 8 h.
Si je ne réponds pas, écris la question ici et attends.`)}
<p>Pour qu’il puisse t’appeler sans attendre ton clic, il faut autoriser l’outil d’appel de Bland dans les permissions de Claude Code. Fais-le seulement dans un projet de confiance, avec peu de crédits sur ton compte.</p>

<h2>5. Reste dans les clous</h2>
<ul>
<li><strong>Annonce toujours que c’est une IA</strong>, dès la première phrase.</li>
<li><strong>Pas de démarchage.</strong> Bland demande d’appeler seulement des personnes d’accord pour l’être, et la prospection téléphonique est très encadrée en France.</li>
<li><strong>Jamais pour une urgence</strong>, un médecin ou une décision importante.</li>
<li><strong>Pas de données sensibles</strong> dans la consigne. L’appel est transcrit et peut être enregistré chez Bland.</li>
</ul>

<h2>6. Débloque les problèmes fréquents</h2>
<table>
<thead><tr><th>Ce que tu vois</th><th>Ce que tu peux faire</th></tr></thead>
<tbody>
<tr><td>Il parle avec un accent anglais</td><td>Demande à Claude de lister les voix de Bland et de choisir une voix française.</td></tr>
<tr><td>Le téléphone ne sonne pas</td><td>Vérifie le format +33 sans le premier zéro, ton solde, et le filtre anti-spam de ton téléphone.</td></tr>
<tr><td>Claude dit qu’il ne peut pas appeler</td><td>Reconnecte Bland et accepte la permission de passer des appels.</td></tr>
<tr><td>Il parle en même temps que toi</td><td>Demande-lui d’activer <code>wait_for_greeting</code>.</td></tr>
</tbody>
</table>
<p>Guide rédigé le 28 décembre 2026 d’après la documentation de Bland. La qualité de la voix en français n’a pas été vérifiée pour ce guide : commence par t’appeler toi-même.</p>
`),
};
