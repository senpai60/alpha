import React from 'react';
import { motion } from 'framer-motion';
import Avatar from './Avatar';
import MarkdownRenderer from './MarkdownRenderer';
import { useAuth } from '../context/AuthContext';
import { IoHardwareChipSharp } from 'react-icons/io5';

const ChatBubble = ({ message }) => {
  const { user } = useAuth();
  const { sender, text, timestamp, principles } = message;
  const isAi = sender === 'ai';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex w-full items-start space-x-3.5 my-6 ${isAi ? 'justify-start' : 'justify-end flex-row-reverse space-x-reverse'}`}
    >
      {/* Avatar column */}
      <div className="flex-shrink-0">
        {isAi ? (
          <div className="w-9 h-9 rounded-full bg-blue-950 border border-mentor-accent/30 flex items-center justify-center text-mentor-accent shadow-md shadow-blue-500/10">
            <IoHardwareChipSharp className="w-5 h-5" />
          </div>
        ) : (
          <Avatar src={user?.avatar} name={user?.name} size="sm" />
        )}
      </div>

      {/* Message content balloon */}
      <div className="flex flex-col max-w-[80%] space-y-1.5">
        {/* Name and Time Header */}
        <div className={`flex items-center space-x-2 text-[11px] text-mentor-text-secondary ${!isAi ? 'flex-row-reverse space-x-reverse' : ''}`}>
          <span className="font-semibold text-mentor-text">{isAi ? 'AI Mentor' : user?.name}</span>
          <span>·</span>
          <span>{timestamp}</span>
        </div>

        {/* Message bubble itself */}
        <div 
          className={`px-4 py-3 rounded-mentor text-sm shadow-xl leading-relaxed border ${
            isAi 
              ? 'glass-card border-white/5 text-mentor-text-secondary' 
              : 'bg-mentor-accent/10 border-mentor-accent/30 text-mentor-text'
          }`}
        >
          {isAi ? (
            <MarkdownRenderer content={text} />
          ) : (
            <p className="whitespace-pre-wrap select-text">{text}</p>
          )}
        </div>

        {/* Dynamic Coaching Principles Drawer (only for AI mentoring feedback) */}
        {isAi && principles && principles.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1.5">
            {principles.map(p => (
              <span 
                key={p.id}
                className="px-2 py-0.5 text-[9px] font-semibold bg-zinc-900 border border-white/5 text-mentor-accent rounded-full uppercase tracking-wider"
                title={`${p.source}: ${p.description}`}
              >
                💡 {p.title}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ChatBubble;
