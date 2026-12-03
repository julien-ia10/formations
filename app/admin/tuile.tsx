export function Tuile({ titre, valeur, detail, evolution }: { titre: string; valeur: string; detail?: string; evolution?: number | null }) {
  return (
    <div className="tuile">
      <span className="tuile-titre">{titre}</span>
      <strong>{valeur}</strong>
      {(detail || evolution != null) && (
        <span className="tuile-detail">
          {evolution != null && (
            <em className={evolution >= 0 ? 'hausse' : 'baisse'}>
              {evolution >= 0 ? '↑' : '↓'} {Math.abs(evolution)} %
            </em>
          )}{' '}
          {detail}
        </span>
      )}
    </div>
  );
}

export function EnTete({ titre, sous, children }: { titre: string; sous?: string; children?: React.ReactNode }) {
  return (
    <div className="admin-entete">
      <div>
        <h1>{titre}</h1>
        {sous && <p className="muted">{sous}</p>}
      </div>
      {children && <div className="admin-actions">{children}</div>}
    </div>
  );
}
