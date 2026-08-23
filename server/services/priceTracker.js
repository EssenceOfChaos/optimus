const Portfolio = require("../models/Portfolio");
const PriceSnapshot = require("../models/PriceSnapshot");
const { getRealTimePrice } = require("./realTimePrice");

const TRACK_INTERVAL_MS = Number(process.env.PRICE_TRACK_INTERVAL_MS) || 15 * 60 * 1000; // 15 min default
const RATE_LIMIT_DELAY_MS = 250; // be polite to Finnhub's free-tier rate limit

async function getTrackedTickers() {
  const portfolios = await Portfolio.find({}, "holdings.ticker");
  const tickers = new Set();
  for (const portfolio of portfolios) {
    for (const holding of portfolio.holdings) {
      tickers.add(holding.ticker);
    }
  }
  return [...tickers];
}

async function snapshotPrices() {
  const tickers = await getTrackedTickers();
  for (const ticker of tickers) {
    try {
      const price = await getRealTimePrice(ticker);
      if (price !== null) {
        await PriceSnapshot.create({ ticker, price });
        console.log(`[priceTracker] snapshot ${ticker} = ${price}`);
      }
    } catch (error) {
      console.error(`[priceTracker] failed for ${ticker}:`, error.message);
    }
    await new Promise((resolve) => setTimeout(resolve, RATE_LIMIT_DELAY_MS));
  }
}

function startPriceTracking() {
  snapshotPrices(); // capture an initial snapshot right away
  setInterval(snapshotPrices, TRACK_INTERVAL_MS);
}

module.exports = { startPriceTracking, snapshotPrices };
