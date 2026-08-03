import { Link } from 'react-router-dom';
import { Activity, ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="w-full bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Skora<span className="text-blue-600">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-blue-600 cursor-pointer transition-colors">
              Platform <ChevronDown size={14} />
            </div>
            <div className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-blue-600 cursor-pointer transition-colors">
              Solutions <ChevronDown size={14} />
            </div>
            <Link to="/features" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Features</Link>
            <Link to="/company" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Company</Link>
          </div>
          
          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <Link to="/healthcare" className="text-sm font-bold text-emerald-700 hover:text-emerald-800 transition-colors flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
              <Activity size={16} /> Healthcare IT
            </Link>
            <Link to="/contact" className="px-6 py-2.5 bg-slate-900 hover:bg-blue-600 text-white text-sm font-bold rounded-full shadow-md transition-all">
              Book a Demo
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;