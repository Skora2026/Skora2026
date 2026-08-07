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

const services = [
  { name: 'Branding', icon: PenTool, link: '/services/branding', desc: 'Identity & Strategy' },
  { name: 'Development', icon: Code, link: '/services/development', desc: 'Web & Enterprise Software' },
  { name: 'Video Production', icon: Video, link: '/services/video-production', desc: 'Cinematic High-Engagement Visuals' },
];

const inputClass = 'mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10';
const labelClass = 'ml-1 text-xs font-bold uppercase tracking-wide text-slate-700';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isAuditOpen, setIsAuditOpen] = useState(false);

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
    setActiveDropdown(null);
  }, [location.pathname]);

  const closeAudit = () => setIsAuditOpen(false);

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

              <div className="group relative" onMouseEnter={() => setActiveDropdown('services')} onMouseLeave={() => setActiveDropdown(null)}>
                <button type="button" className={`flex items-center gap-1 py-2 text-sm font-bold transition ${navTextClass}`}>
                  Services <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeDropdown === 'services' && (
                    <motion.div initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.97 }} transition={{ duration: 0.18 }} className="absolute -left-5 top-full w-[400px] pt-4">
                      <div className={`rounded-2xl border p-3 shadow-2xl backdrop-blur-2xl ${isHeroNavigation ? 'border-white/15 bg-slate-900/95 shadow-black/30' : 'border-slate-200 bg-white shadow-slate-900/10'}`}>
                        {services.map((item) => (
                          <Link key={item.name} to={item.link} className={`group/item flex items-center gap-4 rounded-xl p-3 transition ${isHeroNavigation ? 'hover:bg-white/10' : 'hover:bg-slate-50'}`}>
                            <div className={`flex h-10 w-10 items-center justify-center rounded-lg transition group-hover/item:bg-blue-600 group-hover/item:text-white ${isHeroNavigation ? 'bg-white/10 text-cyan-400' : 'bg-blue-50 text-blue-600'}`}><item.icon size={20} /></div>
                            <div>
                              <h5 className={`text-sm font-bold transition group-hover/item:text-blue-600 ${isHeroNavigation ? 'text-white' : 'text-slate-900'}`}>{item.name}</h5>
                              <p className={`mt-0.5 text-xs ${isHeroNavigation ? 'text-slate-400' : 'text-slate-500'}`}>{item.desc}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/healthcare" className={`flex items-center gap-2 py-2 text-sm font-bold transition ${isHeroNavigation ? 'text-emerald-400 hover:text-emerald-300' : 'text-emerald-600 hover:text-emerald-500'}`}><Activity size={16} /> Healthcare IT</Link>
              <Link to="/news" className={`py-2 text-sm font-bold transition ${navTextClass}`}>News & Blogs</Link>
              <Link to="/contact" className={`py-2 text-sm font-bold transition ${navTextClass}`}>Contact</Link>
            </nav>

            {/* DESKTOP CTA BUTTONS */}
            <div className="hidden items-center gap-4 lg:flex">
              <button type="button" onClick={() => setIsAuditOpen(true)} className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition hover:-translate-y-0.5 ${isHeroNavigation ? 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-md' : 'bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700'}`}>
                <ShieldCheck size={16} className={isHeroNavigation ? 'text-cyan-400' : ''} /> Get Free Audit
              </button>
              
              {!isContactPage && (
                <Link to="/contact" className={`group flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold shadow-lg transition hover:-translate-y-0.5 ${isHeroNavigation ? 'bg-white text-slate-900 shadow-black/20 hover:bg-slate-100' : 'bg-slate-900 text-white shadow-slate-900/15 hover:bg-blue-600'}`}>
                  <span>Start Project</span>
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </div>

            {/* MOBILE TOGGLE */}
            <button type="button" className={`relative z-50 rounded-full p-2.5 transition lg:hidden ${isHeroNavigation ? 'border border-white/20 bg-white/10 text-white hover:bg-white/20' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`} onClick={() => setMobileMenuOpen((current) => !current)} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}>
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.2 }} className={`fixed inset-0 z-40 overflow-y-auto px-6 pb-12 pt-28 backdrop-blur-2xl lg:hidden ${isHeroNavigation ? 'bg-[#06183c]/98' : 'bg-white/98'}`}>
            <div className="mx-auto flex max-w-md flex-col gap-6">
              <Link to="/" className={`border-b pb-4 text-xl font-bold ${mobileBorderClass} ${mobileTextClass}`}>Home</Link>
              <div className="space-y-4">
                <h4 className={`border-b pb-2 text-xs font-bold uppercase tracking-wider ${mobileBorderClass} ${isHeroNavigation ? 'text-cyan-400' : 'text-blue-600'}`}>Services</h4>
                {services.map((item) => (
                  <Link key={item.name} to={item.link} className={`flex items-center gap-3 text-lg font-bold ${mobileTextClass}`}>
                    <item.icon size={18} className={isHeroNavigation ? 'text-cyan-400' : 'text-blue-600'} /> {item.name}
                  </Link>
                ))}
              </div>
              <Link to="/healthcare" className={`flex items-center gap-3 text-lg font-bold ${isHeroNavigation ? 'text-emerald-400' : 'text-emerald-600'}`}><Activity size={20} /> Healthcare IT</Link>
              <Link to="/news" className={`border-b pb-4 text-lg font-bold ${mobileBorderClass} ${mobileTextClass}`}>News & Blogs</Link>
              <Link to="/contact" className={`border-b pb-4 text-lg font-bold ${mobileBorderClass} ${mobileTextClass}`}>Contact</Link>
              <div className="mt-4 flex flex-col gap-3">
                <button type="button" onClick={() => { setIsAuditOpen(true); setMobileMenuOpen(false); }} className={`flex items-center justify-center gap-2 rounded-xl py-4 font-bold ${isHeroNavigation ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600'}`}>
                  <ShieldCheck size={18} /> Get Your Free Audit
                </button>
                <Link to="/contact" className={`flex items-center justify-center gap-2 rounded-xl py-4 font-bold ${isHeroNavigation ? 'bg-white text-slate-900' : 'bg-slate-900 text-white'}`}>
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
              <button type="button" onClick={closeAudit} aria-label="Close audit form" className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"><X size={18} /></button>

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

                <button type="submit" className="group flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-blue-600 hover:shadow-blue-600/20">Request My Free Skora Audit <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></button>

                <div className="flex flex-col items-center gap-2 border-t border-slate-100 pt-5 text-center sm:flex-row sm:justify-center"><span className="text-sm text-slate-500">Prefer WhatsApp?</span><a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 transition hover:text-emerald-700"><MessageCircle size={17} /> Chat with our Analytics Team now</a></div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;