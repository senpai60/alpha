import React from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import MissionCard from '../components/MissionCard';
import Button from '../components/Button';
import { IoRibbonOutline, IoCalendarOutline, IoCheckmarkCircleOutline, IoFlame, IoRefreshOutline } from 'react-icons/io5';

const Missions = () => {
  const { user } = useAuth();
  const { missions, completeMission, resetMissions, rewards, claimReward } = useApp();

  const activeMissions = missions.filter(m => !m.completed);
  const completedMissions = missions.filter(m => m.completed);

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Daily Growth Missions</h2>
          <p className="text-xs text-mentor-text-secondary">Complete dialogic tasks to earn XP points and unlock coaching guides</p>
        </div>
        <Button 
          variant="secondary" 
          size="sm" 
          onClick={resetMissions}
          icon={IoRefreshOutline}
        >
          Refresh Missions
        </Button>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Active & Completed Missions list */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Missions */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Active Challenges</h3>
            {activeMissions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeMissions.map((m) => (
                  <MissionCard 
                    key={m.id} 
                    mission={m} 
                    onComplete={completeMission} 
                  />
                ))}
              </div>
            ) : (
              <div className="p-8 text-center glass rounded-mentor border border-white/5 text-xs text-mentor-text-secondary">
                🎉 All daily challenges completed! Claim your rewards or wait for the next refresh.
              </div>
            )}
          </div>

          {/* Completed Missions */}
          {completedMissions.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Completed Today</h3>
              <div className="glass rounded-mentor border border-white/5 divide-y divide-white/5">
                {completedMissions.map((m) => (
                  <div key={m.id} className="p-4 flex items-center justify-between text-xs opacity-75">
                    <div className="flex items-center space-x-3">
                      <IoCheckmarkCircleOutline className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-mentor-text line-through">{m.title}</h4>
                        <p className="text-[10px] text-mentor-text-secondary mt-0.5">{m.description}</p>
                      </div>
                    </div>
                    <span className="font-bold text-emerald-500 flex-shrink-0">+{m.points} XP Recieved</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Rewards Store */}
        <div className="space-y-6">
          <div className="glass rounded-mentor border border-white/5 p-6 space-y-6">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Rewards Vault</h3>
              <p className="text-[10px] text-mentor-text-secondary leading-relaxed">
                Spend accumulated experience points (XP) to unlock advanced coaching guides and mentors.
              </p>
            </div>

            {/* Current XP display */}
            <div className="flex justify-between items-center bg-zinc-900 border border-white/5 p-3 rounded-mentor text-xs">
              <span className="text-mentor-text-secondary font-medium">Available XP Balance</span>
              <span className="font-bold text-mentor-accent">{user?.xp || 0} XP</span>
            </div>

            {/* Rewards list */}
            <div className="space-y-3">
              {rewards.map((rw) => (
                <div 
                  key={rw.id}
                  className={`p-3 rounded-mentor bg-zinc-950/80 border flex flex-col justify-between space-y-3.5 ${
                    rw.unlocked ? 'border-emerald-500/20' : 'border-white/5'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <h4 className="font-bold text-mentor-text">{rw.name}</h4>
                      {rw.unlocked ? (
                        <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase">
                          Unlocked
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold text-mentor-accent">
                          {rw.cost}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-mentor-text-secondary leading-relaxed">
                      {rw.description}
                    </p>
                  </div>

                  {!rw.unlocked && (
                    <button
                      onClick={() => claimReward(rw.id)}
                      disabled={(user?.xp || 0) < parseInt(rw.cost)}
                      className="w-full py-1.5 rounded-mentor bg-mentor-accent hover:bg-blue-600 disabled:bg-zinc-900 disabled:text-zinc-600 disabled:cursor-not-allowed text-[10px] font-semibold text-white transition-all border border-transparent"
                    >
                      {(user?.xp || 0) < parseInt(rw.cost) ? 'Insufficient XP' : 'Claim Unlock'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Missions;
