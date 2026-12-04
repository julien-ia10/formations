'use client';

// Bouton qui demande confirmation avant d'envoyer son formulaire.
export function Confirmer({ message, children, className = 'lien danger' }: { message: string; children: React.ReactNode; className?: string }) {
  return (
    <button className={className} onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>
      {children}
    </button>
  );
}
