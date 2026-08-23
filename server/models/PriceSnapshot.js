const mongoose = require("mongoose");

const priceSnapshotSchema = new mongoose.Schema({
  ticker: { type: String, required: true, uppercase: true },
  price: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now },
});

// Fast range queries for a given ticker's history
priceSnapshotSchema.index({ ticker: 1, timestamp: 1 });

module.exports = mongoose.model("PriceSnapshot", priceSnapshotSchema);
