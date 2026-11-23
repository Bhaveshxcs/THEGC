import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, ExternalLink, Sparkles, MessageCircle, ShieldCheck, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playSuccessChime, playPop } from '../utils/sound';

export const INSTAGRAM_INVITE_URL = "https://ig.me/j/_KxF-pzq0PMACt-_/";
export const ADMIN_PROFILE_URL = "https://instagram.com/ishki_sen";
export const ADMIN_HANDLE = "@ishki_sen";

export default function InviteModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    playPop();
    navigator.clipboard.writeText(INSTAGRAM_INVITE_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleJoinDirect = () => {
    playSuccessChime();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#8b5cf6', '#f472b6', '#22d3ee', '#fbbf24']
    });
    window.open(INSTAGRAM_INVITE_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050711]/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl overflow-hidden"
          >
            {/* Ambient decorative glow */}
            <div className="absolute -top-24 -right-24 w-60 h-60 bg-gradient-to-br from-violet-600/30 to-pink-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={() => { playPop(); onClose(); }}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/20">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-display font-bold text-xl text-white">Join "No Filter" GC</span>
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
                    Live
                  </span>
                </div>
                <p className="text-xs text-slate-400">Official Instagram Direct Group</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-300 mb-6 leading-relaxed">
              Tap below to jump straight into the group chat on Instagram, or send a DM to admin <span className="text-pink-400 font-semibold">{ADMIN_HANDLE}</span> to be added instantly!
            </p>

            {/* Quick action buttons */}
            <div className="space-y-3 mb-6">
              <button
                onClick={handleJoinDirect}
                className="w-full relative group overflow-hidden py-4 px-6 rounded-2xl bg-gradient-to-r from-violet-600 via-pink-500 to-cyan-500 text-white font-bold text-base shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-yellow-300 animate-spin-slow" />
                <span>Open in Instagram</span>
                <ExternalLink className="w-4 h-4 ml-1 opacity-80 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-mono text-slate-300 truncate">
                  {INSTAGRAM_INVITE_URL}
                </div>
                <button
                  onClick={handleCopy}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-slate-200 border border-white/10 transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Highlights pill list */}
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 pt-4 border-t border-white/10">
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Safe space for everyone</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Heart className="w-4 h-4 text-pink-400" />
                <span>Boys & girls welcome</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
