[![License: CC BY 4.0](https://shields.io)](https://creativecommons.org)

# Optimus

A terminal for options probability and portfolio tracking. Calculates the odds
of an option expiring in-the-money (ITM) using Black-Scholes, fetches
real-time stock prices, and lets you build portfolios that are tracked over
time.

## Structure

```
optimus/
├── server/     Express API + MongoDB (probability calc, live quotes, portfolios)
└── client/     React UI (Vite)
```

## Setup

### 1. Server

```bash
cd server
cp .env.example .env   # fill in MONGODB_URI and FINNHUB_API_KEY
npm install
npm run dev             # http://localhost:4000
```

You'll need:

- A MongoDB connection string (local `mongod`, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)
- A free [Finnhub](https://finnhub.io) API key for real-time quotes

### 2. Client

```bash
cd client
npm install
npm run dev             # http://localhost:5173, proxies /api to the server
```

Open http://localhost:5173.

## API

| Method | Path                                         | Description                                      |
| ------ | -------------------------------------------- | ------------------------------------------------ |
| GET    | `/api/market/quote/:ticker`                  | Real-time price for a ticker                     |
| GET    | `/api/market/probability?S=&K=&days=&IV=&r=` | ITM probability (Black-Scholes)                  |
| GET    | `/api/portfolios`                            | List portfolios                                  |
| POST   | `/api/portfolios`                            | Create a portfolio (`{ name }`)                  |
| GET    | `/api/portfolios/:id`                        | Portfolio with live prices per holding           |
| DELETE | `/api/portfolios/:id`                        | Delete a portfolio                               |
| POST   | `/api/portfolios/:id/holdings`               | Add a holding (`{ ticker, shares, costBasis? }`) |
| DELETE | `/api/portfolios/:id/holdings/:holdingId`    | Remove a holding                                 |
| GET    | `/api/portfolios/:id/history/:ticker`        | Tracked price snapshots for a held ticker        |

## How tracking works

A background job (`server/services/priceTracker.js`) runs on an interval
(`PRICE_TRACK_INTERVAL_MS`, default 15 min) and, for every unique ticker held
across all portfolios, fetches its current price and stores a snapshot. The
"Price History" chart on a portfolio's page reads from these snapshots, so a
ticker needs a few tracking cycles behind it before its chart fills in.

## Probability inputs

You will need _four_ key inputs:

- `S`: Current stock price
- `K`: Target price
- `t` (`days`): Time to expiration in years (Days to Expiration / 365)
- `v` (`IV`): Implied Volatility of the closest option contract (expressed as a decimal, e.g., 0.25 for 25%)

And a reasonable value for the risk-free rate:

- `r`: Risk-free interest rate (e.g., 0.04 for 4.0%)
