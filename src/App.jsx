import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Company from './pages/Company';
import Industries from './pages/Industries';
import OurStack from './pages/OurStack';
import Contact from './pages/Contact'; // <-- 1. Import the new Contact page

function App() {
  return (
    <Router>
      <div className="bg-white min-h-screen text-slate-900 font-sans flex flex-col">
        
        
        <Navbar />
        
        {/* Main Content */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/company" element={<Company />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/stack" element={<OurStack />} />
            <Route path="/contact" element={<Contact />} /> {/* <-- 2. Add the Route */}
          </Routes>
        </div>

        {/* Footer */}
        <Footer />
        
      </div>
    </Router>
  );
}

export default App;