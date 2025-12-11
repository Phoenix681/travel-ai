import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function ViewTrip() {
  const [trip, setTrip] = useState(null);

  useEffect(() => {
    // 1. Get the data from Local Storage
    const savedTrip = localStorage.getItem('currentTrip');
    if (savedTrip) {
      setTrip(JSON.parse(savedTrip));
    }
  }, []);

  // If no data is found (user went directly to this link)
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
      <Link to="/" style={{ textDecoration: "none", color: "blue" }}>← Go Home</Link>
      
      {/* HEADER */}
      <div style={{ marginTop: "20px" }}>
        <h1>Your Trip Plan ✈️</h1>
        <p>Here is your personalized itinerary.</p>
      </div>

      {/* HOTELS SECTION */}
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

      {/* ITINERARY SECTION */}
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

// Simple CSS for the Hotel Cards
const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "20px",
  backgroundColor: "white",
  boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
};

export default ViewTrip;