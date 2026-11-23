import React from 'react';
import { motion } from 'framer-motion';
import { Shield, MessageCircle, ExternalLink, Crown } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import AdminAvatar from './AdminAvatar';
import { ADMIN_PROFILE_URL, ADMIN_HANDLE } from './InviteModal';
import { playPop, playSuccessChime } from '../utils/sound';

export default function AdminSection({ onOpenInvite }) {
  return (
    <section id="admin" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Background aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-96 sm:h-96 bg-gradient-to-tr from-pink-600/20 via-violet-600/20 to-cyan-400/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Chat header decor */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-bubble border border-white/10 mb-4">
          <Crown className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-mono text-amber-300">gc_creator // founder</span>
          <span className="text-cyan-400 text-xs font-bold">✓✓</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-3">
          Meet The Admin
        </h2>
        <p className="text-slate-300 max-w-lg text-sm sm:text-base">
          The heart and soul keeping No Filter lively, safe, and friendly for everyone.
        </p>
      </div>

      {/* Admin Feature Card */}
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        className="relative rounded-3xl glass-panel border border-white/15 p-8 sm:p-12 shadow-2xl overflow-hidden"
      >
        {/* Decorative corner glow */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-bl from-pink-500/25 to-violet-500/0 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
          {/* Avatar with animated glowing border */}
          <div className="relative group flex-shrink-0">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-tr from-violet-500 via-pink-500 to-cyan-400 shadow-xl shadow-pink-500/25">
              <AdminAvatar className="w-full h-full" />
            </div>

            <div className="absolute -bottom-2 right-2 sm:right-4 bg-[#13192f] border border-white/20 rounded-full p-2 text-pink-400 shadow-md">
              <Crown className="w-4 h-4 text-amber-300 fill-amber-300" />
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 text-center md:text-left space-y-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                  Ishki
                </h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30 flex items-center space-x-1">
                  <Shield size={12} strokeWidth={2} className="text-white" />
                  <span>Admin & Host</span>
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Active</span>
                </span>
              </div>

              {/* Instagram handle link */}
              <a
                href={ADMIN_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playPop()}
                className="inline-flex items-center space-x-1.5 text-pink-400 hover:text-pink-300 font-mono text-sm font-semibold transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>{ADMIN_HANDLE}</span>
                <ExternalLink size={14} strokeWidth={2} className="text-white" />
              </a>
            </div>

            {/* Bio line */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              "I created <span className="text-white font-semibold">No Filter</span> because most group chats get either dead or toxic. Here, everyone has a voice — boys, girls, introverts, and late-night yappers. Rule #1 is simple: respect each other and keep the energy high!"
            </p>

            {/* Mini facts strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs pt-2">
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/5">
                <span className="text-slate-400 block text-[10px]">FAVORITE TOPIC</span>
                <span className="font-semibold text-slate-200">Late Night Music 🎧</span>
              </div>
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/5">
                <span className="text-slate-400 block text-[10px]">SUPERPOWER</span>
                <span className="font-semibold text-slate-200">Ending GC Drama 🕊️</span>
              </div>
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/5 col-span-2 sm:col-span-1">
                <span className="text-slate-400 block text-[10px]">STATUS</span>
                <span className="font-semibold text-emerald-400">Always online 💬</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-3">
              <a
                href={ADMIN_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  playSuccessChime();
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-pink-500 hover:from-violet-500 hover:to-pink-400 text-white font-bold text-xs sm:text-sm shadow-lg shadow-pink-500/20 hover:scale-105 active:scale-95 transition-all flex items-center space-x-2 cursor-pointer"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Follow her</span>
                <ExternalLink size={14} strokeWidth={2} className="text-white" />
              </a>

              <button
                onClick={() => {
                  playPop();
                  onOpenInvite();
                }}
                className="px-5 py-2.5 rounded-xl glass-bubble hover:bg-white/10 text-slate-200 hover:text-white font-medium text-xs sm:text-sm border border-white/10 transition-colors flex items-center space-x-2 cursor-pointer"
              >
                <MessageCircle size={16} strokeWidth={2} className="text-white" />
                <span>DM Admin to Join</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
