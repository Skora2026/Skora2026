import { ArrowUp, Sparkles, Send, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

// --- Animated Particle System ---
const FloatingParticles = () => {
  // Generates random starting positions and animation paths for our cinematic particles
  const particles = Array.from({ length: 15 });
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            y: Math.random() * 500,
            opacity: Math.random() * 0.5 + 0.1,
            scale: Math.random() * 2 + 0.5,
          }}
          animate={{
            y: [null, Math.random() * -200 - 50],
            opacity: [null, Math.random() * 0.8 + 0.4, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

const Footer = () => {
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative text-white pt-24 pb-12 overflow-hidden border-t border-slate-800/80 bg-[#020409]">
      
      {/* 1. Cinematic Animated Background */}
      <FloatingParticles />
      
      {/* Deep Space Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[500px] bg-gradient-to-b from-blue-900/10 via-cyan-900/5 to-transparent rounded-[100%] blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-gradient-to-tl from-indigo-600/10 to-transparent blur-[120px] pointer-events-none"></div>
      
      {/* Architectural Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)', backgroundSize: '60px 60px' }}>
      </div>

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* TOP CALLOUT: Premium Glowing Strategy Banner - CONTEXT AWARE */}
        {!isContactPage && (
          <div className="relative mb-20 p-8 md:p-12 rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#061022]/90 to-slate-900/90 border border-slate-700/50 backdrop-blur-3xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden group">
            
            {/* Subtle Radar Pulse Circle inside the banner */}
            <div className="absolute -right-12 -top-12 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all duration-700 pointer-events-none"></div>
            <div className="absolute left-0 bottom-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-4 shadow-[0_0_15px_rgba(34,211,238,0.15)]">
                  <Sparkles size={14} /> Global Enterprise Architecture
                </div>
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-3">
                  Ready to scale your platform into the future?
                </h3>
                <p className="text-slate-400 text-base max-w-xl">
                  Partner with Skora's elite engineers to build high-performance cloud infrastructure and immersive digital experiences.
                </p>
              </div>
              
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-base rounded-full transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] flex items-center justify-center gap-2 group/btn cursor-pointer">
                  <span>Book a Consultation</span>
                  <ArrowRight size={18} className="group-hover/btn:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* MAIN MULTI-COLUMN FOOTER LINKS */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 pb-16 border-b border-slate-800/80">
          
          {/* Brand & Telemetry Column */}
          <div className="col-span-2">
            <Link to="/" className="text-3xl font-extrabold tracking-tight flex items-center gap-2 mb-4">
              <span>Skora</span><span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]"></span>
            </Link>
            <p className="text-slate-400 max-w-sm text-sm leading-relaxed mb-6">
              Architecting mission-critical software, HIPAA-compliant healthcare portals, and cinematic web interfaces globally.
            </p>
            
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-900/50 border border-slate-800 rounded-xl text-xs font-semibold text-emerald-400 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> 99.99% Uptime
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900/50 border border-slate-800 rounded-xl text-xs font-semibold text-cyan-400 backdrop-blur-md">
                <ShieldCheck size={14} /> Enterprise Secured
              </span>
            </div>
          </div>

          {/* Expertise */}
          <div>
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest mb-6">Expertise</h4>
            <ul className="space-y-3.5 text-sm font-medium text-slate-400">
              <li><Link to="/services/branding" className="hover:text-cyan-400 transition-colors">Branding</Link></li>
              <li><Link to="/services/development" className="hover:text-cyan-400 transition-colors">Development</Link></li>
              <li><Link to="/services/video-production" className="hover:text-cyan-400 transition-colors">Video Production</Link></li>
              <li><Link to="/healthcare" className="hover:text-emerald-400 transition-colors">Healthcare IT</Link></li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest mb-6">Platform</h4>
            <ul className="space-y-3.5 text-sm font-medium text-slate-400">
              <li><Link to="/about" className="hover:text-cyan-400 transition-colors">Company</Link></li>
              <li><Link to="/news" className="hover:text-cyan-400 transition-colors">News & Blogs</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link></li>
              <li><Link to="/careers" className="hover:text-cyan-400 transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest mb-6">Legal</h4>
            <ul className="space-y-3.5 text-sm font-medium text-slate-400">
              <li><Link to="/privacy" className="hover:text-cyan-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-cyan-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="/security" className="hover:text-cyan-400 transition-colors">Security</Link></li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest mb-6">Wire</h4>
            <p className="text-xs text-slate-400 mb-3">Get advanced technical dispatches weekly.</p>
            
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2.5">
              <input 
                type="email" 
                placeholder="Enter work email" 
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors backdrop-blur-md"
              />
              <button type="submit" className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs rounded-xl transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)] flex items-center justify-center gap-1.5 cursor-pointer">
                <span>Join Network</span> <Send size={12} />
              </button>
            </form>
          </div>

        </div>

        {/* BOTTOM BAR, COPYRIGHT & SCROLL TO TOP */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-6 text-xs font-medium text-slate-500 relative z-20">
          <p>© {new Date().getFullYear()} Skora Technologies Inc. All rights reserved.</p>
          
          <div className="flex items-center gap-3">
            {/* Facebook SVG */}
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-9 h-9 bg-slate-900/80 hover:bg-[#1877F2] hover:text-white rounded-full flex items-center justify-center transition-all border border-slate-700 text-slate-400 shadow-sm backdrop-blur-md">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.324V1.325C24 .597 23.403 0 22.675 0z"/></svg>
            </a>
            {/* Instagram SVG */}
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 bg-slate-900/80 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#bc1888] hover:text-white rounded-full flex items-center justify-center transition-all border border-slate-700 text-slate-400 shadow-sm backdrop-blur-md">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            {/* Twitter/X SVG */}
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-9 h-9 bg-slate-900/80 hover:bg-black hover:border-slate-500 hover:text-white rounded-full flex items-center justify-center transition-all border border-slate-700 text-slate-400 shadow-sm backdrop-blur-md">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            {/* LinkedIn SVG */}
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 bg-slate-900/80 hover:bg-[#0A66C2] hover:text-white rounded-full flex items-center justify-center transition-all border border-slate-700 text-slate-400 shadow-sm backdrop-blur-md">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>

            {/* Glowing Interactive Back-to-Top Button */}
            <button 
              onClick={scrollToTop}
              className="group flex items-center gap-1.5 px-4 py-2 bg-slate-800/80 border border-slate-600 hover:border-cyan-400 rounded-full text-xs font-bold text-white transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] cursor-pointer ml-4 backdrop-blur-md"
            >
              <span>Top</span>
              <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform text-cyan-400" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;