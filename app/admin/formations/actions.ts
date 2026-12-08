'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { exigerAdmin } from '@/lib/admin';
import { produit, type Module } from '@/lib/catalogue';
import { enregistrerModules, modulesDe, nettoyerHtml, slugifier, videoDepuisSaisie } from '@/lib/contenu';

const txt = (f: FormData, k: string, max = 200) => String(f.get(k) ?? '').trim().slice(0, max);
const num = (f: FormData, k: string) => Number(f.get(k));

// Charge le contenu, applique la modification, enregistre, rafraîchit les pages.
async function modifier(form: FormData, fn: (m: Module[]) => void | string, retour?: string) {
  await exigerAdmin();
  const slug = txt(form, 'produit');
  const p = produit(slug);
  if (!p) redirect('/admin/formations');
  const modules: Module[] = structuredClone(await modulesDe(p));
  const erreur = fn(modules);
  if (typeof erreur === 'string') redirect(`/admin/formations/${slug}${retour ? `/${retour}` : ''}?erreur=${encodeURIComponent(erreur)}`);
  await enregistrerModules(slug, modules);
  revalidatePath(`/admin/formations/${slug}`, 'layout');
  revalidatePath(`/espace`, 'layout');
  return slug;
}

function slugLibre(modules: Module[], titre: string) {
  const pris = new Set(modules.flatMap((m) => m.lecons.map((l) => l.slug)));
  const base = slugifier(titre);
  let s = base;
  for (let i = 2; pris.has(s); i++) s = `${base}-${i}`;
  return s;
}

function trouver(modules: Module[], lecon: string) {
  for (let mi = 0; mi < modules.length; mi++) {
    const li = modules[mi].lecons.findIndex((l) => l.slug === lecon);
    if (li >= 0) return { mi, li };
  }
  return null;
}

export async function ajouterModule(form: FormData) {
  await modifier(form, (m) => {
    const titre = txt(form, 'titre');
    if (!titre) return 'Donne un nom au module.';
    m.push({ titre, lecons: [] });
  });
}

export async function renommerModule(form: FormData) {
  await modifier(form, (m) => {
    const i = num(form, 'module');
    const titre = txt(form, 'titre');
    if (!m[i]) return 'Module introuvable.';
    if (!titre) return 'Le nom du module ne peut pas être vide.';
    m[i].titre = titre;
    m[i].resultat = txt(form, 'resultat') || undefined;
  });
}

export async function deplacerModule(form: FormData) {
  await modifier(form, (m) => {
    const i = num(form, 'module');
    const j = i + (form.get('sens') === 'haut' ? -1 : 1);
    if (!m[i] || !m[j]) return;
    [m[i], m[j]] = [m[j], m[i]];
  });
}

export async function supprimerModule(form: FormData) {
  await modifier(form, (m) => {
    const i = num(form, 'module');
    if (!m[i]) return;
    if (m[i].lecons.length) return 'Déplace ou supprime d’abord les leçons de ce module.';
    m.splice(i, 1);
  });
}

export async function ajouterLecon(form: FormData) {
  let nouvelle = '';
  const slug = await modifier(form, (m) => {
    const i = num(form, 'module');
    const titre = txt(form, 'titre');
    if (!m[i]) return 'Module introuvable.';
    if (!titre) return 'Donne un titre à la leçon.';
    nouvelle = slugLibre(m, titre);
    m[i].lecons.push({ slug: nouvelle, titre });
  });
  redirect(`/admin/formations/${slug}/${nouvelle}?nouvelle=1`);
}

// Monter / descendre : passe au module voisin quand on arrive au bord.
export async function deplacerLecon(form: FormData) {
  await modifier(form, (m) => {
    const t = trouver(m, txt(form, 'lecon'));
    if (!t) return;
    const { mi, li } = t;
    const [l] = m[mi].lecons.splice(li, 1);
    if (form.get('sens') === 'haut') {
      if (li > 0) m[mi].lecons.splice(li - 1, 0, l);
      else if (mi > 0) m[mi - 1].lecons.push(l);
      else m[mi].lecons.unshift(l);
    } else {
      if (li < m[mi].lecons.length) m[mi].lecons.splice(li + 1, 0, l);
      else if (mi < m.length - 1) m[mi + 1].lecons.unshift(l);
      else m[mi].lecons.push(l);
    }
  });
}

export async function supprimerLecon(form: FormData) {
  await modifier(form, (m) => {
    const t = trouver(m, txt(form, 'lecon'));
    if (t) m[t.mi].lecons.splice(t.li, 1);
  });
}

export async function enregistrerLecon(form: FormData) {
  const lecon = txt(form, 'lecon');
  const slug = await modifier(form, (m) => {
    const t = trouver(m, lecon);
    if (!t) return 'Leçon introuvable.';
    const l = m[t.mi].lecons[t.li];
    const titre = txt(form, 'titre');
    if (!titre) return 'Le titre ne peut pas être vide.';
    l.titre = titre;
    l.duree = txt(form, 'duree', 20) || undefined;
    const saisie = txt(form, 'video', 300);
    if (saisie && !videoDepuisSaisie(saisie)) return 'Lien Vimeo non reconnu. Colle le lien de la vidéo (vimeo.com/…).';
    l.video = videoDepuisSaisie(saisie);
    l.sansVideo = form.get('sansVideo') ? true : undefined;
    const html = nettoyerHtml(String(form.get('contenu') ?? '').slice(0, 400_000));
    l.contenu = html && html !== '<p></p>' ? html : undefined;
    if (l.contenu) delete l.texte;
    const cible = Number(form.get('module'));
    if (Number.isInteger(cible) && m[cible] && cible !== t.mi) {
      m[t.mi].lecons.splice(t.li, 1);
      m[cible].lecons.push(l);
    }
  }, lecon);
  redirect(`/admin/formations/${slug}/${lecon}?ok=1`);
}
