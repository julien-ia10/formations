import Link from 'next/link';
import { Entete } from '@/app/entete';
import { renvoyer } from './actions';
import { commande } from './commande';

export const metadata = { title: 'Merci !' };
export const dynamic = 'force-dynamic';

export default async function Envoye({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const c = await commande(sp.session || '');
  // Vidéo « tu viens d'acheter » (Vimeo « id?h=hash »), la même pour toutes les formations.
  const video = (process.env.VIDEO_MERCI || '').trim();
  return (
    <>
      <Entete connecte={false} />
      <main className="page">
        <div className="etroit" style={{ textAlign: 'center' }}>
          {video ? (
            <div style={{ position: 'relative', paddingTop: '56.25%', borderRadius: 16, overflow: 'hidden', marginBottom: 24 }}>
              <iframe
                src={`https://player.vimeo.com/video/${video}${video.includes('?') ? '&' : '?'}autoplay=1&title=0&byline=0&portrait=0`}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="Merci !"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
              />
            </div>
          ) : (
            <p style={{ fontSize: 48, margin: '0 0 8px' }} aria-hidden>📬</p>
          )}
          <h1>Merci, c’est validé !</h1>
          <p style={{ fontSize: 18 }}>
            Ton accès vient d’arriver dans ta boîte mail
            {c ? (
              <>
                {' '}: <strong>{c.email}</strong>
              </>
            ) : null}
            .
          </p>
          <div className="carte" style={{ textAlign: 'left', marginTop: 24 }}>
            <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8 }}>
              <li>Ouvre l’e-mail « Merci…, voici l’accès à ta formation ».</li>
              <li>Clique sur « Accéder à la formation ».</li>
              <li>Pas encore de compte chez moi ? Crée simplement ton mot de passe.</li>
              <li>Ta formation s’ouvre directement.</li>
            </ol>
            <p className="muted" style={{ fontSize: 14, margin: '16px 0 0' }}>
              Rien reçu après 2 minutes ? Regarde dans les spams ou l’onglet « Promotions ».
            </p>
          </div>
          {c && (
            <form action={renvoyer} style={{ marginTop: 20 }}>
              <input type="hidden" name="session" value={sp.session} />
              {sp.renvoi === 'ok' && <p className="ok" role="status" style={{ textAlign: 'left' }}>C’est renvoyé. Regarde ta boîte mail.</p>}
              {sp.renvoi === 'attends' && <p className="muted">Attends une minute avant de le renvoyer encore.</p>}
              {sp.renvoi === 'ko' && <p style={{ color: 'var(--orange)' }}>Le renvoi n’a pas marché. Écris-moi à bonjour@julienmassey.com.</p>}
              <button className="btn secondaire" style={{ width: '100%' }}>Renvoyer l’e-mail</button>
            </form>
          )}
          <p className="muted" style={{ fontSize: 14, marginTop: 24 }}>
            Mauvaise adresse ? Écris à <a href="mailto:bonjour@julienmassey.com">bonjour@julienmassey.com</a>.{' '}
            Déjà un mot de passe ? <Link href="/connexion">Connecte-toi</Link>.
          </p>
        </div>
      </main>
    </>
  );
}
