import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { toggleSound, isSoundEnabled, playPop } from '../utils/sound';
import { ADMIN_PROFILE_URL, ADMIN_HANDLE } from './InviteModal';

export default function Navbar({ onOpenInvite }) {
  const [soundOn, setSoundOn] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setSoundOn(isSoundEnabled());

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 20);
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const newState = toggleSound();
    setSoundOn(newState);
    if (newState) playPop();
  };

  return (
    <>
      {/* Top neon scroll progress indicator */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-white/5 z-50">
        <div
          className="h-full bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-400 transition-[width] duration-75 shadow-[0_0_12px_rgba(244,114,182,0.8)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#0b0f1f]/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo with gradient badge */}
          <a
            href="#"
            onClick={() => playPop()}
            className="flex items-center space-x-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-violet-600 via-purple-600 to-pink-500 p-[1.5px] shadow-lg shadow-violet-500/20 group-hover:shadow-violet-500/40 transition-shadow">
              <div className="w-full h-full bg-[#0b0f1f] rounded-[14px] flex items-center justify-center">
                <span className="font-display font-black text-lg bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  NF
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg tracking-tight text-white group-hover:text-pink-300 transition-colors">
                NO FILTER
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 -mt-1 flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Instagram GC</span>
              </span>
            </div>
          </a>

          {/* Center Navigation Links (FAQ removed) */}
          <div className="hidden md:flex items-center space-x-1 px-4 py-1.5 rounded-full glass-bubble">
            <a
              href="#about"
              onClick={() => playPop()}
              className="px-3 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              Topics
            </a>
            <a
              href="#games"
              onClick={() => playPop()}
              className="px-3 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              GC Games
            </a>
            <a
              href="#chat-preview"
              onClick={() => playPop()}
              className="px-3 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              Chat
            </a>
            <a
              href="#admin"
              onClick={() => playPop()}
              className="px-3 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              Admin
            </a>
            <a
              href="#rules"
              onClick={() => playPop()}
              className="px-3 py-1 text-xs font-medium text-pink-300 hover:text-pink-200 hover:bg-pink-500/10 rounded-full transition-colors flex items-center space-x-1"
            >
              <span>📌</span>
              <span>Rules</span>
            </a>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-2.5">
            {/* Audio Toggle */}
            <button
              onClick={handleSoundToggle}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              title={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
              aria-label="Toggle UI sounds"
            >
              {soundOn ? <Volume2 size={18} className="text-pink-400" /> : <VolumeX size={18} className="text-slate-400" />}
            </button>

            {/* Admin Profile Link */}
            <a
              href={ADMIN_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playPop()}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              <InstagramIcon size={14} className="text-pink-400" />
              <span>{ADMIN_HANDLE}</span>
            </a>

            {/* Glowing Gradient Join Button */}
            <button
              onClick={() => {
                playPop();
                onOpenInvite();
              }}
              className="relative group overflow-hidden px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-pink-500 to-violet-600 bg-[length:200%_auto] hover:bg-right font-display font-bold text-xs sm:text-sm text-white shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>Join the GC</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
