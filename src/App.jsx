import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; // Import Footer
import Home from './pages/Home';
import Company from './pages/Company';
import Industries from './pages/Industries';
import OurStack from './pages/OurStack';

function App() {
  return (
    <Router>
      <div className="bg-white min-h-screen text-slate-900 font-sans flex flex-col">
        {/* Navbar (Fixed Top) */}
        <Navbar />
        
        {/* Main Content (Grows to fill space) */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/company" element={<Company />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/stack" element={<OurStack />} />
          </Routes>
        </div>

        {/* Footer (Always at bottom) */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;