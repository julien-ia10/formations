import { Entete } from '@/app/entete';

export const metadata = { title: 'Connexion' };

// Un bouton plutôt qu'une connexion automatique : certains antivirus de messagerie
// « cliquent » les liens et grilleraient le jeton à usage unique.
export default async function Confirmer({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  return (
    <>
      <Entete connecte={false} />
      <main className="page">
        <div className="etroit" style={{ textAlign: 'center' }}>
          <h1>Bon retour !</h1>
          <p className="muted">Un clic et tu retrouves ta formation.</p>
          <form action="/auth/confirmer/valider" method="post" style={{ marginTop: 24 }}>
            <input type="hidden" name="t" value={sp.t || ''} />
            <input type="hidden" name="suite" value={sp.suite || '/espace'} />
            <button className="btn" style={{ width: '100%' }}>Accéder à mon espace</button>
          </form>
        </div>
      </main>
    </>
  );
}
