const mongoose = require("mongoose");

const TripSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true,
  },
  destination: {
    type: String,
    required: true,
  },
  budget: {
    type: String,
    required: true,
  },
  days: {
    type: Number,
    required: true,
  },
  tripData: {
    type: JSON, // This stores the big AI object
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Trip", TripSchema);