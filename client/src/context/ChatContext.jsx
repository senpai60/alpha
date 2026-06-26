import React, { createContext, useState, useContext, useEffect } from 'react';
import { MOCK_HISTORY, PSYCHOLOGICAL_PRINCIPLES } from '../constants/mockData';
import { useApp } from './AppContext';

const ChatContext = createContext(null);

const MOCK_MENTOR_RESPONSES = {
  "Negotiation": [
    "I've analyzed your situation. In negotiation, the biggest error is *positional bargaining* (arguing numbers instead of interests).\n\nLet's apply **Fisher & Ury's Principled Negotiation**:\n1. **Separate the person from the problem**: Your boss is trying to manage a budget; they aren't your adversary.\n2. **Identify interests**: They want reliability and high performance within cost metrics. You want growth and fair market compensation.\n\nLet's try a counter-response. How would you frame your request focusing on the *value delivered* (e.g., that database optimization project) rather than just requesting more money?",
    "That is a reasonable start, but it sounds a bit defensive. Notice how your phrasing focused on *what you need* ('I need this raise to cover rent') rather than *what they gain*.\n\nTry using an **active mirroring** technique:\n> 'It sounds like budget constraints are the primary focus right now. Let's look at the ROI of my deliverables this quarter.'\n\nHow do you think they will react to that adjustment?"
  ],
  "Leadership": [
    "Leading a senior team requires a shift from *technical direction* to *strategic empowerment*.\n\nLet's apply **Kim Scott's Radical Candor**:\n* **Care Personally**: Check in on their goals and professional blockages.\n* **Challenge Directly**: Do not hold back constructive feedback to avoid discomfort.\n\nWhen you review their delayed task, try this template:\n```javascript\n// Radical Candor Feedback Loop\nfunction deliverFeedback(engineer) {\n  const care = \"I really value your design expertise on the core service\";\n  const challenge = \"However, the 3-day delay is blocking the frontend team\";\n  return `${care}. ${challenge}. How can we resolve this bottleneck?`;\n}\n```\nTry phrasing your feedback using this structure."
  ],
  "Persuasion": [
    "To persuade stakeholders on a new design direction, you must appeal to three modes of persuasion described by **Aristotle** in *Rhetoric*:\n\n1. **Ethos (Credibility)**: Highlight user testing stats and design standards.\n2. **Pathos (Emotion)**: Share a story of a frustrated user navigating the current complex flows.\n3. **Logos (Logic)**: Show the concrete conversion flow metrics.\n\nWhich of these three areas do you feel is currently weakest in your pitch slide deck?"
  ],
  "Emotional Intelligence": [
    "Remember the Stoic principle of the **Dichotomy of Control** (Epictetus):\n\n> 'Some things are in our control, others are not.'\n\nYour manager's mood, tone, or sudden outbursts are *external*—they are completely outside your control. What is in your control is your breathing, your choice of words, and your emotional stability.\n\nTake a slow breath before replying. Instead of explaining, seek understanding: *'Could you help me understand which aspect of the report fell short?'* Let's try simulating this now."
  ]
};

export const ChatProvider = ({ children }) => {
  const { showToast, completeMission } = useApp();
  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem('pm_conversations');
    return saved ? JSON.parse(saved) : MOCK_HISTORY;
  });

  const [activeChatId, setActiveChatId] = useState(() => {
    return conversations[0]?.id || null;
  });

  const [activeChat, setActiveChat] = useState(null);
  const [isThinking, setIsThinking] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Load active chat details
  useEffect(() => {
    if (!activeChatId) {
      setActiveChat(null);
      return;
    }

    const currentChat = conversations.find(c => c.id === activeChatId);
    if (!currentChat) return;

    // Load messages from localStorage or create defaults
    const key = `pm_messages_${activeChatId}`;
    const savedMessages = localStorage.getItem(key);

    const defaultMessages = [
      {
        id: "m-init-1",
        sender: "ai",
        text: `Greetings. I am your mentor on **${currentChat.topic}**. Let's examine your current challenges. What social or professional scenario would you like to dissect today?`,
        timestamp: "2 hours ago",
        principles: PSYCHOLOGICAL_PRINCIPLES.filter(p => p.category === currentChat.topic)
      }
    ];

    setActiveChat({
      ...currentChat,
      messages: savedMessages ? JSON.parse(savedMessages) : defaultMessages,
      memoryStatus: "Recall active: 3 principles configured"
    });
  }, [activeChatId, conversations]);

  // Save active chat messages
  useEffect(() => {
    if (activeChat && activeChatId) {
      localStorage.setItem(`pm_messages_${activeChatId}`, JSON.stringify(activeChat.messages));
    }
  }, [activeChat]);

  // Save conversation list
  useEffect(() => {
    localStorage.setItem('pm_conversations', JSON.stringify(conversations));
  }, [conversations]);

  const sendMessage = async (text) => {
    if (!text.trim() || !activeChat) return;

    const userMessage = {
      id: `msg-user-${Date.now()}`,
      sender: "user",
      text,
      timestamp: "Just now"
    };

    // Add user message immediately
    setActiveChat(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage]
    }));

    // Update last message in history
    setConversations(prev => 
      prev.map(c => c.id === activeChatId ? { ...c, lastMessage: text.substring(0, 60), timestamp: "Just now" } : c)
    );

    // Trigger mission completions for testing
    if (text.toLowerCase().includes("mirror") || text.toLowerCase().includes("roi")) {
      completeMission("mission-4"); // Active Mirroring
    }
    if (text.toLowerCase().includes("breathe") || text.toLowerCase().includes("control")) {
      completeMission("mission-1"); // Stoic feedback response
    }

    // Simulate AI thinking & reply flow
    setIsThinking(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsThinking(false);
    setIsTyping(true);

    // Retrieve topic response or default
    const responses = MOCK_MENTOR_RESPONSES[activeChat.topic] || [
      "I hear your point. Let's analyze this using standard emotional intelligence models. Can you clarify how you felt in that moment?",
      "Excellent reflection. Let's continue working on this perspective."
    ];

    // Simple round robin selector based on messages length
    const userMessageCount = activeChat.messages.filter(m => m.sender === 'user').length;
    const responseIndex = userMessageCount % responses.length;
    const aiText = responses[responseIndex];

    await new Promise(resolve => setTimeout(resolve, 800)); // typing speed simulation
    setIsTyping(false);

    const aiMessage = {
      id: `msg-ai-${Date.now()}`,
      sender: "ai",
      text: aiText,
      timestamp: "Just now",
      principles: PSYCHOLOGICAL_PRINCIPLES.filter(p => p.category === activeChat.topic)
    };

    setActiveChat(prev => ({
      ...prev,
      messages: [...prev.messages, aiMessage]
    }));
  };

  const startNewChat = (topic, mentorName) => {
    const id = `chat-${Date.now()}`;
    const newConv = {
      id,
      title: `Practice: ${topic}`,
      topic,
      lastMessage: "Conversation initiated.",
      timestamp: "Just now",
      mentor: mentorName || "AI Mentor"
    };

    setConversations(prev => [newConv, ...prev]);
    setActiveChatId(id);
    showToast(`New ${topic} session started with ${newConv.mentor}`, 'success');
  };

  const deleteChat = (id) => {
    setConversations(prev => prev.filter(c => c.id !== id));
    localStorage.removeItem(`pm_messages_${id}`);
    if (activeChatId === id) {
      const remaining = conversations.filter(c => c.id !== id);
      setActiveChatId(remaining[0]?.id || null);
    }
    showToast("Conversation deleted.", "info");
  };

  const filteredConversations = conversations.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.mentor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ChatContext.Provider value={{
      conversations: filteredConversations,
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
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
