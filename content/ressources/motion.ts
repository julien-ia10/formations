import type { Ressource } from '@/lib/ressources';
import { bloc, image, lien, typo } from '@/content/outils-ressource';

const D = '/ressources/motion';

export const motion: Ressource = {
  slug: 'motion',
  mots: ['MOTION'],
  nom: 'Kit Motion : tes vidéos animées avec l’IA',
  cree: '2026-12-30',
  titre: 'Crée des vidéos motion design',
  titreSurligne: 'avec l’IA',
  accroche: 'Le skill prêt à installer pour fabriquer un film animé et son ouverture « studio de montage », sans After Effects ni Premiere.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'Le skill complet, pour Claude Code et Codex',
    'Un film de départ à personnaliser : textes, couleurs, signature',
    'L’ouverture avec les curseurs et la collision, bruitages compris',
    'Les prompts pour partir d’une idée ou d’une vidéo déjà prête',
    'Le guide d’installation, étape par étape',
  ],
  bouton: 'Recevoir le kit',
  alertes: 5,
  miniature: {
    src: `${D}/couverture.webp`,
    alt: 'L’ouverture du kit : un logiciel de montage rempli de curseurs, avec Saturne dans le moniteur',
    video: `${D}/apercu.mp4`,
    legende: 'L’ouverture du kit, puis des extraits des films de la vidéo. Démos non officielles, sans lien avec les marques montrées.',
  },
  fichier: { src: `${D}/studio-motion.zip`, texte: 'Télécharger le kit (.zip)' },
  contenu: typo(`
<p>Ce kit apprend à ton IA à fabriquer une vidéo animée en deux temps : d’abord le film, puis une ouverture de 9,6 secondes placée devant. Tout est écrit en code et transformé en MP4 sur ton ordinateur.</p>
${image(`${D}/ouverture.webp`, 'Seize images de l’ouverture : le logiciel de montage, les curseurs, la collision, puis le film', 'L’ouverture du kit, image par image. Les images du moniteur viennent de ton film.', 1414, 798)}
<p>L’ouverture du kit est plus longue que celle des trois films de la vidéo, et les flèches se percutent au lieu de former un logo. Le principe est le même.</p>

<h2>1. Ce qu’il te faut</h2>
<table>
<thead><tr><th>Outil</th><th>À quoi il sert</th></tr></thead>
<tbody>
<tr><td>Claude Code ou Codex</td><td>L’IA qui écrit et lance le code. Il faut un accès à l’un des deux.</td></tr>
<tr><td>Node.js et Python</td><td>Ils font tourner le kit. Gratuits.</td></tr>
<tr><td>FFmpeg</td><td>Il assemble les images et le son. Gratuit.</td></tr>
<tr><td>Remotion</td><td>Il transforme le code en vidéo. Gratuit pour les particuliers et les équipes de 3 personnes maximum. Au-delà, il faut ${lien('https://www.remotion.dev/docs/license', 'une licence')}.</td></tr>
</tbody>
</table>
<p>Tu n’as pas à les installer à la main : le prompt de l’étape 2 demande à ton IA de vérifier ce qui manque. Le kit est prévu pour Mac et Linux. Il n’a pas été testé sur Windows.</p>

<h2>2. Installer le kit</h2>
<ol>
<li>Télécharge le kit avec le bouton en haut de cette page, puis décompresse-le.</li>
<li>Ouvre Claude Code ou Codex dans le dossier <strong>studio-motion</strong>.</li>
<li>Colle ce prompt :</li>
</ol>
${bloc(`Lis SKILL.md. Vérifie que j'ai Node.js, Python et FFmpeg, et demande-moi avant d'installer ce qui manque.

Copie ensuite ce dossier dans mes skills personnels :
- ~/.claude/skills/studio-motion si tu es Claude Code
- ~/.agents/skills/studio-motion si tu es Codex

Lance npm install dans la copie. Pour finir, fais le rendu du film d'exemple avec son ouverture en mode essai, et donne-moi le chemin de la vidéo.`)}
<p>Si la vidéo d’exemple s’ouvre, tout marche. Ouvre une nouvelle conversation avant de passer à la suite, pour que le skill soit pris en compte.</p>

<h2>3. Faire ta première vidéo</h2>
<p>Commence par le film de départ : 12 secondes, quatre plans, tes textes et tes couleurs.</p>
${image(`${D}/film-depart.webp`, 'Seize images du film de départ : le nom de la marque, une demande tapée au clavier, trois cartes et la signature', 'Le film de départ, avant personnalisation.', 1280, 720)}
${bloc(`Utilise le skill studio-motion. Personnalise le film de départ dans un nouveau dossier :
- Marque : [nom]
- Accroche : [5 mots maximum]
- Phrase tapée au clavier : [ce que ton client demanderait]
- Les trois étapes : [étape 1], [étape 2], [étape 3]
- Chiffre à montrer, avec son unité : [un vrai chiffre]
- Signature : [phrase de fin]
- Couleurs : [couleur 1], [couleur 2]

Fais un essai, regarde les images et corrige ce qui est coupé ou illisible. Ajoute l'ouverture. Montre-moi l'essai avant le rendu HD.`)}

<h2>4. Créer un film sur mesure</h2>
<p>Pour un résultat proche des films de la vidéo, demande un vrai scénario. C’est plus long, et il faut souvent plusieurs allers-retours.</p>
${bloc(`Utilise le skill studio-motion pour créer un film original de 16 secondes.

Sujet : [ton produit, ton service ou ton idée]
Ce qu'on doit retenir : [une seule phrase]
Première image : [l'action visible dès la première seconde]
Fil conducteur : [un objet, un trait ou un curseur qui traverse tous les plans]
Image finale : [ce qui prouve le résultat], puis la signature « [texte exact] »
Style : [couleurs, ambiance, clair ou sombre]
Mes fichiers : [chemin du logo et des images, ou « aucun »]

Montre-moi d'abord le découpage en plans et attends mon accord. Ensuite, anime, fais un essai, regarde les images et corrige. N'invente aucun chiffre.`)}
<p>Trois idées à reprendre des films de la vidéo :</p>
${image(`${D}/film-saturne.webp`, 'Saturne en 3D, avec un curseur et un bouton Rotation', 'Montrer la demande, puis le résultat : une phrase tapée au clavier devient Saturne en 3D.', 1280, 720)}
${image(`${D}/film-paris.webp`, 'Une voiture de nuit devant la tour Eiffel, avec le texte 1 min', 'Garder un fil conducteur : une ligne verte part de la carte, devient la route et mène à la voiture.', 1280, 720)}
${image(`${D}/film-telephone.webp`, 'Un téléphone en perspective à côté d’une icône en verre', 'Une fonction par plan : un titre court, un téléphone, une seule action.', 1280, 720)}

<h2>5. Ajouter l’ouverture à une vidéo déjà prête</h2>
${bloc(`Utilise le skill studio-motion pour ajouter l'ouverture à cette vidéo : [chemin de la vidéo].
Titre affiché dans le logiciel : [21 caractères maximum].
Garde le son d'origine. Fais d'abord un essai, vérifie-le, puis lance la version HD.`)}
<p>Prends une vidéo horizontale en 16:9. Les autres formats auront des bandes sur les côtés.</p>

<h2>6. Corriger ce qui bloque</h2>
<h3>Le rendu échoue</h3>
${bloc("Le rendu a échoué. Lis Rendu.log dans le dossier du rendu, trouve la cause exacte et corrige seulement ça. Relance ensuite un essai.")}
<h3>Le film ressemble à un diaporama</h3>
${bloc("Les plans se suivent sans lien. Choisis un élément qui traverse tout le film et relie chaque plan au suivant par un mouvement : une plongée, une transformation ou un passage devant la caméra. Aucun fondu simple. Garde les textes.")}
<h3>Le texte passe trop vite</h3>
${bloc("Garde 5 mots maximum par écran et laisse chaque texte lisible au moins une seconde après son arrivée. Raccourcis les phrases au lieu de ralentir tout le film.")}

<h2>7. Avant de publier</h2>
<ul>
<li>Regarde la vidéo en entier avec le son. L’IA contrôle des images et des mesures, elle n’entend pas le résultat.</li>
<li>Utilise tes propres logos et des images dont tu as les droits.</li>
<li>Si tu t’entraînes avec une marque connue, précise que c’est une démo non officielle.</li>
</ul>
`),
};
