import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreateTrip from './pages/CreateTrip';
import ViewTrip from './pages/ViewTrip'; // Importing the new page

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create-trip" element={<CreateTrip />} />
        <Route path="/view-trip" element={<ViewTrip />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;