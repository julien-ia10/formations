import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Entete } from '@/app/entete';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { demanderLien, seConnecterMdp } from './actions';
import { APERCU } from '@/lib/apercu';

export const metadata = { title: 'Connexion' };

const rouge = { color: 'var(--orange)', marginTop: 0 } as const;

// Deux façons d'entrer : e-mail + mot de passe (par défaut), ou lien reçu par e-mail
// (première connexion, mot de passe oublié).
export default async function Connexion({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  if (!APERCU && (await utilisateurConnecte())) redirect(sp.suite?.startsWith('/') && !sp.suite.startsWith('//') ? sp.suite : '/espace');
  const lien = sp.mode === 'lien' || sp.mode === 'oubli' || ['envoi', 'expire', 'lien', 'email'].includes(sp.erreur || '');
  const oubli = sp.mode === 'oubli';
  const avec = (extra: Record<string, string>) => {
    const p = new URLSearchParams();
    if (sp.email) p.set('email', sp.email);
    if (sp.suite) p.set('suite', sp.suite);
    for (const [k, v] of Object.entries(extra)) p.set(k, v);
    const s = p.toString();
    return `/connexion${s ? `?${s}` : ''}`;
  };

  return (
    <>
      <Entete connecte={false} />
      <main className="page">
        <div className="etroit">
          <h1>{oubli ? 'Mot de passe oublié' : 'Accède à tes formations'}</h1>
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
                <Link href="/connexion">Retour à la connexion</Link>
              </p>
            </div>
          ) : lien ? (
            <>
              <p className="muted">
                {oubli
                  ? 'Entre ton e-mail. Tu reçois un lien qui te connecte, puis tu choisis un nouveau mot de passe.'
                  : 'Entre l’e-mail utilisé lors de ton achat. Tu reçois un lien qui te connecte en 1 clic.'}
              </p>
              <form action={demanderLien} className="carte" style={{ marginTop: 24 }}>
                <input type="hidden" name="suite" value={oubli ? '/compte?nouveau=1' : sp.suite || '/espace'} />
                {sp.erreur === 'email' && <p style={rouge}>Cette adresse e-mail ne semble pas valide.</p>}
                {sp.erreur === 'envoi' && <p style={rouge}>L’envoi a échoué. Réessaie dans une minute.</p>}
                {sp.erreur === 'expire' && <p style={rouge}>Ce lien d’accès a plus de 14 jours. Reçois-en un nouveau en 1 clic.</p>}
                {sp.erreur === 'lien' && <p style={rouge}>Ce lien a expiré ou a déjà servi. Demande un nouveau lien.</p>}
                <label htmlFor="email">Ton e-mail</label>
                <input id="email" name="email" type="email" required autoComplete="email" defaultValue={sp.email || ''} placeholder="toi@exemple.com" />
                <button className="btn" style={{ width: '100%' }}>{oubli ? 'Recevoir mon lien' : 'Recevoir mon lien de connexion'}</button>
              </form>
              <p style={{ fontSize: 15, marginTop: 16, textAlign: 'center' }}>
                <Link href={avec({})}>J’ai un mot de passe</Link>
              </p>
            </>
          ) : (
            <>
              <p className="muted">Connecte-toi avec l’e-mail de ton achat.</p>
              <form action={seConnecterMdp} className="carte" style={{ marginTop: 24 }}>
                {sp.suite && <input type="hidden" name="suite" value={sp.suite} />}
                {sp.erreur === 'mdp' && (
                  <p style={rouge}>
                    E-mail ou mot de passe incorrect. Pas encore de mot de passe ? <Link href={avec({ mode: 'lien' })}>Reçois un lien par e-mail</Link>.
                  </p>
                )}
                <label htmlFor="email">Ton e-mail</label>
                <input id="email" name="email" type="email" required autoComplete="email" defaultValue={sp.email || ''} placeholder="toi@exemple.com" />
                <label htmlFor="mdp">Mot de passe</label>
                <input id="mdp" name="mdp" type="password" required autoComplete="current-password" />
                <button className="btn" style={{ width: '100%' }}>Se connecter</button>
                <p style={{ fontSize: 14, margin: '14px 0 0', textAlign: 'right' }}>
                  <Link href={avec({ mode: 'oubli' })}>Mot de passe oublié ?</Link>
                </p>
              </form>
              <p style={{ fontSize: 15, marginTop: 16, textAlign: 'center' }}>
                Première connexion ? <Link href={avec({ mode: 'lien' })}>Reçois un lien par e-mail</Link>
              </p>
            </>
          )}
          <p className="muted" style={{ fontSize: 14, marginTop: 24 }}>
            Un souci ? Écris à <a href="mailto:bonjour@julienmassey.com">bonjour@julienmassey.com</a>.
          </p>
        </div>
      </main>
    </>
  );
}
