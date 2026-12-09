import Link from 'next/link';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { aUnMdp } from '@/lib/acces';
import { APERCU } from '@/lib/apercu';

export async function Entete({ connecte, sansBandeau }: { connecte: boolean; sansBandeau?: boolean }) {
  // Tant que l'élève n'a pas de mot de passe, un bandeau en haut l'invite à en créer un.
  const user = connecte && !sansBandeau && !APERCU ? await utilisateurConnecte() : null;
  const bandeau = Boolean(user) && !aUnMdp(user as { user_metadata?: Record<string, unknown> });
  return (
    <>
      {bandeau && (
        <div className="bandeau-mdp" role="status">
          <div>
            <span>Crée ton mot de passe pour retrouver ta formation à tout moment.</span>
            <Link href="/compte?nouveau=1">Créer mon mot de passe →</Link>
          </div>
        </div>
      )}
      <header className="haut">
        <Link href={connecte ? '/espace' : '/'} className="marque">
          Julien <em>Massey</em>
        </Link>
        <nav>
          {connecte ? (
            <>
              <Link href="/espace" className="large">Mes formations</Link>
              <Link href="/compte">Mon compte</Link>
              <form action="/deconnexion" method="post" style={{ display: 'inline' }}>
                <button style={{ all: 'unset', cursor: 'pointer' }}>Se déconnecter</button>
              </form>
            </>
          ) : (
            <Link href="/connexion">Se connecter</Link>
          )}
        </nav>
      </header>
    </>
  );
}
