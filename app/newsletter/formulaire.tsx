'use client';
import { useActionState } from 'react';
import { inscrire } from './actions';

export function Newsletter({ bouton = 'Je m’inscris' }: { bouton?: string }) {
  const [etat, action, enCours] = useActionState(inscrire, null);
  if (etat?.ok) return <p className="nl-ok" role="status">✓ {etat.message}</p>;
  return (
    <form action={action} className="nl">
      <input type="email" name="email" required placeholder="Ton e-mail" aria-label="Ton e-mail" autoComplete="email" />
      <button className="btn" disabled={enCours}>{enCours ? '…' : bouton}</button>
      {etat && !etat.ok && <p className="code-ko" role="alert">{etat.message}</p>}
    </form>
  );
}
