import Link from 'next/link';
import { dernieresVideos, INSTAGRAM, YOUTUBE } from '@/lib/youtube';
import { produit } from '@/lib/catalogue';
import { infosVente, prixDuJour } from '@/lib/reglages';
import { IconeInstagram, IconeYouTube } from './morceaux';
import { Newsletter } from '@/app/newsletter/formulaire';

export const metadata = { title: { absolute: 'Julien Massey · L’IA qui travaille pour toi' }, robots: { index: false } };
export const revalidate = 3600;

const euros = (c: number) => (c / 100).toLocaleString('fr-FR', { maximumFractionDigits: 0 }) + ' €';
const date = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });

export default async function Accueil() {
  const videos = await dernieresVideos(5);
  const [une, ...autres] = videos;
  const p = produit('claude-360')!;
  const infos = await infosVente(p);
  const prix = prixDuJour(infos);
  const jours = Math.floor((Date.now() - new Date('2024-03-05T00:00:00+01:00').getTime()) / 86400000);

  return (
    <div className="maison">
      <header className="maison-haut">
        <Link href="/accueil" className="maison-nom">Julien Massey</Link>
        <nav>
          <a href={YOUTUBE} target="_blank" rel="noreferrer" aria-label="YouTube"><IconeYouTube /></a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"><IconeInstagram /></a>
          <Link href="/connexion" className="pilule">Espace membre</Link>
        </nav>
      </header>

      <main>
        <section className="maison-heros">
          <div className="maison-texte">
            <p className="signature">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/claude-360/julien.jpg" alt="" width={32} height={32} />
              Julien Massey, créateur IA
            </p>
            <h1>
              Fais travailler l’IA <span className="surligne">à ta place.</span>
            </h1>
            <p className="maison-chapeau">
              Chaque semaine, je teste les nouveaux outils d’IA. Je garde <strong>ceux qui font vraiment gagner du temps</strong>, et je te
              montre comment t’en servir. Sans jargon.
            </p>
            <div className="maison-boutons">
              <Link href="/claude-360/" className="noir">Découvrir Claude 360°</Link>
              <a href={YOUTUBE} target="_blank" rel="noreferrer" className="contour">Mes vidéos</a>
            </div>
            <p className="preuves">
              <span><IconeYouTube /> 40 000 abonnés</span>
              <span>+300 personnes formées</span>
              <span>{jours.toLocaleString('fr-FR')} jours avec Claude</span>
            </p>
          </div>

          {une && (
            <a href={`https://www.youtube.com/watch?v=${une.id}`} target="_blank" rel="noreferrer" className="a-la-une">
              <span className="etiquette">Nouvelle vidéo</span>
              <span className="a-la-une-image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://i.ytimg.com/vi/${une.id}/hqdefault.jpg`} alt="" />
                <span className="lecture-yt" aria-hidden>▶</span>
              </span>
              <strong>{une.titre}</strong>
              <small>{date(une.date)}{une.vues ? ` · ${une.vues.toLocaleString('fr-FR')} vues` : ''}</small>
            </a>
          )}
        </section>

        <section className="maison-formation">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/claude-360/logo.png" alt="" width={180} height={180} />
          <div>
            <p className="petit-titre">Ma formation</p>
            <h2>Claude <span className="surligne">360°</span></h2>
            <p>{p.accroche} 35 leçons, de l’installation à tes premiers agents.</p>
            <p className="maison-prix">
              {infos.prixBarre && infos.prixBarre > prix && <s>{euros(infos.prixBarre)}</s>} <b>{euros(prix)}</b>
              <span>Accès immédiat · Garantie 14 jours</span>
            </p>
            <Link href="/claude-360/" className="noir">Voir le programme</Link>
          </div>
        </section>

        {autres.length > 0 && (
          <section className="maison-videos">
            <div className="maison-titre">
              <h2>À voir aussi</h2>
              <a href={YOUTUBE} target="_blank" rel="noreferrer">Toute la chaîne →</a>
            </div>
            <ol>
              {autres.map((v, i) => (
                <li key={v.id}>
                  <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">
                    <span className="numero">{String(i + 1).padStart(2, '0')}</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" loading="lazy" />
                    <span className="infos">
                      <strong>{v.titre}</strong>
                      <small>{date(v.date)}{v.vues ? ` · ${v.vues.toLocaleString('fr-FR')} vues` : ''}</small>
                    </span>
                    <span className="aller" aria-hidden>↗</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="maison-moi">
          <h2>Plus de <span className="surligne">{jours.toLocaleString('fr-FR')} jours</span> avec Claude.</h2>
          <p>
            J’ai ouvert Claude pour la première fois le 5 mars 2024. Depuis, je m’en sers tous les jours : pour écrire, chercher,
            automatiser et coder. J’ai cofondé une agence IA, formé plus de 300 personnes, et je partage tout ce que je teste sur
            YouTube.
          </p>
          <p><strong>Ma règle : l’IA doit te faire gagner du temps, pas t’en faire perdre.</strong></p>
        </section>

        <section className="maison-nl">
          <div>
            <h2>Le meilleur de l’IA, chaque semaine.</h2>
            <p>Ma newsletter gratuite : les outils qui valent le coup, en 5 minutes de lecture.</p>
          </div>
          <Newsletter bouton="Je m’abonne" />
        </section>
      </main>

      <footer className="maison-pied">
        <span>© {new Date().getFullYear()} Julien Massey</span>
        <span>
          <Link href="/cgv">CGV</Link> · <Link href="/confidentialite">Confidentialité</Link> · <Link href="/mentions-legales">Mentions légales</Link>
        </span>
        <span className="maison-reseaux">
          <a href={YOUTUBE} target="_blank" rel="noreferrer">YouTube</a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a>
        </span>
      </footer>
    </div>
  );
}
