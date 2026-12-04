'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { exigerAdmin } from '@/lib/admin';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { normaliserCode } from '@/lib/coupons';
import { produit } from '@/lib/catalogue';
import { APERCU } from '@/lib/apercu';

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
function texteOuNull(v: FormDataEntryValue | null, max = 300) {
  const t = String(v ?? '').trim().slice(0, max);
  return t || null;
}
function adresseOuNull(v: FormDataEntryValue | null) {
  const t = String(v ?? '').trim();
  return /^https:\/\/\S+$/.test(t) ? t.slice(0, 1000) : null;
}

export async function creerOffre(form: FormData) {
  await exigerAdmin();
  const erreur = (m: string) => redirect(`/admin/upsells?erreur=${encodeURIComponent(m)}`);
  const prod = String(form.get('produit') || '');
  const acces = String(form.get('donneAcces') || '');
  const ligne = {
    produit: prod,
    nom: texteOuNull(form.get('nom'), 120),
    texte: texteOuNull(form.get('texte'), 400) ?? '',
    prix: centimes(form.get('prix')),
    prix_barre: centimes(form.get('prixBarre')),
    badge: texteOuNull(form.get('badge'), 20),
    image: adresseOuNull(form.get('image')),
    donne_acces: acces || null,
    lien: adresseOuNull(form.get('lien')),
  };
  if (!produit(prod)) erreur('Choisis la page de commande.');
  if (!ligne.nom) erreur('Donne un nom à ton upsell.');
  if (!ligne.prix || ligne.prix < 50) erreur('Le prix doit être d’au moins 0,50 €.');
  if (acces && (!produit(acces) || acces === prod)) erreur('La formation débloquée n’est pas valable.');
  if (!acces && !ligne.lien) erreur('Indique ce que reçoit l’acheteur : une formation ou un lien de livraison.');
  if (String(form.get('lien') || '').trim() && !ligne.lien) erreur('Le lien de livraison doit commencer par https://');
  if (!APERCU) {
    const { error } = await supabaseAdmin().from('offres').insert(ligne);
    if (error) erreur(error.code === '42P01' || error.code === 'PGRST205' ? 'La table des upsells n’existe pas encore : colle le fichier upsells.sql dans Supabase.' : 'Enregistrement impossible.');
  }
  revalidatePath('/admin/upsells');
  redirect('/admin/upsells?cree=1');
}

export async function basculerOffre(form: FormData) {
  await exigerAdmin();
  const id = String(form.get('id') || '');
  if (!APERCU) await supabaseAdmin().from('offres').update({ actif: form.get('actif') === '1' }).eq('id', id);
  revalidatePath('/admin/upsells');
}

export async function supprimerOffre(form: FormData) {
  await exigerAdmin();
  const id = String(form.get('id') || '');
  if (!APERCU) await supabaseAdmin().from('offres').delete().eq('id', id);
  revalidatePath('/admin/upsells');
}
