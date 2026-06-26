import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { useApp } from '../context/AppContext';
import { DAILY_QUOTES, SUGGESTED_TOPICS, USER_LEVELS } from '../constants/mockData';
import StatCard from '../components/StatCard';
import MissionCard from '../components/MissionCard';
import SkillBar from '../components/SkillBar';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { 
  IoFlame, 
  IoAnalyticsSharp, 
  IoRibbon, 
  IoSparkles, 
  IoBookOutline, 
  IoChatbubblesOutline,
  IoAddCircleOutline
} from 'react-icons/io5';

const Dashboard = () => {
  const { user } = useAuth();
  const { conversations, startNewChat, setActiveChatId } = useChat();
  const { missions, completeMission, showToast } = useApp();
  const [isNewChatModalOpen, setIsNewChatModalOpen] = useState(false);
  const navigate = useNavigate();

  // Pick a quote based on the current day index
  const quote = DAILY_QUOTES[new Date().getDay() % DAILY_QUOTES.length];

  const handleRecentChatClick = (id) => {
    setActiveChatId(id);
    navigate('/chat');
  };

  const handleCreateNewChat = (topic, mentor) => {
    startNewChat(topic, mentor);
    setIsNewChatModalOpen(false);
    navigate('/chat');
  };

  return (
    <div className="space-y-8">
      {/* Top Welcome / Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Daily Summary</h2>
          <p className="text-xs text-mentor-text-secondary">Track your missions, statistics, and schedule dialogues</p>
        </div>
        <Button 
          onClick={() => setIsNewChatModalOpen(true)}
          icon={IoAddCircleOutline}
          className="shadow-md shadow-blue-500/10"
        >
          New Practice Session
        </Button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Daily Learning Streak"
          value={`${user?.streak || 0} Days`}
          icon={IoFlame}
          trend="Next milestone: 10 days"
        />
        <StatCard
          title="Experience Level"
          value={`Level ${user?.level || 1}`}
          icon={IoRibbon}
          trend={`${user?.xp || 0} / 2500 XP to Level Up`}
        />
        <StatCard
          title="Avg. Social IQ Rank"
          value="Top 15%"
          icon={IoAnalyticsSharp}
          trend="+3.2% this week"
        />
      </div>

      {/* Main Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Missions & Recent Conversations */}
        <div className="lg:col-span-2 space-y-8">
          {/* Daily Missions */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Today's Missions</h3>
              <button 
                onClick={() => navigate('/missions')}
                className="text-xs font-semibold text-mentor-accent hover:underline"
              >
                View History
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {missions.slice(0, 2).map((mission) => (
                <MissionCard 
                  key={mission.id} 
                  mission={mission} 
                  onComplete={completeMission} 
                />
              ))}
            </div>
          </div>

          {/* Recent Conversations */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Recent Dialogue Simulations</h3>
            <div className="glass rounded-mentor border border-white/5 divide-y divide-white/5">
              {conversations.length > 0 ? (
                conversations.slice(0, 3).map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => handleRecentChatClick(chat.id)}
                    className="p-4 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-all first:rounded-t-mentor last:rounded-b-mentor"
                  >
                    <div className="space-y-1 pr-4">
                      <h4 className="text-sm font-bold text-mentor-text flex items-center">
                        {chat.title}
                        <span className="ml-2 px-1.5 py-0.5 text-[9px] font-semibold bg-zinc-800 text-mentor-accent rounded-full uppercase">
                          {chat.topic}
                        </span>
                      </h4>
                      <p className="text-xs text-mentor-text-secondary truncate max-w-sm md:max-w-md">
                        {chat.lastMessage}
                      </p>
                    </div>
                    <div className="flex flex-col items-end space-y-1 text-right flex-shrink-0">
                      <span className="text-[10px] text-mentor-text-secondary">{chat.timestamp}</span>
                      <span className="text-[10px] font-semibold text-zinc-500">Mentor: {chat.mentor}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-xs text-mentor-text-secondary">
                  No active dialogue simulations found. Start a new session to begin practice.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Skills Progress & Daily Quote */}
        <div className="space-y-8">
          {/* Skill Metrics */}
          <div className="glass rounded-mentor border border-white/5 p-6 space-y-5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Learning Statistics</h3>
            <div className="space-y-4">
              {USER_LEVELS.skills.map((skill) => (
                <SkillBar 
                  key={skill.name}
                  name={skill.name} 
                  percentage={skill.percentage} 
                  color={skill.color} 
                />
              ))}
            </div>
            <button
              onClick={() => navigate('/progress')}
              className="w-full py-2.5 rounded-mentor bg-zinc-900 border border-white/5 hover:bg-zinc-800 text-xs font-semibold text-mentor-text transition-all"
            >
              Analyze Skill Graphs
            </button>
          </div>

          {/* Daily Quote Card */}
          <div className="glass rounded-mentor border border-white/5 p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-2 left-2 text-zinc-800">
              <IoBookOutline className="w-12 h-12" />
            </div>
            <div className="relative z-10 space-y-4">
              <span className="text-[10px] font-bold text-mentor-accent uppercase tracking-wider flex items-center">
                <IoSparkles className="mr-1 w-3.5 h-3.5" />
                Quote of the Day
              </span>
              <p className="text-xs italic text-mentor-text leading-relaxed">
                "{quote.text}"
              </p>
              <div className="border-t border-white/5 pt-2 flex items-center justify-between text-[10px] text-mentor-text-secondary">
                <span className="font-bold">— {quote.author}</span>
                <span className="italic">{quote.book}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* New Practice Dialogue Modal */}
      <Modal
        isOpen={isNewChatModalOpen}
        onClose={() => setIsNewChatModalOpen(false)}
        title="Start Practice Scenario"
      >
        <div className="space-y-4">
          <p className="text-xs text-mentor-text-secondary">
            Select a specialized educational dialogue setup. Our AI will assume a coaching personality trained in standard social intelligence principles.
          </p>

          <div className="grid grid-cols-1 gap-3 max-h-[50vh] overflow-y-auto pr-1">
            {SUGGESTED_TOPICS.map((topic) => (
              <div
                key={topic.id}
                onClick={() => handleCreateNewChat(topic.category, topic.mentor)}
                className="p-4 rounded-mentor glass hover:bg-white/5 cursor-pointer border border-white/5 hover:border-mentor-accent/35 transition-all text-left flex flex-col space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="px-2 py-0.5 text-[9px] font-semibold bg-blue-950 text-mentor-accent rounded-full uppercase tracking-wider">
                    {topic.category}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-semibold">Diff: {topic.difficulty}</span>
                </div>
                <h4 className="text-sm font-bold text-mentor-text">{topic.title}</h4>
                <p className="text-xs text-mentor-text-secondary leading-relaxed">
                  {topic.description}
                </p>
                <div className="text-[10px] text-mentor-accent font-semibold pt-1 border-t border-white/5">
                  Coach: {topic.mentor}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end space-x-3 pt-3 border-t border-white/5">
            <Button variant="outline" onClick={() => setIsNewChatModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Dashboard;
