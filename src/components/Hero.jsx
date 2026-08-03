import { Calendar, Layers, Activity, Code, Cloud, LayoutTemplate, Smartphone, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

// --- Photorealistic 3D Glass Cube Component (Matches Reference) ---
const GlassCube3D = ({ className, delay = 0, duration = 8, scale = 1 }) => {
  return (
    <motion.div
      animate={{ 
        y: [-15, 15, -15], 
        rotate: [0, 10, -5, 0],
        scale: [scale, scale * 1.03, scale]
      }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute z-0 pointer-events-none ${className}`}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_20px_35px_rgba(37,99,235,0.2)]">
        <defs>
          <linearGradient id="cubeFace1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="cubeFace2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="cubeEdge" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        {/* Isometric 3D Cube Wireframe & Shading */}
        <path d="M60 10 L110 35 L60 60 L10 35 Z" fill="url(#cubeFace1)" stroke="url(#cubeEdge)" strokeWidth="1.5" />
        <path d="M10 35 L60 60 L60 110 L10 85 Z" fill="url(#cubeFace2)" stroke="url(#cubeEdge)" strokeWidth="1.5" />
        <path d="M110 35 L60 60 L60 110 L110 85 Z" fill="url(#cubeFace1)" stroke="url(#cubeEdge)" strokeWidth="1.5" fillOpacity="0.7" />
        {/* Inner Refraction Highlights */}
        <path d="M60 20 L95 37 L60 55 L25 37 Z" fill="#ffffff" fillOpacity="0.4" />
      </svg>
    </motion.div>
  );
};

// --- Target Reference Matching Background ---
const TargetReferenceBackground = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);
  if (!isMounted) return null;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#eaf4fe] via-[#dcebfb70] to-[#e5effc]">
      
      {/* 1. Luminous Central Atmosphere Glow (Matches target reference brightness) */}
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1300px] h-[650px] bg-white/85 rounded-full blur-[100px] pointer-events-none"></div>

      {/* 2. Seamless Flowing Silk Waves */}
      <div className="absolute inset-0 opacity-95 pointer-events-none overflow-hidden">
        <svg 
          viewBox="0 0 1440 900" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-full h-full object-cover scale-105"
        >
          <motion.path 
            d="M-200 480 C 250 350, 600 620, 1100 450 C 1500 280, 1750 550, 2000 450 L 2000 900 L -200 900 Z" 
            fill="url(#refWaveGrad)"
            animate={{ x: [-30, 30, -30] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="refWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="30%" stopColor="#e0effe" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#bfdbfe" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3. Photorealistic 3D Glass Cubes placed exactly like the reference image */}
      {/* Top Left Big Cube */}
      <GlassCube3D className="top-[6%] left-[3%] w-32 h-32 md:w-40 md:h-40" scale={1.2} delay={0} duration={9} />
      
      {/* Mid Left Small Cube */}
      <GlassCube3D className="top-[32%] left-[10%] w-16 h-16 md:w-20 md:h-20" scale={0.7} delay={1} duration={7} />

      {/* Bottom Left Medium Cube */}
      <GlassCube3D className="top-[52%] left-[4%] w-28 h-28 md:w-36 md:h-36" scale={1} delay={0.5} duration={10} />

      {/* Top Right Big Glowing Cube */}
      <GlassCube3D className="top-[12%] right-[4%] w-36 h-36 md:w-48 md:h-48" scale={1.4} delay={0.8} duration={11} />

      {/* Mid Right Cube */}
      <GlassCube3D className="top-[55%] right-[7%] w-24 h-24 md:w-32 md:h-32" scale={0.9} delay={1.5} duration={8} />

      {/* 4. Luxury Fine Grain Texture */}
      <div className="absolute inset-0 opacity-[0.22] mix-blend-overlay pointer-events-none"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>
    </div>
  );
};

// --- Left-Facing Rocket ---
const SmallLeftFacingRocket = () => {
  return (
    <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-12 h-16 md:w-16 md:h-20 z-30 hidden sm:block pointer-events-none">
      <motion.div
        initial={{ x: 100, opacity: 0, scale: 0.5 }} 
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 60, damping: 10, delay: 0.6 }}
        className="relative w-full h-full flex flex-col items-center justify-center"
        style={{ rotate: "-90deg" }} 
      >
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 0.2, repeat: Infinity, delay: 1 }}
          className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-3 h-12 origin-top blur-[1px] z-0"
        >
           <div className="w-full h-full bg-gradient-to-b from-blue-500 to-transparent rounded-full shadow-[0_0_15px_#3b82f6]" />
        </motion.div>
        <svg viewBox="0 0 100 150" className="relative z-10 w-full h-full drop-shadow-lg">
          <path d="M45 105 L50 140 L55 105 Z" fill="#1e3a8a" />
          <path d="M25 80 L0 125 L30 115 Z" fill="#1e3a8a" />
          <path d="M75 80 L100 125 L70 115 Z" fill="#1e3a8a" />
          <path d="M38 115 L62 115 L66 125 L34 125 Z" fill="#1e293b" />
          <path d="M50 5 C20 40 25 85 25 115 C25 120 75 120 75 115 C75 85 80 40 50 5 Z" fill="#ffffff" />
          <circle cx="50" cy="55" r="12" fill="#94a3b8" />
          <circle cx="50" cy="55" r="8" fill="#0284c7" />
        </svg>
      </motion.div>
    </div>
  );
};

// --- Profile Cards Data ---
const profileCards = [
  { title: "Healthcare IT", role: "Clinical Portals & EHR", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80", link: "/healthcare" },
  { title: "Custom Software", role: "Enterprise Platforms", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80", link: "/solutions/custom-software" },
  { title: "Cloud Infra", role: "AWS & Azure Scaling", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80", link: "/solutions/cloud" },
  { title: "UI / UX Design", role: "Cinematic Interfaces", img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=400&q=80", link: "/solutions/ui-ux" },
  { title: "Mobile Apps", role: "iOS & Android", img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80", link: "/solutions/mobile" }
];

const Hero = () => {
  return (
    <>
      <div className="relative w-full pt-8 pb-8 flex flex-col items-center justify-start overflow-hidden border-b border-blue-200">
        
        {/* Target Reference Background with 3D Glass Cubes */}
        <TargetReferenceBackground />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center w-full">
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-6xl lg:text-[5.5rem] font-extrabold text-slate-900 tracking-tight leading-[1.05] mb-4 drop-shadow-sm"
          >
            Innovation doesn't wait. <br />
            Neither does <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 drop-shadow-sm">Skora.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-slate-700 mb-8 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            We architect custom enterprise platforms and dedicated healthcare IT solutions.
          </motion.p>

          <div className="relative inline-flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            
            <Link to="/contact">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-2 px-8 py-3.5 bg-slate-900 text-white font-bold rounded-full hover:bg-blue-600 hover:scale-105 transition-all shadow-xl shadow-slate-900/15 z-20 relative cursor-pointer"
              >
                <Calendar size={18} /> Schedule Consultation
              </motion.div>
            </Link>

            <div className="relative">
              <Link to="/solutions">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex items-center gap-2 px-8 py-3.5 bg-white/90 backdrop-blur-xl border border-blue-200 text-slate-800 font-bold rounded-full hover:bg-white hover:border-blue-400 hover:shadow-lg transition-all shadow-sm z-20 relative cursor-pointer"
                >
                  <Layers size={18} /> Explore Capabilities
                </motion.div>
              </Link>

              {/* Left-Facing Rocket */}
              <SmallLeftFacingRocket />
            </div>
          </div>

          {/* THE 5 PROFILE CARDS */}
          <div className="w-full overflow-x-auto pb-4 hide-scrollbar">
            <div className="flex flex-nowrap lg:flex-wrap items-center justify-center gap-4 md:gap-5 min-w-max lg:min-w-0 px-4 lg:px-0">
              {profileCards.map((card, index) => (
                <Link to={card.link} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 + (index * 0.15), ease: "easeOut" }}
                    className="w-[160px] sm:w-[180px] bg-white/90 backdrop-blur-2xl p-2 rounded-2xl border border-white shadow-[0_15px_35px_rgba(15,23,42,0.06)] hover:shadow-2xl hover:border-blue-300 hover:-translate-y-2 transition-all group cursor-pointer"
                  >
                    <div className="w-full h-28 rounded-xl overflow-hidden mb-3 relative">
                      <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                      <img 
                        src={card.img} 
                        alt={card.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="px-2 pb-2 text-left">
                      <h4 className="text-slate-900 font-bold text-sm mb-0.5">{card.title}</h4>
                      <p className="text-blue-600 text-[11px] font-semibold">{card.role}</p>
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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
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
    </>
  );
};

export default Hero;