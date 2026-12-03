import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Entete } from '@/app/entete';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { demanderLien } from './actions';
import { APERCU } from '@/lib/apercu';

export const metadata = { title: 'Connexion' };

export default async function Connexion({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  if (!APERCU && (await utilisateurConnecte())) redirect(sp.suite?.startsWith('/') && !sp.suite.startsWith('//') ? sp.suite : '/espace');
  return (
    <>
      <Entete connecte={false} />
      <main className="page">
        <div className="etroit">
          <h1>Accède à tes formations</h1>
          <p className="muted">Entre l’e-mail utilisé lors de ton achat. Tu reçois un lien de connexion. Pas de mot de passe.</p>
          {sp.attente && (
            <div className="ok" role="status" style={{ marginBottom: 16 }}>
              <strong>Merci pour ton achat !</strong> Ton accès arrive par e-mail dans quelques minutes. Tu peux aussi demander ton lien
              ci-dessous.
            </div>
          )}
          {sp.envoye ? (
            <div className="ok" role="status">
              <strong>C’est parti.</strong> Si <strong>{sp.envoye}</strong> a acheté une formation, un lien vient d’arriver dans ta
              boîte mail. Regarde aussi dans les spams ou « Promotions ».
              <p style={{ margin: '12px 0 0' }}>
                <Link href="/connexion">Utiliser une autre adresse</Link>
              </p>
            </div>
          ) : (
            <form action={demanderLien} className="carte" style={{ marginTop: 24 }}>
              {sp.suite && <input type="hidden" name="suite" value={sp.suite} />}
              {sp.erreur === 'email' && <p style={{ color: 'var(--orange)', marginTop: 0 }}>Cette adresse e-mail ne semble pas valide.</p>}
              {sp.erreur === 'envoi' && <p style={{ color: 'var(--orange)', marginTop: 0 }}>L’envoi a échoué. Réessaie dans une minute.</p>}
              {sp.erreur === 'expire' && (
                <p style={{ color: 'var(--orange)', marginTop: 0 }}>Ce lien d’accès a plus de 14 jours. Reçois-en un nouveau en 1 clic.</p>
              )}
              {sp.erreur === 'lien' && (
                <p style={{ color: 'var(--orange)', marginTop: 0 }}>Ce lien a expiré ou a déjà servi. Demande un nouveau lien.</p>
              )}
              <label htmlFor="email">Ton e-mail</label>
              <input id="email" name="email" type="email" required autoComplete="email" defaultValue={sp.email || ''} placeholder="toi@exemple.com" />
              <button className="btn" style={{ width: '100%' }}>Recevoir mon lien de connexion</button>
            </form>
          )}
          <p className="muted" style={{ fontSize: 14, marginTop: 24 }}>
            Un souci ? Écris à <a href="mailto:bonjour@julienmassey.com">bonjour@julienmassey.com</a>.
          </p>
        </div>
      </main>
    </>
  );
}
