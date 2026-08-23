import { useEffect, useState } from "react";
import { api } from "../api.js";
import PortfolioList from "../components/PortfolioList.jsx";
import ProbabilityCalculator from "../components/ProbabilityCalculator.jsx";
import TickerLookup from "../components/TickerLookup.jsx";

export default function Dashboard() {
  const [portfolios, setPortfolios] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const data = await api.getPortfolios();
      setPortfolios(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(name) {
    await api.createPortfolio(name);
    await load();
  }

  return (
    <>
      {error && <div className="error-banner">{error}</div>}
      {loading ? (
        <div className="empty-state">Loading…</div>
      ) : (
        <PortfolioList portfolios={portfolios} onCreate={handleCreate} />
      )}
      <TickerLookup />
      <ProbabilityCalculator />
    </>
  );
}
