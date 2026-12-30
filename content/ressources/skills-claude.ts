import type { Chapitre, Projet, Ressource } from '@/lib/ressources';

const DOSSIER = '/ressources/skills-claude';
const DEJA = '/ressources/50-projets-ia'; // images des skills déjà présents dans les 50 projets

const typo = (t: string) => t.replace(/« /g, '«\u00a0').replace(/ ([»:;?!%€$])/g, '\u00a0$1').replace(/(\d) (\d{3}|k\b)/g, '$1\u00a0$2');

// commande : installation indiquée par le README du projet. essai : la première chose à demander.
type Fiche = Omit<Projet, 'image' | 'prompt'> & { commande: string; essai: string; deja?: boolean };
const skill = ({ commande, essai, deja, ...p }: Fiche): Projet => ({
  ...p,
  etoiles: typo(p.etoiles),
  quoi: typo(p.quoi),
  prevoir: typo(p.prevoir),
  image: `${deja ? DEJA : DOSSIER}/${p.id}.webp`,
  prompt: `Aide-moi à installer ${p.nom} pour Claude Code : https://github.com/${p.depot}

1. Lis le README officiel. Dis-moi en quelques phrases simples ce que ça change dans ta façon de travailler, et ce qui sera installé.
2. Attends mon accord avant d’installer quoi que ce soit.
3. Installe avec la méthode du README. Au 30 décembre 2026, c’était :
${commande}
Si elle a changé, suis le README. Si une commande commence par /plugin et que tu ne peux pas la lancer, donne-la-moi pour que je la tape.
4. Dis-moi s’il faut redémarrer Claude Code, puis vérifie que le skill est bien là.

Ensuite, premier essai : ${essai}`,
});

const chapitres: Chapitre[] = [
  {
    id: 'ecrire-vendre-expliquer',
    titre: 'Écrire, vendre, expliquer',
    texte: 'Les plus utiles si tu ne codes pas.',
    projets: [
      skill({ id: 'anthropic-skills', nom: 'Anthropic Skills', depot: 'anthropics/skills', etoiles: '214 k', niveau: 'Facile',
        quoi: 'Les skills officiels d’Anthropic. Claude crée et modifie des fichiers Word, Excel, PowerPoint et PDF.',
        prevoir: 'Gratuit. Dans l’appli Claude, ils sont déjà là avec un abonnement. L’installation sert à Claude Code.',
        commande: '/plugin marketplace add anthropics/skills\n/plugin install document-skills@anthropic-agent-skills',
        essai: 'crée un document Word d’une page à partir de notes que je vais te coller.' }),
      skill({ id: 'marketing-skills', deja: true, nom: 'Marketing Skills', depot: 'coreyhaines31/marketingskills', etoiles: '70 k', niveau: 'Facile',
        quoi: 'Une cinquantaine de skills de marketing : page de vente, publicité, SEO, e-mails, tarifs. Claude choisit le bon selon ta demande.',
        prevoir: 'Gratuit. Les skills sont en anglais, mais Claude te répond en français.',
        commande: '/plugin marketplace add coreyhaines31/marketingskills\n/plugin install marketing-skills',
        essai: 'analyse la page d’accueil de mon site et donne-moi les cinq améliorations les plus importantes.' }),
      skill({ id: 'last30days', deja: true, nom: 'Last 30 Days', depot: 'mvanhorn/last30days-skill', etoiles: '89 k', niveau: 'Facile',
        quoi: 'Tu donnes un sujet, il te dit ce que les gens en pensent depuis 30 jours sur Reddit, X, YouTube ou TikTok.',
        prevoir: 'Gratuit. Reddit marche tout de suite, d’autres sources demandent un réglage.',
        commande: '/plugin marketplace add mvanhorn/last30days-skill\n/plugin install last30days',
        essai: 'cherche ce que les gens disent en ce moment sur un sujet que je vais te donner, et sors-moi cinq idées de contenu.' }),
      skill({ id: 'archify', deja: true, nom: 'Archify', depot: 'tt-a1i/archify', etoiles: '116 k', niveau: 'Facile',
        quoi: 'Tu décris une idée ou un processus, tu reçois un schéma animé et modifiable.',
        prevoir: 'Gratuit. Le schéma est un fichier qui s’ouvre dans ton navigateur.',
        commande: 'Lis https://raw.githubusercontent.com/tt-a1i/archify/main/llms.txt et suis les étapes pour Claude Code.',
        essai: 'dessine le parcours d’un client dans mon activité, de la découverte à l’achat. Demande-moi les étapes.' }),
      skill({ id: 'diagram-design', nom: 'Diagram Design', depot: 'cathrynlavery/diagram-design', etoiles: '85 k', niveau: 'Facile',
        quoi: 'Des schémas dignes d’un magazine, à tes couleurs. Il y a plus de 50 types : processus, comparaison, pyramide, chronologie.',
        prevoir: 'Gratuit. Il s’installe aussi dans l’appli Claude, sans terminal : le README montre les clics.',
        commande: '/plugin marketplace add cathrynlavery/diagram-design\n/plugin install diagram-design@diagram-design',
        essai: 'place mes projets en cours sur un schéma, selon l’effort et le résultat attendu. Demande-moi la liste.' }),
      skill({ id: 'humanizer', deja: true, nom: 'Humanizer', depot: 'blader/humanizer', etoiles: '86 k', niveau: 'Facile',
        quoi: 'Il enlève les tics d’écriture de l’IA : phrases creuses, listes de trois, enthousiasme forcé.',
        prevoir: 'Gratuit. Il est conçu pour l’anglais : en français, relis bien le résultat.',
        commande: '/plugin marketplace add blader/humanizer\n/plugin install humanizer@humanizer',
        essai: 'réécris un texte que je vais te coller, en gardant toutes les informations.' }),
    ],
  },
  {
    id: 'sites-et-design',
    titre: 'Sites et design',
    texte: 'Pour des pages qui ne sentent pas l’IA.',
    projets: [
      skill({ id: 'taste-skill', deja: true, nom: 'Taste Skill', depot: 'Leonxlnx/taste-skill', etoiles: '135 k', niveau: 'Facile',
        quoi: 'Il donne du goût à Claude. Il choisit une vraie direction, écrit les textes et vérifie le résultat dans un navigateur.',
        prevoir: 'Gratuit. Prépare tes textes et tes images, le résultat sera bien meilleur.',
        commande: '/plugin marketplace add Leonxlnx/taste-skill\n/plugin install taste-skill@taste-skill',
        essai: 'crée une page pour présenter mon activité. Pose-moi d’abord les questions utiles.' }),
      skill({ id: 'impeccable', nom: 'Impeccable', depot: 'pbakaus/impeccable', etoiles: '134 k', niveau: 'Facile',
        quoi: 'Des mots simples pour corriger une page : plus audacieux, plus calme, peaufine. Il note aussi le design et repère les défauts.',
        prevoir: 'Gratuit, sans compte. Il est surtout fort sur une page qui existe déjà.',
        commande: 'npx impeccable install\nPuis, dans Claude Code : /impeccable init',
        essai: 'critique la page principale de mon projet et corrige les trois défauts les plus visibles.' }),
      skill({ id: 'ui-ux-pro-max', nom: 'UI UX Pro Max', depot: 'nextlevelbuilder/ui-ux-pro-max-skill', etoiles: '176 k', niveau: 'Moyen',
        quoi: 'Une base de styles, de couleurs et de polices. Claude y choisit un ensemble cohérent avant de dessiner ton interface.',
        prevoir: 'Gratuit. Il faut Python sur ton ordinateur.',
        commande: '/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill\n/plugin install ui-ux-pro-max@ui-ux-pro-max-skill',
        essai: 'propose-moi trois styles différents pour le site de mon activité, avec les couleurs et les polices.' }),
      skill({ id: 'hallmark', nom: 'Hallmark', depot: 'Nutlope/hallmark', etoiles: '74 k', niveau: 'Facile',
        quoi: 'Un skill contre les sites qui sentent l’IA. Il part de 50 thèmes, puis contrôle la page dans un vrai navigateur.',
        prevoir: 'Gratuit. Il faut Node 18 ou plus récent.',
        commande: '/plugin marketplace add nutlope/hallmark\n/plugin install hallmark@hallmark',
        essai: 'fais l’audit de la page d’accueil de mon site, sans rien modifier.' }),
      skill({ id: 'emil-kowalski', nom: 'Emil Kowalski Skills', depot: 'emilkowalski/skills', etoiles: '69 k', niveau: 'Moyen',
        quoi: 'Les règles d’un designer passé par Vercel et Linear, pour des animations rapides et naturelles.',
        prevoir: 'Gratuit. Il te faut déjà un site ou une appli à animer.',
        commande: '/plugin marketplace add emilkowalski/skills\n/plugin install emil@emilkowalski',
        essai: 'regarde les animations de mon projet et dis-moi lesquelles enlever, garder ou corriger.' }),
    ],
  },
  {
    id: 'moins-de-code-moins-de-tokens',
    titre: 'Moins de code, moins de tokens',
    texte: 'Pour que Claude fasse simple et aille droit au but.',
    projets: [
      skill({ id: 'karpathy-skills', nom: 'Karpathy Skills', depot: 'multica-ai/andrej-karpathy-skills', etoiles: '244 k', niveau: 'Facile',
        quoi: 'Quatre règles inspirées des remarques d’Andrej Karpathy : réfléchir avant, faire simple, toucher peu, viser un résultat vérifiable.',
        prevoir: 'Gratuit. C’est un fichier de règles, écrit par un autre développeur. Karpathy n’en est pas l’auteur.',
        commande: '/plugin marketplace add forrestchang/andrej-karpathy-skills\n/plugin install andrej-karpathy-skills@karpathy-skills',
        essai: 'explique-moi en français les quatre règles, avec un exemple pour chacune.' }),
      skill({ id: 'ponytail', nom: 'Ponytail', depot: 'DietrichGebert/ponytail', etoiles: '222 k', niveau: 'Facile',
        quoi: 'Claude code comme un vieux développeur paresseux. Il réutilise ce qui existe et écrit le moins de code possible.',
        prevoir: 'Gratuit. Le projet annonce 53 % de code en moins, d’après ses propres tests.',
        commande: '/plugin marketplace add DietrichGebert/ponytail\n/plugin install ponytail@ponytail',
        essai: 'relis mon projet et montre-moi ce qu’on pourrait supprimer, sans rien modifier.' }),
      skill({ id: 'caveman', deja: true, nom: 'Caveman', depot: 'JuliusBrussee/caveman', etoiles: '130 k', niveau: 'Facile',
        quoi: 'Claude parle comme un homme des cavernes : moins de mots, donc moins de tokens. Le code, lui, reste exact.',
        prevoir: 'Gratuit. L’économie réelle dépend de ton usage.',
        commande: '/plugin marketplace add JuliusBrussee/caveman\n/plugin install caveman@caveman',
        essai: 'active le mode, réponds à une question, puis montre-moi comment le couper.' }),
      skill({ id: 'graphify', nom: 'Graphify', depot: 'Graphify-Labs/graphify', etoiles: '167 k', niveau: 'Moyen',
        quoi: 'Ton projet devient une carte. Tu cliques sur un point pour voir à quoi il sert et avec quoi il est relié.',
        prevoir: 'Gratuit pour la version à installer. Il faut Python et uv. Une version en ligne existe aussi.',
        commande: 'uv tool install graphifyy\ngraphify install\nPuis, dans Claude Code : /graphify .',
        essai: 'fais la carte de ce dossier et explique-moi les trois éléments les plus importants.' }),
    ],
  },
  {
    id: 'projets-solides',
    titre: 'Construire des projets solides',
    texte: 'Des méthodes complètes, pour ceux qui créent des applis avec Claude.',
    projets: [
      skill({ id: 'matt-pocock', nom: 'Matt Pocock Skills', depot: 'mattpocock/skills', etoiles: '362 k', niveau: 'Moyen',
        quoi: 'Les skills de travail d’un développeur connu. Claude t’interroge sur ton idée, écrit le plan, puis construit et teste.',
        prevoir: 'Gratuit. Deux skills servent même sans coder : grill-me pour tester une idée, teach pour apprendre un sujet.',
        commande: 'claude plugin install mattpocock-skills@claude-plugins-official',
        essai: 'utilise grill-me pour m’interroger sur une idée de projet, une question à la fois.' }),
      skill({ id: 'superpowers', nom: 'Superpowers', depot: 'obra/superpowers', etoiles: '346 k', niveau: 'Moyen',
        quoi: 'Claude ne se jette plus sur le code. Il pose des questions, écrit un plan, teste et relit avant de livrer.',
        prevoir: 'Gratuit. Les tâches prennent plus de temps, donc aussi plus de tokens.',
        commande: '/plugin install superpowers@claude-plugins-official',
        essai: 'aide-moi à préparer une petite appli. Commence par tes questions, sans écrire de code.' }),
      skill({ id: 'ecc', nom: 'ECC', depot: 'affaan-m/ECC', etoiles: '332 k', niveau: 'Avancé',
        quoi: 'Un très gros pack : skills, agents, mémoire, relecture et sécurité. Il change toute la façon de travailler de Claude Code.',
        prevoir: 'Gratuit, avec une offre payante pour les équipes. Évite de l’empiler avec Superpowers ou gstack.',
        commande: 'Lance l’assistant « setup » du paquet npm ecc-universal, avec la version indiquée dans le README.',
        essai: 'montre-moi les cinq commandes les plus utiles pour débuter.' }),
      skill({ id: 'gstack', nom: 'gstack', depot: 'garrytan/gstack', etoiles: '147 k', niveau: 'Moyen',
        quoi: 'Les commandes de Garry Tan, le patron de Y Combinator. Une questionne ton idée, une relit ton travail, une prépare la mise en ligne.',
        prevoir: 'Gratuit. Il faut Git et Bun. Il mesure son utilisation : tu peux refuser à l’installation.',
        commande: 'Suis la partie « Install by hand » du README, pour Claude Code.',
        essai: 'lance /office-hours sur une idée que je vais te décrire.' }),
      skill({ id: 'agent-skills', nom: 'Agent Skills d’Addy Osmani', depot: 'addyosmani/agent-skills', etoiles: '128 k', niveau: 'Moyen',
        quoi: 'Vingt-six skills qui suivent un projet du début à la fin, inspirés des méthodes d’ingénierie de Google.',
        prevoir: 'Gratuit. Commence par la commande /spec : elle décrit le projet avant de coder.',
        commande: '/plugin marketplace add addyosmani/agent-skills\n/plugin install agent-skills@addy-agent-skills',
        essai: 'utilise /spec pour décrire une petite appli dont je vais te parler.' }),
    ],
  },
];

export const skillsClaude: Ressource = {
  slug: 'skills-claude',
  mots: ['SKILLS', 'SKILL'],
  nom: 'Les 20 skills Claude à connaître',
  cree: '2026-12-31',
  titre: 'Les 20 skills Claude',
  titreSurligne: 'à connaître',
  accroche: typo('Un skill apprend une nouvelle méthode à Claude : écrire, dessiner, coder plus simplement. Voici les 20 que j’ai retenus, avec les liens et un prompt pour installer chacun.'),
  points: [
    'Les 20 skills expliqués simplement, avec leur lien',
    'Un prompt à copier pour installer chacun',
    'Le niveau, et ce qu’il faut prévoir',
    'Les 5 à essayer en premier',
  ],
  bouton: 'Recevoir les 20 skills',
  alertes: 5,
  galerie: {
    debut: ['anthropic-skills', 'taste-skill', 'archify', 'marketing-skills', 'last30days'],
    verification: `Avant d’installer ce skill, vérifie-le pour moi : [colle le lien GitHub]

Regarde qui le publie, la date de la dernière mise à jour, la licence et les problèmes signalés. Lis le fichier SKILL.md et tous les scripts. Dis-moi ce que le skill te demande de faire, à quoi il aura accès sur mon ordinateur et ce qu’il envoie sur Internet.

Termine par un avis clair : tu l’installerais ou non, et pourquoi. N’installe rien.`,
    chapitres,
    textes: {
      un: 'skill',
      plusieurs: 'skills',
      liste: 'Les 20 skills',
      intro: typo('Chaque skill a une fiche : ce qu’il change, ce qu’il faut prévoir, et un prompt pour l’installer. Commence par un seul : avec dix skills d’un coup, Claude s’y perd et tu ne sais plus lequel t’aide.'),
      recherche: 'Rechercher : design, Word, tokens…',
    },
    mention: typo('Étoiles GitHub arrondies, relevées le 30 décembre 2026. Fiches écrites d’après la documentation de chaque skill, sans les avoir tous testés. Images : dépôts officiels des projets, qui appartiennent à leurs auteurs, ou illustrations.'),
  },
  contenu: '',
};
