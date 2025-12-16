import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SignIn } from '@clerk/clerk-react';

import Home from './pages/Home';
import CreateTrip from './pages/CreateTrip';
import ViewTrip from './pages/ViewTrip';
import Header from './components/Header';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Clerk Auth */}
        <Route path="/auth" element={
          <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
            <SignIn />
          </div>
        } />
        
        <Route path="/create-trip" element={<CreateTrip />} />

        {/* --- THE FIX: ALLOW BOTH ROUTES --- */}
        {/* 1. For newly created trips (reads Local Storage) */}
        <Route path="/view-trip" element={<ViewTrip />} />
        
        {/* 2. For saved/shared trips (reads Database) */}
        <Route path="/view-trip/:tripId" element={<ViewTrip />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;