import React from 'react';
import { IoSearchOutline, IoClose } from 'react-icons/io5';

const SearchBar = ({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
  onClear
}) => {
  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <IoSearchOutline className="absolute left-3.5 w-4 h-4 text-mentor-text-secondary pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-9 py-2 text-sm bg-zinc-900/50 border border-white/5 focus:border-mentor-accent/55 rounded-mentor text-mentor-text placeholder-mentor-text-secondary focus:outline-none transition-all"
      />
      {value && (
        <button
          onClick={onClear || (() => onChange(''))}
          className="absolute right-3 p-0.5 rounded-full hover:bg-white/5 text-mentor-text-secondary hover:text-white transition-colors"
        >
          <IoClose className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
