import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import Avatar from './Avatar';
import Dropdown from './Dropdown';
import { IoFlame, IoLogOutOutline, IoPersonOutline, IoSettingsOutline, IoSparklesSharp, IoLayersOutline } from 'react-icons/io5';

const Navbar = ({ chatMode = false }) => {
  const { user, logout } = useAuth();
  const { activeChat } = useChat();
  const location = useLocation();
  const navigate = useNavigate();

  // Determine navbar heading based on route
  const getHeaderTitle = () => {
    switch (location.pathname) {
      case '/dashboard':
        return `Welcome Back, ${user?.name || 'Mentor'}`;
      case '/profile':
        return 'Personal Progress Profile';
      case '/progress':
        return 'Skill Analytics';
      case '/missions':
        return 'Daily Growth Missions';
      case '/settings':
        return 'Account Settings';
      default:
        return 'Power Mentor AI';
    }
  };

  const handleDropdownSelect = (val) => {
    if (val === 'profile') navigate('/profile');
    if (val === 'settings') navigate('/settings');
    if (val === 'logout') {
      logout();
      navigate('/login');
    }
  };

  const userDropdownOptions = [
    { label: 'Profile', value: 'profile' },
    { label: 'Settings', value: 'settings' },
    { label: 'Logout', value: 'logout' }
  ];

  if (chatMode && activeChat) {
    return (
      <header className="h-16 border-b border-white/5 px-6 flex items-center justify-between bg-mentor-card/30 backdrop-blur-md sticky top-0 z-30">
        {/* Chat Topic and Mentor Info */}
        <div className="flex items-center space-x-3">
          <div className="flex flex-col">
            <h2 className="text-sm font-bold text-mentor-text flex items-center">
              {activeChat.mentor}
              <span className="ml-2 px-2 py-0.5 text-[10px] font-semibold bg-blue-950 text-mentor-accent rounded-full uppercase tracking-wider">
                {activeChat.topic}
              </span>
            </h2>
            <span className="text-[10px] text-mentor-text-secondary flex items-center mt-0.5">
              <IoLayersOutline className="w-3.5 h-3.5 mr-1 text-emerald-500" />
              {activeChat.memoryStatus || 'Memory recall initialized'}
            </span>
          </div>
        </div>

        {/* Right side profile shortcut */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center text-xs font-semibold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
            <IoFlame className="w-4 h-4 mr-1 text-orange-500" />
            <span>{user?.streak || 0} Day Streak</span>
          </div>
          <Dropdown
            trigger={<button className="cursor-pointer focus:outline-none"><Avatar src={user?.avatar} name={user?.name} size="sm" /></button>}
            options={userDropdownOptions}
            onChange={handleDropdownSelect}
            align="right"
          />
        </div>
      </header>
    );
  }

  return (
    <header className="h-16 border-b border-white/5 px-6 flex items-center justify-between bg-mentor-card/30 backdrop-blur-md sticky top-0 z-30">
      <div className="flex flex-col">
        <h1 className="text-base font-bold text-mentor-text">{getHeaderTitle()}</h1>
        <span className="text-[10px] text-mentor-text-secondary mt-0.5">Power Mentor AI growth assistant</span>
      </div>

      <div className="flex items-center space-x-4">
        {/* Streak indicator */}
        <div className="flex items-center text-xs font-semibold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
          <IoFlame className="w-4 h-4 mr-1 text-orange-500" />
          <span>{user?.streak || 0} Day Streak</span>
        </div>

        {/* Quick Launch link */}
        <Link 
          to="/chat" 
          className="flex items-center text-xs font-semibold text-mentor-accent bg-mentor-accent/15 px-2.5 py-1 rounded-full border border-mentor-accent/20 hover:bg-mentor-accent/25 transition-all"
        >
          <IoSparklesSharp className="mr-1 w-3.5 h-3.5" />
          Quick Practice
        </Link>

        {/* User Dropdown Profile Avatar */}
        <Dropdown
          trigger={<button className="cursor-pointer focus:outline-none"><Avatar src={user?.avatar} name={user?.name} size="sm" /></button>}
          options={userDropdownOptions}
          onChange={handleDropdownSelect}
          align="right"
        />
      </div>
    </header>
  );
};

export default Navbar;
