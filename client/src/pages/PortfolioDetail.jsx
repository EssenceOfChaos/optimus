import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { api } from "../api.js";
import HoldingsTable from "../components/HoldingsTable.jsx";
import AddHoldingForm from "../components/AddHoldingForm.jsx";
import PriceHistoryChart from "../components/PriceHistoryChart.jsx";

export default function PortfolioDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [portfolio, setPortfolio] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTicker, setSelectedTicker] = useState(null);
  const [history, setHistory] = useState([]);

  const load = useCallback(async () => {
    try {
      const data = await api.getPortfolio(id);
      setPortfolio(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!selectedTicker) return;
    api
      .getHistory(id, selectedTicker)
      .then(setHistory)
      .catch((err) => setError(err.message));
  }, [id, selectedTicker]);

  async function handleAddHolding(holding) {
    await api.addHolding(id, holding);
    await load();
  }

  async function handleDeleteHolding(holdingId) {
    await api.deleteHolding(id, holdingId);
    await load();
  }

  async function handleDeletePortfolio() {
    if (!confirm(`Delete portfolio "${portfolio.name}"? This can't be undone.`)) return;
    await api.deletePortfolio(id);
    navigate("/");
  }

  if (loading) return <div className="empty-state">Loading…</div>;
  if (error && !portfolio) return <div className="error-banner">{error}</div>;

  return (
    <>
      <Link to="/" className="back-link">
        ← all portfolios
      </Link>

      <section className="panel">
        <div className="panel__header">
          <h1>{portfolio.name}</h1>
          <button type="button" className="btn btn--danger" onClick={handleDeletePortfolio}>
            Delete portfolio
          </button>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <HoldingsTable
          holdings={portfolio.holdings}
          selectedTicker={selectedTicker}
          onSelectTicker={setSelectedTicker}
          onDelete={handleDeleteHolding}
        />
        <AddHoldingForm onAdd={handleAddHolding} />
      </section>

      <section className="panel">
        <div className="panel__header">
          <h2>Price History</h2>
        </div>
        <PriceHistoryChart ticker={selectedTicker} history={history} />
      </section>
    </>
  );
}
