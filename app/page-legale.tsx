import Link from 'next/link';

export function PageLegale({ titre, maj, children }: { titre: string; maj: string; children: React.ReactNode }) {
  return (
    <>
      <header className="haut">
        <Link href="/" className="marque">Julien <em>Massey</em></Link>
      </header>
      <main className="page legal">
        <h1>{titre}</h1>
        <p className="muted">Dernière mise à jour : {maj}</p>
        {children}
        <p className="muted" style={{ marginTop: 40, fontSize: 14 }}>
          <Link href="/cgv">Conditions de vente</Link> · <Link href="/confidentialite">Confidentialité</Link> ·{' '}
          <Link href="/mentions-legales">Mentions légales</Link>
        </p>
      </main>
    </>
  );
}
