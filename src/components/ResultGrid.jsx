export default function ResultGrid({ items }) {
  return (
    <div className="result-grid">
      {items.map(({ label, value }, i) => (
        <div key={i} className="result-item">
          <span className="result-value">{value}</span>
          <span className="result-label">{label}</span>
        </div>
      ))}
    </div>
  );
}