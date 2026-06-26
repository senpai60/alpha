// Power Mentor AI - Premium Mock Data & Constants

export const PSYCHOLOGICAL_PRINCIPLES = [
  {
    id: "reciprocity",
    title: "Reciprocity",
    category: "Persuasion",
    source: "Robert Cialdini, 'Influence'",
    description: "People feel obliged to return favors. In communication, offering value first creates unconscious goodwill.",
    advice: "Start negotiation by highlighting what you bring to the table or a concession you've already made."
  },
  {
    id: "active-listening",
    title: "Active Listening",
    category: "Communication",
    source: "Carl Rogers, 'On Becoming a Person'",
    description: "Reflecting back the speaker's emotional state and core message before responding build absolute trust.",
    advice: "Instead of planning your reply, repeat their emotion: 'It sounds like you felt frustrated when...'"
  },
  {
    id: "stoic-control",
    title: "Dichotomy of Control",
    category: "Emotional Intelligence",
    source: "Epictetus, 'Enchiridion'",
    description: "Some things are in our control, others are not. Mental peace comes from focusing only on the former.",
    advice: "Identify what is in your control (your prep, tone, response) and disregard external reactions."
  },
  {
    id: "principled-negotiation",
    title: "Principled Negotiation",
    category: "Negotiation",
    source: "Fisher & Ury, 'Getting to Yes'",
    description: "Separate the people from the problem. Focus on mutual interests rather than stubborn positions.",
    advice: "Ask: 'What needs are you trying to meet?' rather than arguing about specific numbers."
  },
  {
    id: "radical-candor",
    title: "Radical Candor",
    category: "Leadership",
    source: "Kim Scott, 'Radical Candor'",
    description: "Effective leadership requires caring personally while challenging directly. Avoid ruinous empathy.",
    advice: "Deliver feedback with specific examples: 'I care about your growth, and that presentation missed the mark because...'"
  },
  {
    id: "social-proofing",
    title: "Social Proof",
    category: "Persuasion",
    source: "Aristotle, 'Rhetoric'",
    description: "People look to others to guide their actions, especially in ambiguous situations.",
    advice: "When proposing changes, cite how similar successful organizations or peers have adopted the practice."
  }
];

export const DAILY_QUOTES = [
  {
    text: "The primary cause of unhappiness is never the situation but your thoughts about it.",
    author: "Eckhart Tolle",
    book: "A New Earth"
  },
  {
    text: "He who has a why to live can bear almost any how.",
    author: "Friedrich Nietzsche",
    book: "Twilight of the Idols"
  },
  {
    text: "The single biggest problem in communication is the illusion that it has taken place.",
    author: "George Bernard Shaw",
    book: "Misalliance"
  },
  {
    text: "Tact is the art of making a point without making an enemy.",
    author: "Isaac Newton",
    book: "Historical Letters"
  },
  {
    text: "The measure of a man is what he does with power.",
    author: "Plato",
    book: "The Republic"
  }
];

export const SUGGESTED_TOPICS = [
  {
    id: "salary-negotiation",
    title: "Negotiate a 20% Salary Increase",
    category: "Negotiation",
    difficulty: "Hard",
    mentor: "Marcus Aurelius (Stoic Coach)",
    description: "Prepare to ask your manager for a promotion and salary review, handle pushback gracefully."
  },
  {
    id: "difficult-feedback",
    title: "Deliver Critical Feedback to a Peer",
    category: "Leadership",
    difficulty: "Medium",
    mentor: "Dale Carnegie (Relation Expert)",
    description: "Tell an underperforming teammate that their delays are impacting the release date, using radical candor."
  },
  {
    id: "boardroom-pitch",
    title: "Pitch a High-Risk Project to Executives",
    category: "Persuasion",
    difficulty: "Hard",
    mentor: "Niccolò Machiavelli (Strategic Advisor)",
    description: "Persuade your executive board to allocate budget for an innovative AI pilot."
  },
  {
    id: "imposter-syndrome",
    title: "Overcome Imposter Syndrome in New Role",
    category: "Confidence",
    difficulty: "Easy",
    mentor: "Carl Jung (Analytical Coach)",
    description: "Work through feelings of inadequacy after being promoted to lead a team of senior engineers."
  }
];

export const INITIAL_MISSIONS = [
  {
    id: "mission-1",
    title: "Stoic Response Challenge",
    description: "Respond to a simulated hostile manager feedback without getting defensive.",
    points: 150,
    category: "Emotional Intelligence",
    completed: false,
    duration: "5 mins"
  },
  {
    id: "mission-2",
    title: "The Reciprocity Opener",
    description: "Start a conversation using a value-first technique to establish rapport.",
    points: 100,
    category: "Persuasion",
    completed: true,
    duration: "3 mins"
  },
  {
    id: "mission-3",
    title: "No-Ultimatum Negotiation",
    description: "Conclude a contract discussion without offering or responding to an ultimatum.",
    points: 200,
    category: "Negotiation",
    completed: false,
    duration: "8 mins"
  },
  {
    id: "mission-4",
    title: "Active Mirroring",
    description: "Mirror your mentor's emotional statements twice in a single conversation.",
    points: 120,
    category: "Communication",
    completed: false,
    duration: "4 mins"
  }
];

export const MOCK_HISTORY = [
  {
    id: "chat-1",
    title: "Quarterly Review Prep",
    topic: "Negotiation",
    lastMessage: "Make sure you frame the review around the 3 key value pillars we established.",
    timestamp: "2 hours ago",
    mentor: "Marcus Aurelius"
  },
  {
    id: "chat-2",
    title: "Resolving Team Friction",
    topic: "Leadership",
    lastMessage: "Caring personally doesn't mean hiding the truth. Try the feedback formula.",
    timestamp: "Yesterday",
    mentor: "Dale Carnegie"
  },
  {
    id: "chat-3",
    title: "Client Pitch Rehearsal",
    topic: "Persuasion",
    lastMessage: "Yes, starting with the client's problem creates immediate alignment.",
    timestamp: "3 days ago",
    mentor: "Robert Cialdini"
  }
];

export const USER_LEVELS = {
  currentLevel: 4,
  levelName: "Persuasive Tactician",
  xpCurrent: 1450,
  xpNeeded: 2500,
  streakDays: 8,
  skills: [
    { name: "Confidence", percentage: 72, color: "from-blue-500 to-indigo-600" },
    { name: "Leadership", percentage: 58, color: "from-purple-500 to-pink-600" },
    { name: "Negotiation", percentage: 80, color: "from-emerald-500 to-teal-600" },
    { name: "Communication", percentage: 65, color: "from-amber-500 to-orange-600" },
    { name: "Emotional Intelligence", percentage: 85, color: "from-rose-500 to-red-600" }
  ],
  achievements: [
    { id: "a1", name: "Silver Tongue", description: "Completed 5 Negotiation scenarios with >90% score.", icon: "🏆", date: "June 20" },
    { id: "a2", name: "Stoic Master", description: "Managed 3 hostile feedback scenarios without stress spikes.", icon: "🧘", date: "June 22" },
    { id: "a3", name: "Rapport Builder", description: "Maintained a 7-day conversation streak.", icon: "🔥", date: "June 25" },
    { id: "a4", name: "Empathy Anchor", description: "Successfully resolved a high-tension peer conflict simulation.", icon: "🤝", date: "June 26" }
  ]
};

export const MOCK_REWARDS = [
  { id: "r1", name: "Stoic Guide Unlock", description: "Unlocks Epictetus as a live chat mentor.", cost: "500 XP", unlocked: true },
  { id: "r2", name: "Executive Suite Case Study", description: "Access the high-stakes negotiation analysis of Netflix CEO salary.", cost: "1000 XP", unlocked: false },
  { id: "r3", name: "Rhetoric Masterclass", description: "An interactive, voice-first persuasion workshop.", cost: "1500 XP", unlocked: false }
];
