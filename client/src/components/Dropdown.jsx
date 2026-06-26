import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoChevronDown } from 'react-icons/io5';

const Dropdown = ({
  trigger,
  label,
  options = [],
  value,
  onChange,
  align = 'right',
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOptionClick = (opt) => {
    if (onChange) {
      onChange(opt.value || opt);
    }
    setIsOpen(false);
  };

  const alignStyles = {
    left: 'left-0 origin-top-left',
    right: 'right-0 origin-top-right',
    center: 'left-1/2 -translate-x-1/2 origin-top',
  };

  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      {trigger ? (
        <div onClick={() => setIsOpen(!isOpen)}>{trigger}</div>
      ) : (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between px-3 py-2 text-sm font-medium rounded-mentor glass border border-white/5 hover:border-white/10 text-mentor-text transition-all"
        >
          <span>{value ? (options.find(o => o.value === value)?.label || value) : label}</span>
          <IoChevronDown className={`ml-2 w-4 h-4 text-mentor-text-secondary transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 4 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.15 }}
            className={`absolute z-40 w-48 p-1.5 glass rounded-mentor border border-white/10 shadow-2xl ${alignStyles[align]}`}
          >
            {options.map((opt, idx) => {
              const optVal = opt.value || opt;
              const optLabel = opt.label || opt;
              const isSelected = value === optVal;

              return (
                <li key={idx}>
                  <button
                    onClick={() => handleOptionClick(opt)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-md transition-all ${
                      isSelected 
                        ? 'bg-mentor-accent text-white font-medium' 
                        : 'text-mentor-text-secondary hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {optLabel}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dropdown;
