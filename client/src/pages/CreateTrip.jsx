import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import axios from 'axios'; // Import Axios

function CreateTrip() {
  const [formData, setFormData] = useState({
    destination: '',
    days: '',
    budget: 'Moderate'
  });

  // New State: To show "Generating..." while waiting
  const [loading, setLoading] = useState(false);

  // Hook to move to another page (we will use this later)
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // 1. Start Loading

    try {
      // 2. Send data to YOUR backend (not Gemini directly)
      const response = await axios.post('http://localhost:5000/api/generate-trip', formData);

      // 3. Success!
      console.log("AI RESPONSE:", response.data);
      setLoading(false); // Stop loading

      const finalData = {
        userSelection: formData, // Save what the user typed (City, Days, Budget)
        tripData: response.data // Save what AI gave us
      };
      localStorage.setItem('currentTrip', JSON.stringify(finalData));

      navigate('/view-trip');

    } catch (error) {
      console.error("Error generating trip:", error);
      setLoading(false);
      alert("Something went wrong. Check the console.");
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
      <Link to="/" style={{ textDecoration: "none", color: "blue" }}>← Go Home</Link>

      <h1>Tell us your travel preference 🏕️ 🌴</h1>
      <p>Just provide some basic information, and our Trip Planner AI will generate a customized itinerary based on your preferences.</p>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "30px" }}>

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
            disabled={loading} // Disable input while loading
          />
        </div>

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
            max="10"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>What is Your Budget?</label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleInputChange}
            style={{ width: "100%", padding: "10px", fontSize: "16px" }}
            disabled={loading}
          >
            <option value="Cheap">Cheap</option>
            <option value="Moderate">Moderate</option>
            <option value="Luxury">Luxury</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading} // Disable button while loading
          style={{
            padding: "15px",
            backgroundColor: loading ? "grey" : "black", // Change color when loading
            color: "white",
            fontSize: "18px",
            cursor: loading ? "not-allowed" : "pointer",
            border: "none",
            borderRadius: "5px"
          }}
        >
          {loading ? "Generating your trip... (Wait 5s)" : "Generate Trip 🚀"}
        </button>

      </form>
    </div>
  );
}

export default CreateTrip;