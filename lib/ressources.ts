import { antiComplaisance } from '@/content/ressources/anti-complaisance';
import { kitOpus56 } from '@/content/ressources/kit-opus-5-6';
import { opensky } from '@/content/ressources/opensky';
import { cinqVideosClaude } from '@/content/ressources/5-videos-claude';
import { claudeCodeGratuit } from '@/content/ressources/claude-code-gratuit';
import { gpuGoogle } from '@/content/ressources/gpu-google';
import { openjarvis } from '@/content/ressources/openjarvis';
import { markitdown } from '@/content/ressources/markitdown';
import { obscura } from '@/content/ressources/obscura';
import { nekodrop } from '@/content/ressources/nekodrop';
import { claudeAppelle } from '@/content/ressources/claude-appelle';
import { kit3d } from '@/content/ressources/kit-3d-6-prompts';
import { cinquanteProjets } from '@/content/ressources/50-projets-ia';
import { skillsClaude } from '@/content/ressources/skills-claude';
import { magnitude } from '@/content/ressources/magnitude';
import { certificationClaude } from '@/content/ressources/certification-claude';
import { awsAmplify } from '@/content/ressources/aws-amplify';
import { motion } from '@/content/ressources/motion';
import { deepseekSuperagent } from '@/content/ressources/deepseek-superagent';

// Ressources gratuites (lead magnets). Une ressource = un fichier dans content/ressources + une ligne dans RESSOURCES.
// Tout le reste suit : page « lien en bio » (/ressources, recherche par mot-clé), page de capture (/gratuit/slug), e-mail, page de la ressource, admin, tag Systeme.io.
export type Ressource = {
  slug: string; // adresse de la page : /gratuit/slug
  mots: string[]; // mots-clés dits dans la vidéo (page /ressources) ; le premier est affiché. Un mot = une seule ressource
  nom: string; // nom court : e-mail, admin, tag Systeme.io
  cree: string; // AAAA-MM-JJ
  titre: string; // début du titre de la page de capture
  titreSurligne: string; // fin du titre, surlignée
  accroche: string;
  pointsTitre?: string; // petit titre au-dessus de la liste
  points: string[]; // ce que la personne reçoit (6 maximum)
  bouton?: string;
  miniature?: { src: string; alt: string; legende?: string; video?: string }; // image 16:9 de la page de capture (miniature de la vidéo) ; video : extrait muet en boucle, rangé dans public/
  videos?: Video[]; // lecteurs en haut de la page de la ressource, dans l'ordre
  mosaique?: { images: { src: string; alt: string }[]; legende: string }; // 3 captures verticales à la place de la miniature (qui sert encore d'image de partage)
  parcours?: Etape[]; // vidéos YouTube à regarder dans l'ordre : miniatures sur la page de capture, liens sur la page de la ressource
  pdf?: string; // fichier dans public/, généré par scripts/pdf-ressource.mjs
  fichier?: { src: string; texte: string }; // fichier à télécharger en haut de la page de la ressource
  vitrine?: Vitrine; // page de capture sombre aux couleurs de Claude, qui montre le contenu du kit
  ciel?: Ciel; // petite page de capture bleu nuit : formulaire, vidéo de démo, captures
  galerie?: Galerie; // liste de projets en images : mur d’images sur la page de capture, fiches avec prompt sur la page de la ressource
  alertes?: number; // prévenir Julien par mail pour les N premières personnes
  question?: Question | null; // null = pas de question ; absent = question habituelle
  contenu: string; // HTML de la ressource (un <pre><code> = un bloc avec bouton « Copier »)
};
export type Vitrine = {
  logo: string;
  scenesTitre: string;
  scenesTexte: string;
  scenes: { nom: string; image: string; alt: string; texte: string; mesure: string }[];
  stylesTitre: string;
  stylesTexte: string;
  styles: { nom: string; video: string; affiche: string; texte: string }[];
  guide?: { titre: string; texte: string; points: string[]; image: string; alt: string; legende: string };
  plusTitre: string;
  plus: { nom: string; texte: string }[];
  mention: string;
};
export type Ciel = {
  logo: string;
  fond: string;
  demo: Demo;
  images: { src: string; alt: string; texte: string; largeur: number; hauteur: number }[];
  projet?: { titre: string; src: string; alt: string; legende: string; largeur: number; hauteur: number }; // capture de la page GitHub
  mention: string;
};
export type Projet = {
  id: string; // ancre de la fiche et nom de l'image
  nom: string;
  depot: string; // auteur/projet sur GitHub
  etoiles: string;
  niveau: 'Facile' | 'Moyen' | 'Avancé';
  quoi: string;
  prevoir: string;
  image: string;
  prompt: string;
  site?: string; // version à ouvrir sans rien installer
  guide?: string; // slug d'une autre ressource gratuite
};
export type Chapitre = { id: string; titre: string; texte: string; projets: Projet[] };
export type Galerie = {
  debut: string[]; // identifiants des projets conseillés pour commencer
  verification: string; // prompt de vérification avant d'installer
  chapitres: Chapitre[];
  mention: string;
  textes?: TextesGalerie; // absent = « projet », « Les 50 projets »
};
export type TextesGalerie = { un: string; plusieurs: string; liste: string; intro: string; recherche: string };
export type Demo = { src: string; affiche: string; soustitres: string; titre: string; legende: string }; // vidéo rangée dans public/
export type Video = { type: 'loom' | 'youtube'; id: string; titre: string; note?: string }; // note : texte sous le lecteur
export type Etape = { id: string; etape: string; titre: string; duree: string; texte: string };
export type Question = { texte: string; choix: string[] };

export const TEXTES_GALERIE: TextesGalerie = {
  un: 'projet',
  plusieurs: 'projets',
  liste: 'Les 50 projets',
  intro: 'Chaque projet a une fiche : ce qu’il fait, ce qu’il faut prévoir, et un prompt pour l’essayer. Choisis-en un seul aujourd’hui.',
  recherche: 'Rechercher : vidéo, CRM, gratuit…',
};

export const QUESTION: Question = {
  texte: 'Tu es plutôt…',
  choix: ['Dirigeant', 'Indépendant', 'Salarié', 'Autre'],
};

// La plus récente en premier.
export const RESSOURCES: Ressource[] = [motion, skillsClaude, magnitude, certificationClaude, awsAmplify, cinquanteProjets, kit3d, claudeAppelle, nekodrop, obscura, markitdown, openjarvis, gpuGoogle, claudeCodeGratuit, cinqVideosClaude, opensky, kitOpus56, deepseekSuperagent, antiComplaisance];

export const ressource = (slug: string) => RESSOURCES.find((r) => r.slug === slug);
export const questionDe = (r: Ressource) => (r.question === undefined ? QUESTION : r.question);
export const miniatureYoutube = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

// Image 16:9 qui représente une ressource, s'il y en a une.
export const imageDe = (r: Ressource): string | undefined =>
  r.parcours ? miniatureYoutube(r.parcours[0].id) : r.miniature?.src ?? r.vitrine?.scenes[0].image ?? r.ciel?.demo.affiche ?? (r.galerie && `/ressources/${r.slug}/partage.jpg`);
