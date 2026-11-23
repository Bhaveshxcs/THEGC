import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Pin, Crown, Sparkles, CheckCheck } from 'lucide-react';
import { playPop } from '../utils/sound';

function RuleCard({ rule, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (isInView) {
      // Typing indicator turning into rule text
      const timer = setTimeout(() => {
        setRevealed(true);
      }, 350 + index * 120);
      return () => clearTimeout(timer);
    }
  }, [isInView, index]);

  const isRule1 = rule.id === 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4, scale: 1.01, rotate: index % 2 === 0 ? 0.3 : -0.3 }}
      className={`relative rounded-3xl transition-all duration-300 group ${
        isRule1
          ? 'p-[2px] bg-gradient-to-r from-amber-400 via-pink-500 to-violet-600 shadow-[0_0_30px_rgba(251,191,36,0.3)] animate-pulse-glow'
          : 'p-[1px] bg-white/10 hover:bg-white/20 hover:shadow-lg hover:shadow-violet-500/10'
      }`}
    >
      <div
        className={`w-full h-full rounded-[22px] p-5 sm:p-6 flex items-start space-x-4 sm:space-x-5 ${
          isRule1
            ? 'bg-[#121028]/95 backdrop-blur-xl'
            : 'bg-[#0f1429]/80 backdrop-blur-xl'
        }`}
      >
        {/* Large Glowing Emoji on the left */}
        <div className="relative flex-shrink-0">
          <div
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shadow-lg ${
              isRule1
                ? 'bg-gradient-to-br from-amber-400/20 to-violet-600/30 border border-amber-400/40 text-amber-300'
                : 'bg-white/5 border border-white/10 text-white'
            }`}
          >
            <span>{rule.emoji}</span>
          </div>

          {isRule1 && (
            <motion.div
              animate={{ y: [-3, 3, -3], rotate: [-6, 6, -6] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-3.5 -right-2 bg-gradient-to-tr from-amber-400 to-yellow-300 text-slate-950 p-1 rounded-full shadow-md"
            >
              <Crown className="w-3.5 h-3.5 fill-current" />
            </motion.div>
          )}
        </div>

        {/* Rule Text & Number */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1.5">
            <span
              className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
                isRule1
                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                  : 'bg-white/10 text-slate-300'
              }`}
            >
              RULE {rule.id}
            </span>
            {isRule1 && (
              <span className="text-[11px] font-semibold text-pink-300 flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Golden Principle</span>
              </span>
            )}
            <span className="text-[10px] text-slate-500 font-mono ml-auto">
              #rule_{rule.id}
            </span>
          </div>

          {/* Typing Indicator to Text Reveal */}
          <div className="min-h-[28px] flex items-center">
            {!revealed ? (
              <div className="flex items-center space-x-1.5 text-slate-400 py-1">
                <span className="text-xs font-mono">typing rule</span>
                <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce" />
              </div>
            ) : (
              <motion.p
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className={`text-sm sm:text-base font-medium leading-relaxed ${
                  isRule1
                    ? 'text-amber-100 font-semibold'
                    : 'text-slate-200'
                }`}
              >
                {rule.text}
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function RulesSection({ onOpenInvite }) {
  // Exact verbatim rules text
  const rules = [
    {
      id: 1,
      emoji: '👑',
      text: 'Admin ki respect karna sabke liye compulsory hai. 👑',
    },
    {
      id: 2,
      emoji: '❌',
      text: 'Kisi bhi member ko gaali dena, abuse ya disrespect karna strictly prohibited hai. ❌',
    },
    {
      id: 3,
      emoji: '🌷',
      text: 'Sabhi members ke saath respectfully baat karein. 🌷',
    },
    {
      id: 4,
      emoji: '😊',
      text: 'Masti allowed hai, but limits aur consent ka dhyan rakhein. 😊',
    },
    {
      id: 5,
      emoji: '📵',
      text: 'Unnecessary calls ya follow-back ke liye kisi ko force mat karna. 📵',
    },
    {
      id: 6,
      emoji: '🕊️',
      text: 'GC mein unnecessary fights, personal arguments aur drama allowed nahi hai. 🕊️',
    },
    {
      id: 7,
      emoji: '💗',
      text: 'Active raho aur GC ka environment friendly banaye rakho. 💗',
    },
  ];

  return (
    <section id="rules" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[450px] h-[450px] bg-gradient-to-tr from-violet-600/15 via-pink-600/15 to-transparent rounded-full blur-[120px] pointer-events-none" />

      {/* Pinned Message Style Header */}
      <div className="rounded-3xl glass-panel border border-white/15 p-6 sm:p-8 mb-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl" />

        <div className="flex items-start sm:items-center justify-between flex-col sm:flex-row gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center text-white shadow-lg shadow-pink-500/25 flex-shrink-0">
              <Pin className="w-6 h-6 rotate-45" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                  Group Rules
                </h2>
                <span className="text-[10px] font-mono uppercase bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full border border-pink-500/30">
                  PINNED
                </span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-300 mt-1">
                <span>Pinned by</span>
                <span className="text-pink-400 font-semibold">@ishki_sen</span>
                <span className="text-cyan-400 font-bold flex items-center" title="Read receipt">
                  <CheckCheck className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5 font-mono">
            7 Essential Guidelines
          </div>
        </div>
      </div>

      {/* Stacked 7 Rules Glass Cards */}
      <div className="space-y-4">
        {rules.map((rule, index) => (
          <RuleCard key={rule.id} rule={rule} index={index} />
        ))}
      </div>

      {/* End Section Callout & Join Button */}
      <div className="mt-12 text-center flex flex-col items-center">
        <p className="font-display font-semibold text-lg sm:text-xl text-pink-300 mb-6 flex items-center space-x-2">
          <span>Follow the rules, keep the vibe 💗</span>
        </p>

        <button
          onClick={() => {
            playPop();
            onOpenInvite();
          }}
          className="relative group px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-pink-500 to-cyan-500 text-white font-display font-bold text-base shadow-[0_0_30px_rgba(244,114,182,0.4)] hover:shadow-[0_0_45px_rgba(244,114,182,0.65)] hover:scale-105 active:scale-95 transition-all flex items-center space-x-2.5 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-yellow-300" />
          <span>I Agree & Join GC</span>
        </button>
      </div>
    </section>
  );
}
