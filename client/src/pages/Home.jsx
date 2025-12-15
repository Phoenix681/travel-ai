import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Home() {
  const [email, setEmail] = useState('');
  const [myTrips, setMyTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Function to fetch trips from your server
  const handleGetTrips = async () => {
    if (!email) return alert("Please enter an email!");
    
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/trips/${email}`);
      setMyTrips(response.data);
      if(response.data.length === 0) alert("No trips found for this email!");
    } catch (error) {
      console.error(error);
      alert("Failed to fetch trips");
    }
    setLoading(false);
  };

  // Function to handle clicking on a trip card
  const handleTripClick = (trip) => {
    // Save to local storage so ViewTrip page can read it
    const dataToSave = {
      userSelection: {
        destination: trip.destination,
        days: trip.days,
        budget: trip.budget
      },
      tripData: trip.tripData
    };
    localStorage.setItem('currentTrip', JSON.stringify(dataToSave));
    navigate('/view-trip');
  };

  return (
    <div style={{ padding: "40px", maxWidth: "1000px", margin: "0 auto", textAlign: "center" }}>
      
      {/* HERO SECTION */}
      <h1 style={{ fontSize: "50px", marginBottom: "20px" }}>
        Discover Your Next <br /> <span style={{ color: "orange" }}>AI Adventure</span>
      </h1>
      <p style={{ fontSize: "20px", color: "gray", marginBottom: "40px" }}>
        Build personalized itineraries in seconds using Gemini AI.
      </p>
      
      <Link to="/create-trip">
        <button style={{ padding: "15px 30px", background: "black", color: "white", fontSize: "18px", borderRadius: "10px", cursor: "pointer", border: "none" }}>
          + Create New Trip
        </button>
      </Link>

      <hr style={{ margin: "50px 0", border: "1px solid #eee" }} />

      {/* MY TRIPS SECTION */}
      <h2>My Saved Trips ✈️</h2>
      
      <div style={{ marginBottom: "20px" }}>
        <input 
          type="email" 
          placeholder="Enter email to view trips..." 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "10px", width: "250px", marginRight: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <button onClick={handleGetTrips} style={{ padding: "10px 20px", background: "blue", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          {loading ? "Loading..." : "Find My Trips"}
        </button>
      </div>

      {/* GRID OF TRIPS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginTop: "30px" }}>
        {myTrips.map((trip) => (
          <div 
            key={trip._id} 
            onClick={() => handleTripClick(trip)}
            style={{ 
              border: "1px solid #ddd", 
              borderRadius: "15px", 
              padding: "20px", 
              textAlign: "left", 
              cursor: "pointer",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              transition: "0.3s"
            }}
          >
            <h3 style={{ margin: "0 0 10px 0" }}>{trip.destination}</h3>
            <span style={{ background: "#eee", padding: "5px 10px", borderRadius: "20px", fontSize: "12px", marginRight: "5px" }}>
              {trip.days} Days
            </span>
            <span style={{ background: "#eee", padding: "5px 10px", borderRadius: "20px", fontSize: "12px" }}>
              {trip.budget}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Home;