import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function CreateTrip() {
  // 1. STATE: This holds the data the user types
  const [formData, setFormData] = useState({
    destination: '',
    days: '',
    budget: 'Moderate' // Default value
  });

  // 2. HANDLER: This updates the state when user types
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData, // Keep existing data
      [name]: value // Update only the specific field changed
    });
  };

  // 3. SUBMIT: What happens when they click "Generate"
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Input:", formData);
    alert("Check the Console (F12) to see the data!");
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
      {/* Simple Back Button */}
      <Link to="/" style={{ textDecoration: "none", color: "blue" }}>← Go Home</Link>
      
      <h1>Tell us your travel preference 🏕️ 🌴</h1>
      <p>Just provide some basic information, and our Trip Planner AI will generate a customized itinerary based on your preferences.</p>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "30px" }}>
        
        {/* DESTINATION INPUT */}
        <div>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>What is destination of choice?</label>
          <input 
            type="text" 
            name="destination"
            placeholder="Ex. Paris, Tokyo, Mumbai"
            value={formData.destination}
            onChange={handleInputChange}
            style={{ width: "100%", padding: "10px", fontSize: "16px" }}
            required
          />
        </div>

        {/* DAYS INPUT */}
        <div>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>How many days are you planning?</label>
          <input 
            type="number" 
            name="days"
            placeholder="Ex. 3"
            value={formData.days}
            onChange={handleInputChange}
            style={{ width: "100%", padding: "10px", fontSize: "16px" }}
            min="1"
            max="10" // Let's limit it to 10 days for now so AI doesn't timeout
            required
          />
        </div>

        {/* BUDGET SELECTION */}
        <div>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>What is Your Budget?</label>
          <select 
            name="budget" 
            value={formData.budget} 
            onChange={handleInputChange}
            style={{ width: "100%", padding: "10px", fontSize: "16px" }}
          >
            <option value="Cheap">Cheap</option>
            <option value="Moderate">Moderate</option>
            <option value="Luxury">Luxury</option>
          </select>
        </div>

        {/* SUBMIT BUTTON */}
        <button 
          type="submit" 
          style={{ 
            padding: "15px", 
            backgroundColor: "black", 
            color: "white", 
            fontSize: "18px", 
            cursor: "pointer",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Generate Trip 🚀
        </button>

      </form>
    </div>
  );
}

export default CreateTrip;