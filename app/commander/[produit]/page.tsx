import { notFound } from 'next/navigation';
import Link from 'next/link';
import { produit as trouverProduit } from '@/lib/catalogue';
import { infosVente, prixDuJour } from '@/lib/reglages';
import { APERCU } from '@/lib/apercu';
import { Formulaire, type OffreAffichee } from './formulaire';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ produit: string }> }) {
  const p = trouverProduit((await params).produit);
  return { title: p ? `Commander ${p.nom}` : 'Commander' };
}

export default async function Commander({
  params,
  searchParams,
}: {
  params: Promise<{ produit: string }>;
  searchParams: Promise<Record<string, string>>;
}) {
  const { produit: slug } = await params;
  const sp = await searchParams;
  const p = trouverProduit(slug);
  if (!p) notFound();
  const infos = await infosVente(p);
  const prix = prixDuJour(infos);
  const barre = infos.prixBarre && infos.prixBarre > prix ? infos.prixBarre : undefined;

  let offres: OffreAffichee[] = (p.offresEnPlus ?? []).flatMap((o) => {
    const q = trouverProduit(o.produit);
    return q ? [{ produit: o.produit, nom: q.nom, texte: o.texte, prix: o.prix, prixNormal: q.prix, badge: o.badge, image: q.image }] : [];
  });
  // Aperçu seulement : une offre d'exemple pour voir le rendu des cases à cocher.
  if (APERCU && offres.length === 0) {
    offres = [
      { produit: 'exemple', nom: 'Exemple d’offre en plus', texte: 'Ici, ta future formation à prix réduit, en un clic, sans repasser par le paiement.', prix: 4700, prixNormal: 9700, badge: '-50 %', image: '/claude-360/claude-logo.png' },
    ];
  }

  return (
    <div className="commande-fond">
      <header className="commande-haut">
        <Link href={p.pageVente} className="auteur">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/claude-360/julien.jpg" alt="" width={36} height={36} />
          <span>Julien Massey</span>
        </Link>
      </header>
      <main className="commande">
        {!infos.enVente ? (
          <div className="commande-carte">
            <h1>Bientôt disponible</h1>
            <p className="muted">{p.nom} n’est pas en vente pour le moment.</p>
          </div>
        ) : (
          <Formulaire
            slug={p.slug}
            nom={p.nom}
            image={p.image}
            prix={prix}
            prixBarre={barre}
            offres={offres}
            codeInitial={sp.code || ''}
          />
        )}
      </main>
    </div>
  );
}
