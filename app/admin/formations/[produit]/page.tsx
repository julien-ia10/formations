import Link from 'next/link';
import { notFound } from 'next/navigation';
import { numeroModule, produit, videoDe } from '@/lib/catalogue';
import { formation } from '@/lib/contenu';
import { EnTete } from '../../tuile';
import { Confirmer } from '../confirmer';
import {
  ajouterLecon, ajouterModule, deplacerLecon, deplacerModule, renommerModule, supprimerLecon, supprimerModule,
} from '../actions';

export const metadata = { title: 'Modifier la formation' };

export default async function EditeurFormation({ params, searchParams }: { params: Promise<{ produit: string }>; searchParams: Promise<Record<string, string>> }) {
  const { produit: slug } = await params;
  const sp = await searchParams;
  const base = produit(slug);
  if (!base) notFound();
  const p = await formation(base);
  const cache = (n: string, v: string | number) => <input type="hidden" name={n} value={v} />;

  return (
    <>
      <EnTete titre={p.nom} sous="Renomme, réordonne, ajoute ou supprime. Clique sur une leçon pour changer sa vidéo et son texte.">
        <Link className="btn secondaire petit" href={`/espace/${slug}`} target="_blank">Voir comme un élève ↗</Link>
      </EnTete>
      <p className="muted petit-texte"><Link href="/admin/formations">← Toutes les formations</Link></p>
      {sp.erreur && <p className="code-ko" role="alert">{sp.erreur}</p>}

      {p.modules.map((m, mi) => (
        <section key={mi} className="admin-bloc module-edit">
          <div className="module-tete">
            <span className="numero">{numeroModule(p.modules, mi)}</span>
            <form action={renommerModule} className="module-nom">
              {cache('produit', slug)}{cache('module', mi)}
              <input name="titre" defaultValue={m.titre} aria-label="Nom du module" className="champ-titre" required />
              <input name="resultat" defaultValue={m.resultat ?? ''} placeholder="Résultat du module (optionnel)" aria-label="Résultat" />
              <button className="btn secondaire petit">Enregistrer</button>
            </form>
            <div className="fleches">
              <form action={deplacerModule}>{cache('produit', slug)}{cache('module', mi)}{cache('sens', 'haut')}
                <button className="fleche" disabled={mi === 0} aria-label="Monter le module">↑</button></form>
              <form action={deplacerModule}>{cache('produit', slug)}{cache('module', mi)}{cache('sens', 'bas')}
                <button className="fleche" disabled={mi === p.modules.length - 1} aria-label="Descendre le module">↓</button></form>
              <form action={supprimerModule}>{cache('produit', slug)}{cache('module', mi)}
                <Confirmer message={`Supprimer le module « ${m.titre} » ?`} className="fleche danger">✕</Confirmer></form>
            </div>
          </div>

          <ol className="lecons-edit">
            {m.lecons.map((l, li) => {
              const premier = mi === 0 && li === 0;
              const dernier = mi === p.modules.length - 1 && li === m.lecons.length - 1;
              return (
                <li key={l.slug}>
                  <div className="fleches">
                    <form action={deplacerLecon}>{cache('produit', slug)}{cache('lecon', l.slug)}{cache('sens', 'haut')}
                      <button className="fleche" disabled={premier} aria-label="Monter">↑</button></form>
                    <form action={deplacerLecon}>{cache('produit', slug)}{cache('lecon', l.slug)}{cache('sens', 'bas')}
                      <button className="fleche" disabled={dernier} aria-label="Descendre">↓</button></form>
                  </div>
                  <Link href={`/admin/formations/${slug}/${l.slug}`} className="lecon-nom">{l.titre}</Link>
                  <span className="infos">
                    {l.duree && <span className="muted">{l.duree}</span>}
                    <span className={`pastille ${videoDe(slug, l) ? 'client' : 'alerte'}`}>{videoDe(slug, l) ? 'vidéo' : 'sans vidéo'}</span>
                    {(l.contenu || l.texte) && <span className="pastille">texte</span>}
                  </span>
                  <Link href={`/admin/formations/${slug}/${l.slug}`} className="lien">Modifier</Link>
                  <form action={supprimerLecon}>{cache('produit', slug)}{cache('lecon', l.slug)}
                    <Confirmer message={`Supprimer la leçon « ${l.titre} » ? Son texte sera perdu.`}>Supprimer</Confirmer></form>
                </li>
              );
            })}
          </ol>
          <form action={ajouterLecon} className="ajout-ligne">
            {cache('produit', slug)}{cache('module', mi)}
            <input name="titre" placeholder="Titre de la nouvelle leçon" aria-label="Titre de la nouvelle leçon" required />
            <button className="btn secondaire petit">+ Ajouter une leçon</button>
          </form>
        </section>
      ))}

      <section className="admin-bloc">
        <h2>Nouveau module</h2>
        <form action={ajouterModule} className="ajout-ligne">
          {cache('produit', slug)}
          <input name="titre" placeholder="Nom du module" aria-label="Nom du module" required />
          <button className="btn petit">+ Ajouter le module</button>
        </form>
      </section>
    </>
  );
}
