import React from 'react';
import { motion } from 'framer-motion';

const SkillBar = ({ name, percentage = 0, color = 'from-blue-500 to-indigo-600', className = '' }) => {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex justify-between items-center text-xs font-semibold">
        <span className="text-mentor-text">{name}</span>
        <span className="text-mentor-text-secondary">{percentage}%</span>
      </div>
      
      {/* Skill Track */}
      <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full bg-gradient-to-r ${color} rounded-full`}
        />
      </div>
    </div>
  );
};

export default SkillBar;
