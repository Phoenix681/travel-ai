import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth, useUser } from '@clerk/clerk-react';
import { GetPlacePhoto } from '../service/GlobalApi';

function ViewTrip() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { getToken } = useAuth();
  const { user } = useUser();

  const [trip, setTrip] = useState(null);
  const [userSelection, setUserSelection] = useState(null);
  const [heroUrl, setHeroUrl] = useState('/placeholder.jpg');

  // --- NEW: STATE FOR SHARE DIALOG ---
  const [openShareDialog, setOpenShareDialog] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  // --- FETCH DATA ---
  useEffect(() => {
    const fetchTrip = async () => {
      if (tripId) {
        // Load from Server (Public)
        try {
          const res = await axios.get(`http://localhost:5000/api/trip/${tripId}`);
          setTrip(res.data.tripData);
          setUserSelection({
            destination: res.data.destination,
            budget: res.data.budget,
            days: res.data.days
          });
        } catch (error) {
          console.error("Error:", error);
          navigate('/');
        }
      } else {
        // Load from Local Storage (Unsaved)
        const saved = localStorage.getItem('currentTrip');
        if (saved) {
          const parsed = JSON.parse(saved);
          setTrip(parsed.tripData);
          setUserSelection(parsed.userSelection);
        }
      }
    };
    fetchTrip();
  }, [tripId]);

  // --- FETCH PHOTO ---
  useEffect(() => {
    if (userSelection?.destination) {
      GetPlacePhoto(userSelection.destination).then((url) => {
        if (url) setHeroUrl(url);
      });
    }
  }, [userSelection]);

  // --- SAVE HANDLER ---
  const handleSaveTrip = async () => {
    // 1. Prevent saving if already saved
    if (tripId) {
      return; // Do nothing if it's already saved
    }

    const userEmail = user?.primaryEmailAddress?.emailAddress;
    if (!userEmail) return alert("Please sign in to save!");

    const token = await getToken();
    const payload = {
      userEmail: userEmail,
      destination: userSelection?.destination,
      budget: userSelection?.budget,
      days: userSelection?.days,
      tripData: trip
    };

    try {
      const res = await axios.post('http://localhost:5000/api/save-trip', payload, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.status === 201) {
        // Navigate to the new ID URL to "lock" the saved state
        navigate(`/view-trip/${res.data._id}`);
      }
    } catch (error) {
      console.error(error);
      alert("Save failed");
    }
  };

  // --- SHARE HANDLER ---
  const handleShare = () => {
    if (!tripId) {
      alert("Please SAVE the trip first to generate a link!");
      return;
    }
    setOpenShareDialog(true);
    setCopySuccess(false);
  };

  const handleCopyLink = () => {
    const link = window.location.href; // The current URL
    navigator.clipboard.writeText(link).then(() => {
      setCopySuccess(true);
      setTimeout(() => setOpenShareDialog(false), 2000); // Close after 2s
    });
  };

  if (!trip) return <div style={{ padding: "50px", textAlign: "center" }}>Loading...</div>;

  return (
    <div style={{ padding: "40px", maxWidth: "1000px", margin: "0 auto", position: "relative" }}>

      {/* HERO SECTION */}
      <div style={{ position: "relative", marginBottom: "40px" }}>
        <img src={heroUrl} alt="Dest" style={{ width: "100%", height: "350px", objectFit: "cover", borderRadius: "15px" }} />
        <div style={{ position: "absolute", bottom: "20px", left: "20px", background: "rgba(0,0,0,0.6)", color: "white", padding: "15px 25px", borderRadius: "10px", backdropFilter: "blur(5px)" }}>
          <h1 style={{ margin: 0, fontSize: "40px" }}>{userSelection?.destination}</h1>
          <p style={{ margin: "5px 0 0 0", fontSize: "18px" }}>{userSelection?.days} Days • {userSelection?.budget} Budget</p>
        </div>
      </div>

      {/* --- ACTION BUTTONS --- */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <Link to="/" style={{ textDecoration: "none", color: "#444", fontWeight: "bold" }}>← Back to Home</Link>

        <div style={{ display: "flex", gap: "10px" }}>
          {/* SHARE BUTTON */}
          <button
            onClick={handleShare}
            style={{ padding: "12px 20px", background: "white", color: "black", border: "1px solid #ccc", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}
          >
            🚀 Share
          </button>

          {/* SAVE BUTTON */}
          {/* SAVE BUTTON - DYNAMIC STYLE */}
          <button
            onClick={handleSaveTrip}
            disabled={tripId} // Disable clicking if already saved
            style={{
              padding: "12px 24px",
              // If tripId exists, make it Green. If not, Black.
              background: tripId ? "green" : "black",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: tripId ? "default" : "pointer", // Change cursor
              fontWeight: "bold"
            }}
          >
            {tripId ? "✅ Saved" : "💾 Save"}
          </button>
        </div>
      </div>

      {/* CONTENT SECTIONS (Hotels & Itinerary) */}
      <div style={{ marginBottom: "50px" }}>
        <h2>🏨 Hotel Recommendations</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "25px" }}>
          {trip.hotels?.map((hotel, index) => <HotelCard key={index} hotel={hotel} />)}
        </div>
      </div>

      <div>
        <h2>📅 Daily Itinerary</h2>
        {trip.itinerary?.map((day, index) => (
          <div key={index} style={{ marginBottom: "30px", border: "1px solid #eee", padding: "25px", borderRadius: "15px", background: "white", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" }}>
            <h3 style={{ color: "#E05D5D", margin: "0 0 20px 0" }}>Day {day.day}: {day.theme}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {day.activities?.map((activity, i) => (
                <div key={i} style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
                  <div style={{ background: "#f0f0f0", padding: "10px", borderRadius: "8px", minWidth: "80px", textAlign: "center", fontWeight: "bold", fontSize: "14px" }}>{activity.time}</div>
                  <div>
                    <h4 style={{ margin: "0 0 5px 0" }}>{activity.place}</h4>
                    <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>{activity.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* --- SHARE DIALOG (POPUP) --- */}
      {openShareDialog && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
          <div style={{ background: "white", padding: "30px", borderRadius: "15px", width: "400px", textAlign: "center", boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}>

            <h2 style={{ marginTop: 0 }}>Share this Trip 🌍</h2>
            <p style={{ color: "gray", marginBottom: "20px" }}>Send this link to your friends!</p>

            <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
              <input
                type="text"
                value={window.location.href}
                readOnly
                style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "1px solid #ddd", background: "#f9f9f9" }}
              />
              <button
                onClick={handleCopyLink}
                style={{ padding: "10px 20px", background: copySuccess ? "green" : "blue", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}
              >
                {copySuccess ? "Copied!" : "Copy"}
              </button>
            </div>

            <button onClick={() => setOpenShareDialog(false)} style={{ background: "transparent", border: "none", color: "gray", cursor: "pointer", textDecoration: "underline" }}>
              Close Window
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

// Sub Component
function HotelCard({ hotel }) {
  const [photoUrl, setPhotoUrl] = useState('/placeholder.jpg');
  useEffect(() => {
    if (hotel) GetPlacePhoto(hotel.name).then(url => { if (url) setPhotoUrl(url); });
  }, [hotel]);
  return (
    <div style={{ border: "1px solid #eee", borderRadius: "15px", overflow: "hidden", background: "white", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" }}>
      <img src={photoUrl} alt={hotel.name} style={{ width: "100%", height: "180px", objectFit: "cover" }} />
      <div style={{ padding: "15px" }}>
        <h3 style={{ fontSize: "18px", margin: "0 0 10px 0" }}>{hotel.name}</h3>
        <p style={{ fontSize: "14px", color: "gray" }}>📍 {hotel.address}</p>
        <div style={{ marginTop: "10px" }}>💰 {hotel.price}</div>
      </div>
    </div>
  );
}

export default ViewTrip;