import { Calendar, Layers, Activity, Code, Cloud, LayoutTemplate, Smartphone, ArrowRight, Star, Quote, Hexagon, Triangle, CircleDot } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// --- Bulletproof SVG Icons for Social Media ---
// (Kept for the footer/social links, but removed from bouncing around the Hero)
const FacebookIcon = ({ size }) => (<svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.324V1.325C24 .597 23.403 0 22.675 0z"/></svg>);
const InstagramIcon = ({ size }) => (<svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>);
const TwitterIcon = ({ size }) => (<svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>);
const LinkedinIcon = ({ size }) => (<svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>);

// --- NEW: Professional Sprinto-Style Enterprise Background ---
const EnterpriseBackground = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#f1f5f9]">
      {/* 1. Base Gradient - Not too light, not too dark */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0]"></div>
      
      {/* 2. Structured Architectural Grid */}
      <div 
        className="absolute inset-0 opacity-[0.4]" 
        style={{ 
          backgroundImage: 'linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)', 
          backgroundSize: '64px 64px' 
        }}
      ></div>

      {/* 3. Smooth, Slow-moving Tech Orbs (Simulating data nodes) */}
      <motion.div 
        animate={{ x: [-50, 150, -50], y: [-50, 100, -50] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[20%] left-[15%] w-96 h-96 bg-blue-500/10 rounded-full blur-[80px]"
      />
      <motion.div 
        animate={{ x: [50, -100, 50], y: [100, -50, 100] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[20%] right-[15%] w-96 h-96 bg-cyan-500/10 rounded-full blur-[80px]"
      />

      {/* 4. Animated Data Lines (SVG connecting network) */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <motion.line 
            x1="0" y1="256" x2="100%" y2="256" 
            stroke="#94a3b8" strokeWidth="1"
            initial={{ strokeDasharray: "200 1000", strokeDashoffset: 1200 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
          <motion.line 
            x1="384" y1="0" x2="384" y2="100%" 
            stroke="#94a3b8" strokeWidth="1"
            initial={{ strokeDasharray: "150 1200", strokeDashoffset: -1200 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.line 
            x1="0" y1="640" x2="100%" y2="640" 
            stroke="#94a3b8" strokeWidth="1"
            initial={{ strokeDasharray: "300 1500", strokeDashoffset: 1800 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
        </svg>
      </div>

      {/* Mask to fade out the grid at the bottom smoothly into the next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#eaf4fe] to-transparent z-10"></div>
    </div>
  );
};

// --- Data Objects ---
const profileCards = [
  { title: "Healthcare IT", role: "Clinical Portals & EHR", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80", link: "/healthcare" },
  { title: "Custom Software", role: "Enterprise Platforms", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80", link: "/solutions/custom-software" },
  { title: "Cloud Infra", role: "AWS & Azure Scaling", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80", link: "/solutions/cloud" },
  { title: "UI / UX Design", role: "Cinematic Interfaces", img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=400&q=80", link: "/solutions/ui-ux" },
  { title: "Mobile Apps", role: "iOS & Android", img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80", link: "/solutions/mobile" }
];

const testimonials = [
  { quote: "Skora didn't just build our platform; they re-engineered our entire digital architecture. The cloud scalability they achieved is entirely unmatched.", name: "Elena Rodriguez", role: "Chief Technology Officer", company: "FinTech Global", Logo: Hexagon, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" },
  { quote: "HIPAA compliance was our biggest hurdle. Skora delivered a seamless, ultra-secure EHR portal that our clinicians actually love using every day.", name: "Dr. James Carter", role: "Director of Health IT", company: "Apex Medical", Logo: Activity, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80" },
  { quote: "Their UI approach completely elevated our brand. We saw a 300% increase in user retention within the first month of launching.", name: "Sarah Lin", role: "VP of Product", company: "Aura Creative", Logo: Triangle, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80" },
  { quote: "Flawless cross-platform execution. Skora delivered our iOS and Android applications ahead of schedule without sacrificing any performance.", name: "Marcus Johnson", role: "Founder & CEO", company: "Nexus Logistics", Logo: CircleDot, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" },
  { quote: "The architectural precision of the Skora team is phenomenal. They handled our AWS migration with zero downtime during peak operations.", name: "Priya Patel", role: "Lead Architect", company: "DataSync Corp", Logo: Cloud, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" },
];

const Hero = () => {
  return (
    <>
      <style>{`
        @keyframes scrollMarquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-scroll-marquee { display: flex; width: max-content; animation: scrollMarquee 40s linear infinite; }
        .marquee-track:hover .animate-scroll-marquee { animation-play-state: paused; }
      `}</style>

      {/* ========================================= */}
      {/* 1. PROFESSIONAL HERO HEADER                 */}
      {/* ========================================= */}
      <div className="relative w-full pt-20 pb-16 flex flex-col items-center justify-start overflow-hidden border-b border-slate-200">
        
        {/* New Clean B2B Background */}
        <EnterpriseBackground />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center w-full mt-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-widest mb-8 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span> Skora Enterprise Architecture
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.05] mb-6"
          >
            Architecting the Future of <br />
            <span className="text-blue-600">Enterprise Systems.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            We design, build, and scale mission-critical software infrastructure, HIPAA-compliant portals, and high-performance cloud applications.
          </motion.p>

          <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link to="/contact">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
                className="flex items-center gap-2 px-8 py-3.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 z-20 relative cursor-pointer"
              >
                <Calendar size={18} /> Book a Strategy Call
              </motion.div>
            </Link>

            <Link to="/solutions">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-2 px-8 py-3.5 bg-white border border-slate-200 text-slate-800 font-bold rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm z-20 relative cursor-pointer"
              >
                <Layers size={18} /> Explore Solutions
              </motion.div>
            </Link>
          </div>

          {/* THE 5 PROFILE CARDS - Cleaned up to match new styling */}
          <div className="w-full overflow-x-auto pb-6 hide-scrollbar relative z-20">
            <div className="flex flex-nowrap lg:flex-wrap items-center justify-center gap-4 md:gap-5 min-w-max lg:min-w-0 px-4 lg:px-0">
              {profileCards.map((card, index) => (
                <Link to={card.link} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 + (index * 0.1), ease: "easeOut" }}
                    className="w-[160px] sm:w-[180px] bg-white p-2 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 hover:-translate-y-1 transition-all group cursor-pointer text-left"
                  >
                    <div className="w-full h-24 rounded-lg overflow-hidden mb-3 relative">
                      <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                      <img src={card.img} alt={card.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="px-1 pb-1">
                      <h4 className="text-slate-900 font-bold text-sm mb-0.5">{card.title}</h4>
                      <p className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider">{card.role}</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* 2. THE 5-CARD BENTO BOX SECTION             */}
      {/* ========================================= */}
      <div className="relative z-20 w-full bg-[#eaf4fe] py-24">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}
            className="mb-12 text-center lg:text-left lg:pl-4"
          >
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">Capabilities</h2>
            <h3 className="text-3xl font-extrabold text-slate-900">What We Build at Skora</h3>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Link to="/solutions/custom-software" className="group lg:col-span-1 lg:row-span-2 bg-white border border-blue-100 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between overflow-hidden relative">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-50 rounded-full group-hover:scale-150 transition-transform duration-700 ease-out z-0"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-inner"><Code size={28} /></div>
                <h4 className="text-3xl font-extrabold text-slate-900 mb-4 leading-tight">Custom Enterprise <br/> Platforms</h4>
                <p className="text-slate-600 text-base leading-relaxed mb-8">We engineer scalable, complex web applications and multi-user institutional management systems tailored entirely to your operational workflows.</p>
              </div>
              <span className="relative z-10 text-blue-600 font-bold flex items-center gap-2 group-hover:gap-3 transition-all text-lg">Explore Enterprise Solutions <ArrowRight size={20} /></span>
            </Link>

            <Link to="/healthcare" className="group bg-white border border-emerald-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-bl-xl uppercase tracking-wider shadow-sm">Dedicated Team</div>
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Activity size={24} /></div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Healthcare IT Portals</h4>
              <p className="text-slate-600 text-sm leading-relaxed">HIPAA-compliant clinic systems, patient management, and EHR integrations.</p>
            </Link>

            <Link to="/solutions/cloud" className="group bg-white border border-blue-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Cloud size={24} /></div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Cloud Architecture</h4>
              <p className="text-slate-600 text-sm leading-relaxed">Secure AWS & Azure deployments, seamless database migrations, and robust infra.</p>
            </Link>

            <Link to="/solutions/ui-ux" className="group bg-white border border-blue-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><LayoutTemplate size={24} /></div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Cinematic UI / UX</h4>
              <p className="text-slate-600 text-sm leading-relaxed">Premium digital design, aesthetic precision, and interactive animations.</p>
            </Link>

            <Link to="/solutions/mobile" className="group bg-white border border-blue-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Smartphone size={24} /></div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Mobile Applications</h4>
              <p className="text-slate-600 text-sm leading-relaxed">High-performance, cross-platform mobile experiences built for speed.</p>
            </Link>
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* 3. PREMIUM LUMINOUS TESTIMONIAL CAROUSEL  */}
      {/* ========================================= */}
      <div className="relative z-30 w-full bg-[#f8fafc] py-32 overflow-hidden border-t border-white">
        
        {/* Animated Mesh Gradient & Ethereal Orbs */}
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} 
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[80%] bg-blue-300/30 rounded-full blur-[130px] pointer-events-none" 
        />
        <motion.div 
          animate={{ x: [0, -40, 0], y: [0, 50, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} 
          className="absolute top-[20%] -right-[10%] w-[50%] h-[90%] bg-cyan-300/30 rounded-full blur-[140px] pointer-events-none" 
        />
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} 
          className="absolute -bottom-[20%] left-[20%] w-[40%] h-[50%] bg-indigo-300/20 rounded-full blur-[120px] pointer-events-none" 
        />

        {/* Elegant Dot Grid Overlay (Matches the premium tech vibe) */}
        <div className="absolute inset-0 opacity-[0.4] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-widest mb-6 shadow-sm">
            <Star size={14} className="fill-blue-500" /> Global Trust
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Partnered with the Best</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg font-medium leading-relaxed">Hear from the engineering leaders and executives who scaled their operations with Skora.</p>
        </div>

        {/* Infinite Scroll Marquee Track */}
        <div className="relative w-full flex overflow-hidden marquee-track py-8">
          
          <div className="absolute top-0 left-0 bottom-0 w-24 md:w-56 bg-gradient-to-r from-[#f8fafc] to-transparent z-20 pointer-events-none"></div>
          <div className="absolute top-0 right-0 bottom-0 w-24 md:w-56 bg-gradient-to-l from-[#f8fafc] to-transparent z-20 pointer-events-none"></div>

          <div className="animate-scroll-marquee gap-8 px-4">
            {[...testimonials, ...testimonials].map((testimony, idx) => (
              <div
                key={idx}
                className="group relative w-[360px] md:w-[420px] flex-shrink-0 bg-white/70 backdrop-blur-2xl border border-white hover:border-blue-300 rounded-[2rem] p-10 transition-all duration-500 shadow-[0_15px_40px_rgba(37,99,235,0.06)] hover:shadow-[0_25px_50px_rgba(37,99,235,0.15)] hover:-translate-y-3 cursor-pointer"
              >
                <Quote size={120} className="absolute -top-6 -right-6 text-blue-50/80 group-hover:text-blue-100 transition-colors duration-500 rotate-12" />
                <div className="relative z-10">
                  <div className="flex gap-1 mb-8">
                    {[1,2,3,4,5].map(star => <Star key={star} size={18} className="fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-slate-700 text-[17px] font-medium leading-relaxed italic mb-10 h-28 line-clamp-4">
                    "{testimony.quote}"
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-blue-100/60">
                    <div className="flex items-center gap-4">
                      <img src={testimony.avatar} alt={testimony.name} className="w-14 h-14 rounded-full object-cover border-[3px] border-white shadow-md group-hover:border-blue-400 transition-colors duration-300" />
                      <div>
                        <h4 className="text-slate-900 font-bold text-sm mb-0.5">{testimony.name}</h4>
                        <p className="text-blue-600 font-bold text-[11px] uppercase tracking-wider">{testimony.role}</p>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-blue-50/80 border border-blue-100 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-inner">
                      <testimony.Logo size={20} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;