import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowDown, ShieldCheck, Users, Flame } from 'lucide-react';
import { playPop } from '../utils/sound';
import Scene3D from './Scene3D';

export default function Hero({ onOpenInvite }) {
  const [isHovered, setIsHovered] = useState(false);
  const { scrollY } = useScroll();

  // Scroll unblur effect: starts blurred and sharpens quickly on scroll
  const scrollBlur = useTransform(scrollY, [0, 160], [8, 0]);
  const scrollOpacity = useTransform(scrollY, [0, 400], [1, 0.2]);
  const heroY = useTransform(scrollY, [0, 400], [0, 80]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-pattern">
      {/* 3D WebGL Scene in background */}
      <Scene3D />

      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-gradient-to-tr from-violet-600/25 via-pink-600/20 to-cyan-500/15 rounded-full blur-[110px] pointer-events-none animate-pulse-glow" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-violet-900/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-20 -right-20 w-96 h-96 bg-pink-900/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Chat Bubbles & Parallax Icons drifting in background */}
      {/* Bubble 1: Rate this song */}
      <motion.div
        animate={{
          y: [-8, 8, -8],
          x: [-4, 4, -4],
          rotate: [-1, 2, -1],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-28 left-4 sm:left-12 lg:left-24 z-10 hidden sm:flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl glass-bubble text-xs text-slate-200 shadow-xl border border-white/10"
      >
        <span className="text-base">🎧</span>
        <div>
          <p className="font-semibold text-pink-300">rate this song 🎧</p>
          <p className="text-[10px] text-slate-400">solid 9/10 instant add to queue</p>
        </div>
      </motion.div>

      {/* Bubble 2: Truth or Dare */}
      <motion.div
        animate={{
          y: [10, -10, 10],
          x: [4, -4, 4],
          rotate: [2, -2, 2],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-36 right-4 sm:right-12 lg:right-28 z-10 hidden sm:flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl glass-bubble text-xs text-slate-200 shadow-xl border border-white/10"
      >
        <span className="text-base">🎲</span>
        <div>
          <p className="font-semibold text-cyan-300">truth or dare?</p>
          <p className="text-[10px] text-slate-400">send screen time stats right now 💀</p>
        </div>
      </motion.div>

      {/* Bubble 3: New nickname unlocked */}
      <motion.div
        animate={{
          y: [-6, 6, -6],
          rotate: [-1.5, 1.5, -1.5],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-32 left-6 sm:left-16 lg:left-32 z-10 hidden md:flex items-center space-x-2.5 px-4 py-2 rounded-2xl glass-bubble text-xs text-slate-200 shadow-xl border border-pink-500/20"
      >
        <span className="text-base">🏷️</span>
        <div>
          <p className="font-semibold text-violet-300">new nickname unlocked</p>
          <p className="text-[10px] text-slate-400">"Momo Specialist" is now permanent</p>
        </div>
      </motion.div>

      {/* Bubble 4: 2am food debate */}
      <motion.div
        animate={{
          y: [8, -8, 8],
          x: [-3, 3, -3],
        }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-28 right-6 sm:right-20 lg:right-36 z-10 hidden md:flex items-center space-x-2.5 px-4 py-2 rounded-2xl glass-bubble text-xs text-slate-200 shadow-xl border border-white/10"
      >
        <span className="text-base">🍜</span>
        <div>
          <p className="font-semibold text-yellow-300">maggi at 2am hits different</p>
          <p className="text-[10px] text-slate-400">extra cheese or criminal?</p>
        </div>
      </motion.div>

      {/* Floating Theme Icons */}
      <motion.div
        animate={{ y: [-15, 15, -15], rotate: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-6 sm:left-16 text-2xl select-none opacity-60 hover:opacity-100 transition-opacity"
      >
        🎮
      </motion.div>
      <motion.div
        animate={{ y: [12, -12, 12], rotate: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/4 right-8 sm:right-20 text-2xl select-none opacity-60 hover:opacity-100 transition-opacity"
      >
        🍜
      </motion.div>
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [-10, 10, -10] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 left-10 sm:left-28 text-2xl select-none opacity-60 hover:opacity-100 transition-opacity"
      >
        🍿
      </motion.div>
      <motion.div
        animate={{ y: [14, -14, 14], rotate: [10, -5, 10] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-1/3 right-10 sm:right-24 text-2xl select-none opacity-60 hover:opacity-100 transition-opacity"
      >
        ⭐
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ y: heroY, opacity: scrollOpacity }}
        className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center"
      >
        {/* Chat Header Pill with Typing Indicator & Read Receipt */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full glass-bubble border border-white/10 mb-8"
        >
          {/* Typing Indicator */}
          <div className="flex items-center space-x-1 pr-1">
            <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
            <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
            <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce" />
          </div>
          <span className="text-xs font-medium text-slate-300">
            late-night group chat is active
          </span>
          {/* Read-receipt cyan double tick */}
          <div className="flex items-center text-cyan-400 text-xs font-bold" title="Read by everyone">
            ✓✓
          </div>
          <span className="text-[10px] text-pink-300 font-semibold bg-pink-500/20 px-2 py-0.5 rounded-full border border-pink-500/30">
            Open for all
          </span>
        </motion.div>

        {/* SIGNATURE TOUCH: "NO FILTER" Headline with Interactive + Scroll Unblur Effect */}
        <div
          className="relative mb-6 select-none cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Background duplicate for glow */}
          <h1
            className="font-display font-black text-6xl sm:text-8xl md:text-9xl tracking-tighter uppercase text-gradient-purple-pink opacity-40 blur-2xl absolute inset-0 select-none pointer-events-none"
            aria-hidden="true"
          >
            NO FILTER
          </h1>

          {/* Interactive Sharp/Blur Headline */}
          <motion.h1
            className={`font-display font-black text-6xl sm:text-8xl md:text-9xl tracking-tighter uppercase transition-all duration-500 ${
              isHovered ? 'filter-none text-white drop-shadow-[0_0_35px_rgba(244,114,182,0.8)]' : 'text-gradient-purple-pink'
            }`}
            style={{
              filter: isHovered ? 'blur(0px)' : `blur(${scrollBlur.get()}px)`,
              textShadow: '0 0 40px rgba(139, 92, 246, 0.4)',
            }}
          >
            NO FILTER
          </motion.h1>

          <p className="text-[11px] font-mono tracking-widest text-slate-400 uppercase mt-2">
            [ hover or scroll to unblur ]
          </p>
        </div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-2 mb-6"
        >
          <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white">
            "Say it like you mean it."
          </h2>
          <p className="text-sm sm:text-base text-pink-300 font-medium tracking-wide">
            No filter. No judgment. Just vibes.
          </p>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-10 px-4"
        >
          An open GC for everyone, boys and girls. Talk about games, anime, food, movies, and jokes — and play GC games like rating favorite songs, truth or dare, giving nicknames, and sharing weird experiences.
        </motion.p>

        {/* Action Buttons: Glowing "Join the GC" + Explore */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-4"
        >
          {/* Main Glowing CTA with magnetic hover feel */}
          <button
            onClick={() => {
              playPop();
              onOpenInvite();
            }}
            className="w-full sm:w-auto relative group overflow-hidden px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-pink-500 to-cyan-500 text-white font-display font-bold text-lg shadow-[0_0_35px_rgba(244,114,182,0.45)] hover:shadow-[0_0_50px_rgba(244,114,182,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center space-x-3 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-yellow-300 animate-spin-slow" />
            <span className="tracking-wide">Join the GC</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-black/30 border border-white/20">
              Free
            </span>
          </button>

          {/* Secondary Button */}
          <a
            href="#about"
            onClick={() => playPop()}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl glass-bubble hover:bg-white/10 text-slate-200 hover:text-white font-medium text-sm transition-all duration-200 flex items-center justify-center space-x-2 border border-white/10 hover:border-white/20 cursor-pointer"
          >
            <span>Explore the GC</span>
            <ArrowDown className="w-4 h-4 text-pink-400 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400"
        >
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-violet-400" />
            <span>Boys & Girls Welcome</span>
          </div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Admin Protected (@ishki_sen)</span>
          </div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div className="flex items-center space-x-2">
            <Flame className="w-4 h-4 text-pink-400" />
            <span>100% Unfiltered Vibes</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
