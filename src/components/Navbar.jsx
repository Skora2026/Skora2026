import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BriefcaseBusiness,
  CalendarClock,
  ChevronDown,
  Code,
  Globe2,
  Menu,
  MessageCircle,
  PenTool,
  Phone,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';

// Added cinematic images to the services array for the full-screen cards
const services = [
  { 
    name: 'Branding', 
    icon: PenTool, 
    link: '/services/branding', 
    desc: 'Identity & Strategy',
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80'
  },
  { 
    name: 'Development', 
    icon: Code, 
    link: '/services/development', 
    desc: 'Web & Enterprise Software',
    img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
  },
  { 
    name: 'Video Production', 
    icon: Video, 
    link: '/services/video-production', 
    desc: 'Cinematic High-Engagement Visuals',
    img: 'https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&w=800&q=80'
  },
];

const inputClass = 'mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10';
const labelClass = 'ml-1 text-xs font-bold uppercase tracking-wide text-slate-700';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false); // State for full-screen services modal

  const location = useLocation();
  const isContactPage = location.pathname === '/contact';
  const isLandingPage = location.pathname === '/' || location.pathname === '/home';
  const isHeroNavigation = isLandingPage && !isScrolled;
  
  const navTextClass = isHeroNavigation ? 'text-slate-100 hover:text-white' : 'text-slate-700 hover:text-blue-600';
  const logoTextClass = isHeroNavigation ? 'text-white' : 'text-slate-900';
  const mobileTextClass = isHeroNavigation ? 'text-white' : 'text-slate-900';
  const mobileBorderClass = isHeroNavigation ? 'border-white/10' : 'border-slate-100';

  const whatsappNumber = '919999999999';
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Skora Analytics Team, I would like to discuss my digital and technology requirements.')}`;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setIsServicesOpen(false); // Close modals on route change
  }, [location.pathname]);

  const closeAudit = () => setIsAuditOpen(false);
  const closeServices = () => setIsServicesOpen(false);

  // Prevent background scrolling when full screen menu is open
  useEffect(() => {
    if (isServicesOpen || mobileMenuOpen || isAuditOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isServicesOpen, mobileMenuOpen, isAuditOpen]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${isHeroNavigation ? 'px-4 py-6 sm:px-8' : 'px-3 py-3 sm:px-5'}`}>
        <div className={`mx-auto transition-all duration-500 ${isHeroNavigation ? 'max-w-[90rem] rounded-full border border-white/20 bg-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.15)] backdrop-blur-xl' : 'max-w-[90rem] rounded-2xl border border-slate-200/80 bg-white/85 shadow-[0_14px_42px_rgba(15,23,42,0.08)] backdrop-blur-2xl'}`}>
          <div className="flex h-[66px] items-center justify-between px-6 lg:px-8">
            
            {/* LOGO */}
            <Link to="/" className={`relative z-50 flex items-center gap-1.5 text-2xl font-extrabold tracking-tight ${logoTextClass}`}>
              Skora <span className={`h-2 w-2 rounded-full ${isHeroNavigation ? 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]' : 'bg-blue-600'}`} />
            </Link>

            {/* DESKTOP NAV LINKS */}
            <nav className="hidden items-center gap-8 lg:flex">
              <Link to="/home" className={`py-2 text-sm font-bold transition ${navTextClass}`}>Home</Link>

              {/* SERVICES TRIGGER - NOW OPENS FULL SCREEN MODAL */}
              <button 
                type="button" 
                onClick={() => setIsServicesOpen(true)}
                className={`flex items-center gap-1 py-2 text-sm font-bold transition cursor-pointer ${navTextClass}`}
              >
                Services <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              <Link to="/healthcare" className={`flex items-center gap-2 py-2 text-sm font-bold transition ${isHeroNavigation ? 'text-emerald-400 hover:text-emerald-300' : 'text-emerald-600 hover:text-emerald-500'}`}><Activity size={16} /> Healthcare IT</Link>
              <Link to="/news" className={`py-2 text-sm font-bold transition ${navTextClass}`}>News & Blogs</Link>
              <Link to="/contact" className={`py-2 text-sm font-bold transition ${navTextClass}`}>Contact</Link>
            </nav>

            {/* DESKTOP CTA BUTTONS */}
            <div className="hidden items-center gap-4 lg:flex">
              <button type="button" onClick={() => setIsAuditOpen(true)} className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition hover:-translate-y-0.5 cursor-pointer ${isHeroNavigation ? 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-md' : 'bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700'}`}>
                <ShieldCheck size={16} className={isHeroNavigation ? 'text-cyan-400' : ''} /> Get Free Audit
              </button>
              
              {!isContactPage && (
                <Link to="/contact" className={`group flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold shadow-lg transition hover:-translate-y-0.5 cursor-pointer ${isHeroNavigation ? 'bg-white text-slate-900 shadow-black/20 hover:bg-slate-100' : 'bg-slate-900 text-white shadow-slate-900/15 hover:bg-blue-600'}`}>
                  <span>Start Project</span>
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </div>

            {/* MOBILE TOGGLE */}
            <button type="button" className={`relative z-50 rounded-full p-2.5 transition cursor-pointer lg:hidden ${isHeroNavigation ? 'border border-white/20 bg-white/10 text-white hover:bg-white/20' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`} onClick={() => setMobileMenuOpen((current) => !current)} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}>
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* ======================================================== */}
      {/* FULL-SCREEN CINEMATIC SERVICES MODAL                     */}
      {/* ======================================================== */}
      <AnimatePresence>
        {isServicesOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -20 }} 
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} 
            className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-slate-950/95 backdrop-blur-2xl px-4 py-6 sm:p-8"
          >
            {/* Top Bar with Close Button */}
            <div className="flex w-full items-center justify-between mx-auto max-w-[90rem]">
              <div className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-1.5">
                Skora <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
              </div>
              <button 
                onClick={closeServices} 
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 hover:rotate-90 cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            {/* Center Content */}
            <div className="flex-grow flex flex-col justify-center mx-auto w-full max-w-[90rem] py-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="mb-10 lg:mb-16 text-center lg:text-left"
              >
                <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
                  Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">Expertise</span>
                </h2>
                <p className="mt-4 text-lg text-slate-400 font-medium">Select a division to explore our capabilities.</p>
              </motion.div>

              {/* 3 Large Cinematic Cards */}
              <div className="grid grid-cols-1 gap-6 lg:gap-8 lg:grid-cols-3">
                {services.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + (idx * 0.1), duration: 0.4 }}
                  >
                    <Link
                      to={item.link}
                      onClick={closeServices}
                      className="group relative flex h-[350px] lg:h-[450px] w-full flex-col justify-end overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(37,99,235,0.2)] hover:border-sky-400/50 cursor-pointer"
                    >
                      {/* Background Image */}
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                      {/* Gradient Overlay for Text Readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-90 transition-opacity group-hover:opacity-80"></div>
                      
                      {/* Card Content */}
                      <div className="relative z-10 p-8">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-sky-400 backdrop-blur-md transition-colors group-hover:bg-sky-400 group-hover:text-white">
                          <item.icon size={28} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">{item.name}</h3>
                        <p className="text-slate-300 font-medium mb-6">{item.desc}</p>
                        
                        <div className="flex items-center gap-2 text-sm font-bold text-sky-400">
                          <span>Explore Division</span>
                          <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.2 }} className={`fixed inset-0 z-40 overflow-y-auto px-6 pb-12 pt-28 backdrop-blur-2xl lg:hidden ${isHeroNavigation ? 'bg-[#06183c]/98' : 'bg-white/98'}`}>
            <div className="mx-auto flex max-w-md flex-col gap-6">
              <Link to="/" className={`border-b pb-4 text-xl font-bold ${mobileBorderClass} ${mobileTextClass}`}>Home</Link>
              
              {/* MOBILE SERVICES OVERRIDE: Now opens full screen modal instead of accordion */}
              <button 
                onClick={() => { setMobileMenuOpen(false); setIsServicesOpen(true); }}
                className={`flex w-full justify-between items-center border-b pb-4 text-xl font-bold cursor-pointer ${mobileBorderClass} ${mobileTextClass}`}
              >
                Services <ArrowRight size={20} className={isHeroNavigation ? 'text-sky-400' : 'text-blue-600'} />
              </button>

              <Link to="/healthcare" className={`flex items-center gap-3 text-lg font-bold ${isHeroNavigation ? 'text-emerald-400' : 'text-emerald-600'}`}><Activity size={20} /> Healthcare IT</Link>
              <Link to="/news" className={`border-b pb-4 text-lg font-bold ${mobileBorderClass} ${mobileTextClass}`}>News & Blogs</Link>
              <Link to="/contact" className={`border-b pb-4 text-lg font-bold ${mobileBorderClass} ${mobileTextClass}`}>Contact</Link>
              
              <div className="mt-4 flex flex-col gap-3">
                <button type="button" onClick={() => { setIsAuditOpen(true); setMobileMenuOpen(false); }} className={`flex items-center justify-center gap-2 rounded-xl py-4 font-bold cursor-pointer ${isHeroNavigation ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600'}`}>
                  <ShieldCheck size={18} /> Get Your Free Audit
                </button>
                <Link to="/contact" className={`flex items-center justify-center gap-2 rounded-xl py-4 font-bold cursor-pointer ${isHeroNavigation ? 'bg-white text-slate-900' : 'bg-slate-900 text-white'}`}>
                  <span>Start Project</span><ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FREE AUDIT MODAL */}
      <AnimatePresence>
        {isAuditOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeAudit} className="absolute inset-0 cursor-pointer bg-slate-900/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.96, y: 22 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 22 }} transition={{ type: 'spring', damping: 25, stiffness: 260 }} className="relative z-10 flex max-h-[calc(100vh-2rem)] w-full max-w-2xl flex-col overflow-y-auto rounded-[1.75rem] border border-slate-200 bg-white shadow-2xl">
              <button type="button" onClick={closeAudit} aria-label="Close audit form" className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 cursor-pointer"><X size={18} /></button>

              <div className="border-b border-slate-100 bg-slate-50 px-7 py-7 sm:px-9">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-blue-700"><CalendarClock size={14} /> 30-minute consultation</div>
                <h2 className="pr-10 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Get Your Free Skora Audit</h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500">Our Analytics Team will review your digital presence, technology stack, performance, security, and scalability priorities—then help identify the clearest next step.</p>
              </div>

              <form className="space-y-5 p-7 sm:p-9 bg-white" onSubmit={(event) => { event.preventDefault(); alert('Audit request submitted. Our Analytics Team will be in touch shortly.'); closeAudit(); }}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><label htmlFor="audit-name" className={labelClass}>Full Name</label><input id="audit-name" name="name" type="text" required className={inputClass} placeholder="John Doe" /></div>
                  <div><label htmlFor="audit-email" className={labelClass}>Work Email</label><input id="audit-email" name="email" type="email" required className={inputClass} placeholder="john@company.com" /></div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div><label htmlFor="audit-phone" className={labelClass}>WhatsApp / Phone</label><div className="relative"><Phone size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input id="audit-phone" name="phone" type="tel" required className={`${inputClass} pl-10`} placeholder="+91 98765 43210" /></div></div>
                  <div><label htmlFor="audit-service" className={labelClass}>Service Needed <span className="normal-case text-slate-400">(Optional)</span></label><div className="relative"><BriefcaseBusiness size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><select id="audit-service" name="service" className={`${inputClass} appearance-none pl-10`} defaultValue=""><option value="" disabled>Select a service</option><option>Custom Enterprise Software</option><option>Healthcare IT & EHR Solutions</option><option>Cloud Architecture & Migration</option><option>UI / UX & Product Design</option><option>Mobile Applications</option><option>Branding & Digital Experience</option><option>Video Production</option><option>Not sure — I need guidance</option></select></div></div>
                </div>

                <div><label htmlFor="audit-website" className={labelClass}>Company Website <span className="normal-case text-slate-400">(Optional)</span></label><div className="relative"><Globe2 size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input id="audit-website" name="website" type="url" className={`${inputClass} pl-10`} placeholder="https://yourcompany.com" /></div></div>

                <button type="submit" className="group flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-blue-600 hover:shadow-blue-600/20 cursor-pointer">Request My Free Skora Audit <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></button>

                <div className="flex flex-col items-center gap-2 border-t border-slate-100 pt-5 text-center sm:flex-row sm:justify-center"><span className="text-sm text-slate-500">Prefer WhatsApp?</span><a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 transition hover:text-emerald-700 cursor-pointer"><MessageCircle size={17} /> Chat with our Analytics Team now</a></div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;