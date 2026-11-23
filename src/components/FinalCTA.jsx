import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, Heart, Flame, Shield, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playSuccessChime, playPop } from '../utils/sound';
import { ADMIN_HANDLE } from './InviteModal';

export default function FinalCTA({ onOpenInvite }) {
  const handleTriggerJoin = () => {
    playSuccessChime();
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.65 },
      colors: ['#8b5cf6', '#ec4899', '#22d3ee', '#fbbf24'],
    });
    onOpenInvite();
  };

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center overflow-hidden">
      {/* Massive ambient backdrop glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-violet-600/30 via-pink-600/25 to-cyan-400/20 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />

      {/* Card container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="relative rounded-[40px] glass-panel border border-white/20 p-8 sm:p-16 shadow-[0_0_80px_rgba(236,72,153,0.25)] overflow-hidden"
      >
        {/* Floating background emojis */}
        <div className="absolute top-8 left-8 text-3xl select-none opacity-40 animate-float-slow">
          💬
        </div>
        <div className="absolute bottom-8 right-8 text-3xl select-none opacity-40 animate-float-reverse">
          🎧
        </div>
        <div className="absolute top-10 right-12 text-2xl select-none opacity-40 animate-float-reverse">
          ✨
        </div>
        <div className="absolute bottom-10 left-12 text-2xl select-none opacity-40 animate-float-slow">
          🔥
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs font-mono text-slate-200">250+ Members Waiting For You</span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-6xl text-white tracking-tight mb-4">
            Ready to drop the filter?
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-10 max-w-xl">
            No small talk. No fake vibes. Just an open circle where you can be yourself, discover incredible songs, and laugh until 4 AM.
          </p>

          {/* Big glowing Zoom-in CTA button */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleTriggerJoin}
            className="relative group overflow-hidden px-10 sm:px-14 py-5 sm:py-6 rounded-3xl bg-gradient-to-r from-violet-600 via-pink-500 to-cyan-400 text-white font-display font-extrabold text-xl sm:text-2xl shadow-[0_0_50px_rgba(244,114,182,0.6)] hover:shadow-[0_0_80px_rgba(244,114,182,0.9)] transition-all cursor-pointer flex items-center space-x-3.5"
          >
            {/* Shimmer overlay */}
            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

            <Sparkles className="w-6 h-6 text-yellow-300 animate-spin-slow" />
            <span className="tracking-tight">Join No Filter GC</span>
            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.button>

          <p className="text-xs text-slate-400 mt-6 flex items-center space-x-2">
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            <span>Admin protected by {ADMIN_HANDLE} • Free forever</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
