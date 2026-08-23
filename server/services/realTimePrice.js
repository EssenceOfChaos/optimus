/**
 * Fetches the real-time price for a given stock ticker.
 * @param {*} ticker
 * @returns
 */
async function getRealTimePrice(ticker) {
  const apiKey = process.env.FINNHUB_API_KEY;
  ticker = ticker.toUpperCase();

  const url = `https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    // 'c' stands for current price in Finnhub's response schema
    if (data.c) {
      return data.c;
    } else {
      throw new Error("Invalid ticker symbol or API limit reached.");
    }
  } catch (error) {
    console.error("Error fetching price:", error.message);
    return null;
  }
}

/**
 * Fetches a full quote (price, company name, logo) for a given ticker.
 * Returns null when the ticker doesn't correspond to a real stock.
 * @param {string} ticker
 * @returns {Promise<{ticker: string, name: string, price: number, logo: string|null}|null>}
 */
async function getStockQuote(ticker) {
  const apiKey = process.env.FINNHUB_API_KEY;
  const symbol = ticker.toUpperCase();

  try {
    const [quoteRes, profileRes] = await Promise.all([
      fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apiKey}`),
      fetch(`https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${apiKey}`),
    ]);
    const [quote, profile] = await Promise.all([quoteRes.json(), profileRes.json()]);

    // Finnhub returns c: 0 for the quote and an empty {} profile for symbols
    // that don't correspond to a real stock, rather than an HTTP error.
    if (!quote.c || !profile.name) {
      return null;
    }

    return {
      ticker: symbol,
      name: profile.name,
      price: quote.c,
      logo: profile.logo || null,
    };
  } catch (error) {
    console.error("Error fetching quote:", error.message);
    return null;
  }
}

module.exports = { getRealTimePrice, getStockQuote };
