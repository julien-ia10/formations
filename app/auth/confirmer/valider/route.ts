import { NextResponse, type NextRequest } from 'next/server';
import { supabaseServeur } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const t = String(form.get('t') || '');
  let suite = String(form.get('suite') || '/espace');
  if (!suite.startsWith('/') || suite.startsWith('//')) suite = '/espace';
  const sb = await supabaseServeur();
  const { error } = await sb.auth.verifyOtp({ type: 'email', token_hash: t });
  if (error) return NextResponse.redirect(new URL('/connexion?erreur=lien', req.url), 303);
  return NextResponse.redirect(new URL(suite, req.url), 303);
}
