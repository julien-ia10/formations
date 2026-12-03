// Catalogue des formations. Pour ajouter une vidéo : coller son identifiant Vimeo dans `video`.

export type Lecon = {
  slug: string;
  titre: string;
  video?: string; // identifiant Vimeo (ou "id:hash")
  duree?: string; // ex. "12 min"
  texte?: string; // notes sous la vidéo (texte simple, paragraphes séparés par une ligne vide)
  fichiers?: { nom: string; url: string }[];
};

export type Module = { titre: string; resultat?: string; lecons: Lecon[] };

export type Produit = {
  slug: string;
  nom: string;
  accroche: string;
  prix: number; // en centimes, TTC
  prixBarre?: number; // prix normal, appliqué après la fin du lancement
  finLancement?: string; // date ISO
  pageVente: string;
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
    modules: [
      {
        titre: 'Démarrer',
        resultat: 'Claude installé et bien réglé.',
        lecons: [
          { slug: 'telecharger-application', titre: "Télécharger l'application" },
          { slug: 'choisir-abonnement', titre: "Choisir l'abonnement le plus rentable" },
          { slug: 'parametrages', titre: 'Les meilleurs paramétrages' },
          { slug: 'choisir-modele', titre: 'Choisir le bon modèle' },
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
          { slug: 'skills', titre: '+500 skills à réutiliser' },
          { slug: 'connecteurs', titre: '+300 connecteurs' },
          { slug: 'prompts-du-quotidien', titre: '20 prompts du quotidien' },
        ],
      },
      {
        titre: 'Automatiser',
        resultat: 'Claude travaille sans toi.',
        lecons: [
          { slug: 'connecteurs-mcp', titre: 'Connecteurs et MCP' },
          { slug: 'taches-planifiees', titre: 'Tâches planifiées' },
          { slug: 'newsletter-ia-automatique', titre: 'Ta newsletter IA automatique' },
          { slug: 'automatiser-navigateur', titre: 'Automatiser ton navigateur' },
        ],
      },
      {
        titre: 'Aller plus loin',
        resultat: 'Les usages avancés.',
        lecons: [
          { slug: 'claude-code-18-minutes', titre: 'Claude Code en 18 minutes' },
          { slug: '8-commandes', titre: '8 commandes indispensables' },
          { slug: 'claude-code-terminal', titre: 'Claude Code dans le terminal' },
          { slug: 'routines', titre: 'Les routines' },
          { slug: 'equipes-agents', titre: "Les équipes d'agents" },
          { slug: 'claude-design', titre: 'Claude Design' },
        ],
      },
      {
        titre: 'Sans risques',
        resultat: 'Tes données protégées.',
        lecons: [
          { slug: 'securite-confidentialite', titre: 'Sécurité et confidentialité' },
          { slug: 'limite', titre: 'Ne plus jamais atteindre la limite' },
        ],
      },
      {
        titre: 'Bonus',
        lecons: [
          { slug: '25-astuces', titre: 'Mes 25 meilleures astuces Claude' },
          { slug: 'fondamentaux-ia', titre: "Les fondamentaux de l'IA" },
        ],
      },
    ],
  },
];

export function produit(slug: string) {
  return PRODUITS.find((p) => p.slug === slug);
}

export function toutesLesLecons(p: Produit) {
  return p.modules.flatMap((m, i) => m.lecons.map((l) => ({ ...l, module: m.titre, moduleIndex: i })));
}

export function prixActuel(p: Produit, maintenant = new Date()) {
  if (p.finLancement && p.prixBarre && maintenant >= new Date(p.finLancement)) return p.prixBarre;
  return p.prix;
}
