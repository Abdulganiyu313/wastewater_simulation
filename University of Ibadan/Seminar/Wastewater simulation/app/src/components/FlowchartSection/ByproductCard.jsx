export function ByproductCard({ label, className }) {
  return (
    <div className={`flow-cell flow-bypass ${className}`}>
      <div className="bypass-card">
        <p className="stage-subtitle">{label}</p>
      </div>
    </div>
  );
}
