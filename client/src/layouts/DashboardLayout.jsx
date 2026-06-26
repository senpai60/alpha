import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Toast from '../components/Toast';
import { useApp } from '../context/AppContext';
import { useLocation } from 'react-router-dom';

const DashboardLayout = ({ children }) => {
  const { toast } = useApp();
  const location = useLocation();
  const isChatPage = location.pathname === '/chat';

  return (
    <div className="flex h-screen w-screen bg-mentor-bg text-mentor-text overflow-hidden">
      {/* Persistent Left Sidebar (Desktop) and Bottom Nav (Mobile) */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Dynamic Header */}
        <Navbar chatMode={isChatPage} />

        {/* Scrollable Sub-View */}
        <main className={`flex-1 overflow-y-auto pb-20 md:pb-6 ${isChatPage ? 'p-0' : 'p-6 md:p-8'}`}>
          {children}
        </main>
      </div>

      {/* App-Wide Toast Notification Drawer */}
      <Toast 
        message={toast.message} 
        type={toast.type} 
        visible={toast.visible} 
      />
    </div>
  );
};

export default DashboardLayout;
