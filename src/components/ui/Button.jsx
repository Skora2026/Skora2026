import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  to, 
  variant = 'primary', 
  className = '', 
  icon: Icon, 
  type = 'button',
  disabled = false,
  onClick 
}) => {
  // Global Button Typography and Design Rules
  const baseStyles = "group inline-flex items-center justify-center gap-2 px-8 py-3.5 font-bold text-sm rounded-full transition-all shadow-md hover:shadow-xl cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed";
  
  // The different "types" of buttons your website uses
  const variants = {
    primary: "bg-slate-900 hover:bg-blue-600 text-white",
    secondary: "bg-white hover:bg-slate-50 text-slate-900 border border-slate-200",
    glow: "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-[0_0_15px_rgba(34,211,238,0.2)]"
  };

  const buttonClasses = `${baseStyles} ${variants[variant]} ${className}`;

  // If a 'to' prop is passed, render a React Router Link
  if (to) {
    return (
      <Link to={to} className={buttonClasses}>
        {children}
        {Icon && <Icon size={16} className="group-hover:translate-x-1 transition-transform" />}
      </Link>
    );
  }

  // Otherwise, render a standard HTML button (for forms and clicks)
  return (
    <motion.button 
      whileTap={!disabled ? { scale: 0.97 } : {}}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClasses}
    >
      {children}
      {Icon && <Icon size={16} className="group-hover:translate-x-1 transition-transform" />}
    </motion.button>
  );
};

export default Button;