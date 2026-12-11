'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { exigerAdmin } from '@/lib/admin';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { normaliserCode } from '@/lib/coupons';
import { produit } from '@/lib/catalogue';
import { APERCU } from '@/lib/apercu';
import { accorderAcces } from '@/lib/acces';

function centimes(v: FormDataEntryValue | null) {
  const n = Number(String(v ?? '').replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : null;
}
// Date du formulaire (jour, heure de Paris) -> fin de journée.
function finDeJour(v: FormDataEntryValue | null) {
  const s = String(v ?? '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  return new Date(`${s}T23:59:59+01:00`).toISOString();
}

export async function creerCoupon(form: FormData) {
  await exigerAdmin();
  const code = normaliserCode(String(form.get('code') || ''));
  const type = form.get('type') === 'euros' ? 'euros' : 'pourcent';
  const brut = String(form.get('valeur') || '').replace(',', '.');
  const valeur = type === 'euros' ? centimes(brut) : Math.round(Number(brut));
  const prod = String(form.get('produit') || '');
  const limiteBrute = String(form.get('limite') || '').trim();
  const limite = form.get('illimite') === 'on' || !limiteBrute ? null : Math.max(1, Math.round(Number(limiteBrute)));
  const expire = form.get('sansFin') === 'on' ? null : finDeJour(form.get('expire'));

  const erreur = (m: string) => redirect(`/admin/coupons?erreur=${encodeURIComponent(m)}`);
  if (!/^[A-Z0-9_-]{3,30}$/.test(code)) erreur('Le code doit faire 3 à 30 caractères : lettres, chiffres, - ou _.');
  if (!valeur || valeur <= 0 || (type === 'pourcent' && valeur > 100)) erreur('La réduction n’est pas valable.');
  if (prod && !produit(prod)) erreur('Produit inconnu.');
  if (limite !== null && !Number.isFinite(limite)) erreur('La limite doit être un nombre.');

  if (!APERCU) {
    const { error } = await supabaseAdmin().from('coupons').insert({ code, produit: prod || null, type, valeur, limite, expire_le: expire });
    if (error) erreur(error.code === '23505' ? 'Ce code existe déjà.' : 'Enregistrement impossible.');
  }
  revalidatePath('/admin/coupons');
  redirect(`/admin/coupons?cree=${code}`);
}

export async function basculerCoupon(form: FormData) {
  await exigerAdmin();
  const code = normaliserCode(String(form.get('code') || ''));
  const actif = form.get('actif') === '1';
  if (!APERCU) await supabaseAdmin().from('coupons').update({ actif }).eq('code', code);
  revalidatePath('/admin/coupons');
}

export async function supprimerCoupon(form: FormData) {
  await exigerAdmin();
  const code = normaliserCode(String(form.get('code') || ''));
  if (!APERCU) await supabaseAdmin().from('coupons').delete().eq('code', code).eq('utilises', 0);
  revalidatePath('/admin/coupons');
}

export async function enregistrerProduit(form: FormData) {
  await exigerAdmin();
  const slug = String(form.get('slug') || '');
  if (!produit(slug)) redirect('/admin/produits');
  const fin = String(form.get('finLancement') || '');
  const ligne = {
    slug,
    prix: centimes(form.get('prix')),
    prix_barre: centimes(form.get('prixBarre')),
    fin_lancement: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(fin) ? new Date(`${fin}:00+01:00`).toISOString() : null,
    en_vente: form.get('enVente') === 'on',
    modifie_le: new Date().toISOString(),
  };
  if (!ligne.prix || ligne.prix < 50) redirect(`/admin/produits?erreur=${encodeURIComponent('Le prix doit être d’au moins 0,50 €.')}`);
  if (!APERCU) {
    const { error } = await supabaseAdmin().from('produits_reglages').upsert(ligne, { onConflict: 'slug' });
    if (error) redirect(`/admin/produits?erreur=${encodeURIComponent('Enregistrement impossible.')}`);
  }
  revalidatePath('/admin/produits');
  redirect('/admin/produits?ok=1');
}

// ---------- Upsells ----------
export async function ajouterUpsell(form: FormData) {
  await exigerAdmin();
  const prod = String(form.get('produit') || '');
  const up = String(form.get('upsell') || '');
  const type = form.get('type') === 'euros' ? 'euros' : 'pourcent';
  const brut = String(form.get('valeur') || '0').replace(/\s/g, '').replace(',', '.');
  const n = Number(brut || '0');
  const valeur = type === 'euros' ? Math.round(n * 100) : Math.round(n);
  const phrase = String(form.get('phrase') || '').trim().slice(0, 200) || null;
  const erreur = (m: string) => redirect(`/admin/upsells?erreur=${encodeURIComponent(m)}`);
  if (!produit(prod)) erreur('Formation principale inconnue.');
  if (!up || up === prod || (!produit(up) && !APERCU)) erreur('Choisis la formation à proposer.');
  if (!Number.isFinite(n) || n < 0 || (type === 'pourcent' && valeur > 90)) erreur('La réduction n’est pas valable (90 % maximum).');
  if (!APERCU) {
    const sb = supabaseAdmin();
    const { count } = await sb.from('upsells').select('id', { count: 'exact', head: true }).eq('produit', prod);
    if ((count ?? 0) >= 5) erreur('5 upsells maximum par formation.');
    const { error } = await sb.from('upsells').insert({ produit: prod, upsell: up, type, valeur, phrase, ordre: count ?? 0 });
    if (error) erreur(error.code === '23505' ? 'Cette formation est déjà proposée en upsell.' : 'Enregistrement impossible.');
  }
  revalidatePath('/admin/upsells');
  redirect('/admin/upsells?ok=1');
}

export async function basculerUpsell(form: FormData) {
  await exigerAdmin();
  const id = String(form.get('id') || '');
  if (!APERCU) await supabaseAdmin().from('upsells').update({ actif: form.get('actif') === '1' }).eq('id', id);
  revalidatePath('/admin/upsells');
}

export async function supprimerUpsell(form: FormData) {
  await exigerAdmin();
  const id = String(form.get('id') || '');
  if (!APERCU) await supabaseAdmin().from('upsells').delete().eq('id', id);
  revalidatePath('/admin/upsells');
}

// Offrir une formation (ami, partenaire) : accès + mail d'accès habituel, sans compter de vente.
export async function offrirAcces(form: FormData) {
  await exigerAdmin();
  const slug = String(form.get('produit') || '');
  const email = String(form.get('email') || '').trim().toLowerCase();
  if (!produit(slug)) redirect('/admin/produits?erreur=' + encodeURIComponent('Produit inconnu.'));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) redirect('/admin/produits?erreur=' + encodeURIComponent('Adresse e-mail non valable.'));
  if (!APERCU) {
    try {
      await accorderAcces({ email, session: `offert_${crypto.randomUUID()}`, lignes: [{ produit: slug, montant: 0 }] });
    } catch (e) {
      console.error('Offrir accès', e);
      redirect('/admin/produits?erreur=' + encodeURIComponent('Accès impossible à créer.'));
    }
  }
  revalidatePath('/admin', 'layout');
  redirect('/admin/produits?offert=' + encodeURIComponent(email));
}
