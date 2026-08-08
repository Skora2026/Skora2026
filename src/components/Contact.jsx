import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle2, MessageSquare, Globe } from 'lucide-react';
import { Link } from 'react-router-dom'; // Added Link for Privacy Policy
import Button from './ui/Button'; // Importing our new Global Button

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', service: '', message: '' });
      }, 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-24 flex items-center">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
          
          {/* LEFT SIDE - Cinematic Info Panel */}
          <div className="lg:col-span-5 relative bg-slate-900 p-10 lg:p-14 text-white overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-80 h-80 bg-blue-500/30 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-80 h-80 bg-cyan-500/20 rounded-full blur-[80px] pointer-events-none"></div>
            
            <div className="relative z-10">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-cyan-300 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
                  <MessageSquare size={14} /> Let's Connect
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                  Ready to scale <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">your vision?</span>
                </h2>
                <p className="text-slate-400 text-base leading-relaxed mb-12 max-w-sm">
                  Whether you need enterprise software, HIPAA-compliant portals, or cinematic branding, our elite engineering team is ready.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-cyan-400"><Mail size={20} /></div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-300 mb-1">General Inquiries</h4>
                    <a href="mailto:hello@skora.com" className="text-lg font-bold text-white hover:text-cyan-400 transition-colors">hello@skora.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-cyan-400"><Phone size={20} /></div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-300 mb-1">Direct Strategy Line</h4>
                    <a href="tel:+910000000000" className="text-lg font-bold text-white hover:text-cyan-400 transition-colors">+91 (000) 000-0000</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-cyan-400"><MapPin size={20} /></div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-300 mb-1">Global Headquarters</h4>
                    <p className="text-lg font-bold text-white">Greater Noida, Uttar Pradesh, India</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="relative z-10 mt-16 pt-8 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-widest">
              <span>Skora Technologies</span>
              <Globe size={16} className="text-cyan-500 animate-pulse" />
            </div>
          </div>

          {/* RIGHT SIDE - Interactive Form */}
          <div className="lg:col-span-7 p-10 lg:p-16 flex flex-col justify-center">
            <motion.form initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.3 }} onSubmit={handleSubmit} className="space-y-6 max-w-2xl w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Work Email</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@company.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Area of Interest</label>
                <div className="relative">
                  <select name="service" required value={formData.service} onChange={handleChange} className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium cursor-pointer">
                    <option value="" disabled>Select a division...</option>
                    <option value="Enterprise Development">Enterprise Development</option>
                    <option value="Healthcare IT">Healthcare IT Systems</option>
                    <option value="Branding & UI/UX">Branding & UI/UX Design</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Project Details</label>
                <textarea name="message" required rows="4" value={formData.message} onChange={handleChange} placeholder="Tell us about your objectives, timeline, and scale..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium resize-none"></textarea>
              </div>

              {/* USING OUR NEW GLOBAL BUTTON COMPONENT */}
              <Button 
                type="submit" 
                disabled={isSubmitting || isSubmitted} 
                className="w-full py-4 rounded-xl"
                variant={isSubmitted ? 'glow' : 'primary'}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : isSubmitted ? (
                  <>Message Received <CheckCircle2 size={18} /></>
                ) : (
                  <>Initialize Project <Send size={16} /></>
                )}
              </Button>
              
              {/* FIXED PRIVACY POLICY LINK */}
              <p className="text-center text-xs text-slate-400 font-medium mt-4">
                Your data is protected by our enterprise-grade <Link to="/privacy" className="text-blue-500 hover:underline">Privacy Policy</Link>.
              </p>
            </motion.form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;