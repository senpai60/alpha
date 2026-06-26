import React, { createContext, useState, useContext, useEffect } from 'react';
import { INITIAL_MISSIONS, MOCK_REWARDS } from '../constants/mockData';
import { useAuth } from './AuthContext';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const { user, updateProfile } = useAuth();
  
  // Toast Notification State
  const [toast, setToast] = useState({ message: '', type: 'info', visible: false });

  // Daily Missions State
  const [missions, setMissions] = useState(() => {
    const savedMissions = localStorage.getItem('pm_missions');
    return savedMissions ? JSON.parse(savedMissions) : INITIAL_MISSIONS;
  });

  // Rewards State
  const [rewards, setRewards] = useState(() => {
    const savedRewards = localStorage.getItem('pm_rewards');
    return savedRewards ? JSON.parse(savedRewards) : MOCK_REWARDS;
  });

  // Settings State
  const [settings, setSettings] = useState(() => {
    const savedSettings = localStorage.getItem('pm_settings');
    return savedSettings ? JSON.parse(savedSettings) : {
      theme: 'dark',
      soundEnabled: true,
      notificationsEnabled: true,
      apiStatus: 'Connected',
      apiKey: 'sk-powermentor-••••••••••••••••3a9b'
    };
  });

  useEffect(() => {
    localStorage.setItem('pm_missions', JSON.stringify(missions));
  }, [missions]);

  useEffect(() => {
    localStorage.setItem('pm_rewards', JSON.stringify(rewards));
  }, [rewards]);

  useEffect(() => {
    localStorage.setItem('pm_settings', JSON.stringify(settings));
  }, [settings]);

  // Show customized Toast notifications
  const showToast = (message, type = 'info') => {
    setToast({ message, type, visible: true });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 4000);
  };

  // Complete a mission and trigger XP rewards
  const completeMission = (missionId) => {
    setMissions(prevMissions => 
      prevMissions.map(m => {
        if (m.id === missionId && !m.completed) {
          showToast(`Completed "${m.title}"! +${m.points} XP`, 'success');
          
          // Update User XP & Level calculations
          if (user) {
            let newXp = user.xp + m.points;
            let newLevel = user.level;
            const xpPerLevel = 2500;
            
            if (newXp >= xpPerLevel) {
              newLevel += Math.floor(newXp / xpPerLevel);
              newXp = newXp % xpPerLevel;
              showToast(`LEVEL UP! You are now Level ${newLevel}! 🎉`, 'success');
            }
            
            updateProfile({ xp: newXp, level: newLevel });
          }
          return { ...m, completed: true };
        }
        return m;
      })
    );
  };

  // Reset missions for a new day
  const resetMissions = () => {
    setMissions(INITIAL_MISSIONS.map(m => ({ ...m, completed: false })));
    showToast("Daily missions have refreshed!", "info");
  };

  // Unlock visual rewards
  const claimReward = (rewardId) => {
    const reward = rewards.find(r => r.id === rewardId);
    if (!reward) return;
    if (reward.unlocked) {
      showToast("Reward already unlocked!", "info");
      return;
    }

    const cost = parseInt(reward.cost);
    if (user && user.xp >= cost) {
      updateProfile({ xp: user.xp - cost });
      setRewards(prev => prev.map(r => r.id === rewardId ? { ...r, unlocked: true } : r));
      showToast(`Successfully unlocked ${reward.name}!`, "success");
    } else {
      showToast("Insufficient XP to claim reward.", "warning");
    }
  };

  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    showToast("Settings updated successfully.", "success");
  };

  return (
    <AppContext.Provider value={{
      toast,
      showToast,
      missions,
      completeMission,
      resetMissions,
      rewards,
      claimReward,
      settings,
      updateSettings
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
