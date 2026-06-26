import React from 'react';
import { USER_LEVELS } from '../constants/mockData';
import SkillBar from '../components/SkillBar';
import ProgressCard from '../components/ProgressCard';
import { IoBarChartOutline, IoCalendarOutline, IoAnalytics, IoTrendingUp, IoShieldCheckmark } from 'react-icons/io5';

const Progress = () => {
  // Mock weekly practice minutes for the chart
  const weeklyData = [
    { day: "Mon", minutes: 30, height: "h-[30%]" },
    { day: "Tue", minutes: 45, height: "h-[45%]" },
    { day: "Wed", minutes: 15, height: "h-[15%]" },
    { day: "Thu", minutes: 60, height: "h-[60%]" },
    { day: "Fri", minutes: 90, height: "h-[90%]" },
    { day: "Sat", minutes: 40, height: "h-[40%]" },
    { day: "Sun", minutes: 25, height: "h-[25%]" }
  ];

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold text-white">Skill Progress Analytics</h2>
        <p className="text-xs text-mentor-text-secondary">Inspect detailed learning progress, practice times, and milestone projections</p>
      </div>

      {/* Overview Rings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProgressCard
          title="Negotiation IQ"
          subtitle="Principled Tactician"
          progress={80}
          icon={IoTrendingUp}
        />
        <ProgressCard
          title="Stoic Calms (EQ)"
          subtitle="Self-Regulation Mastery"
          progress={85}
          icon={IoShieldCheckmark}
        />
      </div>

      {/* Main Charts area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Weekly Bar Chart */}
        <div className="lg:col-span-2 glass rounded-mentor border border-white/5 p-6 space-y-6">
          <div className="flex justify-between items-center select-none">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Weekly Practice Duration</h3>
            <span className="text-[10px] text-mentor-accent font-semibold bg-blue-950 px-2 py-0.5 rounded-full uppercase">
              Total: 305 Mins
            </span>
          </div>

          {/* Bar Chart Graphics */}
          <div className="h-60 flex items-end justify-between px-2 pt-6 border-b border-white/5 relative">
            {/* Grid helper lines */}
            <div className="absolute inset-x-0 top-0 border-t border-white/5 text-[9px] text-zinc-600 pt-1 select-none">90m</div>
            <div className="absolute inset-x-0 top-[33%] border-t border-white/5 text-[9px] text-zinc-600 pt-1 select-none">60m</div>
            <div className="absolute inset-x-0 top-[66%] border-t border-white/5 text-[9px] text-zinc-600 pt-1 select-none">30m</div>

            {weeklyData.map((data, idx) => (
              <div key={idx} className="flex flex-col items-center group w-1/8 relative z-10">
                <span className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-zinc-900 border border-white/10 text-[9px] px-1.5 py-0.5 rounded text-white transition-opacity select-none">
                  {data.minutes}m
                </span>
                <div className={`w-8 bg-gradient-to-t from-blue-600/80 to-mentor-accent ${data.height} rounded-t-md group-hover:opacity-80 transition-all`} />
                <span className="text-[10px] text-mentor-text-secondary mt-2.5 font-semibold">{data.day}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center space-x-2 text-[10px] text-mentor-text-secondary italic">
            <IoCalendarOutline className="w-3.5 h-3.5" />
            <span>Practice volumes peaked on Friday during salary review scenario repetitions.</span>
          </div>
        </div>

        {/* Right: Skill breakdown panel */}
        <div className="glass rounded-mentor border border-white/5 p-6 space-y-6">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Communication Skill Breakdown</h3>
          <div className="space-y-4">
            {USER_LEVELS.skills.map((skill) => (
              <div key={skill.name} className="space-y-1.5">
                <SkillBar
                  name={skill.name}
                  percentage={skill.percentage}
                  color={skill.color}
                />
                <span className="text-[9px] text-zinc-500 block">
                  {skill.name === 'Negotiation' && 'Focus: principled positions, anchors.'}
                  {skill.name === 'Emotional Intelligence' && 'Focus: stoic calm, reaction delay.'}
                  {skill.name === 'Confidence' && 'Focus: pitch setups, assertiveness.'}
                  {skill.name === 'Communication' && 'Focus: mirroring, active summaries.'}
                  {skill.name === 'Leadership' && 'Focus: radical feedback loops.'}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default Progress;
