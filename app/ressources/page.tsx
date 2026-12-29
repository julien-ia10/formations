import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { imageDe, RESSOURCES } from '@/lib/ressources';
import { parMot } from '@/lib/recherche-ressources';
import { Recherche } from './recherche';

const description = 'Tape le mot entendu dans la vidéo et reçois la ressource gratuite par mail.';

export const metadata: Metadata = {
  title: 'Mes ressources gratuites',
  description,
  openGraph: { title: 'Les ressources gratuites de Julien Massey', description, images: ['/claude-360/julien.jpg'] },
};

// Page « lien en bio » (TikTok, YouTube) : toutes les ressources, avec une recherche par mot-clé.
// /ressources?mot=JARVIS ouvre directement la bonne ressource.
export default async function Ressources({ searchParams }: { searchParams: Promise<{ mot?: string | string[] }> }) {
  const { mot } = await searchParams;
  const texte = typeof mot === 'string' ? mot.slice(0, 60) : '';
  const trouvee = parMot(RESSOURCES, texte);
  if (trouvee) redirect(`/gratuit/${trouvee.slug}`);
  return (
    <main className="bio">
      <p className="signature">
        <img src="/claude-360/julien.jpg" alt="" width={40} height={40} />
        Julien Massey
      </p>
      <h1>Tape le mot de <span className="surligne">la vidéo</span></h1>
      <p className="bio-accroche">Tu trouves la ressource, tu la reçois gratuitement par mail.</p>
      <Recherche
        depart={texte}
        ressources={RESSOURCES.map((r) => ({
          slug: r.slug,
          nom: r.nom,
          mots: r.mots,
          bouton: r.bouton ?? 'Recevoir la ressource',
          image: imageDe(r)?.replace('/maxresdefault.jpg', '/mqdefault.jpg'), // petite version pour les miniatures YouTube
        }))}
      />
    </main>
  );
}
