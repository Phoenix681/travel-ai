const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();
const { ClerkExpressRequireAuth } = require('@clerk/clerk-sdk-node');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose
.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected Successfully"))
.catch((err) => console.log("MongoDB Connection Error:", err));

const Trip = require("./models/Trip"); // Mongoose model for trips

// --- AI CONFIGURATION ---
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// --- THE MAIN ROUTE ---
app.post("/api/generate-trip", async (req, res) => {
  const { destination, days, budget } = req.body;

  if (!destination || !days || !budget) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  console.log(`Generating trip for: ${destination}, ${days} days, ${budget} budget...`);

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    // The Prompt Engineering
    const prompt = `
      Generate a travel itinerary for a ${days}-day trip to ${destination} with a ${budget} budget.
      
      Return the response in strictly valid JSON format (no markdown, no backticks).
      
      The JSON must follow this structure exactly:
      {
        "hotels": [
          { "name": "Hotel Name", "address": "Hotel Address", "price": "Price per night", "rating": "stars" }
        ],
        "itinerary": [
          {
            "day": 1,
            "theme": "Theme of the day (e.g., Historical Tour)",
            "activities": [
              { "place": "Place Name", "details": "What to do there", "ticketPricing": "Estimated cost", "time": "Morning/Afternoon/Evening" }
            ]
          }
        ]
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Sometimes AI wraps JSON in markdown like ```json ... ```. We clean that up.
    const cleanText = text.replace(/```json/g, "").replace(/```/g, "");
    const tripData = JSON.parse(cleanText);

    console.log("Trip generated successfully!");
    res.json(tripData);

  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to generate trip" });
  }
});

// --- SAVE TRIP ROUTE ---
// The 'ClerkExpressRequireAuth()' is the Bouncer!
app.post("/api/save-trip", ClerkExpressRequireAuth(), async (req, res) => {
  try {
    const { userEmail, destination, budget, days, tripData } = req.body;

    if (!userEmail || !tripData) {
      return res.status(400).json({ error: "Missing details" });
    }

    const newTrip = new Trip({
      userEmail,
      destination,
      budget,
      days,
      tripData
    });

    await newTrip.save();
    console.log("Trip saved for:", userEmail);
    res.status(201).json(newTrip);

  } catch (error) {
    console.error("Save Error:", error);
    res.status(500).json({ error: "Failed to save trip" });
  }
});

// --- GET TRIPS BY EMAIL ---
app.get("/api/trips/:email", ClerkExpressRequireAuth(), async (req, res) => { 
  try {
    const { email } = req.params;
    // Find all trips where userEmail matches the link
    const trips = await Trip.find({ userEmail: email });
    res.json(trips);
  } catch (error) {
    console.error("Fetch Error:", error);
    res.status(500).json({ error: "Failed to fetch trips" });
  }
});

// --- GET SINGLE TRIP BY ID (PUBLIC) ---
app.get("/api/trip/:tripId", async (req, res) => {
  try {
    const { tripId } = req.params;
    // Find the trip by its unique MongoDB ID (_id)
    const trip = await Trip.findById(tripId);
    
    if (!trip) {
      return res.status(404).json({ error: "Trip not found" });
    }
    
    res.json(trip);
  } catch (error) {
    console.error("Fetch Error:", error);
    res.status(500).json({ error: "Server Error" });
  }
});

// --- DELETE TRIP ---
app.delete("/api/trip/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Trip.findByIdAndDelete(id);
    res.status(200).json({ message: "Trip Deleted" });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ error: "Failed to delete" });
  }
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(401).send('Unauthenticated!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});