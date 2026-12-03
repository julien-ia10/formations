import { NextResponse, type NextRequest } from 'next/server';

// Anciens liens « Acheter » : on passe par la page de commande.
export async function GET(req: NextRequest, ctx: { params: Promise<{ produit: string }> }) {
  const { produit } = await ctx.params;
  const url = new URL(`/commander/${encodeURIComponent(produit)}`, req.url);
  const code = req.nextUrl.searchParams.get('code');
  if (code) url.searchParams.set('code', code);
  return NextResponse.redirect(url, 307);
}
