import { antiComplaisance } from '@/content/ressources/anti-complaisance';

// Ressources gratuites (lead magnets). Une ressource = un fichier dans content/ressources + une ligne dans RESSOURCES.
// Tout le reste suit : page de capture (/gratuit/slug), e-mail, page de la ressource, admin, tag Systeme.io.
export type Ressource = {
  slug: string; // adresse de la page : /gratuit/slug
  nom: string; // nom court : e-mail, admin, tag Systeme.io
  cree: string; // AAAA-MM-JJ
  titre: string; // début du titre de la page de capture
  titreSurligne: string; // fin du titre, surlignée
  accroche: string;
  points: string[]; // ce que la personne reçoit (3 maximum)
  bouton?: string;
  question?: Question | null; // null = pas de question ; absent = question habituelle
  contenu: string; // HTML de la ressource (un <pre><code> = un bloc avec bouton « Copier »)
};
export type Question = { texte: string; choix: string[] };

export const QUESTION: Question = {
  texte: 'Tu es plutôt…',
  choix: ['Dirigeant', 'Indépendant', 'Salarié', 'Autre'],
};

// La plus récente en premier.
export const RESSOURCES: Ressource[] = [antiComplaisance];

export const ressource = (slug: string) => RESSOURCES.find((r) => r.slug === slug);
export const questionDe = (r: Ressource) => (r.question === undefined ? QUESTION : r.question);
