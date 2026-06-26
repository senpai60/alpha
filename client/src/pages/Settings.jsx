import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { 
  IoNotificationsOutline, 
  IoVolumeHighOutline, 
  IoShieldHalfOutline, 
  IoHardwareChipOutline,
  IoTrashOutline,
  IoLogOutOutline
} from 'react-icons/io5';

const Settings = () => {
  const { logout } = useAuth();
  const { settings, updateSettings, showToast } = useApp();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [customKey, setCustomKey] = useState('');
  const navigate = useNavigate();

  const handleToggleNotifications = () => {
    updateSettings({ notificationsEnabled: !settings.notificationsEnabled });
  };

  const handleToggleSound = () => {
    updateSettings({ soundEnabled: !settings.soundEnabled });
  };

  const handleApiKeySave = (e) => {
    e.preventDefault();
    if (!customKey.trim().startsWith('sk-')) {
      showToast('API Key must follow the standard sk- format.', 'warning');
      return;
    }
    updateSettings({ apiKey: `sk-custom-••••••••••••••••${customKey.slice(-4)}` });
    setCustomKey('');
    showToast('Custom API Key configured successfully.', 'success');
  };

  const handleAccountDelete = () => {
    setIsDeleteModalOpen(false);
    logout();
    showToast('Your account was successfully deleted.', 'danger');
    navigate('/');
  };

  const handleLogout = () => {
    logout();
    showToast('Logged out.', 'info');
    navigate('/');
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold text-white">Account Settings</h2>
        <p className="text-xs text-mentor-text-secondary">Configure alerts, API setups, theme adjustments, and critical security states</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column Settings Navigation Links */}
        <div className="md:col-span-1 space-y-2">
          <div className="glass rounded-mentor border border-white/5 p-4 space-y-1.5 font-semibold text-xs text-mentor-text-secondary select-none">
            <button className="w-full text-left px-3.5 py-2.5 rounded bg-mentor-accent/10 text-white border-l-2 border-mentor-accent">
              General Settings
            </button>
            <button 
              onClick={() => showToast('Integrations are in sandbox mode.', 'info')}
              className="w-full text-left px-3.5 py-2.5 rounded hover:text-white hover:bg-white/5 transition-all"
            >
              Developer APIs
            </button>
            <button 
              onClick={() => showToast('Team access requires Pro subscription.', 'warning')}
              className="w-full text-left px-3.5 py-2.5 rounded hover:text-white hover:bg-white/5 transition-all"
            >
              Team Access
            </button>
          </div>
        </div>

        {/* Right Column Settings Forms */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Notifications & Preferences Card */}
          <div className="glass rounded-mentor border border-white/5 p-6 space-y-5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center">
              <IoNotificationsOutline className="mr-2 text-mentor-accent" />
              General Preferences
            </h3>

            <div className="space-y-4">
              {/* Notifications Toggle */}
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-mentor-text">Enable Email Notifications</h4>
                  <p className="text-[10px] text-mentor-text-secondary">Recieve streak reminders and mission resets</p>
                </div>
                <button
                  onClick={handleToggleNotifications}
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors focus:outline-none ${
                    settings.notificationsEnabled ? 'bg-mentor-accent' : 'bg-zinc-800'
                  }`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                    settings.notificationsEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Sound Toggle */}
              <div className="flex justify-between items-center py-2">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-mentor-text">Enable Practice Audio Feedback</h4>
                  <p className="text-[10px] text-mentor-text-secondary">Play alert tones when AI analysis concludes</p>
                </div>
                <button
                  onClick={handleToggleSound}
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors focus:outline-none ${
                    settings.soundEnabled ? 'bg-mentor-accent' : 'bg-zinc-800'
                  }`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                    settings.soundEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            </div>
          </div>

          {/* API keys config */}
          <div className="glass rounded-mentor border border-white/5 p-6 space-y-5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center">
              <IoHardwareChipOutline className="mr-2 text-mentor-accent" />
              Developer API Keys
            </h3>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-semibold text-mentor-text-secondary uppercase">API Status</span>
                <div className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded w-fit border border-emerald-500/20">
                  {settings.apiStatus}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-semibold text-mentor-text-secondary uppercase">Current Token Key</span>
                <code className="block p-3 rounded bg-zinc-950 text-xs text-mentor-accent border border-white/5 select-all">
                  {settings.apiKey}
                </code>
              </div>

              {/* API input */}
              <form onSubmit={handleApiKeySave} className="space-y-3 pt-2">
                <label className="text-[10px] font-semibold text-mentor-text-secondary uppercase block">Configure Custom Key</label>
                <div className="flex space-x-2">
                  <input
                    type="password"
                    value={customKey}
                    onChange={(e) => setCustomKey(e.target.value)}
                    placeholder="sk-••••••••••••••••••••••••"
                    className="flex-1 px-3.5 py-2 text-xs bg-zinc-900 border border-white/5 focus:border-mentor-accent/40 rounded-mentor text-mentor-text focus:outline-none transition-all placeholder:text-zinc-700"
                  />
                  <Button type="submit" size="sm">
                    Configure
                  </Button>
                </div>
                <span className="text-[9px] text-zinc-500 block">
                  Use your personal token to route prompts directly to OpenAI or Claude clusters.
                </span>
              </form>
            </div>
          </div>

          {/* Danger zone actions */}
          <div className="glass rounded-mentor border border-rose-500/15 p-6 space-y-5">
            <h3 className="text-sm font-bold text-rose-500 uppercase tracking-wider flex items-center">
              <IoShieldHalfOutline className="mr-2 text-rose-500" />
              Danger Zone
            </h3>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-white">Permanently Remove Account</h4>
                <p className="text-[10px] text-mentor-text-secondary">This deletes your XP level, milestones, and conversation logs</p>
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setIsDeleteModalOpen(true)}
                icon={IoTrashOutline}
              >
                Delete Account
              </Button>
            </div>

            <div className="border-t border-white/5 pt-4 flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                icon={IoLogOutOutline}
                className="text-rose-400 hover:text-rose-300 border-rose-500/20 hover:border-rose-500/40"
              >
                Sign Out
              </Button>
            </div>
          </div>

        </div>

      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Account Deletion"
      >
        <div className="space-y-4">
          <p className="text-xs text-mentor-text-secondary leading-relaxed">
            Are you absolutely sure you want to delete your Power Mentor AI account? This action is irreversible. All practice history, achievements, and statistics will be wiped immediately.
          </p>

          <div className="flex justify-end space-x-3 pt-3 border-t border-white/5">
            <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleAccountDelete}>
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default Settings;
