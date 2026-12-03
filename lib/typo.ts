// Espaces insécables à la française : pas de « ? » ou « : » seul en début de ligne.
export function fr(t: string) {
  return t.replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« ');
}
