import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, MessageSquareHeart, Gamepad, Zap } from 'lucide-react';

function CounterItem({ icon: Icon, targetNumber, suffix = '', label, sublabel, colorClass }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const stepTime = 25;
    const steps = duration / stepTime;
    const increment = targetNumber / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetNumber) {
        setCount(targetNumber);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, targetNumber]);

  return (
    <div
      ref={ref}
      className="relative p-6 sm:p-7 rounded-3xl glass-panel border border-white/10 hover:border-white/20 transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/10"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colorClass}`}>
          <Icon className="w-6 h-6" />
        </div>
        <span className="text-[10px] font-mono font-semibold tracking-wider text-slate-400 uppercase bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
          LIVE METRIC
        </span>
      </div>

      <div className="space-y-1">
        <div className="flex items-baseline space-x-1">
          <span className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">
            {count.toLocaleString()}
          </span>
          <span className="font-display font-bold text-3xl sm:text-4xl text-pink-400">
            {suffix}
          </span>
        </div>
        <h3 className="font-display font-semibold text-base sm:text-lg text-slate-200">
          {label}
        </h3>
        <p className="text-xs text-slate-400 leading-normal">
          {sublabel}
        </p>
      </div>
    </div>
  );
}

export default function StatsStrip() {
  const stats = [
    {
      icon: Users,
      targetNumber: 250,
      suffix: '+',
      label: 'Active Members',
      sublabel: 'Boys & girls from all over, late-night regulars',
      colorClass: 'bg-violet-500/20 text-violet-300 border border-violet-500/30 shadow-lg shadow-violet-500/20',
    },
    {
      icon: MessageSquareHeart,
      targetNumber: 18500,
      suffix: '+',
      label: 'Daily Messages',
      sublabel: 'Late-night chats, song recommendations & voice notes',
      colorClass: 'bg-pink-500/20 text-pink-300 border border-pink-500/30 shadow-lg shadow-pink-500/20',
    },
    {
      icon: Gamepad,
      targetNumber: 420,
      suffix: '+',
      label: 'GC Games Played',
      sublabel: 'Truth or dare, song ratings & nickname roasts',
      colorClass: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-lg shadow-cyan-500/20',
    },
    {
      icon: Zap,
      targetNumber: 100,
      suffix: '%',
      label: 'Open & Unfiltered',
      sublabel: 'Zero judgment, respectful space, strictly friendly',
      colorClass: 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-lg shadow-amber-500/20',
    },
  ];

  return (
    <section className="relative py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto -mt-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((item, idx) => (
          <CounterItem key={idx} {...item} />
        ))}
      </div>
    </section>
  );
}
