export default function Faq({ items }) {
  return (
    <div className="faq">
      {items.map(({ q, a }, i) => (
        <details key={i} className="faq-item" open={i === 0}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}