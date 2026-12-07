// Catalogue des formations. Pour ajouter une vidéo : coller son identifiant Vimeo dans `video`.

export type Lecon = {
  slug: string;
  titre: string;
  video?: string; // identifiant Vimeo (ou "id:hash"). Préférer la variable VIDEOS_<PRODUIT> (dépôt public).
  duree?: string; // ex. "12 min"
  texte?: string; // notes sous la vidéo (texte simple, paragraphes séparés par une ligne vide)
  contenu?: string; // bloc texte riche sous la vidéo (HTML nettoyé, écrit dans l'éditeur admin)
  fichiers?: { nom: string; url: string }[];
};

export type Module = { titre: string; resultat?: string; lecons: Lecon[] };

// Offre complémentaire proposée sur la page de commande (case à cocher).
export type OffreEnPlus = { produit: string; prix: number; texte: string; badge?: string };

export type Produit = {
  slug: string;
  nom: string;
  accroche: string;
  image?: string; // chemin dans public/, affiché à la commande et sur Stripe
  offresEnPlus?: OffreEnPlus[];
  prix: number; // en centimes, TTC
  prixBarre?: number; // prix normal, appliqué après la fin du lancement
  finLancement?: string; // date ISO
  pageVente: string;
  enVente?: boolean; // false : pas vendue seule (réglable dans l'admin)
  sourceVideos?: string; // reprend les vidéos d'un autre produit (variable VIDEOS_<AUTRE>)
  bonus?: { produit: string; pendantLancement?: boolean }[]; // formations offertes avec celle-ci
  modules: Module[];
};

export const PRODUITS: Produit[] = [
  {
    slug: 'claude-360',
    nom: 'Claude 360°',
    accroche: 'Maîtrise TOUT Claude comme le top 1 % et fais-le travailler à ta place.',
    prix: 14700,
    prixBarre: 29700,
    finLancement: '2026-12-14T00:00:00+01:00',
    pageVente: '/claude-360/',
    image: '/claude-360/logo.png',
    offresEnPlus: [],
    // Bonus de lancement : acheté avant la fin du lancement, Claude 360° donne aussi accès à cette formation.
    bonus: [{ produit: 'fondamentaux-ia', pendantLancement: true }],
    modules: [
      {
        titre: 'Bienvenue',
        resultat: 'Tu sais comment suivre la formation.',
        lecons: [{ slug: 'bienvenue', titre: 'Bienvenue' }],
      },
      {
        titre: 'Démarrer',
        resultat: 'Claude installé et bien réglé.',
        lecons: [
          { slug: 'telecharger-application', titre: "Télécharger l'application", duree: '2 min' },
          { slug: 'choisir-abonnement', titre: "Choisir l'abonnement le plus rentable", duree: '6 min' },
          { slug: 'chat-ou-code', titre: 'Claude Chat ou Claude Code ?', duree: '5 min' },
          { slug: 'parametrages', titre: 'Les meilleurs paramétrages', duree: '11 min' },
          { slug: 'choisir-modele', titre: 'Choisir le bon modèle', duree: '10 min' },
        ],
      },
      {
        titre: 'Ta première victoire en 20 minutes',
        resultat: 'Ton assistant IA dès ce soir.',
        lecons: [
          { slug: 'projet-mon-assistant', titre: 'Le projet « Mon assistant »' },
          { slug: 'prompt-anti-complaisance', titre: 'Le prompt anti-complaisance' },
          { slug: 'generateur-de-prompts', titre: 'Le générateur de prompts' },
        ],
      },
      {
        titre: 'Tes outils prêts à l’emploi',
        resultat: 'Tu installes, tu utilises.',
        lecons: [
          { slug: 'outils-introduction', titre: 'Introduction' },
          { slug: 'skills-masterclass', titre: 'Skills : la masterclass', duree: '21 min' },
          { slug: 'skills', titre: '+500 skills à réutiliser', duree: '7 min' },
          { slug: 'prompts-du-quotidien', titre: '20 prompts du quotidien' },
          { slug: 'claude-design', titre: 'Claude Design', duree: '15 min' },
        ],
      },
      {
        titre: 'Automatiser',
        resultat: 'Claude travaille sans toi.',
        lecons: [
          { slug: 'identifier-taches', titre: 'Identifier les tâches à automatiser' },
          { slug: 'connecteurs-mcp', titre: 'Connecteurs et MCP', duree: '13 min' },
          { slug: 'connecteurs', titre: '+300 connecteurs', duree: '2 min' },
          { slug: 'taches-planifiees', titre: 'Tâches planifiées', duree: '7 min' },
          { slug: 'newsletter-ia-automatique', titre: 'Ta newsletter IA automatique' },
          { slug: 'routines', titre: 'Les routines', duree: '11 min' },
          { slug: 'automatiser-navigateur', titre: 'Automatiser ton navigateur', duree: '12 min' },
          { slug: 'cowork', titre: 'Masterclass Cowork', duree: '17 min' },
        ],
      },
      {
        titre: 'Coder avec Claude',
        resultat: 'Tes propres outils, sans être développeur.',
        lecons: [
          { slug: 'coder-introduction', titre: 'Introduction' },
          { slug: 'claude-code-18-minutes', titre: 'Claude Code en 18 minutes', duree: '18 min' },
          { slug: 'claude-code-terminal', titre: 'Claude Code dans le terminal', duree: '7 min' },
          { slug: '8-commandes', titre: '8 commandes indispensables', duree: '4 min' },
          { slug: 'equipes-agents', titre: "Les équipes d'agents", duree: '10 min' },
        ],
      },
      {
        titre: 'Sans risques',
        resultat: 'Tes données protégées.',
        lecons: [
          { slug: 'securite-confidentialite', titre: 'Sécurité et confidentialité', duree: '15 min' },
          { slug: 'limite', titre: 'Ne plus jamais atteindre la limite', duree: '17 min' },
        ],
      },
      {
        titre: 'Bonus',
        lecons: [
          { slug: '25-astuces', titre: 'Mes 25 meilleures astuces Claude', duree: '22 min' },
        ],
      },
    ],
  },
  {
    slug: 'fondamentaux-ia',
    nom: "Les fondamentaux de l'IA",
    accroche: "Comprendre l'IA en une heure : LLM, tokens, limites, et comment bien lui parler.",
    prix: 4700,
    enVente: false,
    pageVente: '',
    image: '/fondamentaux-ia/logo.png',
    sourceVideos: 'claude-360',
    modules: [
      {
        titre: "Les fondamentaux de l'IA",
        resultat: "Tu sais comment l'IA marche et comment bien t'en servir.",
        lecons: [
          { slug: 'fondamentaux', titre: "Les fondamentaux de l'IA", duree: '3 min' },
          { slug: 'llm', titre: "C'est quoi un LLM ?", duree: '7 min' },
          { slug: 'tokens-fenetre', titre: 'Tokens et fenêtre de contexte', duree: '10 min' },
          { slug: 'limites-ia', titre: "Les limites de l'IA", duree: '8 min' },
          { slug: 'quel-llm', titre: 'Quel LLM choisir ?', duree: '6 min' },
          { slug: 'prompting', titre: 'Bien prompter', duree: '8 min' },
          { slug: 'agi', titre: "L'AGI", duree: '5 min' },
          { slug: 'humaniser', titre: 'Humaniser un texte', duree: '3 min' },
          { slug: 'complaisance', titre: 'La complaisance des IA', duree: '2 min' },
        ],
      },
    ],
  },
];

export function produit(slug: string) {
  return PRODUITS.find((p) => p.slug === slug);
}

export function toutesLesLecons(p: Pick<Produit, 'modules'>) {
  return p.modules.flatMap((m, i) => m.lecons.map((l) => ({ ...l, module: m.titre, moduleIndex: i })));
}

export function prixActuel(p: Produit, maintenant = new Date()) {
  if (p.finLancement && p.prixBarre && maintenant >= new Date(p.finLancement)) return p.prixBarre;
  return p.prix;
}

// Les identifiants vidéo ne sont pas dans le dépôt (public) : ils sont dans la variable
// d'environnement VIDEOS_CLAUDE_360 = {"slug-lecon": "idVimeo:hash", ...}.
// Numéro affiché d'un module : un premier module « Bienvenue » est le 00, les suivants partent de 01.
export function numeroModule(modules: Module[], i: number) {
  const debut = /^bienvenue/i.test(modules[0]?.titre ?? '') ? 0 : 1;
  return String(i + debut).padStart(2, '0');
}

export function videoDe(produitSlug: string, l: Lecon) {
  if (l.video) return l.video;
  try {
    const src = produit(produitSlug)?.sourceVideos ?? produitSlug;
    const map = JSON.parse(process.env[`VIDEOS_${src.replace(/-/g, '_').toUpperCase()}`] || '{}');
    return (map[l.slug] as string | undefined) || undefined;
  } catch {
    return undefined;
  }
}
