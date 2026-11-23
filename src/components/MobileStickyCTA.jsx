import React from 'react';
import { Sparkles } from 'lucide-react';
import { playPop } from '../utils/sound';

export default function MobileStickyCTA({ onOpenInvite }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-3 bg-[#0b0f1f]/90 backdrop-blur-xl border-t border-white/10 z-30 sm:hidden flex items-center justify-between gap-3 shadow-2xl">
      <div className="flex items-center space-x-2">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <div className="flex flex-col">
          <span className="font-display font-bold text-xs text-white">No Filter GC</span>
          <span className="text-[10px] text-pink-300">Open for boys & girls</span>
        </div>
      </div>

      <button
        onClick={() => {
          playPop();
          onOpenInvite();
        }}
        className="flex-1 max-w-[200px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-violet-600 via-pink-500 to-cyan-500 text-white font-display font-bold text-xs shadow-lg shadow-pink-500/25 active:scale-95 transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
      >
        <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
        <span>Join the GC</span>
      </button>
    </div>
  );
}
