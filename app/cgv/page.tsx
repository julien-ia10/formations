import { PageLegale } from '@/app/page-legale';
import { SOCIETE } from '@/lib/societe';

export const metadata = { title: 'Conditions générales de vente' };

export default function CGV() {
  return (
    <PageLegale titre="Conditions générales de vente" maj="3 décembre 2026">
      <h2>1. Qui vend</h2>
      <p>
        Les formations vendues sur {SOCIETE.site} sont éditées et vendues par {SOCIETE.nom}
        {SOCIETE.adresse ? `, ${SOCIETE.adresse}` : ''}, sous la marque « {SOCIETE.marque} ». Contact : {SOCIETE.email}.
      </p>
      <h2>2. Ce que tu achètes</h2>
      <p>
        Une formation en ligne : des vidéos et des ressources, accessibles dans ton espace membre après paiement. Le contenu de
        chaque formation est décrit sur sa page de vente. Il peut évoluer (mises à jour, nouvelles leçons).
      </p>
      <h2>3. Prix et paiement</h2>
      <p>
        Les prix sont indiqués en euros, toutes taxes comprises. Le paiement se fait en une fois, par carte bancaire, Apple Pay ou
        Google Pay, via notre prestataire Stripe. Nous ne voyons jamais les données de ta carte. Une facture t’est envoyée par
        e-mail.
      </p>
      <h2>4. Accès</h2>
      <p>
        L’accès est immédiat après le paiement. Tu reçois un e-mail avec un lien d’accès. L’accès est personnel et sans limite de
        durée, tant que la formation est proposée sur la plateforme. Il est interdit de partager ton compte ou de diffuser les
        contenus.
      </p>
      <h2>5. Droit de rétractation et garantie de 14 jours</h2>
      <p>
        La formation est un contenu numérique fourni immédiatement. En cochant la case lors de ta commande, tu demandes cet accès
        immédiat et tu reconnais perdre ton droit légal de rétractation (article L221-28, 13° du Code de la consommation).
      </p>
      <p>
        En échange, nous t’offrons une garantie commerciale de 14 jours après l’achat : si la formation ne te convient pas et que
        tu n’as pas regardé plus d’une leçon, écris à {SOCIETE.email}. Tu es remboursé sous 7 jours, et ton accès est fermé.
      </p>
      <h2>6. Codes promo</h2>
      <p>Un code promo s’utilise au moment de la commande. Il n’est pas cumulable, ni applicable après coup.</p>
      <h2>7. Propriété intellectuelle</h2>
      <p>Les vidéos, textes et ressources restent notre propriété. Ils sont réservés à ton usage personnel.</p>
      <h2>8. Données personnelles</h2>
      <p>Voir notre <a href="/confidentialite">politique de confidentialité</a>.</p>
      <h2>9. Litiges</h2>
      <p>
        Écris-nous d’abord à {SOCIETE.email} : on trouve presque toujours une solution. Si tu es consommateur dans l’Union
        européenne, tu peux aussi recourir gratuitement à un médiateur de la consommation.
      </p>
    </PageLegale>
  );
}
