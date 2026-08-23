/**
 * Standard Normal Cumulative Distribution Function (CDF)
 * Approximates the area under the normal curve from -infinity to x
 */
function normalCDF(x) {
  const b1 = 0.31938153;
  const b2 = -0.356563782;
  const b3 = 1.781477937;
  const b4 = -1.821255978;
  const b5 = 1.330274429;
  const p = 0.2316419;
  const c = 0.39894228;

  if (x >= 0) {
    let t = 1.0 / (1.0 + p * x);
    return (
      1.0 -
      c *
        Math.exp((-x * x) / 2.0) *
        t *
        (t * (t * (t * (t * b5 + b4) + b3) + b2) + b1)
    );
  } else {
    let t = 1.0 / (1.0 - p * x);
    return (
      c *
      Math.exp((-x * x) / 2.0) *
      t *
      (t * (t * (t * (t * b5 + b4) + b3) + b2) + b1)
    );
  }
}

/**
 * Calculates the probability of a stock finishing above or below a target price
 * @param {number} S - Current Stock Price
 * @param {number} K - Target Price (Y)
 * @param {number} days - Days until target time (Z)
 * @param {number} IV - Implied Volatility (as a decimal, e.g., 0.30)
 * @param {number} r - Risk-free interest rate (as a decimal, e.g., 0.04)
 */
function calculateProbability(S, K, days, IV, r = 0.04) {
  // Convert days to year fraction (T)
  const T = days / 365;

  if (T <= 0) return S >= K ? 1.0 : 0.0;

  // Calculate d2 from the Black-Scholes formula
  const d1 = (Math.log(S / K) + (r + (IV * IV) / 2) * T) / (IV * Math.sqrt(T));
  const d2 = d1 - IV * Math.sqrt(T);

  // Probability of finishing ABOVE target K
  const probAbove = normalCDF(d2);

  // Probability of finishing BELOW target K
  const probBelow = 1 - probAbove;

  return {
    targetPrice: K,
    daysToExpiration: days,
    probabilityAbove: (probAbove * 100).toFixed(2) + "%",
    probabilityBelow: (probBelow * 100).toFixed(2) + "%",
  };
}

module.exports = calculateProbability;
