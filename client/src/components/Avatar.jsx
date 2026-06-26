import React, { useRef } from 'react';
import { IoCamera } from 'react-icons/io5';

const Avatar = ({
  src,
  name = 'User',
  size = 'md',
  editable = false,
  onImageChange,
  className = ''
}) => {
  const fileInputRef = useRef(null);

  const sizes = {
    xs: 'w-7 h-7 text-xs',
    sm: 'w-9 h-9 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-lg',
    xl: 'w-24 h-24 text-2xl',
  };

  const getInitials = (n) => {
    return n
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const handleContainerClick = () => {
    if (editable && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && onImageChange) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div 
      onClick={handleContainerClick}
      className={`relative rounded-full overflow-hidden flex items-center justify-center bg-zinc-800 border border-white/10 select-none ${sizes[size]} ${editable ? 'cursor-pointer group' : ''} ${className}`}
    >
      {src ? (
        <img 
          src={src} 
          alt={name} 
          className="w-full h-full object-cover transition-all group-hover:scale-105" 
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      ) : (
        <span className="font-semibold text-mentor-text-secondary group-hover:text-white transition-colors">
          {getInitials(name)}
        </span>
      )}

      {editable && (
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
          <IoCamera className="w-5 h-5 text-white" />
        </div>
      )}

      {editable && (
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />
      )}
    </div>
  );
};

export default Avatar;
