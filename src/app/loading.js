export default function Loading() {
  return (
    <div className="page-stack">
      <section className="hero hero--compact">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--body" />
      </section>
      <section className="card-grid">
        {Array.from({ length: 8 }).map((_, index) => (
          <article className="tool-card" key={`skeleton-card-${index}`}>
            <div className="tool-card__header">
              <div className="skeleton skeleton--icon" />
              <div className="tool-card__meta">
                <div className="skeleton skeleton--line" />
                <div className="skeleton skeleton--line-short" />
              </div>
            </div>
            <div className="skeleton skeleton--body" />
            <div className="tool-card__footer">
              <div className="skeleton skeleton--chip" />
              <div className="skeleton skeleton--button" />
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
