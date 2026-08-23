import { useState } from "react";
import { api } from "../api.js";
import ProbabilityMeter from "./ProbabilityMeter.jsx";

const DEFAULTS = { S: 100, K: 110, days: 30, IV: 0.25, r: 0.04 };

export default function ProbabilityCalculator() {
  const [form, setForm] = useState(DEFAULTS);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const data = await api.getProbability(form);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <div className="panel__header">
        <h2>Probability Calculator</h2>
        <span className="muted" style={{ fontSize: 11 }}>
          Black-Scholes ITM odds
        </span>
      </div>

      <form onSubmit={handleSubmit} className="form-row">
        <div className="field">
          <label htmlFor="S">Current price (S)</label>
          <input
            id="S"
            type="number"
            step="0.01"
            value={form.S}
            onChange={(e) => update("S", e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="K">Target price (K)</label>
          <input
            id="K"
            type="number"
            step="0.01"
            value={form.K}
            onChange={(e) => update("K", e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="days">Days to target</label>
          <input
            id="days"
            type="number"
            value={form.days}
            onChange={(e) => update("days", e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="IV">Implied vol.</label>
          <input
            id="IV"
            type="number"
            step="0.01"
            value={form.IV}
            onChange={(e) => update("IV", e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="r">Risk-free rate</label>
          <input
            id="r"
            type="number"
            step="0.01"
            value={form.r}
            onChange={(e) => update("r", e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn--solid" disabled={loading}>
          {loading ? "Calculating…" : "Calculate"}
        </button>
      </form>

      {error && <div className="error-banner" style={{ marginTop: 16 }}>{error}</div>}

      {result && (
        <ProbabilityMeter
          probabilityAbove={result.probabilityAbove}
          probabilityBelow={result.probabilityBelow}
        />
      )}
    </section>
  );
}
