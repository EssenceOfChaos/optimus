import { useState } from "react";
import { Link } from "react-router-dom";

export default function PortfolioList({ portfolios, onCreate }) {
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleCreate(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    try {
      await onCreate(name.trim());
      setName("");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="panel">
      <div className="panel__header">
        <h2>Portfolios</h2>
      </div>

      {portfolios.length === 0 ? (
        <div className="empty-state">No portfolios yet. Create your first one below.</div>
      ) : (
        <ul className="portfolio-list">
          {portfolios.map((p) => (
            <li key={p._id}>
              <Link to={`/portfolios/${p._id}`}>
                <span className="name">{p.name}</span>
                <span className="muted">{p.holdings.length} holding{p.holdings.length === 1 ? "" : "s"}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleCreate} className="form-row" style={{ marginTop: 18 }}>
        <div className="field" style={{ flex: 1, minWidth: 200 }}>
          <label htmlFor="portfolio-name">New portfolio name</label>
          <input
            id="portfolio-name"
            type="text"
            placeholder="e.g. Growth Watchlist"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn--solid" disabled={submitting || !name.trim()}>
          {submitting ? "Creating…" : "Create portfolio"}
        </button>
      </form>
    </section>
  );
}
