import type { Ressource } from '@/lib/ressources';
import { image, lien, typo } from '@/content/outils-ressource';

const D = '/ressources/nekodrop';
const DEPOT = 'https://github.com/zheznanohana/nekodrop';

export const nekodrop: Ressource = {
  slug: 'nekodrop',
  mots: ['AIRDROP'],
  nom: 'Guide NekoDrop : AirDrop sur Windows',
  cree: '2026-12-28',
  titre: 'Reçois tes photos d’iPhone',
  titreSurligne: 'sur ton PC',
  accroche: 'NekoDrop fait apparaître ton PC Windows dans le menu AirDrop. C’est gratuit, open source, et il n’y a rien à installer sur l’iPhone.',
  pointsTitre: 'Ce que tu reçois',
  points: [
    'Les liens officiels, pour éviter le faux site qui distribue un virus',
    'Comment vérifier ta carte Wi-Fi en une minute',
    'L’installation pas à pas, avec les précautions',
    'L’envoi dans les deux sens, et avec Android',
    'Comment tout remettre comme avant',
  ],
  bouton: 'Recevoir les liens officiels',
  alertes: 5,
  miniature: { src: `${D}/couverture.webp`, alt: 'La fenêtre de NekoDrop sur Windows, avec un iPhone, un iPad et un MacBook à proximité' },
  contenu: typo(`
<blockquote><p><strong>Télécharge uniquement depuis les liens de ce guide.</strong> Le site neko-drop.com, avec un tiret, est un faux qui distribue un virus. Ne lance pas non plus les commandes postées par des inconnus dans les discussions du projet.</p></blockquote>
<p>Les seules sources officielles :</p>
<ul>
<li>${lien(`${DEPOT}/releases/latest`, 'La page de téléchargement sur GitHub')}</li>
<li>${lien('https://nekodrop.studiozhe.com/', 'Le site officiel, nekodrop.studiozhe.com')}</li>
</ul>
${image(`${D}/iphone.webp`, 'Le menu AirDrop d’un iPhone affiche un PC Windows sous le nom DESKTOP', 'Le PC apparaît dans le menu AirDrop de l’iPhone (démo officielle).', 600, 290)}

<h2>1. Vérifie ta carte Wi-Fi</h2>
<p>NekoDrop utilise la carte Wi-Fi de ton PC. Si elle n’est pas dans la liste, il ne marchera pas.</p>
<ol>
<li>Fais un clic droit sur le bouton Démarrer, puis ouvre le <strong>Gestionnaire de périphériques</strong>.</li>
<li>Déplie <strong>Cartes réseau</strong> et note le nom de ta carte Wi-Fi.</li>
<li>Cherche-la dans ${lien('https://nekodrop.studiozhe.com/cards/?lang=fr', 'la liste officielle, en français')}.</li>
</ol>
<table>
<thead><tr><th>Marque</th><th>Exemples de cartes prises en charge</th></tr></thead>
<tbody>
<tr><td>Intel</td><td>AX200, AX201, AX210, AX211, BE200, BE201</td></tr>
<tr><td>MediaTek / AMD</td><td>MT7921 (RZ608), MT7922 (RZ616), MT7925 (RZ717)</td></tr>
<tr><td>Realtek</td><td>RTL8852BE, RTL8852CE, RTL8822CE, RTL8821CE, RTL8922AE</td></tr>
</tbody>
</table>
<p>Avec la plupart des cartes Intel de cette liste, et une partie des MediaTek, ton Wi-Fi reste connecté pendant le transfert. Avec les autres, il se coupe le temps de l’envoi, puis revient.</p>
<p>Il te faut aussi Windows 11, ou Windows 10 version 2004 ou plus, en 64 bits, avec le Bluetooth activé.</p>

<h2>2. Crée un point de restauration</h2>
<p>NekoDrop prend la main sur le pilote de ta carte Wi-Fi. Le projet recommande lui-même cette précaution :</p>
<ol>
<li>Dans le menu Démarrer, cherche <strong>Créer un point de restauration</strong>.</li>
<li>Active la protection sur ton disque système si elle est coupée.</li>
<li>Clique sur <strong>Créer</strong> et donne-lui un nom.</li>
</ol>
<p>Sur un PC professionnel, demande d’abord l’accord de ton service informatique.</p>

<h2>3. Installe NekoDrop</h2>
<ol>
<li>Sur ${lien(`${DEPOT}/releases/latest`, 'la page de téléchargement')}, prends le fichier qui finit par <strong>setup.exe</strong>. Il pèse environ 19 Mo.</li>
<li>Lance-le. Windows peut afficher un avertissement SmartScreen, car l’installateur est signé avec un certificat de test. Si ton fichier vient bien d’un lien officiel, clique sur <strong>Informations complémentaires</strong>, puis sur <strong>Exécuter quand même</strong>.</li>
<li>Reste connecté à Internet : il télécharge le fichier adapté à ta carte.</li>
</ol>
${image(`${D}/accueil.webp`, 'Fenêtre principale de NekoDrop, avec les appareils proches et l’historique', 'La fenêtre principale. L’interface suit la langue de Windows.', 589, 878)}

<h2>4. Envoie une photo depuis ton iPhone</h2>
<ol>
<li>Sur le PC, clique sur le chat violet près de l’horloge et active <strong>Autoriser la réception</strong>.</li>
<li>Sur l’iPhone, ouvre <strong>Réglages</strong>, <strong>Général</strong>, <strong>AirDrop</strong>, et choisis <strong>Tout le monde pendant 10 minutes</strong>.</li>
<li>Ouvre une photo, touche <strong>Partager</strong>, puis <strong>AirDrop</strong>. Ton PC est dans la liste.</li>
<li>Accepte le transfert sur le PC. La photo arrive dans <strong>Téléchargements</strong>, dossier <strong>nekodrop</strong>.</li>
</ol>
<p>Dans l’autre sens, fais un clic droit sur un fichier du PC, puis choisis <strong>Send with nekodrop</strong> (le nom peut changer selon ta langue).</p>
${image(`${D}/reglages.webp`, 'Réglages de NekoDrop : nom de l’appareil, dossier de réception et langue', 'Dans les réglages, tu changes le nom du PC, le dossier et la langue.', 914, 878)}

<h2>5. Essaie avec Android</h2>
<p>NekoDrop gère aussi Quick Share, Xiaomi, OPPO, Huawei et LocalSend. Ces fonctions sont encore expérimentales. Active celle de ton téléphone dans <strong>Paramètres</strong>, puis <strong>Plugins</strong>. Pour Quick Share, le téléphone et le PC doivent être sur le même Wi-Fi.</p>

<h2>6. Débloque les problèmes fréquents</h2>
<table>
<thead><tr><th>Ce que tu vois</th><th>Ce que tu peux faire</th></tr></thead>
<tbody>
<tr><td>Le PC n’apparaît pas</td><td>Vérifie le Bluetooth, remets AirDrop sur « Tout le monde », et rapproche les deux appareils.</td></tr>
<tr><td>Ça marche mal avec un iPhone récent</td><td>Le projet signale des soucis avec certains modèles équipés d’un modem Apple (C1 et suivants). La cause n’est pas connue.</td></tr>
<tr><td>Le Wi-Fi ne revient pas</td><td>Dans le menu Démarrer, lance <strong>nekodrop - restore Windows Wi-Fi</strong>.</td></tr>
<tr><td>Rien ne s’arrange</td><td>Désinstalle NekoDrop, puis utilise ton point de restauration.</td></tr>
</tbody>
</table>
<p>Tu cherches une solution sans toucher au pilote ? ${lien('https://localsend.org', 'LocalSend')} est gratuit et marche sur tous les systèmes, mais il faut l’installer aussi sur le téléphone.</p>
<p>Guide rédigé le 28 décembre 2026 d’après la documentation de la version 3.7.4. NekoDrop est un projet indépendant, sans lien avec Apple ni Microsoft. Images : projet NekoDrop, licence GPL-2.0.</p>
`),
};
