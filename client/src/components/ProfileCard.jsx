import React from 'react';
import Avatar from './Avatar';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const ProfileCard = ({ className = '', onEditClick }) => {
  const { user } = useAuth();
  
  if (!user) return null;

  const xpPercent = Math.min((user.xp / 2500) * 100, 100);

  return (
    <div className={`glass rounded-mentor p-6 border border-white/5 relative overflow-hidden ${className}`}>
      {/* Background radial accent glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-mentor-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col items-center text-center space-y-4">
        {/* Avatar */}
        <Avatar src={user.avatar} name={user.name} size="xl" />

        {/* User Info */}
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-mentor-text">{user.name}</h3>
          <p className="text-xs text-mentor-text-secondary">@{user.username}</p>
        </div>

        {/* Level badge */}
        <div className="px-3 py-1 bg-mentor-accent/15 border border-mentor-accent/20 rounded-full text-xs font-bold text-mentor-accent">
          Level {user.level} · Persuasive Tactician
        </div>

        {/* XP Progress Bar */}
        <div className="w-full space-y-2 pt-2">
          <div className="flex justify-between text-xs font-semibold text-mentor-text-secondary">
            <span>XP Progress</span>
            <span>{user.xp} / 2500 XP</span>
          </div>
          <div className="w-full h-2 bg-zinc-900 border border-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-mentor-accent rounded-full"
            />
          </div>
        </div>

        {onEditClick && (
          <button
            onClick={onEditClick}
            className="text-xs font-semibold text-mentor-text hover:text-mentor-accent border-b border-dashed border-white/20 hover:border-mentor-accent transition-colors pt-1"
          >
            Edit Profile details
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;
