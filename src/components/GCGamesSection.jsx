import React, { useState } from 'react';
import { Headphones, Dices, Tag, Ghost, Sparkles, RefreshCw } from 'lucide-react';
import { playPop } from '../utils/sound';
import Card3D from './Card3D';

export default function GCGamesSection() {
  const [songRating, setSongRating] = useState(8.5);
  const [currentDareIndex, setCurrentDareIndex] = useState(0);
  const [generatedNickname, setGeneratedNickname] = useState('Chai Philosopher ☕');

  const sampleDares = [
    { type: 'Truth', text: 'Who in your IG following list is your secret late-night stalking target?' },
    { type: 'Dare', text: 'Send a 10-second voice note singing your favorite Bollywood/Pop hook right now!' },
    { type: 'Truth', text: 'What is the most unhinged thing you ever texted someone at 3:00 AM?' },
    { type: 'Dare', text: 'Set your Instagram bio to "Certified GC Clown" for the next 1 hour 🤡' },
    { type: 'Truth', text: 'What is your current daily Instagram screen time? No lying!' }
  ];

  const nicknames = [
    'Chai Philosopher ☕',
    'Momo Specialist 🥟',
    '3AM Overthinker 🧠',
    'Clutch Whiff King 🎮',
    'Spotify Playlist Bandit 🎧',
    'Midnight Kitchen Raider 🥪',
    'Drama Archaeologist 🕵️'
  ];

  const handleNextDare = () => {
    playPop();
    setCurrentDareIndex((prev) => (prev + 1) % sampleDares.length);
  };

  const handleRollNickname = () => {
    playPop();
    const nextIdx = Math.floor(Math.random() * nicknames.length);
    setGeneratedNickname(nicknames[nextIdx]);
  };

  return (
    <section id="games" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-bubble border border-white/10 mb-4">
          <Dices className="w-4 h-4 text-pink-400" />
          <span className="text-xs font-mono text-pink-300">gc_games // interactive_modes</span>
          <span className="text-cyan-400 text-xs font-bold">✓✓</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-4">
          GC Games We Play
        </h2>
        <p className="text-slate-300 max-w-xl text-sm sm:text-base leading-relaxed">
          The heart of <span className="text-pink-400 font-semibold">No Filter</span>. Every night has a designated round where everyone drops the formalities and gets chaotic.
        </p>
      </div>

      {/* 4 Games Grid with 3D Tilt */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {/* Game 1: Rate the Song */}
        <Card3D maxTilt={8} depth={15} glow={true} className="rounded-3xl h-full">
          <div className="h-full glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-pink-500/30 transition-all shadow-xl group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/20">
                  <Headphones size={24} strokeWidth={2} className="text-white" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  Music Round
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl text-white mb-2 group-hover:text-pink-300 transition-colors">
                Rate the Song 🎧
              </h3>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                Drop your current on-repeat track or Spotify link into the GC. Members listen, review lyrics, and rate it with brutal honesty from 1 to 10.
              </p>

              {/* Interactive Rating Demo */}
              <div className="bg-black/40 rounded-2xl p-4 border border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Interactive Rating Preview:</span>
                  <span className="font-display font-bold text-pink-400 text-base">{songRating} / 10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={songRating}
                  onChange={(e) => {
                    setSongRating(parseFloat(e.target.value));
                    playPop();
                  }}
                  className="w-full accent-pink-500 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>1 (Skip instantly)</span>
                  <span>5 (Mid)</span>
                  <span>10 (Masterpiece)</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>🔥 Tracks discovered every night</span>
              <span className="text-pink-400 font-semibold">Every night 10 PM</span>
            </div>
          </div>
        </Card3D>

        {/* Game 2: Truth or Dare */}
        <Card3D maxTilt={8} depth={15} glow={true} className="rounded-3xl h-full">
          <div className="h-full glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-cyan-500/30 transition-all shadow-xl group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                  <Dices size={24} strokeWidth={2} className="text-white" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  Voice Note Ready
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl text-white mb-2 group-hover:text-cyan-300 transition-colors">
                Truth or Dare 🎲
              </h3>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                No dodging allowed! Confess late-night secrets or take on hilarious dares like singing voice notes, showing screen time, or texting your crush.
              </p>

              {/* Interactive Dare Card */}
              <div className="bg-black/40 rounded-2xl p-4 border border-white/10 relative">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                    sampleDares[currentDareIndex].type === 'Dare' ? 'bg-pink-500/30 text-pink-300' : 'bg-cyan-500/30 text-cyan-300'
                  }`}>
                    {sampleDares[currentDareIndex].type}
                  </span>
                  <button
                    onClick={handleNextDare}
                    className="flex items-center space-x-1 text-xs text-slate-300 hover:text-white bg-white/10 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3 text-cyan-400" />
                    <span>Spin next</span>
                  </button>
                </div>
                <p className="text-sm text-slate-200 font-medium italic min-h-[44px]">
                  "{sampleDares[currentDareIndex].text}"
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>⚡ Voice notes & screenshots only</span>
              <span className="text-cyan-400 font-semibold">Weekend Specials</span>
            </div>
          </div>
        </Card3D>

        {/* Game 3: Nickname Round */}
        <Card3D maxTilt={8} depth={15} glow={true} className="rounded-3xl h-full">
          <div className="h-full glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-amber-500/30 transition-all shadow-xl group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <Tag size={24} strokeWidth={2} className="text-white" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  GC Canon Lore
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl text-white mb-2 group-hover:text-amber-300 transition-colors">
                Nickname Round 🏷️
              </h3>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                Introduce yourself or share one goofy habit, and the chat brainstorms and permanently crowns you a nickname you will be called forever.
              </p>

              {/* Interactive Nickname Generator preview */}
              <div className="bg-black/40 rounded-2xl p-4 border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block mb-1">Crowned Nickname:</span>
                  <span className="font-display font-bold text-amber-300 text-base">{generatedNickname}</span>
                </div>
                <button
                  onClick={handleRollNickname}
                  className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Roll Name</span>
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>🏷️ Members christened regularly</span>
              <span className="text-amber-400 font-semibold">Permanent badge</span>
            </div>
          </div>
        </Card3D>

        {/* Game 4: Weird Experiences */}
        <Card3D maxTilt={8} depth={15} glow={true} className="rounded-3xl h-full">
          <div className="h-full glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-purple-500/30 transition-all shadow-xl group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                  <Ghost size={24} strokeWidth={2} className="text-white" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  2:00 AM Lore
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl text-white mb-2 group-hover:text-purple-300 transition-colors">
                Weird Experiences 🛸
              </h3>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                The midnight confessional: spooky encounters, awkward date stories, glitch-in-the-matrix moments, and tales you can never tell your parents.
              </p>

              {/* Teaser quote */}
              <div className="bg-black/40 rounded-2xl p-4 border border-white/10 text-xs space-y-1">
                <div className="flex items-center space-x-2 text-pink-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
                  <span>Last Night's Confession:</span>
                </div>
                <p className="text-slate-300 italic">
                  "I ordered momos at 3am and the delivery guy was wearing full Batman cosplay and whispered 'for Gotham' when handing me the parcel."
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>🤫 What happens in GC stays in GC</span>
              <span className="text-purple-400 font-semibold">Late Night Squad</span>
            </div>
          </div>
        </Card3D>
      </div>
    </section>
  );
}
