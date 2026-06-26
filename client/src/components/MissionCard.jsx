import React from 'react';
import { motion } from 'framer-motion';
import { IoCheckmarkCircle, IoSquareOutline, IoTimerOutline } from 'react-icons/io5';

const MissionCard = ({ mission, onComplete, className = '' }) => {
  const { id, title, description, points, category, completed, duration } = mission;

  return (
    <motion.div
      layout
      className={`glass rounded-mentor p-4 flex items-start justify-between border transition-all ${
        completed 
          ? 'border-emerald-500/20 bg-emerald-950/5 opacity-70' 
          : 'border-white/5 hover:border-white/10'
      } ${className}`}
    >
      <div className="flex-1 pr-4">
        <div className="flex items-center space-x-2 mb-1.5">
          <span className="px-2 py-0.5 text-[10px] font-semibold bg-zinc-800 text-mentor-accent rounded-full uppercase tracking-wider">
            {category}
          </span>
          <div className="flex items-center text-[10px] text-mentor-text-secondary">
            <IoTimerOutline className="mr-1 w-3.5 h-3.5" />
            {duration}
          </div>
        </div>
        <h4 className={`text-sm font-semibold text-mentor-text ${completed ? 'line-through text-mentor-text-secondary' : ''}`}>
          {title}
        </h4>
        <p className="text-xs text-mentor-text-secondary mt-1">
          {description}
        </p>
      </div>

      <div className="flex flex-col items-end justify-between h-full space-y-4">
        <span className="text-xs font-bold text-mentor-accent">+{points} XP</span>
        <button
          onClick={() => !completed && onComplete(id)}
          disabled={completed}
          className="transition-transform active:scale-95 disabled:cursor-default"
        >
          {completed ? (
            <IoCheckmarkCircle className="w-6 h-6 text-emerald-500" />
          ) : (
            <IoSquareOutline className="w-6 h-6 text-mentor-text-secondary hover:text-mentor-accent transition-colors" />
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default MissionCard;
