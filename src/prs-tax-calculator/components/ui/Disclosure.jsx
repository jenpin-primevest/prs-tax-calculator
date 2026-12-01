/** Small "See details" toggle for long LHDN lists (text stays word for word). */
export function Disclosure({ label, children }) {
  return (
    <details className="more">
      <summary>{label}</summary>
      <span>{children}</span>
    </details>
  );
}
