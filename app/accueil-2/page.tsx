import Link from 'next/link';
import { dernieresVideos, YOUTUBE } from '@/lib/youtube';
import { Haut, Pied, Videos } from '@/app/accueil/morceaux';
import { Newsletter } from '@/app/newsletter/formulaire';

export const metadata = { title: 'Julien Massey · Version 2', robots: { index: false } };
export const revalidate = 3600;

export default async function Accueil2() {
  const videos = await dernieresVideos(3);
  return (
    <div className="accueil v2">
      <Haut />
      <main>
        <section className="heros">
          <div>
            <p className="surtitre">Julien Massey · Créateur IA</p>
            <h1><span className="nowrap">L’IA, sans jargon.</span> <em>Pour travailler moins, et mieux.</em></h1>
            <p className="chapeau">
              Chaque semaine, je teste les nouveaux outils d’IA pour toi. Je garde ce qui marche vraiment, et je te montre comment
              t’en servir dès ce soir.
            </p>
            <div className="heros-actions">
              <Link href="/claude-360/" className="btn">Découvrir Claude 360°</Link>
              <a href={YOUTUBE} target="_blank" rel="noreferrer" className="btn secondaire">Voir mes vidéos</a>
            </div>
            <p className="chiffres gauche">
              <span><b>40K</b> sur YouTube</span>
              <span><b>6 000+</b> lecteurs</span>
              <span><b>+300</b> formés</span>
            </p>
          </div>
          <div className="heros-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/claude-360/video-apercu.jpg" alt="Julien Massey dans son bureau" />
          </div>
        </section>

        <section className="histoire">
          <h2>Mon histoire, en 3 dates</h2>
          <ol>
            <li>
              <b>Mars 2024</b>
              <p>J’ouvre Claude pour la première fois. Je ne l’ai plus jamais fermé : écrire, chercher, automatiser, coder.</p>
            </li>
            <li>
              <b>Depuis</b>
              <p>Je partage tout ce que je teste sur YouTube. 40 000 personnes suivent la chaîne aujourd’hui.</p>
            </li>
            <li>
              <b>Aujourd’hui</b>
              <p>Plus de 300 personnes formées, une agence IA cofondée, et une conviction : l’IA doit te faire gagner du temps, pas t’en faire perdre.</p>
            </li>
          </ol>
        </section>

        <section className="produit-vedette">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/claude-360/logo.png" alt="" width={140} height={140} />
          <div>
            <p className="surtitre">Ma formation</p>
            <h2>Claude 360°</h2>
            <p>Maîtrise TOUT Claude comme le top 1 % et fais-le travailler à ta place. 35 leçons, de l’installation aux agents.</p>
            <Link href="/claude-360/" className="btn">Voir la formation</Link>
          </div>
        </section>

        <section className="bloc-videos">
          <div className="bloc-titre-accueil">
            <h2>Sur la chaîne cette semaine</h2>
            <a href={YOUTUBE} target="_blank" rel="noreferrer">Toute la chaîne →</a>
          </div>
          <Videos videos={videos} />
        </section>

        <section className="bande-nl">
          <div>
            <h2>La newsletter</h2>
            <p>Le meilleur de l’IA de la semaine, en 5 minutes de lecture. Gratuit, sans spam.</p>
          </div>
          <Newsletter bouton="Je la reçois" />
        </section>

      </main>
      <Pied />
    </div>
  );
}
