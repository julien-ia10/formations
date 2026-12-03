import { NextResponse, type NextRequest } from 'next/server';
import { supabaseServeur } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  const sb = await supabaseServeur();
  await sb.auth.signOut();
  return NextResponse.redirect(new URL('/connexion', req.url), 303);
}
