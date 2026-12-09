import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Entete } from '@/app/entete';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { choisirMdp } from './actions';

export const metadata = { title: 'Mon compte' };
export const dynamic = 'force-dynamic';

const ERREURS: Record<string, string> = {
  court: 'Choisis au moins 8 caractères.',
  different: 'Les deux mots de passe ne sont pas identiques.',
  faible: 'Ce mot de passe est trop facile à deviner. Choisis-en un autre.',
  reconnexion: 'Pour des raisons de sécurité, reconnecte-toi puis recommence.',
  echec: 'L’enregistrement a échoué. Réessaie, ou écris à bonjour@julienmassey.com.',
};

export default async function Compte({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const user = await utilisateurConnecte();
  if (!user) redirect('/connexion?suite=/compte');
  return (
    <>
      <Entete connecte sansBandeau />
      <main className="page">
        <div className="etroit">
          <h1>{sp.suite ? 'Bienvenue !' : 'Mon compte'}</h1>
          <p className="muted">
            Connecté avec <strong>{user.email}</strong>.
          </p>
          {sp.ok ? (
            <div className="ok" role="status">
              <strong>C’est enregistré.</strong> La prochaine fois, connecte-toi avec ton e-mail et ce mot de passe.
              <p style={{ margin: '12px 0 0' }}>
                <Link href="/espace">Aller à mes formations</Link>
              </p>
            </div>
          ) : (
            <form action={choisirMdp} className="carte" style={{ marginTop: 24 }}>
              {sp.suite && <input type="hidden" name="suite" value={sp.suite} />}
              {sp.nouveau && <input type="hidden" name="nouveau" value="1" />}
              <h2 style={{ fontSize: 20, marginTop: 0 }}>{sp.oubli ? 'Choisis ton nouveau mot de passe' : sp.nouveau ? 'Crée ton mot de passe' : 'Mot de passe'}</h2>
              <p className="muted" style={{ marginTop: 0, fontSize: 15 }}>
                {sp.nouveau
                  ? 'Dernière étape avant ta formation. Tu te connecteras avec ton e-mail et ce mot de passe. 8 caractères minimum.'
                  : 'Pour te reconnecter avec ton e-mail et ce mot de passe. 8 caractères minimum.'}
              </p>
              {sp.erreur && <p style={{ color: 'var(--orange)', marginTop: 0 }}>{ERREURS[sp.erreur] ?? ERREURS.echec}</p>}
              <label htmlFor="mdp">Nouveau mot de passe</label>
              <input id="mdp" name="mdp" type="password" required minLength={8} autoComplete="new-password" />
              <label htmlFor="mdp2">Encore une fois</label>
              <input id="mdp2" name="mdp2" type="password" required minLength={8} autoComplete="new-password" />
              <button className="btn" style={{ width: '100%', marginTop: 4 }}>{sp.suite ? 'Enregistrer et accéder à ma formation' : 'Enregistrer'}</button>
            </form>
          )}
        </div>
      </main>
    </>
  );
}
