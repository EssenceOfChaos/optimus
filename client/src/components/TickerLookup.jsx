import { useState } from "react";
import { api } from "../api.js";

export default function TickerLookup() {
  const [ticker, setTicker] = useState("");
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!ticker.trim()) return;
    setError(null);
    setQuote(null);
    setLoading(true);
    try {
      const data = await api.getQuote(ticker.trim());
      setQuote(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <div className="panel__header">
        <h2>Ticker Lookup</h2>
        <span className="muted" style={{ fontSize: 11 }}>
          Live quote via Finnhub
        </span>
      </div>

      <form onSubmit={handleSubmit} className="form-row">
        <div className="field">
          <label htmlFor="ticker-lookup">Ticker</label>
          <input
            id="ticker-lookup"
            type="text"
            placeholder="AAPL"
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase())}
            required
          />
        </div>
        <button type="submit" className="btn btn--solid" disabled={loading}>
          {loading ? "Looking up…" : "Look up"}
        </button>
      </form>

      {error && <div className="error-banner" style={{ marginTop: 16 }}>{error}</div>}

      {quote && (
        <div className="quote-card">
          {quote.logo && <img src={quote.logo} alt={`${quote.name} logo`} className="quote-card__logo" />}
          <div>
            <div className="quote-card__name">
              {quote.name} <span className="ticker-cell">{quote.ticker}</span>
            </div>
            <div className="quote-card__price mono-num">${quote.price.toFixed(2)}</div>
          </div>
        </div>
      )}
    </section>
  );
}
