import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  IoGridOutline, 
  IoChatbubbleEllipsesOutline, 
  IoBarChartOutline, 
  IoCalendarOutline, 
  IoPersonOutline, 
  IoSettingsOutline, 
  IoLogOutOutline,
  IoHardwareChipSharp
} from 'react-icons/io5';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: IoGridOutline },
    { name: 'Practice Chat', path: '/chat', icon: IoChatbubbleEllipsesOutline },
    { name: 'Skill Progress', path: '/progress', icon: IoBarChartOutline },
    { name: 'Daily Missions', path: '/missions', icon: IoCalendarOutline },
    { name: 'My Profile', path: '/profile', icon: IoPersonOutline },
    { name: 'Settings', path: '/settings', icon: IoSettingsOutline },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-white/5 bg-[#0e0e0e] h-screen sticky top-0 flex-shrink-0">
        {/* Logo Section */}
        <div className="h-16 border-b border-white/5 px-6 flex items-center">
          <Link to="/dashboard" className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-mentor-accent/15 border border-mentor-accent/30 flex items-center justify-center text-mentor-accent shadow-lg shadow-blue-500/10">
              <IoHardwareChipSharp className="w-4.5 h-4.5" />
            </div>
            <span className="font-bold text-mentor-text text-sm tracking-wide">Power Mentor AI</span>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center space-x-3.5 px-4 py-3 rounded-mentor text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-mentor-accent/10 text-white border border-mentor-accent/20' 
                    : 'text-mentor-text-secondary hover:text-white hover:bg-white/5 border border-transparent'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer/Logout Area */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3.5 px-4 py-3 w-full rounded-mentor text-sm font-medium text-rose-500 hover:bg-rose-500/5 hover:text-rose-400 transition-all"
          >
            <IoLogOutOutline className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar (Responsive Layout) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0e0e0e]/95 backdrop-blur-lg border-t border-white/5 flex items-center justify-around px-2 z-40">
        {menuItems.slice(0, 5).map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => 
              `flex flex-col items-center justify-center w-12 h-12 rounded-mentor ${
                isActive ? 'text-mentor-accent' : 'text-mentor-text-secondary'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[9px] mt-1 font-medium">{item.name.split(' ')[0]}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
};

export default Sidebar;
