import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  icon: Icon
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-mentor transition-all focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-mentor-accent hover:bg-blue-600 text-white shadow-lg shadow-blue-500/20 border border-transparent',
    secondary: 'bg-mentor-card hover:bg-zinc-800 text-mentor-text border border-white/5',
    outline: 'bg-transparent border border-white/20 hover:border-mentor-accent text-mentor-text hover:text-white',
    glass: 'glass hover:bg-white/10 text-mentor-text border border-white/10 hover:border-white/20',
    danger: 'bg-red-600 hover:bg-red-700 text-white border border-transparent',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {Icon && <Icon className={`mr-2 ${size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'}`} />}
      {children}
    </motion.button>
  );
};

export default Button;
