import Link from 'next/link';
export default function Introuvable() {
  return (
    <main className="page" style={{ textAlign: 'center', paddingTop: '15vh' }}>
      <h1>Page introuvable</h1>
      <p className="muted">Cette page n’existe pas.</p>
      <Link className="btn" href="/espace">Mes formations</Link>
    </main>
  );
}
