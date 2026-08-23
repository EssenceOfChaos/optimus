export default function HoldingsTable({ holdings, onSelectTicker, selectedTicker, onDelete }) {
  if (holdings.length === 0) {
    return <div className="empty-state">No holdings yet. Add a ticker below to start tracking it.</div>;
  }

  const fmt = (n) => (n === null || n === undefined ? "—" : `$${n.toFixed(2)}`);

  return (
    <table>
      <thead>
        <tr>
          <th>Ticker</th>
          <th>Shares</th>
          <th>Cost basis</th>
          <th>Current price</th>
          <th>Market value</th>
          <th>Gain / loss</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {holdings.map((h) => (
          <tr
            key={h._id}
            onClick={() => onSelectTicker(h.ticker)}
            style={{ cursor: "pointer", background: selectedTicker === h.ticker ? "#1c1810" : "transparent" }}
          >
            <td className="ticker-cell">{h.ticker}</td>
            <td className="mono-num">{h.shares}</td>
            <td className="mono-num">{fmt(h.costBasis)}</td>
            <td className="mono-num">{fmt(h.currentPrice)}</td>
            <td className="mono-num">{fmt(h.marketValue)}</td>
            <td className={`mono-num ${h.gainLoss > 0 ? "gain" : h.gainLoss < 0 ? "loss" : ""}`}>
              {h.gainLoss === null ? "—" : `${h.gainLoss > 0 ? "+" : ""}${fmt(h.gainLoss)}`}
            </td>
            <td>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(h._id);
                }}
              >
                remove
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
