import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function ViewTrip() {
  const [trip, setTrip] = useState(null);
  const [userSelection, setUserSelection] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedData = localStorage.getItem('currentTrip');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setTrip(parsedData.tripData);        // The AI Itinerary
      setUserSelection(parsedData.userSelection); // The "Paris, 3 Days" info
    }
  }, []);

  const handleSaveTrip = async () => {
    // 1. Ask for email (Simple Prompt for now)
    const email = prompt("Enter your email to save this trip:");
    if (!email) return;

    // 2. Prepare the data for MongoDB
    const payload = {
      userEmail: email,
      destination: userSelection.destination,
      budget: userSelection.budget,
      days: userSelection.days,
      tripData: trip
    };

    // 3. Send to Server
    try {
      const res = await axios.post('http://localhost:5000/api/save-trip', payload);
      if (res.status === 201) {
        alert("Success! Trip Saved to Database 💾");
        navigate('/'); // Go back home
      }
    } catch (error) {
      console.error("Save Error:", error);
      alert("Failed to save. Check console.");
    }
  };

  if (!trip) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>No trip generated yet!</h2>
        <Link to="/create-trip">Create One Now</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
      
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <div>
          <Link to="/" style={{ textDecoration: "none", color: "blue" }}>← Go Home</Link>
          <h1>Your Trip to {userSelection?.destination} ✈️</h1>
        </div>
        
        {/* SAVE BUTTON */}
        <button 
          onClick={handleSaveTrip}
          style={{ 
            padding: "12px 24px", 
            background: "black", 
            color: "white", 
            border: "none", 
            borderRadius: "8px", 
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          💾 Save Trip
        </button>
      </div>

      {/* HOTELS */}
      <div style={{ marginTop: "40px" }}>
        <h2>🏨 Hotel Recommendations</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
          {trip.hotels?.map((hotel, index) => (
            <div key={index} style={cardStyle}>
              <h3>{hotel.name}</h3>
              <p>📍 {hotel.address}</p>
              <p>💰 {hotel.price}</p>
              <p>⭐ {hotel.rating} stars</p>
            </div>
          ))}
        </div>
      </div>

      {/* ITINERARY */}
      <div style={{ marginTop: "40px" }}>
        <h2>📅 Daily Itinerary</h2>
        {trip.itinerary?.map((day, index) => (
          <div key={index} style={{ marginBottom: "30px", border: "1px solid #ddd", padding: "20px", borderRadius: "10px", background: "white" }}>
            <h3 style={{ color: "purple" }}>Day {day.day}: {day.theme}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              {day.activities?.map((activity, i) => (
                <div key={i} style={{ padding: "10px", background: "#f9f9f9", borderRadius: "5px" }}>
                  <h4 style={{ margin: "0 0 5px 0" }}>{activity.time}: {activity.place}</h4>
                  <p style={{ margin: "0", color: "#555" }}>{activity.details}</p>
                  <span style={{ fontSize: "12px", color: "green", fontWeight: "bold" }}>💵 {activity.ticketPricing}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "20px",
  backgroundColor: "white",
  boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
};

export default ViewTrip;