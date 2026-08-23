import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import PortfolioDetail from "./pages/PortfolioDetail.jsx";

function LiveClock() {
  const now = new Date();
  return (
    <span className="topbar__clock mono-num">
      {now.toLocaleDateString(undefined, { month: "short", day: "2-digit", year: "numeric" })}
    </span>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="topbar__brand">
          <span className="topbar__brand-mark">OPTIMUS</span>
          <span className="topbar__brand-sub">options &amp; portfolio terminal</span>
        </Link>
        <LiveClock />
      </header>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/portfolios/:id" element={<PortfolioDetail />} />
      </Routes>
    </div>
  );
}
