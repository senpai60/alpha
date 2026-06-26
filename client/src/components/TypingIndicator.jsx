import React from 'react';
import { motion } from 'framer-motion';
import { IoHardwareChipSharp } from 'react-icons/io5';

const TypingIndicator = () => {
  return (
    <div className="flex w-full items-start space-x-3.5 my-6 justify-start">
      {/* Mentor icon */}
      <div className="flex-shrink-0">
        <div className="w-9 h-9 rounded-full bg-blue-950 border border-mentor-accent/30 flex items-center justify-center text-mentor-accent">
          <IoHardwareChipSharp className="w-5 h-5" />
        </div>
      </div>

      {/* Bubble with three flashing dots */}
      <div className="flex flex-col space-y-1">
        <div className="flex items-center space-x-2 text-[11px] text-mentor-text-secondary">
          <span className="font-semibold text-mentor-text">AI Mentor</span>
          <span>·</span>
          <span className="italic">formulating response...</span>
        </div>
        <div className="px-4 py-3 rounded-mentor bg-mentor-card/40 border border-white/5 shadow-xl flex items-center justify-center">
          <div className="flex items-center space-x-1.5 py-1 px-0.5">
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: 0 }}
              className="w-2.5 h-2.5 rounded-full bg-mentor-accent"
            />
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }}
              className="w-2.5 h-2.5 rounded-full bg-mentor-accent"
            />
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }}
              className="w-2.5 h-2.5 rounded-full bg-mentor-accent"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
