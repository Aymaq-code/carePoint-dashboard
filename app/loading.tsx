export default function Loading() {
  return (
    <section
      className="pageLoader"
      role="status"
      aria-live="polite"
      aria-label="Loading dashboard">
      <div className="pageLoader__card">
        <span className="pageLoader__mark" aria-hidden="true">
          <span className="pageLoader__orbit" />
          <span className="pageLoader__core" />
        </span>
        <p className="pageLoader__title">Preparing your dashboard</p>
        <p className="pageLoader__caption">Loading your clinic workspace</p>
        <span className="pageLoader__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
      <span className="visually-hidden">Loading…</span>
    </section>
  );
}
