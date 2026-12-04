import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { APERCU } from '@/lib/apercu';

// Upsell : offre cochable sur la page de commande, gérée depuis l'admin.
export type Offre = {
  id: string;
  produit: string;
  nom: string;
  texte: string;
  prix: number;
  prix_barre: number | null;
  badge: string | null;
  image: string | null;
  donne_acces: string | null;
  lien: string | null;
  actif: boolean;
  ordre: number;
  cree_le: string;
};

const DEMO: Offre[] = [
  {
    id: '00000000-0000-4000-8000-000000000001',
    produit: 'claude-360',
    nom: 'Pack 50 prompts prêts à l’emploi',
    texte: 'Mes 50 meilleurs prompts, classés par métier. À copier-coller dans Claude.',
    prix: 2700,
    prix_barre: 4700,
    badge: '-40 %',
    image: null,
    donne_acces: null,
    lien: 'https://exemple.com/pack-prompts',
    actif: true,
    ordre: 0,
    cree_le: new Date().toISOString(),
  },
];

// Slug enregistré dans les achats pour une offre qui ne débloque pas de formation.
export const slugOffre = (o: Pick<Offre, 'id' | 'donne_acces'>) => o.donne_acces || `offre-${o.id}`;

export async function offresDe(produit: string): Promise<Offre[]> {
  if (APERCU) return DEMO.filter((o) => o.produit === produit);
  const { data, error } = await supabaseAdmin()
    .from('offres')
    .select('*')
    .eq('produit', produit)
    .eq('actif', true)
    .order('ordre')
    .order('cree_le');
  if (error) {
    console.error('Offres', error);
    return [];
  }
  return (data ?? []) as Offre[];
}

export async function toutesLesOffres(): Promise<Offre[]> {
  if (APERCU) return DEMO;
  const { data, error } = await supabaseAdmin().from('offres').select('*').order('cree_le', { ascending: false });
  if (error) {
    console.error('Offres', error);
    return [];
  }
  return (data ?? []) as Offre[];
}

export async function offresParId(ids: string[]): Promise<Offre[]> {
  if (ids.length === 0) return [];
  if (APERCU) return DEMO.filter((o) => ids.includes(o.id));
  const { data } = await supabaseAdmin().from('offres').select('*').in('id', ids);
  return (data ?? []) as Offre[];
}
