import Link from 'next/link';

export function Entete({ connecte }: { connecte: boolean }) {
  return (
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
  );
}
