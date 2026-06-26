import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  IoHardwareChipSharp, 
  IoCheckmarkCircle, 
  IoArrowForward, 
  IoChatbubbleEllipses, 
  IoSparkles, 
  IoTrendingUp, 
  IoShieldCheckmark,
  IoChevronDown,
  IoStar
} from 'react-icons/io5';
import Button from '../components/Button';

const Landing = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const features = [
    {
      icon: IoChatbubbleEllipses,
      title: "Interactive AI Coaching",
      desc: "Simulate high-stakes negotiations, salary discussions, and peer conflicts in real-time."
    },
    {
      icon: IoTrendingUp,
      title: "Psychological Anchors",
      desc: "Get coached based on validated principles like Robert Cialdini's Persuasion models and Stoic control."
    },
    {
      icon: IoSparkles,
      title: "Persona-Driven Mentors",
      desc: "Choose from specialized mentors like Marcus Aurelius for stoicism or Dale Carnegie for relationship mastery."
    },
    {
      icon: IoShieldCheckmark,
      title: "Safe Practice Space",
      desc: "Test boundary limits, deliver critical peer reviews, and practice hard boundaries anonymously."
    }
  ];

  const steps = [
    { num: "01", title: "Select a Growth Track", desc: "Choose negotiation, active listening, confidence, or conflict resolution." },
    { num: "02", title: "Converse in Real Scenarios", desc: "Our AI reacts dynamically, pushing back or validating based on your inputs." },
    { num: "03", title: "Review Principle Insights", desc: "Get real-time indicators highlighting reciprocity, mirroring, and framing failures." }
  ];

  const plans = [
    { name: "Socrates Trial", price: "$0", desc: "Perfect for testing social intelligence scenarios.", perks: ["3 practice scenarios per week", "Basic chat simulator", "Standard metrics dashboard", "1 active AI Mentor"], current: false },
    { name: "Pro Communicator", price: "$19", desc: "Comprehensive growth plan for professionals.", perks: ["Unlimited scenario practices", "Access to all historical mentors", "Advanced principle tracking drawer", "Daily missions & rewards", "Priority response rates"], popular: true },
    { name: "Executive Suite", price: "$49", desc: "For teams and advanced leaders.", perks: ["Custom company scenarios", "Dedicated communication dashboards", "Deep psychological reports", "1-on-1 team profile reviews"], current: false }
  ];

  const faqs = [
    { q: "Is the mentoring based on real scientific principles?", a: "Yes. The AI incorporates principles from cognitive behavioral psychology, Robert Cialdini's influence theory, Aristotle's rhetoric modes, and classic literature on relationship building." },
    { q: "Can I try it without signing up?", a: "We provide instant trial scenarios. To persist your social intelligence level, build streaks, and unlock new mentors, you must create a free account." },
    { q: "Are my chat simulations kept private?", a: "Absolutely. All communication logs are completely encrypted and used solely for rendering your personal dashboard analytics." }
  ];

  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="bg-mentor-bg text-mentor-text min-h-screen relative overflow-hidden font-sans select-none">
      {/* Decorative background radial lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header / Navbar */}
      <nav className="h-20 max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between border-b border-white/5 relative z-10">
        <Link to="/" className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-mentor-accent/15 border border-mentor-accent/30 flex items-center justify-center text-mentor-accent">
            <IoHardwareChipSharp className="w-4.5 h-4.5" />
          </div>
          <span className="font-bold text-mentor-text text-sm tracking-wide">Power Mentor AI</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8 text-xs font-semibold text-mentor-text-secondary">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#workflow" className="hover:text-white transition-colors">How it Works</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>

        <div className="flex items-center space-x-3.5">
          <Link to="/login" className="text-xs font-bold text-mentor-text hover:text-white transition-colors px-3 py-2">
            Log In
          </Link>
          <Link to="/signup">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-24 text-center relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl space-y-6"
        >
          <div className="inline-flex items-center space-x-2 bg-mentor-accent/10 border border-mentor-accent/25 px-3 py-1 rounded-full text-[11px] font-semibold text-mentor-accent mb-4">
            <IoSparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Interactive Social Intelligence Coach</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Master the Art of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Persuasion & Negotiation</span>
          </h1>

          <p className="text-sm md:text-base text-mentor-text-secondary max-w-xl mx-auto leading-relaxed">
            Practice salary review requests, critical team feedbacks, and conflict resolution simulations with an AI trained in classical psychology and strategic literature.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <Link to="/signup">
              <Button size="lg" className="w-full sm:w-auto" icon={IoArrowForward}>
                Start Training Free
              </Button>
            </Link>
            <a href="#features">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Scenarios
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Hero Visual Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-4xl mt-16 rounded-2xl overflow-hidden glass border border-white/10 p-2 shadow-2xl relative"
        >
          <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-mentor-accent/10 to-transparent blur-2xl pointer-events-none" />
          <div className="bg-[#121212] rounded-[14px] overflow-hidden p-6 aspect-[16/9] flex flex-col justify-between border border-white/5">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3.5 h-3.5 rounded-full bg-red-500/50" />
                <div className="w-3.5 h-3.5 rounded-full bg-amber-500/50" />
                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/50" />
              </div>
              <span className="text-xs font-semibold text-mentor-text-secondary">AI Negotiation Coach · Live Session</span>
            </div>
            
            <div className="flex-1 flex flex-col justify-end space-y-4">
              <div className="max-w-[70%] text-left p-3.5 rounded-mentor bg-zinc-900 border border-white/5 text-xs text-mentor-text-secondary">
                <strong>AI Mentor:</strong> You mentioned your manager pointed to budget cuts when you asked for a raise. How did you react in that moment?
              </div>
              <div className="max-w-[70%] self-end text-left p-3.5 rounded-mentor bg-mentor-accent/15 border border-mentor-accent/30 text-xs text-mentor-text">
                <strong>You:</strong> I got nervous and just said 'Okay, I understand.' I didn't know what else to say.
              </div>
              <div className="max-w-[70%] text-left p-3.5 rounded-mentor bg-zinc-900 border border-white/5 text-xs text-mentor-text-secondary">
                <strong>AI Mentor:</strong> Stoic control suggests we don't stress over the budget cuts. Instead, frame your value: <em>'I understand cost metrics are tight. Let's look at how the 40% speed optimization I led this quarter offset our cloud bills.'</em> Let's try that counter-phrase.
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-t border-white/5 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Unlock Social Mastery</h2>
          <p className="text-xs md:text-sm text-mentor-text-secondary">
            Our platform isolates specific conversational friction layers, giving you practical blueprints for professional success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <div key={idx} className="glass p-6 rounded-mentor border border-white/5 flex flex-col justify-between hover:border-mentor-accent/30 transition-all group">
              <div className="p-3 bg-zinc-900 rounded-xl border border-white/5 text-mentor-accent w-fit group-hover:bg-mentor-accent group-hover:text-white transition-all">
                <feat.icon className="w-5 h-5" />
              </div>
              <div className="mt-8 space-y-2">
                <h4 className="text-sm font-bold text-mentor-text">{feat.title}</h4>
                <p className="text-xs text-mentor-text-secondary leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-t border-white/5 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white leading-snug">
              A Scientific Framework For Conversation Training
            </h2>
            <p className="text-xs md:text-sm text-mentor-text-secondary leading-relaxed">
              Power Mentor AI simulates authentic social tension. By testing your boundaries in a consequence-free training terminal, you build conversational muscle memory.
            </p>
            <div className="space-y-4 pt-4">
              {steps.map((st, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <span className="text-sm font-bold text-mentor-accent/40 bg-zinc-900 border border-white/5 px-2.5 py-1 rounded-md">
                    {st.num}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-mentor-text">{st.title}</h4>
                    <p className="text-xs text-mentor-text-secondary mt-0.5">{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-mentor border border-white/5 p-6 relative">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
            <h3 className="text-sm font-bold text-white mb-4 flex items-center">
              <IoTrendingUp className="mr-2 text-mentor-accent" />
              Progressive Skill Metrics
            </h3>
            <div className="space-y-4 text-xs font-semibold">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Salary Negotiation</span>
                  <span className="text-mentor-accent">Level 5 (80%)</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-mentor-accent w-4/5" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Stoic Calm (Emotional IQ)</span>
                  <span className="text-mentor-accent">Level 4 (65%)</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-mentor-accent w-2/3" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Active Mirroring</span>
                  <span className="text-mentor-accent">Level 3 (45%)</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-mentor-accent w-[45%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-t border-white/5 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Proven Outcomes</h2>
          <p className="text-xs md:text-sm text-mentor-text-secondary">
            Hear from developers, managers, and designers who used simulations to level up their careers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { quote: "I practiced requesting a title change and 25% compensation increase with the Cialdini Persona. The real discussion with my VP felt like hitting replay. I got exactly what I practiced.", user: "Alex Mercer", role: "Staff Engineer" },
            { quote: "Delivering negative feedback to underperforming senior engineers used to give me massive anxiety. The radical candor simulations built my conversational confidence.", user: "Sarah Jenkins", role: "Engineering Manager" },
            { quote: "The emotional intelligence training helper taught me to pause, mirror, and analyze concerns before defending my architectural decisions in team reviews.", user: "Marcus Vance", role: "Tech Architect" }
          ].map((t, idx) => (
            <div key={idx} className="glass p-6 rounded-mentor border border-white/5 flex flex-col justify-between">
              <div className="flex items-center space-x-1 text-amber-500 mb-4">
                {[1, 2, 3, 4, 5].map(i => <IoStar key={i} className="w-3.5 h-3.5" />)}
              </div>
              <p className="text-xs italic text-mentor-text-secondary leading-relaxed mb-6">
                "{t.quote}"
              </p>
              <div>
                <h4 className="text-xs font-bold text-mentor-text">{t.user}</h4>
                <span className="text-[10px] text-mentor-text-secondary">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-t border-white/5 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Simple, Value-Driven Pricing</h2>
          <p className="text-xs md:text-sm text-mentor-text-secondary">
            Select a learning structure that aligns with your professional growth timeline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((p, idx) => (
            <div 
              key={idx} 
              className={`glass rounded-mentor border p-8 flex flex-col justify-between relative ${
                p.popular ? 'border-mentor-accent shadow-xl shadow-blue-500/5' : 'border-white/5'
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-mentor-accent text-white px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider">
                  Recommended Plan
                </span>
              )}
              <div>
                <h4 className="text-base font-bold text-white">{p.name}</h4>
                <p className="text-xs text-mentor-text-secondary mt-1">{p.desc}</p>
                <div className="my-6">
                  <span className="text-3xl font-extrabold text-white">{p.price}</span>
                  <span className="text-xs text-mentor-text-secondary">/month</span>
                </div>
                <ul className="space-y-3.5 mb-8 text-xs text-mentor-text-secondary">
                  {p.perks.map((pk, i) => (
                    <li key={i} className="flex items-center">
                      <IoCheckmarkCircle className="w-4 h-4 text-mentor-accent mr-2.5 flex-shrink-0" />
                      <span>{pk}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/signup" className="w-full">
                <Button variant={p.popular ? 'primary' : 'outline'} className="w-full">
                  Get Started
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="max-w-4xl mx-auto px-6 py-20 border-t border-white/5 relative z-10">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div 
                key={idx} 
                className="glass rounded-mentor border border-white/5 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="text-sm font-semibold text-mentor-text">{faq.q}</span>
                  <IoChevronDown className={`w-4.5 h-4.5 text-mentor-text-secondary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? 'auto' : 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-xs text-mentor-text-secondary leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Animated CTA */}
      <section className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="glass rounded-mentor border border-white/10 p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -top-24 -right-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl font-bold text-white">Ready to Elevate Your Social IQ?</h2>
            <p className="text-xs md:text-sm text-mentor-text-secondary leading-relaxed">
              Don't wait for your next boardroom review or critical peer chat. Start simulating scenarios now.
            </p>
            <div className="pt-4">
              <Link to="/signup">
                <Button size="lg" className="px-8 shadow-xl shadow-blue-500/25">
                  Begin Training Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 md:px-12 bg-[#080808] relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-mentor-text-secondary">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-xl bg-mentor-accent/15 border border-mentor-accent/30 flex items-center justify-center text-mentor-accent">
              <IoHardwareChipSharp className="w-4 h-4" />
            </div>
            <span className="font-bold text-mentor-text">Power Mentor AI</span>
          </div>

          <div className="flex space-x-6">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <Link to="/login" className="hover:text-white transition-colors">Log In</Link>
          </div>

          <div>
            &copy; {new Date().getFullYear()} Power Mentor AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
