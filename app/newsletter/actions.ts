'use server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { APERCU } from '@/lib/apercu';

export async function inscrire(_: unknown, form: FormData): Promise<{ ok: boolean; message: string }> {
  const email = String(form.get('email') || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, message: 'Vérifie ton adresse e-mail.' };
  if (!APERCU) {
    const { error } = await supabaseAdmin()
      .from('contacts')
      .upsert({ email, source: 'newsletter', vu_le: new Date().toISOString() }, { onConflict: 'email', ignoreDuplicates: true });
    if (error) return { ok: false, message: 'Oups, réessaie dans une minute.' };
  }
  return { ok: true, message: 'C’est noté. Tu recevras la prochaine édition.' };
}
