export default function ShareBar({ text = '' }) {
  const shareText = `${text} — via Age & Date Calculators`;
  const url = window.location.href;

  const open = href => window.open(href, '_blank', 'noopener');

  const copy = async () => {
    try { await navigator.clipboard.writeText(`${shareText} ${url}`); }
    catch (_) {}
  };

  return (
    <div className="share-bar">
      <span className="share-label">Share this result:</span>
      <button className="share-btn wa"
        onClick={() => open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + url)}`)}>
        WhatsApp
      </button>
      <button className="share-btn fb"
        onClick={() => open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(shareText)}`)}>
        Facebook
      </button>
      <button className="share-btn tw"
        onClick={() => open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`)}>
        Twitter
      </button>
      <button className="share-btn cp" onClick={copy}>Copy</button>
    </div>
  );
}