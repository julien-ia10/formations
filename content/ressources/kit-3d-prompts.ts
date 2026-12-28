// Prompts des trois Reels, repris tels quels de la fiche de Julien.
export type Scene = { etapes: { titre: string; prompt: string }[]; complet: string };

export const bateau: Scene = {
  "etapes": [
    {
      "titre": "Départ",
      "prompt": "Crée en un seul fichier HTML avec Three.js un petit jeu de bateau pirate en vue arrière, format vertical 9:16. Style volontairement simple : formes en cubes, couleurs plates, mer plate. Le bateau reste au centre de l'écran. Affiche en bas à gauche un compteur « Hauteur des vagues » en mètres."
    },
    {
      "titre": "Étape 1, géométrie procédurale",
      "prompt": "Sans changer le cadre ni la caméra, remplace les cubes par de la géométrie procédurale : îles et falaises générées par bruit, un galion avec coque courbe, trois mâts, vergues et voiles."
    },
    {
      "titre": "Étape 2, textures PBR",
      "prompt": "Ajoute des matériaux PBR générés dans le code : bois veiné pour la coque, cordages, voiles en toile usée avec des déchirures, roche pour les falaises."
    },
    {
      "titre": "Étape 3, diffusion atmosphérique",
      "prompt": "Ajoute un ciel avec diffusion atmosphérique, un soleil bas, et une perspective aérienne qui estompe les îles lointaines. Remplace la mer plate par un océan à vagues de Gerstner."
    },
    {
      "titre": "Étape 4, nuages volumétriques",
      "prompt": "Ajoute des nuages volumétriques d'orage qui avancent vers le bateau, de la pluie et des éclairs. Fais monter la hauteur des vagues et le compteur."
    },
    {
      "titre": "Étape 5, particules GPU",
      "prompt": "Ajoute un navire ennemi et des tirs de canon avec particules GPU : fumée, étincelles, flammes, gerbes d'eau à l'impact."
    },
    {
      "titre": "Étape 6, flou de mouvement et étalonnage",
      "prompt": "Ajoute du flou de mouvement, un étalonnage chaud type cinéma et du bloom. Les vagues montent à 18 mètres, puis les tentacules d'un kraken sortent de l'eau autour du bateau."
    }
  ],
  "complet": "Crée une scène 3D ultra réaliste, photoréaliste, niveau film de cinéma : on doit hésiter avec une vraie image. Sujet : un galion pirate du XVIIIe siècle qui affronte une tempête, vu de trois quarts arrière, le bateau au centre du cadre. Océan : vagues de Gerstner, une seule fonction de hauteur utilisée à la fois pour le rendu de l'eau et pour le tangage et le roulis du bateau, écume sur les crêtes, hauteur des vagues qui monte de 1 à 18 mètres en 30 secondes. Galion : coque courbe en bois, trois mâts, vergues, cordages, voiles en toile déchirées qui battent au vent, lanternes allumées à la poupe. Décor : falaises et îles générées par bruit, estompées par la perspective aérienne. Ciel : diffusion atmosphérique avec soleil bas doré, nuages volumétriques d'orage, pluie, éclairs qui éclairent la scène. Action : un navire ennemi à voiles rouges sur le côté, tirs de canon avec fumée, étincelles, flammes et gerbes d'eau. À 30 secondes, les tentacules d'un kraken sortent de l'eau autour du galion. Affiche en bas à gauche un compteur « Hauteur des vagues » en mètres, relié à la vraie valeur. Réalisme : éclairage physiquement correct, ombres douces, matériaux PBR avec rugosité et relief, proportions et échelles réelles, aucun aspect cartoon ni plastique. Contraintes : un seul fichier HTML, Three.js chargé par CDN avec importmap et version figée, aucune ressource externe, toutes les textures générées par code en CanvasTexture. Format vertical 9:16 centré dans la fenêtre, caméra fixe, interface en français. Performance : 60 images par seconde, pixel ratio plafonné à 2, InstancedMesh pour tout objet répété, particules calculées sur le GPU, une seule lumière qui projette des ombres, aucune allocation dans la boucle d'animation. Post-traitement : bloom, flou de mouvement, étalonnage type cinéma, vignette légère. Avant de finir, ouvre la page dans un navigateur, vérifie que la console est vide et relève les images par seconde. Deux tours de correction au maximum, puis dis-moi ce que tu as contrôlé et ce que tu n'as pas contrôlé."
};

export const f1: Scene = {
  "etapes": [
    {
      "titre": "Départ",
      "prompt": "Crée en un seul fichier HTML avec Three.js une scène de course de Formule 1 en vue arrière, format vertical 9:16. Style volontairement simple : voiture en blocs, piste grise plate, ciel uni. La voiture reste au centre de l'écran. Affiche en bas à gauche un compteur de vitesse en km/h. N'utilise aucun logo ni nom d'écurie réelle."
    },
    {
      "titre": "Étape 1, géométrie procédurale",
      "prompt": "Sans changer le cadre ni la caméra, remplace les blocs par de la géométrie procédurale : monoplace avec ailerons, pontons, halo et roues, piste avec vibreurs rouges et blancs, rails et tribunes."
    },
    {
      "titre": "Étape 2, textures PBR",
      "prompt": "Ajoute des matériaux PBR générés dans le code : fibre de carbone, peinture métallisée avec vernis, gomme des pneus, asphalte granuleux."
    },
    {
      "titre": "Étape 3, éclairage de nuit",
      "prompt": "Passe la scène de nuit : ciel noir, rangées de projecteurs de circuit avec ombres portées, feu arrière rouge clignotant sur la voiture."
    },
    {
      "titre": "Étape 4, reflets en temps réel",
      "prompt": "Mouille la piste : flaques, asphalte brillant, reflets en temps réel des projecteurs et de la voiture sur le sol."
    },
    {
      "titre": "Étape 5, particules GPU",
      "prompt": "Ajoute la pluie et, avec des particules GPU, la gerbe d'eau soulevée par les roues arrière et le diffuseur, plus des gouttes sur la caméra."
    },
    {
      "titre": "Étape 6, flou de mouvement et étalonnage",
      "prompt": "Ajoute du flou de mouvement lié à la vitesse, des vibrations de caméra, du bloom sur les lumières et un étalonnage froid type cinéma. La vitesse monte à 320 km/h et la voiture en dépasse une autre dans les gerbes d'eau."
    }
  ],
  "complet": "Crée une scène 3D ultra réaliste, photoréaliste, niveau film de cinéma : on doit hésiter avec une vraie image. Sujet : une Formule 1 lancée de nuit sous la pluie sur un circuit éclairé, vue de trois quarts arrière, la voiture au centre du cadre. Aucun logo ni nom d'écurie réelle. Voiture : monoplace avec aileron avant, pontons, halo, aileron arrière, roues qui tournent à la vitesse réelle de déplacement, feu arrière rouge clignotant, carrosserie en peinture métallisée avec vernis, fibre de carbone visible. Circuit : asphalte granuleux mouillé avec flaques, vibreurs rouges et blancs, rails, tribunes, rangées de projecteurs. Reflets en temps réel de la voiture et des projecteurs sur la piste. Pluie en particules, gerbe d'eau soulevée par les roues arrière et le diffuseur, proportionnelle à la vitesse, gouttes sur l'objectif. La vitesse monte de 0 à 320 km/h en 30 secondes : le défilement de la piste, le flou de mouvement et les vibrations de caméra suivent tous cette même valeur. À 30 secondes, la voiture en dépasse une autre dans les gerbes d'eau. Étalonnage froid, bleu et cyan, avec les rouges qui ressortent. Affiche en bas à gauche un compteur de vitesse en km/h, relié à la vraie valeur. Réalisme : éclairage physiquement correct, ombres douces, matériaux PBR avec rugosité et relief, proportions et échelles réelles, aucun aspect cartoon ni plastique. Contraintes : un seul fichier HTML, Three.js chargé par CDN avec importmap et version figée, aucune ressource externe, toutes les textures générées par code en CanvasTexture. Format vertical 9:16 centré dans la fenêtre, caméra fixe, interface en français. Performance : 60 images par seconde, pixel ratio plafonné à 2, InstancedMesh pour tout objet répété, particules calculées sur le GPU, une seule lumière qui projette des ombres, aucune allocation dans la boucle d'animation. Post-traitement : bloom, flou de mouvement, étalonnage type cinéma, vignette légère. Avant de finir, ouvre la page dans un navigateur, vérifie que la console est vide et relève les images par seconde. Deux tours de correction au maximum, puis dis-moi ce que tu as contrôlé et ce que tu n'as pas contrôlé."
};

export const paris: Scene = {
  "etapes": [
    {
      "titre": "Départ",
      "prompt": "Crée en un seul fichier HTML avec Three.js une vue de Paris avec la tour Eiffel au centre, format vertical 9:16, caméra fixe en hauteur. Style volontairement simple : immeubles en cubes, tour en pyramide, Seine en bande bleue plate, ciel uni. Affiche en bas à gauche un compteur « Fenêtres allumées »."
    },
    {
      "titre": "Étape 1, géométrie procédurale",
      "prompt": "Sans changer le cadre ni la caméra, remplace les cubes par de la géométrie procédurale : immeubles haussmanniens avec toits mansardés et cheminées, ponts sur la Seine, tour Eiffel en treillis avec ses trois étages et ses arches."
    },
    {
      "titre": "Étape 2, textures PBR",
      "prompt": "Ajoute des matériaux PBR générés dans le code : pierre de taille claire, zinc gris des toits, fer peint de la tour, eau de la Seine."
    },
    {
      "titre": "Étape 3, diffusion atmosphérique",
      "prompt": "Ajoute un ciel avec diffusion atmosphérique et anime un coucher de soleil : le ciel passe de l'orange au bleu nuit, les ombres s'allongent."
    },
    {
      "titre": "Étape 4, brouillard volumétrique",
      "prompt": "Ajoute une brume volumétrique basse sur la Seine et le faisceau tournant du phare au sommet de la tour, visible dans la brume."
    },
    {
      "titre": "Étape 5, instanciation GPU",
      "prompt": "Avec de l'instanciation GPU, ajoute des milliers de fenêtres, de lampadaires et de phares de voitures qui s'allument progressivement. Le compteur suit le nombre de fenêtres allumées."
    },
    {
      "titre": "Étape 6, bloom et étalonnage",
      "prompt": "Ajoute du bloom sur toutes les lumières, des reflets sur la Seine et un étalonnage type cinéma. La tour s'illumine en doré puis scintille de milliers de points blancs."
    }
  ],
  "complet": "Crée une scène 3D ultra réaliste, photoréaliste, niveau film de cinéma : on doit hésiter avec une vraie image. Sujet : Paris au crépuscule puis de nuit, caméra fixe en hauteur, la tour Eiffel au centre du cadre et la Seine au premier plan. Tour : structure en treillis de fer avec ses quatre piliers, ses arches et ses trois étages, proportions réelles pour une hauteur de 330 mètres. Ville : immeubles haussmanniens de six étages en pierre claire, toits mansardés en zinc gris, cheminées, avenues, ponts sur la Seine, arbres, le tout instancié. Ciel : diffusion atmosphérique, coucher de soleil animé sur 30 secondes, de l'orange au bleu nuit, premières étoiles. Brume volumétrique basse sur la Seine. Au fil du coucher de soleil, des milliers de fenêtres, de lampadaires et de phares de voitures s'allument progressivement, avec leurs reflets sur l'eau. Le phare au sommet de la tour tourne et son faisceau se voit dans la brume. À 30 secondes, la tour s'illumine en doré puis scintille de milliers de points blancs pendant 10 secondes. Étalonnage chaud et doré sur les lumières, bleu profond dans les ombres. Affiche en bas à gauche un compteur « Fenêtres allumées », relié au vrai nombre. Réalisme : éclairage physiquement correct, ombres douces, matériaux PBR avec rugosité et relief, proportions et échelles réelles, aucun aspect cartoon ni plastique. Contraintes : un seul fichier HTML, Three.js chargé par CDN avec importmap et version figée, aucune ressource externe, toutes les textures générées par code en CanvasTexture. Format vertical 9:16 centré dans la fenêtre, caméra fixe, interface en français. Performance : 60 images par seconde, pixel ratio plafonné à 2, InstancedMesh pour tout objet répété, particules calculées sur le GPU, une seule lumière qui projette des ombres, aucune allocation dans la boucle d'animation. Post-traitement : bloom, flou de mouvement, étalonnage type cinéma, vignette légère. Avant de finir, ouvre la page dans un navigateur, vérifie que la console est vide et relève les images par seconde. Deux tours de correction au maximum, puis dis-moi ce que tu as contrôlé et ce que tu n'as pas contrôlé."
};

