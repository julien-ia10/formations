import 'server-only';
import sanitizeHtml from 'sanitize-html';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { APERCU } from '@/lib/apercu';
import type { Module, Produit } from '@/lib/catalogue';

// Contenu d'une formation (modules, leçons, textes) : ce que Julien a édité dans l'admin,
// sinon la version de départ du catalogue.
export async function modulesDe(p: Produit): Promise<Module[]> {
  if (APERCU) {
    if (!apercu.size && process.env.APERCU_CONTENU) {
      const fs = await import('node:fs');
      for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(process.env.APERCU_CONTENU, 'utf8')))) apercu.set(k, v as Module[]);
    }
    return apercu.get(p.slug) ?? p.modules;
  }
  const { data, error } = await supabaseAdmin().from('formations_contenu').select('modules').eq('produit', p.slug).maybeSingle();
  if (error) console.error('Contenu', error);
  return (data?.modules as Module[] | undefined) ?? p.modules;
}

// Aperçu local : les modifications restent en mémoire.
const apercu = new Map<string, Module[]>();

export async function enregistrerModules(slug: string, modules: Module[]) {
  if (APERCU) {
    apercu.set(slug, modules);
    return;
  }
  const { error } = await supabaseAdmin()
    .from('formations_contenu')
    .upsert({ produit: slug, modules, maj_le: new Date().toISOString() }, { onConflict: 'produit' });
  if (error) throw error;
}

export async function formation(p: Produit) {
  return { ...p, modules: await modulesDe(p) };
}

// Texte riche : seulement des balises sûres.
// `images` : pour les ressources gratuites, dont les images sont rangées dans public/ressources.
export function nettoyerHtml(html: string, { images = false } = {}) {
  return sanitizeHtml(html, {
    allowedTags: [...(images ? ['figure', 'figcaption', 'img'] : []), 'p', 'br', 'h2', 'h3', 'strong', 'b', 'em', 'i', 'u', 's', 'ul', 'ol', 'li', 'a', 'blockquote', 'code', 'pre', 'hr', 'table', 'thead', 'tbody', 'tr', 'th', 'td'],
    allowedAttributes: { a: ['href', 'target', 'rel'], img: ['src', 'alt', 'width', 'height'] },
    exclusiveFilter: (f) => f.tag === 'img' && !f.attribs.src?.startsWith('/ressources/'),
    allowedSchemes: ['http', 'https', 'mailto'],
    transformTags: { a: sanitizeHtml.simpleTransform('a', { target: '_blank', rel: 'noopener noreferrer' }) },
  }).trim();
}

export function slugifier(t: string) {
  return t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60) || 'lecon';
}

// Accepte un lien Vimeo (vimeo.com/123/abc, player.vimeo.com/video/123?h=abc) ou "123:abc".
export function videoDepuisSaisie(s: string): string | undefined {
  const t = s.trim();
  if (!t) return undefined;
  if (/^\d+(:[a-z0-9]+)?$/i.test(t)) return t;
  const m = t.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-z0-9]+))?/i);
  if (!m) return undefined;
  const h = m[2] || t.match(/[?&]h=([a-z0-9]+)/i)?.[1];
  return h ? `${m[1]}:${h}` : m[1];
}
