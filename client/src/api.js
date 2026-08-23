const BASE = "/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  getPortfolios: () => request("/portfolios"),
  createPortfolio: (name) => request("/portfolios", { method: "POST", body: JSON.stringify({ name }) }),
  getPortfolio: (id) => request(`/portfolios/${id}`),
  deletePortfolio: (id) => request(`/portfolios/${id}`, { method: "DELETE" }),
  addHolding: (id, holding) =>
    request(`/portfolios/${id}/holdings`, { method: "POST", body: JSON.stringify(holding) }),
  deleteHolding: (id, holdingId) =>
    request(`/portfolios/${id}/holdings/${holdingId}`, { method: "DELETE" }),
  getHistory: (id, ticker) => request(`/portfolios/${id}/history/${ticker}`),
  getQuote: (ticker) => request(`/market/quote/${ticker}`),
  getProbability: (params) =>
    request(`/market/probability?${new URLSearchParams(params).toString()}`),
};
