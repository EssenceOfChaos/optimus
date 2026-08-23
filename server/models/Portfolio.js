const mongoose = require("mongoose");

const holdingSchema = new mongoose.Schema({
  ticker: { type: String, required: true, uppercase: true, trim: true },
  shares: { type: Number, required: true, min: 0 },
  // Price per share paid at purchase, optional - used to compute gain/loss
  costBasis: { type: Number, min: 0 },
  addedAt: { type: Date, default: Date.now },
});

const portfolioSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    holdings: [holdingSchema],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Portfolio", portfolioSchema);
