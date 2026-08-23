import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function PriceHistoryChart({ ticker, history }) {
  if (!ticker) {
    return <div className="empty-state">Click a ticker in the table above to see its tracked price history.</div>;
  }

  if (history.length < 2) {
    return (
      <div className="empty-state">
        Not enough snapshots for {ticker} yet. Optimus records a price snapshot for every held
        ticker on an interval (default every 15 min) — check back after a few cycles.
      </div>
    );
  }

  const data = history.map((h) => ({
    time: new Date(h.timestamp).toLocaleString(undefined, {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }),
    price: h.price,
  }));

  return (
    <div>
      <div className="eyebrow" style={{ marginBottom: 4 }}>
        {ticker} — tracked price
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#241f14" vertical={false} />
          <XAxis dataKey="time" stroke="#55503f" fontSize={11} tickLine={false} />
          <YAxis
            stroke="#55503f"
            fontSize={11}
            tickLine={false}
            domain={["auto", "auto"]}
            tickFormatter={(v) => `$${v}`}
          />
          <Tooltip
            contentStyle={{ background: "#17150f", border: "1px solid #322c1f", fontSize: 12 }}
            labelStyle={{ color: "#8c8574" }}
          />
          <Line type="monotone" dataKey="price" stroke="#ffb000" dot={false} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
