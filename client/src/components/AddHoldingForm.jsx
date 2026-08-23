import { useState } from "react";

export default function AddHoldingForm({ onAdd }) {
  const [ticker, setTicker] = useState("");
  const [shares, setShares] = useState("");
  const [costBasis, setCostBasis] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onAdd({
        ticker: ticker.trim().toUpperCase(),
        shares: Number(shares),
        costBasis: costBasis ? Number(costBasis) : undefined,
      });
      setTicker("");
      setShares("");
      setCostBasis("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form-row" style={{ marginTop: 16 }}>
      <div className="field">
        <label htmlFor="add-ticker">Ticker</label>
        <input
          id="add-ticker"
          type="text"
          placeholder="AAPL"
          value={ticker}
          onChange={(e) => setTicker(e.target.value)}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="add-shares">Shares</label>
        <input
          id="add-shares"
          type="number"
          step="0.0001"
          min="0"
          placeholder="10"
          value={shares}
          onChange={(e) => setShares(e.target.value)}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="add-cost">Cost basis (optional)</label>
        <input
          id="add-cost"
          type="number"
          step="0.01"
          min="0"
          placeholder="per-share price paid"
          value={costBasis}
          onChange={(e) => setCostBasis(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn--solid" disabled={submitting}>
        {submitting ? "Adding…" : "Add holding"}
      </button>
      {error && <div className="error-banner" style={{ width: "100%" }}>{error}</div>}
    </form>
  );
}
