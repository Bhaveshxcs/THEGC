import React from 'react';
import { Heart, ArrowUp, Sparkles } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { ADMIN_PROFILE_URL, ADMIN_HANDLE } from './InviteModal';
import { playPop } from '../utils/sound';

export default function Footer({ onOpenInvite }) {
  const scrollToTop = () => {
    playPop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#070a16] pt-16 pb-24 sm:pb-16 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-violet-600 via-pink-500 to-cyan-400 p-[1.5px]">
                <div className="w-full h-full bg-[#0b0f1f] rounded-[14px] flex items-center justify-center font-display font-black text-sm text-pink-400">
                  NF
                </div>
              </div>
              <span className="font-display font-black text-xl text-white tracking-tight">
                NO FILTER
              </span>
            </div>
            <p className="text-slate-400 max-w-sm text-xs leading-relaxed">
              "Say it like you mean it." The late-night Instagram GC for gaming, anime, music ratings, food debates, and honest conversations.
            </p>
            <div className="flex items-center space-x-2 text-[11px] text-pink-400 font-semibold pt-1">
              <span>Admin:</span>
              <a
                href={ADMIN_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playPop()}
                className="hover:underline flex items-center space-x-1 text-slate-200 hover:text-pink-300"
              >
                <InstagramIcon size={13} className="text-pink-400" />
                <span>{ADMIN_HANDLE}</span>
              </a>
            </div>
          </div>

          {/* Quick links (without FAQ) */}
          <div className="space-y-2">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Sections
            </h4>
            <ul className="space-y-1.5">
              <li>
                <a href="#about" onClick={() => playPop()} className="hover:text-pink-300 transition-colors">
                  What We Talk About
                </a>
              </li>
              <li>
                <a href="#games" onClick={() => playPop()} className="hover:text-pink-300 transition-colors">
                  GC Games
                </a>
              </li>
              <li>
                <a href="#chat-preview" onClick={() => playPop()} className="hover:text-pink-300 transition-colors">
                  Live Phone Preview
                </a>
              </li>
              <li>
                <a href="#admin" onClick={() => playPop()} className="hover:text-pink-300 transition-colors">
                  Meet the Admin
                </a>
              </li>
              <li>
                <a href="#rules" onClick={() => playPop()} className="hover:text-pink-300 transition-colors">
                  📌 Pinned Rules
                </a>
              </li>
            </ul>
          </div>

          {/* Outbound & Community */}
          <div className="space-y-2">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Community
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Open GC for everyone, boys and girls. Strictly moderated against abuse and harassment.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  playPop();
                  onOpenInvite();
                }}
                className="px-4 py-2 rounded-xl bg-pink-500/20 hover:bg-pink-500/30 text-pink-300 border border-pink-500/30 font-semibold transition-colors flex items-center space-x-1.5 cursor-pointer text-xs"
              >
                <Sparkles size={13} />
                <span>Open Instagram Invite</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div className="flex items-center space-x-1">
            <span>© 2026 No Filter GC. Hosted on Instagram Direct by</span>
            <a
              href={ADMIN_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-400 hover:underline font-semibold"
            >
              {ADMIN_HANDLE}
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1 text-slate-400">
              <Heart size={12} className="text-pink-400 fill-pink-400" />
              <span>No filter. No judgment. Just vibes.</span>
            </span>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              title="Back to top"
              aria-label="Scroll to top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
