import React from 'react';
import { motion } from 'framer-motion';
import { ButtonProps } from '../../types';

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', onClick, className = '', href }) => {
  const baseStyles = "px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-base tracking-wide cursor-pointer inline-flex";
  
  const variants = {
    primary: "bg-brand-purple text-white shadow-lg shadow-brand-purple/20 hover:shadow-glow-purple hover:scale-[1.02] active:scale-[0.98]",
    secondary: "bg-brand-blue text-white shadow-lg shadow-brand-blue/20 hover:shadow-glow-blue hover:scale-[1.02] active:scale-[0.98]",
    ghost: "bg-transparent text-brand-blue border border-brand-blue/20 hover:bg-brand-blue/5 hover:border-brand-blue/50 active:scale-[0.98]"
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileTap={{ scale: 0.98 }}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;