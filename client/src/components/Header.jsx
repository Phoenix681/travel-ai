import React from 'react';
import { UserButton, useUser } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

function Header() {
  const { user, isSignedIn } = useUser();

  return (
    <div style={{ padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
      <Link to="/" style={{ textDecoration: "none", color: "black", fontWeight: "bold", fontSize: "20px" }}>
        🌍 Travel AI
      </Link>

      <div>
        {isSignedIn ? (
          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <Link to="/create-trip" style={{ textDecoration: "none", color: "black" }}>+ Create Trip</Link>
            
            {/* NOW WE USE THE USER VARIABLE HERE: */}
            <span style={{ fontWeight: "bold" }}>Hi, {user?.firstName}!</span> 

            <UserButton />
          </div>
        ) : (
          <Link to="/auth">
            <button style={{ padding: "10px 20px", background: "black", color: "white", borderRadius: "5px", border: "none", cursor: "pointer" }}>
              Sign In
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}

export default Header;