import React from 'react';
import { Link } from 'react-router-dom';
import { IoHardwareChipSharp } from 'react-icons/io5';
import { motion } from 'framer-motion';

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-mentor-bg text-mentor-text flex flex-col justify-between relative overflow-hidden">
      {/* Decorative background radial glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

      {/* Header / Logo */}
      <header className="h-20 px-6 md:px-12 flex items-center justify-between border-b border-white/5 relative z-10">
        <Link to="/" className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-mentor-accent/15 border border-mentor-accent/30 flex items-center justify-center text-mentor-accent">
            <IoHardwareChipSharp className="w-4.5 h-4.5" />
          </div>
          <span className="font-bold text-mentor-text text-sm tracking-wide">Power Mentor AI</span>
        </Link>
        <Link to="/" className="text-xs font-semibold text-mentor-text-secondary hover:text-white transition-all border border-white/10 px-3 py-1.5 rounded-mentor bg-white/5">
          Back to Home
        </Link>
      </header>

      {/* Centered Auth Card Container */}
      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          {children}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="h-14 border-t border-white/5 px-6 flex items-center justify-center text-[10px] text-mentor-text-secondary relative z-10">
        &copy; {new Date().getFullYear()} Power Mentor AI. Education in Social Mastery. All Rights Reserved.
      </footer>
    </div>
  );
};

export default AuthLayout;
