// nom+test@gmail.com et n.o.m@gmail.com arrivent dans la même boîte que nom@gmail.com.
export function cleEmail(email: string) {
  const at = email.lastIndexOf('@');
  const domaine = email.slice(at + 1);
  const nom = email.slice(0, at).split('+')[0];
  return `${/^(gmail|googlemail)\.com$/.test(domaine) ? nom.replaceAll('.', '') : nom}@${domaine}`;
}
