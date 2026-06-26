import React from 'react';
import { motion } from 'framer-motion';

const ProgressCard = ({
  title,
  subtitle,
  progress = 0, // 0 to 100
  size = 'md',
  color = 'from-blue-500 to-indigo-600',
  icon: Icon,
  className = ''
}) => {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className={`glass p-5 rounded-mentor flex items-center justify-between border border-white/5 ${className}`}>
      <div className="space-y-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-mentor-text-secondary">{title}</span>
        <h4 className="text-xl font-bold text-mentor-text">{subtitle}</h4>
        {Icon && (
          <div className="flex items-center space-x-1.5 mt-2">
            <Icon className="w-4 h-4 text-mentor-accent" />
            <span className="text-xs text-mentor-text-secondary">Keep going to level up</span>
          </div>
        )}
      </div>

      {/* Progress Circle visualizer */}
      <div className="relative flex items-center justify-center flex-shrink-0 ml-4">
        <svg className="w-20 h-20 transform -rotate-90">
          <circle
            cx="40"
            cy="40"
            r={radius}
            className="stroke-zinc-800"
            strokeWidth="5"
            fill="transparent"
          />
          <motion.circle
            cx="40"
            cy="40"
            r={radius}
            stroke={`url(#progressGrad-${title.replace(/\s+/g, '')})`}
            strokeWidth="6"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: 'easeOut' }}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id={`progressGrad-${title.replace(/\s+/g, '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" className="stop-color-blue" stopColor="#3B82F6" />
              <stop offset="100%" className="stop-color-indigo" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
        </svg>
        <span className="absolute text-sm font-bold text-mentor-text">{progress}%</span>
      </div>
    </div>
  );
};

export default ProgressCard;
