import { notFound, redirect } from 'next/navigation';
import { ressource } from '@/lib/ressources';
import { cleValable } from '@/lib/lien-ressource';
import { nettoyerHtml } from '@/lib/contenu';
import { TexteRiche } from '@/app/espace/[produit]/[lecon]/texte-riche';

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ cle?: string | string[] }> };

export async function generateMetadata({ params }: Props) {
  return { title: ressource((await params).slug)?.nom };
}

// La ressource elle-même, ouverte depuis l'e-mail.
export default async function Acces({ params, searchParams }: Props) {
  const r = ressource((await params).slug);
  if (!r) notFound();
  if (!cleValable(r.slug, String((await searchParams).cle ?? ''))) redirect(`/gratuit/${r.slug}`);
  return (
    <main className="ressource">
      <p className="signature">
        <img src="/claude-360/julien.jpg" alt="" width={40} height={40} />
        Julien Massey
      </p>
      <h1>{r.nom}</h1>
      <TexteRiche html={nettoyerHtml(r.contenu)} />
    </main>
  );
}
