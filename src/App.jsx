import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop'; // Added import for the scroll fix
import Navbar from './components/Navbar';
import Footer from './components/Footer'; 
import Hero from './components/Hero';
import Home from './components/Home';
import Contact from './components/Contact';

function App() {
  return (
    <Router>
      {/* This invisible component watches the URL and snaps the window to the top on every click */}
      <ScrollToTop />

      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        
        {/* ADDED: pt-24 (padding-top) pushes all pages down just enough to clear the fixed navbar */}
        <main className="flex-grow pt-24">
          <Routes>
            {/* The Landing Page (Your Hero & Bento setup) */}
            <Route path="/" element={<Hero />} />
            
            {/* The Dedicated Home Page */}
            <Route path="/home" element={<Home />} />
            
            {/* The Healthcare Division Page placeholder */}
            <Route path="/healthcare" element={<div className="pb-20 text-center text-emerald-700 font-bold text-2xl min-h-screen">Healthcare Division Portal</div>} />
            
            {/* The Contact Page */}
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;