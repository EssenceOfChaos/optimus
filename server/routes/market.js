const express = require("express");
const router = express.Router();
const { getStockQuote } = require("../services/realTimePrice");
const calculateProbability = require("../services/probability");

// GET /api/market/quote/:ticker
router.get("/quote/:ticker", async (req, res) => {
  const { ticker } = req.params;
  const quote = await getStockQuote(ticker);
  if (!quote) {
    return res.status(404).json({ error: `"${ticker.toUpperCase()}" is not a valid stock ticker` });
  }
  res.json(quote);
});

// GET /api/market/probability?S=100&K=110&days=30&IV=0.25&r=0.04
router.get("/probability", (req, res) => {
  const { S, K, days, IV, r } = req.query;
  if (!S || !K || !days || !IV) {
    return res.status(400).json({ error: "S, K, days, and IV are required query params" });
  }
  const result = calculateProbability(
    Number(S),
    Number(K),
    Number(days),
    Number(IV),
    r !== undefined ? Number(r) : undefined,
  );
  res.json(result);
});

module.exports = router;
