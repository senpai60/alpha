import React, { useEffect, useRef, useState } from 'react';
import { useChat } from '../context/ChatContext';
import { useApp } from '../context/AppContext';
import { SUGGESTED_TOPICS, USER_LEVELS } from '../constants/mockData';
import ChatBubble from '../components/ChatBubble';
import TypingIndicator from '../components/TypingIndicator';
import MessageInput from '../components/MessageInput';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import Button from '../components/Button';
import { 
  IoChatbubbleEllipsesOutline, 
  IoTrashOutline, 
  IoSparkles, 
  IoFlame, 
  IoBookOutline, 
  IoAddCircleOutline, 
  IoChevronForwardCircleOutline,
  IoTrendingUp
} from 'react-icons/io5';

const Chat = () => {
  const {
    conversations,
    activeChatId,
    activeChat,
    isThinking,
    isTyping,
    searchQuery,
    setSearchQuery,
    sendMessage,
    startNewChat,
    deleteChat,
    setActiveChatId
  } = useChat();

  const { missions, completeMission } = useApp();
  const messagesEndRef = useRef(null);
  const [activeTab, setActiveTab] = useState('principles'); // 'principles' | 'missions'

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages, isThinking, isTyping]);

  const handleSuggestClick = (topic) => {
    startNewChat(topic.category, topic.mentor);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] w-full overflow-hidden bg-mentor-bg">
      
      {/* 1. Chat History Left Sidebar (Hidden on mobile) */}
      <div className="hidden md:flex flex-col w-64 border-r border-white/5 bg-[#0e0e0e]/50 flex-shrink-0">
        {/* Search & New Chat Controls */}
        <div className="p-4 space-y-3">
          <Button
            onClick={() => startNewChat('Negotiation', 'Marcus Aurelius')}
            icon={IoAddCircleOutline}
            className="w-full text-xs py-2 shadow-sm"
          >
            New Dialogue Practice
          </Button>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search practices..."
          />
        </div>

        {/* Chat History List */}
        <div className="flex-1 overflow-y-auto px-2 pb-4 space-y-1">
          {conversations.length > 0 ? (
            conversations.map((chat) => {
              const isActive = chat.id === activeChatId;
              return (
                <div
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={`group flex items-center justify-between p-3 rounded-mentor cursor-pointer transition-all border ${
                    isActive
                      ? 'bg-mentor-accent/10 border-mentor-accent/20 text-white font-medium'
                      : 'border-transparent text-mentor-text-secondary hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 min-w-0 flex-1">
                    <IoChatbubbleEllipsesOutline className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-mentor-accent' : 'text-zinc-500'}`} />
                    <div className="min-w-0">
                      <h4 className="text-xs truncate">{chat.title}</h4>
                      <span className="text-[9px] text-zinc-500">{chat.mentor}</span>
                    </div>
                  </div>
                  
                  {/* Delete Option */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteChat(chat.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 text-zinc-500 hover:text-rose-500 hover:bg-rose-500/10 rounded transition-all"
                    title="Delete Practice session"
                  >
                    <IoTrashOutline className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-[10px] text-mentor-text-secondary">
              No conversations.
            </div>
          )}
        </div>
      </div>

      {/* 2. Main Chat Center Panel */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#0B0B0B] relative">
        {activeChat ? (
          <>
            {/* Scrollable messages container */}
            <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-1">
              {activeChat.messages.map((msg) => (
                <ChatBubble key={msg.id} message={msg} />
              ))}
              
              {/* AI Loader/Thinking state */}
              {isThinking && (
                <div className="flex w-full items-start space-x-3.5 my-6 justify-start">
                  <div className="flex-shrink-0">
                    <div className="w-9 h-9 rounded-full bg-blue-950 border border-mentor-accent/30 flex items-center justify-center text-mentor-accent animate-pulse">
                      <IoSparkles className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <span className="text-[10px] text-mentor-text-secondary italic">AI Mentor is analyzing situation...</span>
                    <Loader type="skeleton-card" className="w-64" />
                  </div>
                </div>
              )}

              {isTyping && <TypingIndicator />}
              
              {/* Dummy marker to anchor scrolling */}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input container */}
            <div className="p-4 md:p-6 border-t border-white/5 bg-[#0B0B0B]/80 backdrop-blur">
              <div className="max-w-3xl mx-auto">
                <MessageInput 
                  onSend={sendMessage} 
                  disabled={isThinking || isTyping} 
                />
                <p className="text-[9px] text-zinc-500 text-center mt-2 select-none">
                  AI Mentors can hallucinate details. Review standard social concepts before high-risk negotiations.
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <IoChatbubbleEllipsesOutline className="w-12 h-12 text-zinc-700" />
            <div>
              <h3 className="text-base font-bold text-white">Select a Practice Simulation</h3>
              <p className="text-xs text-mentor-text-secondary max-w-sm mt-1">
                Choose a session from the history sidebar or launch a preset scenario.
              </p>
            </div>
            <Button onClick={() => startNewChat('Negotiation', 'Marcus Aurelius')}>
              Start Negotiation Scenario
            </Button>
          </div>
        )}
      </div>

      {/* 3. Coaching Details Right Sidebar (Hidden on mobile and tablet) */}
      <div className="hidden xl:flex flex-col w-72 border-l border-white/5 bg-[#0e0e0e]/50 flex-shrink-0 p-5 space-y-6 overflow-y-auto">
        
        {/* Streak indicator widget */}
        <div className="glass rounded-mentor border border-white/5 p-4 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-semibold text-mentor-text-secondary uppercase">Learning Streak</span>
            <h4 className="text-sm font-bold text-mentor-text">{USER_LEVELS.streakDays} Days Active</h4>
          </div>
          <div className="p-2 bg-amber-500/10 border border-amber-500/20 text-orange-500 rounded-xl">
            <IoFlame className="w-5 h-5" />
          </div>
        </div>

        {/* Dynamic Context Tabs */}
        <div className="space-y-4">
          {/* Tabs header */}
          <div className="flex border-b border-white/5 text-xs font-semibold select-none">
            <button
              onClick={() => setActiveTab('principles')}
              className={`flex-1 pb-2 border-b-2 text-center transition-all ${
                activeTab === 'principles' ? 'border-mentor-accent text-mentor-text' : 'border-transparent text-mentor-text-secondary hover:text-white'
              }`}
            >
              Principles
            </button>
            <button
              onClick={() => setActiveTab('missions')}
              className={`flex-1 pb-2 border-b-2 text-center transition-all ${
                activeTab === 'missions' ? 'border-mentor-accent text-mentor-text' : 'border-transparent text-mentor-text-secondary hover:text-white'
              }`}
            >
              Active Missions
            </button>
          </div>

          {/* Tabs panels */}
          {activeTab === 'principles' ? (
            <div className="space-y-3.5">
              {activeChat?.messages?.[activeChat.messages.length - 1]?.principles ? (
                activeChat.messages[activeChat.messages.length - 1].principles.map((pr) => (
                  <div key={pr.id} className="p-3 rounded-mentor bg-zinc-900 border border-white/5 space-y-1.5 text-xs">
                    <h5 className="font-bold text-mentor-text flex items-center justify-between">
                      <span>💡 {pr.title}</span>
                      <span className="text-[9px] text-zinc-500">{pr.category}</span>
                    </h5>
                    <p className="text-[11px] text-mentor-text-secondary leading-relaxed">{pr.description}</p>
                    <div className="text-[10px] text-zinc-500 italic pt-1 border-t border-white/5">
                      Source: {pr.source}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-[11px] text-mentor-text-secondary text-center py-4">
                  No active coaching principles loaded. Mention topic tags like **mirroring** or **negotiation** in chat.
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {missions.filter(m => !m.completed).map((m) => (
                <div 
                  key={m.id}
                  onClick={() => completeMission(m.id)}
                  className="p-3 rounded-mentor glass hover:bg-white/5 border border-white/5 cursor-pointer flex justify-between items-center transition-all"
                >
                  <div className="min-w-0 pr-2">
                    <h5 className="text-[11px] font-bold text-mentor-text truncate">{m.title}</h5>
                    <p className="text-[10px] text-mentor-text-secondary truncate mt-0.5">{m.description}</p>
                  </div>
                  <span className="text-[10px] font-bold text-mentor-accent flex-shrink-0">+{m.points} XP</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Preset scenario triggers */}
        <div className="space-y-3 pt-2">
          <h4 className="text-[10px] font-bold text-white uppercase tracking-wider">Suggested Topics</h4>
          <div className="space-y-2">
            {SUGGESTED_TOPICS.slice(0, 3).map((topic) => (
              <button
                key={topic.id}
                onClick={() => handleSuggestClick(topic)}
                className="w-full p-2.5 rounded-mentor bg-zinc-900 border border-white/5 hover:border-mentor-accent/35 text-left text-[11px] font-semibold text-mentor-text transition-all flex items-center justify-between group"
              >
                <div className="truncate pr-2">
                  <span className="block text-zinc-500 text-[9px] uppercase">{topic.category}</span>
                  <span className="truncate group-hover:text-mentor-accent transition-colors">{topic.title}</span>
                </div>
                <IoChevronForwardCircleOutline className="w-4 h-4 text-zinc-600 group-hover:text-mentor-accent flex-shrink-0 transition-colors" />
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default Chat;
