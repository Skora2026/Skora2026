import { ArrowUp, Sparkles, Send, ArrowRight, ShieldCheck, Globe, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#020408] text-white pt-24 pb-12 overflow-hidden border-t border-slate-800/80">
      
      {/* 1. Ultra-Vibrant Multi-Layered Cyber Aurora Background Glows */}
      <div className="absolute top-0 left-1/3 w-[700px] h-[350px] bg-gradient-to-r from-blue-600/25 via-cyan-500/20 to-transparent rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[650px] h-[350px] bg-gradient-to-l from-indigo-600/25 via-sky-500/15 to-transparent rounded-full blur-[140px] pointer-events-none"></div>
      
      {/* Futuristic Cyber Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.05]" 
           style={{ backgroundImage: 'linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)', backgroundSize: '45px 45px' }}>
      </div>

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* TOP CALLOUT: Premium Glowing Strategy Banner */}
        <div className="relative mb-20 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-slate-900/95 via-blue-950/60 to-slate-900/95 border border-cyan-500/20 backdrop-blur-3xl shadow-[0_25px_60px_rgba(0,0,0,0.7)] overflow-hidden group">
          
          {/* Subtle Radar Pulse Circle */}
          <div className="absolute -right-12 -top-12 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all duration-700 pointer-events-none"></div>
          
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
              <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 hover:from-cyan-300 hover:to-indigo-500 text-slate-950 font-extrabold text-base rounded-full transition-all shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.6)] flex items-center justify-center gap-2 group/btn cursor-pointer">
                <span>Book a Consultation</span>
                <ArrowRight size={18} className="group-hover/btn:translate-x-1.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* MAIN MULTI-COLUMN FOOTER LINKS */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 pb-16 border-b border-slate-800/80">
          
          {/* Brand & Telemetry Column */}
          <div className="col-span-2">
            <Link to="/" className="text-3xl font-extrabold tracking-tight flex items-center gap-2 mb-4">
              <span>Skora</span><span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]"></span>
            </Link>
            <p className="text-slate-400 max-w-sm text-sm leading-relaxed mb-6">
              Architecting mission-critical software, HIPAA-compliant healthcare portals, and cinematic web interfaces globally.
            </p>
            
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-900/90 border border-slate-800 rounded-xl text-xs font-semibold text-emerald-400 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> 99.99% Uptime SLA
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900/90 border border-slate-800 rounded-xl text-xs font-semibold text-cyan-400 shadow-sm">
                <ShieldCheck size={14} /> Enterprise Secured
              </span>
            </div>
          </div>

          {/* Expertise */}
          <div>
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-6">Expertise</h4>
            <ul className="space-y-3.5 text-sm font-medium text-slate-400">
              <li><Link to="/solutions/custom-software" className="hover:text-cyan-300 transition-colors">Custom Software</Link></li>
              <li><Link to="/healthcare" className="hover:text-cyan-300 transition-colors">Healthcare IT</Link></li>
              <li><Link to="/solutions/cloud" className="hover:text-cyan-300 transition-colors">Cloud Scaling</Link></li>
              <li><Link to="/solutions/ui-ux" className="hover:text-cyan-300 transition-colors">Cinematic UI/UX</Link></li>
              <li><Link to="/solutions/mobile" className="hover:text-cyan-300 transition-colors">Mobile Apps</Link></li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-6">Platform</h4>
            <ul className="space-y-3.5 text-sm font-medium text-slate-400">
              <li><Link to="/features" className="hover:text-cyan-300 transition-colors">Core Features</Link></li>
              <li><Link to="/solutions" className="hover:text-cyan-300 transition-colors">Capabilities</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-300 transition-colors">Demos</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-300 transition-colors">Strategy Call</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-3.5 text-sm font-medium text-slate-400">
              <li><Link to="/about" className="hover:text-cyan-300 transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-cyan-300 transition-colors">Careers <span className="ml-1 text-[10px] bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full font-bold">Hiring</span></Link></li>
              <li><Link to="/blog" className="hover:text-cyan-300 transition-colors">Engineering Blog</Link></li>
              <li><Link to="/press" className="hover:text-cyan-300 transition-colors">Press Kit</Link></li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-6">Engineering Wire</h4>
            <p className="text-xs text-slate-400 mb-3">Get advanced technical dispatches weekly.</p>
            
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2.5">
              <input 
                type="email" 
                placeholder="Enter work email" 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors shadow-inner"
              />
              <button type="submit" className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs rounded-xl transition-all shadow-[0_0_15px_rgba(34,211,238,0.3)] flex items-center justify-center gap-1.5 cursor-pointer">
                <span>Join Network</span> <Send size={12} />
              </button>
            </form>
          </div>

        </div>

        {/* BOTTOM BAR, COPYRIGHT & SCROLL TO TOP */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-6 text-xs font-medium text-slate-500">
          <p>© {new Date().getFullYear()} Skora Technologies Inc. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <Link to="/security" className="hover:text-slate-300 transition-colors">Security</Link>
          </div>

          <div className="flex items-center gap-4">
            {/* Social Icons */}
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-9 h-9 bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 rounded-full flex items-center justify-center transition-all border border-slate-800 text-slate-400 shadow-sm">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 rounded-full flex items-center justify-center transition-all border border-slate-800 text-slate-400 shadow-sm">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>

            {/* Glowing Interactive Back-to-Top Button */}
            <button 
              onClick={scrollToTop}
              className="group flex items-center gap-1.5 px-4.5 py-2.5 bg-slate-900 border border-slate-700 hover:border-cyan-400 rounded-full text-xs font-bold text-white transition-all shadow-lg hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] cursor-pointer ml-2"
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