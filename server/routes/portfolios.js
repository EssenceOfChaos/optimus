const express = require("express");
const router = express.Router();
const Portfolio = require("../models/Portfolio");
const PriceSnapshot = require("../models/PriceSnapshot");
const { getRealTimePrice } = require("../services/realTimePrice");

// GET /api/portfolios - list all portfolios (no live prices, keeps this fast)
router.get("/", async (req, res) => {
  const portfolios = await Portfolio.find().sort({ createdAt: -1 });
  res.json(portfolios);
});

// POST /api/portfolios - create a new, empty portfolio
router.post("/", async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "name is required" });
  const portfolio = await Portfolio.create({ name, holdings: [] });
  res.status(201).json(portfolio);
});

// GET /api/portfolios/:id - one portfolio, holdings enriched with live prices
router.get("/:id", async (req, res) => {
  const portfolio = await Portfolio.findById(req.params.id);
  if (!portfolio) return res.status(404).json({ error: "Portfolio not found" });

  const holdingsWithPrice = await Promise.all(
    portfolio.holdings.map(async (holding) => {
      const currentPrice = await getRealTimePrice(holding.ticker);
      const marketValue = currentPrice !== null ? +(currentPrice * holding.shares).toFixed(2) : null;
      const gainLoss =
        currentPrice !== null && holding.costBasis
          ? +((currentPrice - holding.costBasis) * holding.shares).toFixed(2)
          : null;

      return {
        _id: holding._id,
        ticker: holding.ticker,
        shares: holding.shares,
        costBasis: holding.costBasis,
        addedAt: holding.addedAt,
        currentPrice,
        marketValue,
        gainLoss,
      };
    }),
  );

  res.json({
    _id: portfolio._id,
    name: portfolio.name,
    createdAt: portfolio.createdAt,
    holdings: holdingsWithPrice,
  });
});

// DELETE /api/portfolios/:id
router.delete("/:id", async (req, res) => {
  const deleted = await Portfolio.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Portfolio not found" });
  res.status(204).end();
});

// POST /api/portfolios/:id/holdings - add a holding to a portfolio
router.post("/:id/holdings", async (req, res) => {
  const { ticker, shares, costBasis } = req.body;
  if (!ticker || !shares) {
    return res.status(400).json({ error: "ticker and shares are required" });
  }
  const portfolio = await Portfolio.findById(req.params.id);
  if (!portfolio) return res.status(404).json({ error: "Portfolio not found" });

  portfolio.holdings.push({ ticker: ticker.toUpperCase(), shares, costBasis });
  await portfolio.save();
  res.status(201).json(portfolio);
});

// DELETE /api/portfolios/:id/holdings/:holdingId
router.delete("/:id/holdings/:holdingId", async (req, res) => {
  const portfolio = await Portfolio.findById(req.params.id);
  if (!portfolio) return res.status(404).json({ error: "Portfolio not found" });

  const holding = portfolio.holdings.id(req.params.holdingId);
  if (!holding) return res.status(404).json({ error: "Holding not found" });

  holding.deleteOne();
  await portfolio.save();
  res.json(portfolio);
});

// GET /api/portfolios/:id/history/:ticker - price history snapshots for a tracked ticker
router.get("/:id/history/:ticker", async (req, res) => {
  const portfolio = await Portfolio.findById(req.params.id);
  if (!portfolio) return res.status(404).json({ error: "Portfolio not found" });

  const ticker = req.params.ticker.toUpperCase();
  const isHeld = portfolio.holdings.some((h) => h.ticker === ticker);
  if (!isHeld) return res.status(404).json({ error: `${ticker} is not held in this portfolio` });

  const history = await PriceSnapshot.find({ ticker }).sort({ timestamp: 1 }).limit(500);
  res.json(history);
});

module.exports = router;
