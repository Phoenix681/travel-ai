import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreateTrip from './pages/CreateTrip';

function App() {
  return (
    <BrowserRouter>
      {/* The Navbar will go here later so it stays on every page */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create-trip" element={<CreateTrip />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;