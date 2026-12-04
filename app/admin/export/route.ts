import { NextResponse, type NextRequest } from 'next/server';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { estAdmin } from '@/lib/admin';
import { lireContacts, lireVentes, depuis } from '@/lib/admin/donnees';
import { produit } from '@/lib/catalogue';

export const dynamic = 'force-dynamic';

function csv(lignes: (string | number | null | undefined)[][]) {
  const cellule = (v: string | number | null | undefined) => {
    let s = v == null ? '' : String(v);
    if (/^[=+\-@]/.test(s)) s = `'${s}`; // pas de formule dans Excel
    return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return '﻿' + lignes.map((l) => l.map(cellule).join(';')).join('\n');
}

export async function GET(req: NextRequest) {
  const user = await utilisateurConnecte();
  if (!user || !estAdmin(user.email)) return new NextResponse('Non autorisé', { status: 403 });
  const q = req.nextUrl.searchParams;
  const jour = new Date().toISOString().slice(0, 10);
  let contenu: string, nom: string;
  if (q.get('type') === 'audience') {
    const [contacts, ventes] = await Promise.all([lireContacts(), lireVentes()]);
    const clients = new Set(ventes.filter((v) => v.statut === 'actif').map((v) => v.email));
    const f = q.get('f');
    const liste = contacts.filter((c) => (f === 'clients' ? clients.has(c.email) : f === 'prospects' ? !clients.has(c.email) : true));
    contenu = csv([
      ['email', 'prenom', 'inscrit_le', 'client', 'produit'],
      ...liste.map((c) => [c.email, c.prenom, c.cree_le, clients.has(c.email) ? 'oui' : 'non', c.produit]),
    ]);
    nom = `audience-${jour}.csv`;
  } else {
    const p = Number(q.get('p')) || 3650;
    const ventes = depuis(await lireVentes(), p);
    contenu = csv([
      ['date', 'email', 'nom', 'pays', 'produit', 'montant_eur', 'remise_eur', 'code', 'statut', 'paiement_stripe'],
      ...ventes.map((v) => [v.cree_le, v.email, v.nom, v.pays, produit(v.produit)?.nom ?? (v.produit.startsWith('offre-') ? 'Upsell' : v.produit), (v.montant / 100).toFixed(2).replace('.', ','), (v.remise / 100).toFixed(2).replace('.', ','), v.coupon, v.statut, v.stripe_paiement]),
    ]);
    nom = `ventes-${jour}.csv`;
  }
  return new NextResponse(contenu, {
    headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="${nom}"`, 'cache-control': 'no-store' },
  });
}
