import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

// Rafraîchit la session Supabase (cookies) avant d'afficher l'espace membre.
export async function proxy(request: NextRequest) {
  // Page de vente statique : il faut le « / » final pour ses images (chemins relatifs).
  if (request.nextUrl.pathname === '/claude-360' || request.nextUrl.pathname === '/chatgpt-360') {
    return NextResponse.redirect(new URL(request.nextUrl.pathname + '/' + request.nextUrl.search, request.url), 308);
  }
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !cle) return response;
  const sb = createServerClient(url, cle, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (liste) => {
        liste.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        liste.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  await sb.auth.getUser();
  return response;
}

export const config = { matcher: ['/espace/:path*', '/compte', '/connexion', '/admin/:path*', '/admin', '/claude-360', '/chatgpt-360'] };
