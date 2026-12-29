// Recherche de la page /ressources : sans accents ni majuscules, et tolérante aux fautes de frappe.
type Cherchable = { slug: string; nom: string; mots: string[] };

export const simplifier = (t: string) => t.normalize('NFD').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

const distance = (a: string, b: string) => {
  let ligne = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const suivante = [i];
    for (let j = 1; j <= b.length; j++) {
      suivante[j] = Math.min(ligne[j] + 1, suivante[j - 1] + 1, ligne[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    ligne = suivante;
  }
  return ligne[b.length];
};

// La ressource dont c'est exactement le mot-clé.
export const parMot = <T extends Cherchable>(liste: T[], texte: string) => {
  const q = simplifier(texte);
  return q ? liste.find((r) => r.mots.some((m) => simplifier(m) === q)) : undefined;
};

export function chercher<T extends Cherchable>(liste: T[], texte: string): { exacte?: T; autres: T[] } {
  const q = simplifier(texte);
  if (!q) return { autres: liste };
  const exacte = parMot(liste, texte);
  const contient = liste.filter((r) => r !== exacte && [...r.mots, r.nom].some((m) => simplifier(m).includes(q)));
  if (exacte || contient.length) return { exacte, autres: contient };
  const fautes = q.length >= 6 ? 2 : q.length >= 3 ? 1 : 0;
  return { autres: liste.filter((r) => r.mots.some((m) => distance(simplifier(m), q) <= fautes)) };
}
