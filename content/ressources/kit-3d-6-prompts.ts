import type { Ressource } from '@/lib/ressources';
import { bloc, image, lien, typo } from '@/content/outils-ressource';
import { bateau, f1, paris, type Scene } from './kit-3d-prompts';

const D = '/ressources/kit-3d-6-prompts';

// Captures du Reel, placées après l'intro (0) ou après une étape.
const capture = (fichier: string, alt: string, legende: string) => image(`${D}/${fichier}.webp`, alt, legende, 420, 553);
const VUES_BATEAU: Record<number, string> = {
  0: capture('bateau-avant-apres', 'À gauche, le bateau en cubes. À droite, le galion réaliste', 'Du départ en cubes au rendu final.'),
  3: capture('bateau-etape-3', 'Le galion au soleil couchant, vagues de 2,4 mètres', 'Le rendu à l’étape 3.'),
  6: capture('bateau-etape-6', 'Le galion dans la tempête, vagues de 17,2 mètres', 'Le rendu à l’étape 6. Le tien sera un peu différent : Claude recrée la scène à chaque fois.'),
};

const scene = (numero: number, titre: string, intro: string, s: Scene, vues: Record<number, string> = {}) => `
<h2>${numero}. ${titre}</h2>
<p>${intro}</p>
${vues[0] ?? ''}
${s.etapes.map((e, i) => `<h3>${e.titre.replace(/^(Étape \d), (.)/, (_, etape: string, lettre: string) => `${etape} : ${lettre}`)}</h3>${bloc(e.prompt)}${(i && vues[i]) || ''}`).join('')}
<h3>Tout en un seul prompt</h3>
<p>Pour viser le rendu final d’un coup, dans une nouvelle conversation :</p>
${bloc(s.complet)}`;

export const kit3d: Ressource = {
  slug: 'kit-3d-6-prompts',
  mots: ['KIT'],
  nom: 'Kit 3D : 3 scènes en 6 prompts',
  cree: '2026-12-28',
  titre: 'Crée des scènes 3D avec Claude',
  titreSurligne: 'en 6 prompts',
  accroche: 'Le bateau pirate, la F1 sous la pluie et Paris la nuit : tous les prompts des Reels, à copier dans l’ordre.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'Les prompts des 3 scènes, étape par étape',
    'Un prompt complet par scène, pour tout faire d’un coup',
    'La méthode pour l’appliquer à ta propre idée',
    'Les messages pour corriger un écran noir ou une scène qui rame',
  ],
  bouton: 'Recevoir le kit',
  alertes: 5,
  miniature: { src: `${D}/couverture.webp`, alt: 'Le bateau pirate du kit : avant et après, étape 3 et étape 6' },
  mosaique: {
    images: [
      { src: `${D}/bateau-avant-apres.webp`, alt: 'À gauche, le bateau en cubes du départ. À droite, le galion réaliste dans la tempête' },
      { src: `${D}/bateau-etape-3.webp`, alt: 'Étape 3 sur 6, diffusion atmosphérique : le galion au soleil couchant' },
      { src: `${D}/bateau-etape-6.webp`, alt: 'Étape 6 sur 6, flou de mouvement et étalonnage : le galion dans la tempête' },
    ],
    legende: 'Le bateau pirate du Reel : du départ en cubes au rendu final.',
  },
  contenu: typo(`
<p>« Rends-le réaliste » ne dit pas à Claude quoi améliorer. Ces prompts lui demandent une seule chose à la fois, avec le bon mot technique : d’abord les formes, puis les matières, la lumière, l’ambiance, les détails et la finition.</p>
${image(`${D}/etapes.webp`, 'Les six étapes : les formes, les matières, la lumière, l’ambiance, le détail animé, le cinéma', 'Les six étapes, communes aux trois scènes.', 860, 781)}

<h2>1. Le mode d’emploi</h2>
<ol>
<li>Ouvre ${lien('https://claude.ai', 'Claude')} et commence une nouvelle conversation, avec le modèle le plus puissant de ton abonnement. Claude Code marche aussi.</li>
<li>Envoie le prompt <strong>Départ</strong>. Le résultat est volontairement simple.</li>
<li>Envoie les étapes 1 à 6 dans la même conversation. Attends la fin de chaque étape et regarde le rendu avant de passer à la suivante.</li>
<li>Garde une copie du fichier à chaque étape qui te plaît. Tu pourras y revenir.</li>
</ol>
<p>Le rendu change d’une fois à l’autre, et ces scènes consomment beaucoup de ta limite. Pour l’économiser, commence par une seule scène.</p>
<p>Il y a deux façons de faire :</p>
<table>
<thead><tr><th>Méthode</th><th>Quand la choisir</th></tr></thead>
<tbody>
<tr><td>Les 6 étapes</td><td>Tu veux voir la progression, comme dans le Reel, et corriger au fur et à mesure.</td></tr>
<tr><td>Le prompt complet</td><td>Tu veux le résultat final directement. C’est plus rapide, mais plus difficile à corriger.</td></tr>
</tbody>
</table>
${scene(2, 'Le bateau pirate', 'Un galion dans une tempête, des vagues qui montent jusqu’à 18 mètres, et un kraken à la fin.', bateau, VUES_BATEAU)}
${scene(3, 'La F1 sous la pluie', 'Une course de nuit sur piste mouillée, de 0 à 320 km/h, avec un dépassement à la fin.', f1)}
${scene(4, 'Paris la nuit', 'Le soleil se couche, les fenêtres s’allument une par une, puis la tour scintille.', paris)}

<h2>5. Corriger ce qui bloque</h2>
<h3>L’écran est noir</h3>
${bloc('La scène affiche un écran noir. Ouvre la console, trouve l’erreur exacte et corrige seulement sa cause. Ne change ni le cadre ni le style. Si un effet pose problème, désactive-le et dis-moi lequel.')}
<h3>La scène rame</h3>
${bloc('La scène est trop lente. Mesure les images par seconde, puis baisse dans l’ordre : la résolution des nuages et des reflets, le nombre de particules, la qualité des ombres. Arrête-toi dès que tu dépasses 50 images par seconde et donne-moi les valeurs avant et après.')}
<h3>Une étape a abîmé l’image</h3>
${bloc('Reviens à la version de l’étape précédente. Refais uniquement la dernière étape, avec un effet deux fois plus léger, sans toucher au reste.')}

<h2>6. L’appliquer à ton idée</h2>
<p>Remplace les crochets et envoie. Claude t’écrit ta propre série de prompts :</p>
${bloc(`Je veux créer une scène 3D animée avec Three.js, dans un seul fichier HTML : [décris ta scène].

N'écris pas encore de code. Écris-moi d'abord 7 prompts à t'envoyer l'un après l'autre :
- Départ : une version volontairement simple, en cubes et couleurs plates, avec le cadre et la caméra définitifs.
- Étape 1 : les formes, en géométrie procédurale.
- Étape 2 : les matières, en textures PBR générées dans le code.
- Étape 3 : la lumière et le ciel.
- Étape 4 : l'ambiance (nuages, brume, eau ou reflets).
- Étape 5 : le détail animé, avec des particules ou de l'instanciation GPU.
- Étape 6 : la finition cinéma (bloom, flou de mouvement, étalonnage) et une surprise finale.

Chaque prompt dit précisément ce qui change et rappelle de garder le même cadre et la même caméra. Ajoute un compteur à l'écran qui évolue pendant la scène.`)}
<p>Tu veux d’autres scènes déjà faites, avec leurs fichiers ? Elles sont dans mon ${lien('https://julienmassey.com/gratuit/kit-opus-5-6', 'kit Opus 5.6, gratuit aussi')}.</p>
`),
};
