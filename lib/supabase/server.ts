import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { env } from '@/lib/env';
import { APERCU } from '@/lib/apercu';

// Client lié à la session du visiteur (cookies).
export async function supabaseServeur() {
  const store = await cookies();
  return createServerClient(env('NEXT_PUBLIC_SUPABASE_URL'), env('NEXT_PUBLIC_SUPABASE_ANON_KEY'), {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (liste) => {
        try {
          liste.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // appelé depuis un composant serveur : le proxy rafraîchit la session
        }
      },
    },
  });
}

export async function utilisateurConnecte() {
  if (APERCU) return { id: 'apercu', email: 'toi@exemple.com' } as { id: string; email?: string };
  const sb = await supabaseServeur();
  const { data } = await sb.auth.getUser();
  return data.user ?? null;
}
