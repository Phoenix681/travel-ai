import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth, useUser } from '@clerk/clerk-react';

function Home() {
  const [myTrips, setMyTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  const { getToken } = useAuth();
  const { user, isSignedIn } = useUser();

  const getUserTrips = async () => {
    setLoading(true);
    try {
      const token = await getToken();
      if (!user || !token) { setLoading(false); return; }
      
      const email = user.primaryEmailAddress.emailAddress;
      const response = await axios.get(`http://localhost:5000/api/trips/${email}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setMyTrips(response.data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user && isSignedIn) getUserTrips();
  }, [user, isSignedIn]);

  // --- NEW: DELETE FUNCTION ---
  const handleDelete = async (e, tripId) => {
    e.stopPropagation(); // Stop the card click event
    const confirm = window.confirm("Are you sure you want to delete this trip?");
    if (!confirm) return;

    try {
      await axios.delete(`http://localhost:5000/api/trip/${tripId}`);
      // Remove from UI instantly
      setMyTrips(myTrips.filter(trip => trip._id !== tripId));
    } catch (error) {
      console.error(error);
      alert("Failed to delete trip");
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "1000px", margin: "0 auto", textAlign: "center" }}>
      <h1 style={{ fontSize: "50px", marginBottom: "20px" }}>
        Discover Your Next <br /> <span style={{ color: "orange" }}>AI Adventure</span>
      </h1>
      
      <Link to="/create-trip">
        <button style={{ padding: "15px 30px", background: "black", color: "white", fontSize: "18px", borderRadius: "10px", cursor: "pointer", border: "none" }}>
          + Create New Trip
        </button>
      </Link>

      <hr style={{ margin: "50px 0", border: "1px solid #eee" }} />

      {isSignedIn && (
        <div>
          <h2 style={{ textAlign: "left" }}>My Saved Trips ✈️</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginTop: "30px" }}>
            {myTrips.map((trip) => (
              <div 
                key={trip._id} 
                onClick={() => navigate(`/view-trip/${trip._id}`)}
                style={{ border: "1px solid #ddd", borderRadius: "15px", padding: "20px", textAlign: "left", cursor: "pointer", position: "relative" }}
              >
                <h3 style={{ margin: "0 0 10px 0" }}>{trip.destination}</h3>
                <span style={{ background: "#eee", padding: "5px 10px", borderRadius: "20px", fontSize: "12px" }}>{trip.days} Days</span>
                <span style={{ background: "#eee", padding: "5px 10px", borderRadius: "20px", fontSize: "12px", marginLeft: "5px" }}>{trip.budget}</span>

                {/* DELETE BUTTON */}
                <button 
                  onClick={(e) => handleDelete(e, trip._id)}
                  style={{ position: "absolute", top: "15px", right: "15px", background: "white", border: "none", cursor: "pointer", fontSize: "18px" }}
                  title="Delete Trip"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;