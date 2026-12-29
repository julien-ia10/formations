import type { Ressource } from '@/lib/ressources';

export const cinqVideosClaude: Ressource = {
  slug: '5-videos-claude',
  mots: ['CLAUDE'],
  nom: 'Les 5 vidéos pour maîtriser Claude',
  cree: '2026-12-28',
  titre: 'Les 5 seules vidéos à regarder pour',
  titreSurligne: 'maîtriser Claude',
  accroche: '1 h 11 au total, dans le bon ordre. Tu pars des bases et tu finis avec Claude Code, y compris sans payer.',
  points: [],
  bouton: 'Recevoir les 5 vidéos',
  alertes: 5,
  parcours: [
    {
      id: 'BsyezsXaBz8',
      etape: 'Les bases',
      titre: '25 hacks pour utiliser Claude mieux que 99 % des gens',
      duree: '23 min',
      texte: 'Tu commences par là : la mémoire, le transfert de tes données depuis ChatGPT, les rôles d’expert et les réglages qui rendent Claude vraiment utile.',
    },
    {
      id: '4XHz0zZkX3o',
      etape: 'Les limites',
      titre: 'Ne plus jamais atteindre la limite sur Claude',
      duree: '15 min',
      texte: 'Les 6 erreurs qui gâchent tes tokens, et comment les corriger pour arrêter d’être bloqué en plein travail.',
    },
    {
      id: '5gMbf-fryBo',
      etape: 'Le design',
      titre: 'Maîtrise Claude Design en 12 minutes',
      duree: '12 min',
      texte: 'Tu crées ton design system, puis une maquette, un prototype et une présentation. Tu exportes le tout vers Canva, en PDF ou vers Claude Code.',
    },
    {
      id: '9l0GXH_VRPo',
      etape: 'Le niveau au-dessus',
      titre: 'Maîtrise Claude Code en 5 minutes',
      duree: '5 min',
      texte: 'L’installation, le fichier CLAUDE.md, les modes, les skills et les connecteurs. Ici, Claude ne te répond plus : il travaille à ta place.',
    },
    {
      id: 'gtFOucWCnQI',
      etape: 'Le prix',
      titre: 'Arrête de payer Claude Code : 3 façons de l’avoir gratuitement',
      duree: '14 min',
      texte: 'Trois méthodes testées sur les mêmes projets, avec les limites de chacune. Gratuit ne veut pas dire illimité.',
    },
  ],
  contenu: `
<h2>Par où commencer</h2>
<p>Si tu n’as que 5 minutes aujourd’hui, regarde la vidéo 4. Sinon, commence par la première et avance d’une vidéo par jour : dans cinq jours, tu as fait le tour.</p>
<p>Pendant chaque vidéo, garde Claude ouvert à côté et refais une seule chose que tu viens de voir. C’est ce qui fait la différence entre regarder et savoir faire.</p>`,
};
