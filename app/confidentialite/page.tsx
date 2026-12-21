import { PageLegale } from '@/app/page-legale';
import { SOCIETE } from '@/lib/societe';

export const metadata = { title: 'Politique de confidentialité' };

export default function Confidentialite() {
  return (
    <PageLegale titre="Politique de confidentialité" maj="21 décembre 2026">
      <h2>Les données que nous gardons</h2>
      <p>
        Ton adresse e-mail (dès que tu la saisis sur la page de commande), ton nom et ton pays (au paiement), tes achats, et ta
        progression dans les formations. Si tu demandes une ressource gratuite : ton prénom, ton e-mail et ta réponse à la question posée. Nous ne stockons jamais tes données de carte bancaire : Stripe s’en charge.
      </p>
      <h2>Pourquoi</h2>
      <p>
        Pour te donner accès à tes formations, t’envoyer tes liens de connexion et tes factures, répondre à tes questions, et suivre
        nos ventes. Si tu as commencé une commande sans la terminer, nous pouvons t’écrire une fois pour t’aider à la finir.
        Si tu demandes une ressource gratuite, nous te l’envoyons par e-mail et nous t’inscrivons à la newsletter de Julien Massey.
        Chaque newsletter contient un lien pour te désinscrire.
      </p>
      <h2>Avec qui</h2>
      <p>
        Nos prestataires techniques, uniquement pour faire tourner le service : Vercel (hébergement), Supabase (base de données),
        Stripe (paiement), Brevo (e-mails), Systeme.io (newsletter), Vimeo (vidéos). Nous ne vendons jamais tes données.
      </p>
      <h2>Combien de temps</h2>
      <p>Tant que tu as un compte, puis le temps imposé par la loi pour les factures.</p>
      <h2>Tes droits</h2>
      <p>
        Tu peux demander à voir, corriger ou supprimer tes données en écrivant à {SOCIETE.email}. Tu peux aussi saisir la CNIL
        (cnil.fr).
      </p>
      <h2>Cookies</h2>
      <p>Uniquement les cookies nécessaires pour rester connecté. Pas de publicité, pas de pistage.</p>
    </PageLegale>
  );
}
