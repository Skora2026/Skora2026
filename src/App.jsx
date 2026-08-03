import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; 
import Hero from './components/Hero';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/healthcare" element={<div className="pt-32 text-center text-emerald-700 font-bold text-2xl">Healthcare Division Page</div>} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;