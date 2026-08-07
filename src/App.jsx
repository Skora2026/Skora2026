import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; 
import Hero from './components/Hero';
import Home from './components/Home';
import Contact from './components/Contact';

// Inner layout component to access current route
const AppLayout = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/' || location.pathname === '/home';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      
      {/* DYNAMIC PADDING: Removes pt-24 on landing pages so Hero hits the very top */}
      <main className={`flex-grow ${isLandingPage ? '' : 'pt-24'}`}>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/home" element={<Home />} />
          <Route path="/healthcare" element={<div className="pb-20 pt-10 text-center text-emerald-700 font-bold text-2xl min-h-screen">Healthcare Division Portal</div>} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppLayout />
    </Router>
  );
}

export default App;