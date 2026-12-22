'use client';
import { useActionState, useState } from 'react';
import type { Question } from '@/lib/ressources';
import { demander, type Etat } from './actions';

export function Formulaire({ slug, question, bouton }: { slug: string; question: Question | null; bouton: string }) {
  const [etat, action, enCours] = useActionState<Etat, FormData>(demander, null);
  const [corriger, setCorriger] = useState<Etat>(null);

  if (etat?.ok && corriger !== etat) {
    return (
      <div className="capture-ok" role="status">
        <h2>C’est parti !</h2>
        <p>Ta ressource arrive dans quelques instants à l’adresse <strong>{etat.email}</strong>.</p>
        <p className="muted">Rien reçu ? Regarde dans les spams et dans l’onglet Promotions.</p>
        <button type="button" className="lien" onClick={() => setCorriger(etat)}>Corriger mon adresse e-mail</button>
      </div>
    );
  }
  return (
    <form action={action} className="capture-form">
      <input type="hidden" name="ressource" value={slug} />
      <input className="capture-piege" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>Ton prénom
        <input name="prenom" required maxLength={60} autoComplete="given-name" defaultValue={etat?.prenom} />
      </label>
      <label>Ton e-mail
        <input type="email" name="email" required maxLength={200} autoComplete="email" inputMode="email" defaultValue={etat?.email} />
      </label>
      {question && (
        <fieldset>
          <legend>{question.texte}</legend>
          <div className="capture-choix">
            {question.choix.map((c) => (
              <label key={c}><input type="radio" name="reponse" value={c} required defaultChecked={etat?.reponse === c} /><span>{c}</span></label>
            ))}
          </div>
        </fieldset>
      )}
      <label className="capture-accord">
        <input type="checkbox" name="accord" value="oui" required defaultChecked={etat?.accord} />
        <span>J’accepte de recevoir la ressource offerte et les mails de newsletter de valeur de Julien. Désinscription en un clic. <a href="/confidentialite" target="_blank">Confidentialité</a></span>
      </label>
      {etat && !etat.ok && <p className="code-ko" role="alert">{etat.message}</p>}
      <button className="btn payer" disabled={enCours}>{enCours ? 'Envoi en cours…' : bouton}</button>
    </form>
  );
}
