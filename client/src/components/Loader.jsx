import React from 'react';

const Loader = ({ type = 'spinner', className = '' }) => {
  if (type === 'dots') {
    return (
      <div className={`flex items-center space-x-1.5 ${className}`}>
        <span className="w-2 h-2 rounded-full bg-mentor-accent animate-bounce" style={{ animationDelay: '0ms' }}></span>
        <span className="w-2 h-2 rounded-full bg-mentor-accent animate-bounce" style={{ animationDelay: '150ms' }}></span>
        <span className="w-2 h-2 rounded-full bg-mentor-accent animate-bounce" style={{ animationDelay: '300ms' }}></span>
      </div>
    );
  }

  if (type === 'skeleton-card') {
    return (
      <div className={`glass p-5 rounded-mentor w-full animate-pulse space-y-4 ${className}`}>
        <div className="h-4 bg-zinc-800 rounded-full w-2/3"></div>
        <div className="h-3 bg-zinc-800 rounded-full w-full"></div>
        <div className="h-3 bg-zinc-800 rounded-full w-5/6"></div>
      </div>
    );
  }

  if (type === 'skeleton-list') {
    return (
      <div className={`space-y-3 ${className}`}>
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-center space-x-3 p-3 rounded-mentor glass animate-pulse">
            <div className="w-10 h-10 rounded-full bg-zinc-800"></div>
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-zinc-800 rounded-full w-1/3"></div>
              <div className="h-2.5 bg-zinc-800 rounded-full w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="w-6 h-6 border-2 border-mentor-accent/20 border-t-mentor-accent rounded-full animate-spin"></div>
    </div>
  );
};

export default Loader;
