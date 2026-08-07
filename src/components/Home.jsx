import { motion } from 'framer-motion';
import { ArrowRight, PenTool, Code, Video, Activity, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const services = [
    {
      title: "Branding",
      desc: "Strategic identity design, premium brand positioning, and visual guidelines.",
      icon: PenTool,
      color: "from-fuchsia-500 to-purple-600",
      link: "/services/branding"
    },
    {
      title: "Development",
      desc: "Scalable enterprise software, custom web platforms, and mobile applications.",
      icon: Code,
      color: "from-blue-500 to-cyan-500",
      link: "/services/development"
    },
    {
      title: "Video Production",
      desc: "Cinematic high-engagement visual content and commercial motion graphics.",
      icon: Video,
      color: "from-orange-500 to-rose-500",
      link: "/services/video-production"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-widest mb-6">
            Skora Global Hub
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Architecting the next generation of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">digital experiences.</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            From visionary branding to mission-critical healthcare infrastructure, we bridge the gap between creative excellence and engineering precision.
          </p>
        </motion.div>

        {/* 2. Core Services Grid */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-bold text-slate-900">Our Capabilities</h2>
            <Link to="/services" className="text-sm font-bold text-blue-600 flex items-center gap-1 hover:text-blue-700 transition-colors">
              View all services <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${service.color} scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300`}></div>
                
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-100 shadow-sm">
                  <service.icon size={28} className="text-slate-700" />
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 h-12">
                  {service.desc}
                </p>
                
                <Link to={service.link} className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  Explore {service.title} <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. Dedicated Healthcare IT Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full bg-slate-900 rounded-3xl p-10 md:p-16 relative overflow-hidden shadow-2xl mb-24"
        >
          {/* Subtle background glow */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
                <Activity size={14} /> Specialized Division
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Skora Healthcare IT</h2>
              <p className="text-slate-400 text-base leading-relaxed">
                HIPAA-compliant data portals, electronic health records (EHR) integrations, and secure telemedicine platforms built for the future of patient care.
              </p>
            </div>
            
            <Link to="/healthcare" className="shrink-0 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-full transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center gap-2">
              Enter Healthcare Portal <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Home;