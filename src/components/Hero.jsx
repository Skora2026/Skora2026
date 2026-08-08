import {
  Activity,
  ArrowRight,
  Calendar,
  CircleDot,
  Cloud,
  Code,
  Hexagon,
  Layers,
  LayoutTemplate,
  Quote,
  Smartphone,
  Star,
  Triangle,
  MessageCircle,
  Search,
  Infinity as InfinityIcon,
  ShoppingCart,
  Megaphone,
  MessageSquare
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Import your premium 3D Laptop Slider component
import LaptopSlider from './LaptopSlider';

const socialIcons = {
  facebook: <path d="M22.7 0H1.3C.6 0 0 .6 0 1.3v21.4C0 23.4.6 24 1.3 24h11.5v-9.3H9.7v-3.6h3.1V8.4c0-3.1 1.9-4.8 4.7-4.8 1.3 0 2.5.1 2.8.1V7l-1.9.1c-1.5 0-1.8.7-1.8 1.8v2.3h3.6l-.5 3.6h-3.1V24h6.1c.7 0 1.3-.6 1.3-1.3V1.3C24 .6 23.4 0 22.7 0Z" />,
  instagram: <path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8 0 3.2 0 3.6-.1 4.8-.1 3.3-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1-3.2 0-3.6 0-4.8-.1-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12c0-3.2 0-3.6.1-4.8.1-3.3 1.7-4.8 4.9-4.9 1.2-.1 1.6-.1 4.8-.1ZM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0Zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4Zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9Z" />,
  x: <path d="M18.2 2.3h3.3l-7.2 8.3 8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.7l7.7-8.8L1.3 2.3H8l4.7 6.2 5.5-6.2Zm-1.2 17.5h1.8L7.1 4.1H5.1L17 19.8Z" />,
  linkedin: <path d="M19 0H5C2.2 0 0 2.2 0 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5V5c0-2.8-2.2-5-5-5ZM8 19H5V8h3v11ZM6.5 6.7c-1 0-1.8-.8-1.8-1.8s.8-1.8 1.8-1.8 1.8.8 1.8 1.8-.8 1.8-1.8 1.8ZM20 19h-3v-5.6c0-3.4-4-3.1-4 0V19h-3V8h3v1.8c1.4-2.6 7-2.8 7 2.5V19Z" />,
};

/* --- Data Objects --- */
const profileCards = [
  { title: 'Healthcare IT', role: 'Clinical Portals & EHR', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80', link: '/healthcare' },
  { title: 'Custom Software', role: 'Enterprise Platforms', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80', link: '/solutions/custom-software' },
  { title: 'Cloud Infra', role: 'AWS & Azure Scaling', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80', link: '/solutions/cloud' },
  { title: 'UI / UX Design', role: 'Cinematic Interfaces', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=400&q=80', link: '/solutions/ui-ux' },
  { title: 'Mobile Apps', role: 'iOS & Android', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80', link: '/solutions/mobile' },
];

const testimonials = [
  { quote: "Skora didn't just build our platform; they re-engineered our entire digital architecture. The cloud scalability they achieved is entirely unmatched.", name: 'Elena Rodriguez', role: 'Chief Technology Officer', Logo: Hexagon, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
  { quote: 'HIPAA compliance was our biggest hurdle. Skora delivered a seamless, ultra-secure EHR portal that our clinicians actually love using every day.', name: 'Dr. James Carter', role: 'Director of Health IT', Logo: Activity, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80' },
  { quote: 'Their cinematic UI approach completely elevated our brand. We saw a 300% increase in user retention within the first month of launching.', name: 'Sarah Lin', role: 'VP of Product', Logo: Triangle, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80' },
  { quote: 'Flawless cross-platform execution. Skora delivered our iOS and Android applications ahead of schedule without sacrificing any performance.', name: 'Marcus Johnson', role: 'Founder & CEO', Logo: CircleDot, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
  { quote: 'The architectural precision of the Skora team is phenomenal. They handled our AWS migration with zero downtime during peak operations.', name: 'Priya Patel', role: 'Lead Architect', Logo: Cloud, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' },
];

const iceCubes = [
  { name: 'Instagram', icon: <svg viewBox="0 0 24 24" className="w-10 h-10 fill-white drop-shadow-md">{socialIcons.instagram}</svg>, size: 'h-28 w-28', left: '8%', delay: 0 },
  { name: 'Facebook', icon: <svg viewBox="0 0 24 24" className="w-12 h-12 fill-white drop-shadow-md">{socialIcons.facebook}</svg>, size: 'h-32 w-32', left: '80%', delay: 1.5 },
  { name: 'WhatsApp', icon: <MessageCircle size={44} color="white" strokeWidth={1.5} className="drop-shadow-md" />, size: 'h-24 w-24', left: '15%', delay: 3 },
  { name: 'LinkedIn', icon: <svg viewBox="0 0 24 24" className="w-14 h-14 fill-white drop-shadow-md">{socialIcons.linkedin}</svg>, size: 'h-36 w-36', left: '25%', delay: 0.5 },
  { name: 'Google', icon: <Search size={40} color="white" strokeWidth={2.5} className="drop-shadow-md" />, size: 'h-24 w-24', left: '65%', delay: 2 },
  { name: 'Meta', icon: <InfinityIcon size={56} color="white" strokeWidth={1.5} className="drop-shadow-md" />, size: 'h-32 w-32', left: '72%', delay: 3.5 },
  { name: 'Amazon', icon: <ShoppingCart size={40} color="white" strokeWidth={2} className="drop-shadow-md" />, size: 'h-28 w-28', left: '35%', delay: 1.2 },
  { name: 'Pinterest', icon: <span className="text-white font-serif text-5xl font-bold drop-shadow-md">P</span>, size: 'h-24 w-24', left: '88%', delay: 0.8 },
  { name: 'WordPress', icon: <span className="text-white font-serif text-4xl font-bold drop-shadow-md">W</span>, size: 'h-20 w-20', left: '5%', delay: 2.5 },
  { name: 'Workchat', icon: <MessageSquare size={36} color="white" strokeWidth={1.5} className="drop-shadow-md" />, size: 'h-20 w-20', left: '55%', delay: 4 },
  { name: 'Google Ads', icon: <Megaphone size={44} color="white" strokeWidth={1.5} className="drop-shadow-md" />, size: 'h-28 w-28', left: '45%', delay: 0.2 },
];

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const expertiseRow1 = [
  { name: 'HTML5', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', fallback: 'https://cdn.simpleicons.org/html5' },
  { name: 'CSS3', category: 'Styling', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', fallback: 'https://cdn.simpleicons.org/css3' },
  { name: 'JavaScript', category: 'Language', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', fallback: 'https://cdn.simpleicons.org/javascript' },
  { name: 'TypeScript', category: 'Language', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', fallback: 'https://cdn.simpleicons.org/typescript' },
  { name: 'React', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', fallback: 'https://cdn.simpleicons.org/react' },
  { name: 'Node.js', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', fallback: 'https://cdn.simpleicons.org/nodedotjs' },
  { name: 'Python', category: 'Language', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', fallback: 'https://cdn.simpleicons.org/python' },
  { name: 'PHP', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg', fallback: 'https://cdn.simpleicons.org/php' },
  { name: 'Laravel', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg', fallback: 'https://cdn.simpleicons.org/laravel' },
  { name: 'Angular', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg', fallback: 'https://cdn.simpleicons.org/angular' },
  { name: 'Vue.js', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg', fallback: 'https://cdn.simpleicons.org/vuedotjs' },
  { name: 'WordPress', category: 'CMS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg', fallback: 'https://cdn.simpleicons.org/wordpress' },
  { name: 'Bootstrap', category: 'Styling', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg', fallback: 'https://cdn.simpleicons.org/bootstrap' },
  { name: 'Tailwind CSS', category: 'Styling', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', fallback: 'https://cdn.simpleicons.org/tailwindcss' },
];

const expertiseRow2 = [
  { name: 'AWS', category: 'Cloud', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', fallback: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
  { name: 'Docker', category: 'DevOps', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', fallback: 'https://cdn.simpleicons.org/docker' },
  { name: 'Figma', category: 'Design', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', fallback: 'https://cdn.simpleicons.org/figma' },
  { name: 'GitHub', category: 'DevOps', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', fallback: 'https://cdn.simpleicons.org/github' },
  { name: 'Facebook', category: 'Social Media', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg', fallback: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.svg' },
  { name: 'Instagram', category: 'Social Media', icon: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg', fallback: 'https://cdn.simpleicons.org/instagram' },
  { name: 'LinkedIn', category: 'Social Media', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg', fallback: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png' },
  { name: 'X', category: 'Social Media', icon: 'https://upload.wikimedia.org/wikipedia/commons/c/ce/X_logo_2023.svg', fallback: 'https://cdn.simpleicons.org/x' },
  { name: 'Pinterest', category: 'Social Media', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Pinterest-logo.org.svg', fallback: 'https://cdn.simpleicons.org/pinterest' },
  { name: 'Meta', category: 'Platform', icon: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg', fallback: 'https://cdn.simpleicons.org/meta' },
  { name: 'Google Ads', category: 'Marketing', icon: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Ads_logo.svg', fallback: 'https://cdn.simpleicons.org/googleads' },
  { name: 'Google Map', category: 'API & Service', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Google_Maps_icon_%282020%29.svg', fallback: 'https://cdn.simpleicons.org/googlemaps' },
  { name: 'Canva', category: 'Design', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg', fallback: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Canva_icon_2021.svg' },
];

const EnterpriseBackground = () => (
  <div className="absolute inset-0 z-0 overflow-hidden bg-[#071a42]" aria-hidden="true">
    <motion.div animate={{ opacity: [0.12, 0.94, 0.12], scale: [0.96, 1.1, 0.96] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} className="absolute -inset-28 bg-[radial-gradient(ellipse_at_50%_40%,rgba(82,145,239,.82)_0%,rgba(28,82,171,.72)_31%,rgba(7,26,66,0)_70%)] blur-[42px]" />
    <motion.div animate={{ x: ['-32%', '32%', '-32%'], opacity: [0.04, 0.48, 0.04] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} className="absolute -bottom-[35%] -left-[42%] h-[145%] w-[118%] rotate-[14deg] bg-gradient-to-r from-transparent via-sky-300/45 to-transparent blur-[48px]" />
    <motion.div animate={{ opacity: [0.6, 0.14, 0.6], x: [0, -28, 0], y: [0, 20, 0] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }} className="absolute -bottom-64 -left-48 h-[40rem] w-[40rem] rounded-full bg-[#0b3578] blur-[145px]" />
    <motion.div animate={{ opacity: [0.04, 0.46, 0.04] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,.42)_0%,rgba(7,26,66,0)_58%)]" />

    <motion.svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" animate={{ x: [0, -24, 0], y: [0, 12, 0], opacity: [0.05, 0.27, 0.05], filter: ['blur(4px)', 'blur(1.4px)', 'blur(4px)'] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }} className="absolute -inset-[8%] h-[116%] w-[116%]">
      <defs>
        <pattern id="socialPlatformPattern" width="248" height="158" patternUnits="userSpaceOnUse">
          <g fill="#dbeafe" stroke="#dbeafe" strokeLinecap="round" strokeLinejoin="round">
            <g transform="translate(18 16) scale(.78)">{socialIcons.facebook}</g>
            <g transform="translate(103 13) scale(.82)">{socialIcons.instagram}</g>
            <g transform="translate(189 16) scale(.78)">{socialIcons.linkedin}</g>
            <g transform="translate(36 89)"><circle cx="12" cy="12" r="10" fill="none" strokeWidth="2" /><path d="M7 21l-3 4 5-2" fill="none" strokeWidth="2" /><path d="M9 8c1 4 3 6 7 7l2-2" fill="none" strokeWidth="2" /></g>
            <g transform="translate(104 86)"><circle cx="12" cy="12" r="11" fill="none" strokeWidth="2" /><text x="12" y="17" textAnchor="middle" stroke="none" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="700">P</text></g>
            <g transform="translate(159 86)"><circle cx="14" cy="12" r="12" fill="none" strokeWidth="2" /><text x="14" y="17" textAnchor="middle" stroke="none" fontFamily="Georgia, serif" fontSize="16" fontWeight="700">W</text></g>
            <g transform="translate(207 87) scale(.7)">{socialIcons.x}</g>
            <g transform="translate(63 127)"><rect x="0" y="0" width="37" height="21" rx="8" fill="none" strokeWidth="2" /><path d="M10 21l-4 5 9-5" fill="none" strokeWidth="2" /><text x="18.5" y="15" textAnchor="middle" stroke="none" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700">AI</text></g>
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#socialPlatformPattern)" />
    </motion.svg>
    <motion.div animate={{ opacity: [0.05, 0.24, 0.05] }} transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }} className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(125,211,252,.30),transparent_34%)]" />
  </div>
);

const Hero = () => (
  <>
    <style>{`
      @keyframes scrollMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .animate-scroll-marquee { display: flex; width: max-content; animation: scrollMarquee 42s linear infinite; }
      .marquee-track:hover .animate-scroll-marquee { animation-play-state: paused; }

      @keyframes marqueeLeft { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      @keyframes marqueeRight { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      .animate-marquee-left { display: flex; width: max-content; animation: marqueeLeft 38s linear infinite; }
      .animate-marquee-right { display: flex; width: max-content; animation: marqueeRight 38s linear infinite; }
      .marquee-container:hover .animate-marquee-left,
      .marquee-container:hover .animate-marquee-right { animation-play-state: paused; }

      @media (prefers-reduced-motion: reduce) { 
        .animate-scroll-marquee, .animate-marquee-left, .animate-marquee-right { animation-play-state: paused; } 
      }
    `}</style>

    {/* HERO SECTION */}
    <section className="relative min-h-[720px] overflow-hidden border-b border-white/10">
      <EnterpriseBackground />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-20 text-center sm:px-6 lg:pt-30">
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
          <motion.h1 variants={fadeUp} transition={{ duration: 0.65 }} className="mx-auto max-w-5xl text-5xl font-semibold leading-[1.03] tracking-[-0.05em] text-white md:text-6xl lg:text-[5.4rem]">
            Innovation doesn't wait.<br /> Neither does <span className="text-sky-300">Skora.</span>
          </motion.h1>
          <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-relaxed text-slate-200 md:text-xl">
            We architect custom enterprise platforms and dedicated healthcare IT solutions.
          </motion.p>
          <motion.div variants={fadeUp} transition={{ duration: 0.55 }} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/contact" className="inline-flex"><span className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#071a42] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-sky-200"><Calendar size={17} /> Schedule Consultation <ArrowRight size={16} /></span></Link>
            <Link to="/solutions" className="inline-flex"><span className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-white hover:bg-white/20"><Layers size={17} /> Explore Capabilities</span></Link>
          </motion.div>
        </motion.div>

        <div className="mt-14 w-full overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max items-stretch justify-center gap-3 px-2 lg:min-w-0 lg:flex-wrap">
            {profileCards.map((card, index) => (
              <Link to={card.link} key={card.title}>
                <motion.article initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.7 + index * 0.09 }} whileHover={{ y: -6 }} className="w-[174px] overflow-hidden rounded-xl border border-white/20 bg-white/10 p-2 text-left shadow-[0_14px_32px_rgba(0,0,0,0.16)] backdrop-blur-xl transition hover:border-sky-200/65 hover:bg-white/15 hover:shadow-[0_20px_40px_rgba(0,0,0,0.24)]">
                  <div className="h-24 overflow-hidden rounded-lg"><img src={card.img} alt={card.title} className="h-full w-full object-cover transition duration-500 hover:scale-105" /></div>
                  <div className="px-1 pb-1 pt-3"><h2 className="text-sm font-bold text-white">{card.title}</h2><p className="mt-1 text-[11px] font-semibold text-sky-200">{card.role}</p></div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* CAPABILITIES SECTION */}
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeUp} transition={{ duration: 0.55 }} className="mb-12 max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Capabilities</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">What We Build at Skora</h2>
        </motion.div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <Link to="/solutions/custom-software" className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl lg:row-span-2">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-50 transition duration-700 group-hover:scale-150" />
            <div className="relative flex h-full flex-col justify-between"><div><div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Code size={25} /></div><h3 className="text-3xl font-semibold tracking-tight text-slate-950">Custom Enterprise Platforms</h3><p className="mt-4 leading-relaxed text-slate-600">We engineer scalable web applications and multi-user systems tailored to your operational workflows.</p></div><span className="mt-8 inline-flex items-center gap-2 font-bold text-blue-700">Explore Enterprise Solutions <ArrowRight size={18} /></span></div>
          </Link>
          {[
            { link: '/healthcare', Icon: Activity, title: 'Healthcare IT Portals', description: 'HIPAA-compliant clinic systems, patient management, and EHR integrations.', iconClass: 'bg-emerald-50 text-emerald-700' },
            { link: '/solutions/cloud', Icon: Cloud, title: 'Cloud Architecture', description: 'Secure AWS & Azure deployments, seamless database migrations, and robust infrastructure.', iconClass: 'bg-indigo-50 text-indigo-700' },
            { link: '/solutions/ui-ux', Icon: LayoutTemplate, title: 'Cinematic UI / UX', description: 'Premium digital design, aesthetic precision, and clear product experiences.', iconClass: 'bg-purple-50 text-purple-700' },
            { link: '/solutions/mobile', Icon: Smartphone, title: 'Mobile Applications', description: 'High-performance, cross-platform mobile experiences built for speed.', iconClass: 'bg-sky-50 text-sky-700' },
          ].map(({ link, Icon, title, description, iconClass }) => (
            <Link key={title} to={link} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"><div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}><Icon size={22} /></div><h3 className="text-xl font-bold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p></Link>
          ))}
        </div>
      </div>
    </section>

    {/* ========================================= */}
    {/* CRED-STYLE: FEEL THE MARKET ICE CUBES     */}
    {/* ========================================= */}
    <section className="relative h-[800px] w-full overflow-hidden bg-[#030914] flex items-center justify-center border-t border-slate-800">
      
      {/* Deep Space Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,42,92,.6)_0%,rgba(3,9,20,1)_80%)] pointer-events-none"></div>

      {/* The Gravity-Dropping Ice Cubes */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        {iceCubes.map((cube) => (
          <motion.div
            key={cube.name}
            animate={{
              y: ["-100vh", `${Math.random() * 20 - 10}vh`, `${Math.random() * 30 + 10}vh`, "100vh"],
              rotate: [0, Math.random() * 20 - 10, Math.random() * -20 + 10, Math.random() * 45],
              opacity: [0, 1, 1, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: cube.delay,
              times: [0, 0.15, 0.85, 1]
            }}
            className={`absolute ${cube.size} flex items-center justify-center rounded-3xl bg-gradient-to-br from-sky-200/40 via-sky-400/10 to-white/5 border border-white/40 shadow-[inset_0_4px_20px_rgba(255,255,255,0.3),_0_15px_35px_rgba(0,0,0,0.5)] backdrop-blur-md pointer-events-auto cursor-pointer`}
            style={{ left: cube.left }}
            whileHover={{ scale: 1.1, zIndex: 50, transition: { duration: 0.2 } }}
          >
            {cube.icon}
          </motion.div>
        ))}
      </div>

      {/* Centered Slogan Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center pointer-events-none">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-[3.5rem] font-extrabold tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[7rem] leading-[0.95]"
        >
          feel the market <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-blue-400 to-indigo-500">in your favour.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-8 max-w-2xl text-lg font-medium leading-relaxed text-slate-300"
        >
          Dominate every channel. Our engineered digital strategies align your enterprise with the platforms that drive absolute, quantifiable scale.
        </motion.p>
      </div>
    </section>

    {/* ========================================= */}
    {/* OUR EXPERTISE SECTION                     */}
    {/* ========================================= */}
    <section className="relative overflow-hidden border-t border-slate-200 bg-slate-50 py-10">
      {/* Background radial grid & soft ambient glows */}
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.35]" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div className="pointer-events-none absolute -left-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-blue-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-indigo-200/40 blur-[100px]" />

      <div className="relative mx-auto mb-8 max-w-4xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
            Our Expertise
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
            Empowering scalable digital ecosystems with industry-standard development frameworks, cloud solutions, and social media platforms.
          </p>
        </motion.div>
      </div>

      {/* Marquee Row 1 - Left */}
      <div className="marquee-container relative flex overflow-hidden py-3">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-slate-50 to-transparent md:w-48" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-slate-50 to-transparent md:w-48" />

        <div className="animate-marquee-left flex gap-5 px-4 py-2">
          {[...expertiseRow1, ...expertiseRow1, ...expertiseRow1].map((item, index) => (
            <motion.div
              key={`row1-${item.name}-${index}`}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="group flex h-[135px] w-[145px] shrink-0 cursor-pointer select-none flex-col items-center justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] backdrop-blur transition-all duration-300 hover:border-sky-300 hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
            >
              {/* Centered Large Logo */}
              <div className="flex h-14 w-full items-center justify-center p-1">
                <img
                  src={item.icon}
                  alt={item.name}
                  className="max-h-12 max-w-12 object-contain transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    if (item.fallback && e.target.src !== item.fallback) {
                      e.target.src = item.fallback;
                    }
                  }}
                />
              </div>

              {/* Bottom Name & Category */}
              <div className="w-full text-center">
                <h3 className="text-xs font-bold text-slate-800 transition-colors group-hover:text-sky-600 line-clamp-1">
                  {item.name}
                </h3>
                <span className="mt-0.5 block text-[9px] font-semibold tracking-wider text-slate-400 uppercase">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 - Right */}
      <div className="marquee-container relative flex overflow-hidden py-3 mt-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-slate-50 to-transparent md:w-48" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-slate-50 to-transparent md:w-48" />

        <div className="animate-marquee-right flex gap-5 px-4 py-2">
          {[...expertiseRow2, ...expertiseRow2, ...expertiseRow2].map((item, index) => (
            <motion.div
              key={`row2-${item.name}-${index}`}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="group flex h-[135px] w-[145px] shrink-0 cursor-pointer select-none flex-col items-center justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] backdrop-blur transition-all duration-300 hover:border-sky-300 hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
            >
              {/* Centered Large Logo */}
              <div className="flex h-14 w-full items-center justify-center p-1">
                <img
                  src={item.icon}
                  alt={item.name}
                  className="max-h-12 max-w-12 object-contain transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    if (item.fallback && e.target.src !== item.fallback) {
                      e.target.src = item.fallback;
                    }
                  }}
                />
              </div>

              {/* Bottom Name & Category */}
              <div className="w-full text-center">
                <h3 className="text-xs font-bold text-slate-800 transition-colors group-hover:text-sky-600 line-clamp-1">
                  {item.name}
                </h3>
                <span className="mt-0.5 block text-[9px] font-semibold tracking-wider text-slate-400 uppercase">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ========================================= */}
    {/* PREMIUM 3D LAPTOP SLIDER SECTION          */}
    {/* ========================================= */}
    <LaptopSlider />

    {/* TESTIMONIALS SECTION */}
    <section className="relative overflow-hidden border-t border-slate-200 bg-[#f8fbff] py-28">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.25]" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <motion.div aria-hidden="true" animate={{ x: [0, 40, 0], y: [0, -25, 0] }} transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }} className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-200/30 blur-[100px]" />
      <div className="relative mx-auto mb-14 max-w-3xl px-4 text-center"><div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/85 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700"><Star size={14} className="fill-blue-600" /> Global Trust</div><h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">Partnered with the Best</h2><p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">Hear from engineering leaders and executives who scaled their operations with Skora.</p></div>
      <div className="marquee-track relative flex overflow-hidden py-4"><div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#f8fbff] to-transparent md:w-48" /><div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#f8fbff] to-transparent md:w-48" /><div className="animate-scroll-marquee gap-6 px-3">{[...testimonials, ...testimonials].map((item, index) => (<article key={`${item.name}-${index}`} className="w-[350px] shrink-0 rounded-2xl border border-slate-200 bg-white/85 p-8 shadow-[0_16px_36px_rgba(15,23,42,0.07)] backdrop-blur"><Quote size={36} className="text-blue-200" /><div className="mt-5 flex gap-1">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={15} className="fill-amber-400 text-amber-400" />)}</div><p className="mt-5 min-h-28 text-[15px] font-medium leading-relaxed text-slate-700">“{item.quote}”</p><div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5"><div className="flex items-center gap-3"><img src={item.avatar} alt={item.name} className="h-11 w-11 rounded-full object-cover" /><div><h3 className="text-sm font-bold text-slate-900">{item.name}</h3><p className="text-[10px] font-bold uppercase tracking-wider text-blue-700">{item.role}</p></div></div><item.Logo size={19} className="text-blue-600" /></div></article>))}</div></div>
    </section>
  </>
);

export default Hero;