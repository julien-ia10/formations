import Link from 'next/link';
import { dernieresVideos, INSTAGRAM, YOUTUBE } from '@/lib/youtube';
import { Haut, IconeInstagram, IconeYouTube, Pied, Videos } from '@/app/accueil/morceaux';
import { Newsletter } from '@/app/newsletter/formulaire';

export const metadata = { title: 'Julien Massey · Version 1', robots: { index: false } };
export const revalidate = 3600;

export default async function Accueil1() {
  const videos = await dernieresVideos(6);
  return (
    <div className="accueil v1">
      <Haut />
      <main>
        <section className="carte-visite">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/claude-360/julien.jpg" alt="Julien Massey" width={112} height={112} className="avatar" />
          <h1>Julien <em>Massey</em></h1>
          <p className="bio">
            <strong>J’utilise l’IA tous les jours depuis 2024.</strong> Je t’apprends à la faire travailler pour toi : simplement,
            sans jargon, avec des méthodes testées. <strong>+300 personnes formées.</strong>
          </p>
          <p className="chiffres">
            <span><b>40K</b> YouTube</span>
            <span><b>6 000+</b> Newsletter</span>
            <span><b>3 200</b> Communauté</span>
          </p>
        </section>

        <section className="cartes-liens">
          <Link href="/claude-360/" className="carte-lien">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/claude-360/logo.png" alt="" width={48} height={48} className="pastille-icone image" />
            <span className="fleche" aria-hidden>→</span>
            <strong><u>Claude 360°</u></strong>
            <small>Ma formation pour maîtriser tout Claude et le faire travailler à ta place.</small>
          </Link>
          <a href={YOUTUBE} target="_blank" rel="noreferrer" className="carte-lien">
            <span className="pastille-icone rouge"><IconeYouTube /></span>
            <span className="fleche" aria-hidden>→</span>
            <strong><u>La chaîne YouTube</u></strong>
            <small>Les nouveautés de l’IA, testées pour toi, chaque semaine.</small>
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="carte-lien">
            <span className="pastille-icone rose"><IconeInstagram /></span>
            <span className="fleche" aria-hidden>→</span>
            <strong><u>Instagram</u></strong>
            <small>Les astuces rapides et les coulisses.</small>
          </a>
          <div className="carte-lien nl-carte">
            <span className="pastille-icone ambre" aria-hidden>✉</span>
            <strong><u>La newsletter</u></strong>
            <small>Le meilleur de l’IA de la semaine, dans ta boîte mail. Gratuit.</small>
            <Newsletter />
          </div>
        </section>

        <section className="bloc-videos">
          <div className="bloc-titre-accueil">
            <h2>Mes dernières vidéos</h2>
            <a href={YOUTUBE} target="_blank" rel="noreferrer">Toute la chaîne →</a>
          </div>
          <Videos videos={videos} />
        </section>
      </main>
      <Pied />
    </div>
  );
}
