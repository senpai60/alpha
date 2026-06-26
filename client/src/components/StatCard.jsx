import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({
  title,
  value,
  icon: Icon,
  trend, // e.g. "+15% this week"
  trendType = 'positive', // 'positive' | 'negative' | 'neutral'
  className = ''
}) => {
  const trendColors = {
    positive: 'text-emerald-500',
    negative: 'text-rose-500',
    neutral: 'text-mentor-text-secondary'
  };

  return (
    <div className={`glass p-5 rounded-mentor border border-white/5 flex items-start justify-between ${className}`}>
      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-mentor-text-secondary">{title}</span>
        <h3 className="text-2xl font-bold text-mentor-text">{value}</h3>
        {trend && (
          <span className={`text-xs font-medium ${trendColors[trendType]}`}>
            {trend}
          </span>
        )}
      </div>

      {Icon && (
        <div className="p-3 bg-zinc-900/80 rounded-xl border border-white/5 text-mentor-accent">
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
};

export default StatCard;
