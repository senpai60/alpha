import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { USER_LEVELS } from '../constants/mockData';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import ProfileCard from '../components/ProfileCard';
import StatCard from '../components/StatCard';
import { IoRibbonOutline, IoFlame, IoChatboxEllipsesOutline, IoCalendarOutline, IoMailOutline, IoPersonOutline } from 'react-icons/io5';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (!name.trim() || !username.trim() || !email.trim()) {
      showToast('Please do not leave fields empty.', 'warning');
      return;
    }

    updateProfile({ name, username, email });
    setIsEditing(false);
    showToast('Profile details updated successfully.', 'success');
  };

  const handleAvatarUpdate = (newImg) => {
    updateProfile({ avatar: newImg });
    showToast('Profile image updated.', 'success');
  };

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold text-white">My Profile</h2>
        <p className="text-xs text-mentor-text-secondary">Manage your identity, achievements, and unlock logs</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: User Card & Stats */}
        <div className="lg:col-span-1 space-y-6">
          <ProfileCard onEditClick={() => setIsEditing(!isEditing)} />
          
          {/* Summary Stats list */}
          <div className="glass rounded-mentor border border-white/5 p-5 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Metrics</h4>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-white/5 text-xs">
                <span className="text-mentor-text-secondary flex items-center">
                  <IoFlame className="mr-2 text-orange-500" /> Current Streak
                </span>
                <span className="font-bold text-white">{user?.streak || 8} Days</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5 text-xs">
                <span className="text-mentor-text-secondary flex items-center">
                  <IoChatboxEllipsesOutline className="mr-2 text-mentor-accent" /> Total Dialogues
                </span>
                <span className="font-bold text-white">14 Practice Chats</span>
              </div>
              <div className="flex justify-between items-center py-2 text-xs">
                <span className="text-mentor-text-secondary flex items-center">
                  <IoCalendarOutline className="mr-2 text-emerald-500" /> Joined Date
                </span>
                <span className="font-bold text-white">June 18, 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Achievements & Edit Form */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Edit details form */}
          {isEditing && (
            <div className="glass rounded-mentor border border-white/10 p-6 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Edit Credentials</h3>
              <form onSubmit={handleProfileSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-mentor-text-secondary uppercase">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-zinc-900 border border-white/5 focus:border-mentor-accent/40 rounded-mentor text-mentor-text focus:outline-none transition-all"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-mentor-text-secondary uppercase">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-zinc-900 border border-white/5 focus:border-mentor-accent/40 rounded-mentor text-mentor-text focus:outline-none transition-all"
                    required
                  />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="text-[10px] font-semibold text-mentor-text-secondary uppercase">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-zinc-900 border border-white/5 focus:border-mentor-accent/40 rounded-mentor text-mentor-text focus:outline-none transition-all"
                    required
                  />
                </div>
                <div className="md:col-span-2 flex justify-end space-x-3 pt-2">
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" size="sm">
                    Save Changes
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Achievements badge grid */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Unlocked Badges & Achievements</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {USER_LEVELS.achievements.map((ach) => (
                <div 
                  key={ach.id}
                  className="glass p-4 rounded-mentor border border-white/5 flex items-start space-x-4 hover:border-mentor-accent/20 transition-all"
                >
                  <div className="text-3xl p-2 bg-zinc-900 border border-white/5 rounded-xl">
                    {ach.icon}
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-mentor-text truncate">{ach.name}</h4>
                      <span className="text-[9px] text-zinc-500 font-semibold">{ach.date}</span>
                    </div>
                    <p className="text-[10px] text-mentor-text-secondary leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;
