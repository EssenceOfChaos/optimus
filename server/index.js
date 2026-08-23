require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const marketRoutes = require("./routes/market");
const portfolioRoutes = require("./routes/portfolios");
const { startPriceTracking } = require("./services/priceTracker");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/market", marketRoutes);
app.use("/api/portfolios", portfolioRoutes);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 4000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Optimus server running on http://localhost:${PORT}`);
      startPriceTracking();
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  });
