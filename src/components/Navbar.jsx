import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Activity, Code, PenTool, Video, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  // Handle scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const services = [
    { name: 'Branding', icon: PenTool, link: '/services/branding', desc: 'Identity & Strategy' },
    { name: 'Development', icon: Code, link: '/services/development', desc: 'Web & Enterprise Software' },
    { name: 'Video Production', icon: Video, link: '/services/video-production', desc: 'Cinematic High-Engagement Visuals' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)] py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* LOGO */}
          <Link to="/" className="text-2xl font-extrabold tracking-tight flex items-center gap-1.5 z-50 relative">
            <span className="text-slate-900">Skora</span>
            <span className="w-2 h-2 rounded-full bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]"></span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-8">
            
            {/* 1. Home */}
            <Link to="/home" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors py-2">
              Home
            </Link>

            {/* 2. Services Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors py-2">
                Services <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {activeDropdown === 'services' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full -left-6 pt-4 w-[400px]"
                  >
                    <div className="bg-white border border-slate-100 rounded-2xl shadow-xl p-4 grid grid-cols-1 gap-y-2">
                      {services.map((item, idx) => (
                        <Link key={idx} to={item.link} className="flex items-center gap-4 group/item p-3 hover:bg-slate-50 rounded-xl transition-colors">
                          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors">
                            <item.icon size={20} />
                          </div>
                          <div>
                            <h5 className="text-sm font-bold text-slate-900 group-hover/item:text-blue-600 transition-colors mb-0.5">{item.name}</h5>
                            <p className="text-xs text-slate-500">{item.desc}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. HEALTHCARE IT (Prominent & Unchanged) */}
            <Link to="/healthcare" className="flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-600 transition-colors py-2 relative group">
              <Activity size={16} className="text-emerald-500" />
              <span>Healthcare IT</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-300"></span>
            </Link>

            {/* 4. News & Blogs */}
            <Link to="/news" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors py-2">
              News & Blogs
            </Link>

            {/* 5. Contact */}
            <Link to="/contact" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors py-2">
              Contact
            </Link>

          </nav>

          {/* DESKTOP CTA BUTTON */}
          <div className="hidden lg:flex items-center gap-4">
            {/* If we are NOT on the contact page, show the button */}
            {!isContactPage && (
              <Link to="/contact" className="group flex items-center gap-2 px-6 py-2.5 bg-slate-900 hover:bg-blue-600 text-white font-bold text-sm rounded-full transition-all shadow-md hover:shadow-lg cursor-pointer">
                <span>Start Project</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>

          {/* MOBILE MENU TOGGLE */}
          <button 
            className="lg:hidden relative z-50 p-2 text-slate-900 bg-slate-100 rounded-full"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>
      </div>

      {/* MOBILE FULLSCREEN MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-0 pt-24 bg-white z-40 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col px-6 pb-12 gap-6">
              
              <div className="space-y-4">
                <Link to="/" className="block text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">Home</Link>
              </div>

              <div className="space-y-4 mt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">Services</h4>
                {services.map((item, idx) => (
                  <Link key={idx} to={item.link} className="flex items-center gap-3 text-lg font-bold text-slate-900">
                    <item.icon size={18} className="text-blue-600" /> {item.name}
                  </Link>
                ))}
              </div>

              <div className="space-y-4 mt-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">Dedicated Divisions</h4>
                <Link to="/healthcare" className="flex items-center gap-3 text-xl font-bold text-emerald-600">
                  <Activity size={22} /> Healthcare IT
                </Link>
              </div>

              <div className="space-y-4 mt-4">
                <Link to="/news" className="block text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">News & Blogs</Link>
                <Link to="/contact" className="block text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Contact</Link>
              </div>

              <Link to="/contact" className="mt-6 flex items-center justify-center gap-2 w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg">
                <span>Start Project</span> <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;