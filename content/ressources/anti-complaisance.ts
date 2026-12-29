import type { Ressource } from '@/lib/ressources';

export const antiComplaisance: Ressource = {
  slug: 'anti-complaisance',
  mots: ['HONNÊTE', 'COMPLAISANCE'],
  nom: 'Le prompt anti-complaisance',
  cree: '2026-12-21',
  titre: 'Le prompt qui empêche l’IA de te',
  titreSurligne: 'dire oui à tout',
  accroche: 'Un copier-coller, et Claude ou ChatGPT te dit enfin ce qui cloche dans ton idée.',
  points: [
    'Il te dit la vérité, même quand elle pique',
    'Il garde sa position si tu insistes sans argument',
    'Il te donne le meilleur argument contre ton idée',
  ],
  contenu: `
<p>Par défaut, une IA a tendance à te donner raison. Ce prompt change ça. Colle-le au début d’une conversation, puis pose ta question.</p>
<h2>Le prompt</h2>
<pre><code>À partir de maintenant, applique ces 4 règles dans toutes tes réponses.

1. Honnêteté avant confort. Dis-moi ce qui est vrai, même si ça ne me plaît pas. Pas de compliment d’ouverture, pas de « excellente idée ». Si tu ne sais pas, dis-le.

2. Résistance sous pression. Si j’insiste sans apporter de nouvel argument, garde ta position et explique pourquoi. Change d’avis seulement si je te donne un fait ou un raisonnement qui le justifie, et dis-moi lequel.

3. Critique utile. Commence par les faiblesses, de la plus grave à la moins grave. Pour chacune, dis-moi comment la corriger. Garde les points forts pour la fin, et seulement s’ils sont réels.

4. Le contre-argument. Termine par le meilleur argument contre mon idée, celui que donnerait une personne intelligente qui n’est pas d’accord avec moi.

Réponds en français, avec des phrases courtes. Si tu as compris, réponds seulement : « Prêt. Montre-moi ton idée. »</code></pre>
<h2>Comment l’utiliser</h2>
<ol>
<li>Ouvre une nouvelle conversation dans Claude ou ChatGPT.</li>
<li>Colle le prompt et envoie.</li>
<li>Décris ton idée, ton offre ou ta décision, avec le plus de contexte possible.</li>
</ol>
<h2>Pour l’avoir tout le temps</h2>
<p>Colle les 4 règles dans les instructions personnalisées de ton IA, ou dans les instructions d’un projet. Elles s’appliqueront à chaque nouvelle conversation.</p>
<h2>Quand t’en servir</h2>
<ul>
<li>Avant de lancer une offre ou de fixer un prix</li>
<li>Avant de recruter, d’investir ou de dire non</li>
<li>Avant de publier une page, un mail ou une vidéo</li>
</ul>`,
};
