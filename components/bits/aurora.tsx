/** Aurora ala React Bits: tiga tirai cahaya hangat yang bergeser. CSS-only. */
export default function Aurora({ className = "" }: { className?: string }) {
  return (
    <div className={`rb-aurora ${className}`} aria-hidden="true">
      <span className="rb-aurora__blob rb-aurora__blob--a" />
      <span className="rb-aurora__blob rb-aurora__blob--b" />
      <span className="rb-aurora__blob rb-aurora__blob--c" />
    </div>
  );
}
