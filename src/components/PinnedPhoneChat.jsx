import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Video, Info, ChevronLeft, Send, Smile, Image as ImageIcon, Play, Sparkles } from 'lucide-react';
import AdminAvatar from './AdminAvatar';
import Card3D from './Card3D';
import { playPop } from '../utils/sound';

export default function PinnedPhoneChat() {
  const [activeScene, setActiveScene] = useState(0);
  const containerRef = useRef(null);

  const scenes = [
    {
      id: 'song-rating',
      title: 'Scene 1: Song Rating',
      icon: '🎧',
      badge: 'Music Round',
      messages: [
        {
          id: 1,
          sender: 'Kabir',
          handle: '@kabir_beats',
          text: 'Guys rate this track I just found, be 100% brutally honest 🎧',
          isMine: false,
          time: '01:24 AM',
          reactions: ['🎧 4', '🔥 2'],
        },
        {
          id: 2,
          sender: 'ishki_sen',
          isAdmin: true,
          handle: '@ishki_sen',
          text: 'Solid 8.5/10! That synth transition around 1:20 is actually crazy.',
          isMine: false,
          time: '01:25 AM',
          reactions: ['❤️ 8', '🔥 5'],
        },
        {
          id: 3,
          sender: 'You',
          handle: '@you',
          text: 'Adding to my 3AM drive playlist right now, who let him cook 😭',
          isMine: true,
          time: '01:25 AM',
          reactions: ['😂 6'],
        },
        {
          id: 4,
          sender: 'Rhea',
          handle: '@rhea_m',
          text: 'Verdict: 9/10 solid track, passed the test ✨',
          isMine: false,
          time: '01:26 AM',
        },
      ],
    },
    {
      id: 'truth-or-dare',
      title: 'Scene 2: Truth or Dare',
      icon: '🎲',
      badge: 'Midnight Dare',
      messages: [
        {
          id: 1,
          sender: 'Aman',
          handle: '@aman_sh',
          text: '@ishki_sen truth or dare? You cannot dodge this time 💀',
          isMine: false,
          time: '02:11 AM',
          reactions: ['👀 5'],
        },
        {
          id: 2,
          sender: 'ishki_sen',
          isAdmin: true,
          handle: '@ishki_sen',
          text: 'Dare. Always dare. What do you have for me? 😎',
          isMine: false,
          time: '02:12 AM',
          reactions: ['👑 7', '🔥 4'],
        },
        {
          id: 3,
          sender: 'Aman',
          handle: '@aman_sh',
          text: 'Dare: Send a 10s voice note singing Doraemon title song right now!',
          isMine: false,
          time: '02:12 AM',
        },
        {
          id: 4,
          sender: 'ishki_sen',
          isAdmin: true,
          handle: '@ishki_sen',
          isAudio: true,
          audioDuration: '0:11',
          audioLabel: 'Zindagi sawar doon... ik nayi bahar doon 🎶',
          isMine: false,
          time: '02:13 AM',
          reactions: ['😂 15', '💀 12', '👏 8'],
        },
        {
          id: 5,
          sender: 'You',
          handle: '@you',
          text: 'LMFAOO SHE ACTUALLY SANG IT WITH FULL PASSION 😭😭',
          isMine: true,
          time: '02:13 AM',
        },
      ],
    },
    {
      id: 'nickname-reveal',
      title: 'Scene 3: Nickname Reveal',
      icon: '🏷️',
      badge: 'GC Canon Lore',
      messages: [
        {
          id: 1,
          sender: 'Dev',
          handle: '@dev_r',
          text: 'Guys I just dipped hot fresh momos into chocolate syrup...',
          isMine: false,
          time: '02:45 AM',
        },
        {
          id: 2,
          sender: 'Simran',
          handle: '@sim_k',
          text: 'CALL THE POLICE RIGHT NOW WHAT CRIME IS THIS 🚨💀',
          isMine: false,
          time: '02:45 AM',
          reactions: ['🤮 9', '❌ 6'],
        },
        {
          id: 3,
          sender: 'ishki_sen',
          isAdmin: true,
          handle: '@ishki_sen',
          text: 'By the royal decree of No Filter Admin, your name is permanently: "CHOCO MOMO MENACE" 🥟🍫',
          isMine: false,
          time: '02:46 AM',
          reactions: ['👑 14', '💀 11'],
        },
        {
          id: 4,
          sender: 'You',
          handle: '@you',
          text: 'New GC nickname officially unlocked in bio 🏷️😂',
          isMine: true,
          time: '02:46 AM',
        },
      ],
    },
    {
      id: 'weird-story',
      title: 'Scene 4: Weird Story',
      icon: '🛸',
      badge: '2:00 AM Glitch',
      messages: [
        {
          id: 1,
          sender: 'Tanya',
          handle: '@tanya_z',
          text: 'Storytime: My Uber driver at 2am asked if I believe in ghosts...',
          isMine: false,
          time: '03:15 AM',
          reactions: ['👻 8', '👀 6'],
        },
        {
          id: 2,
          sender: 'Rohan',
          handle: '@rohan_v',
          text: 'DO NOT LEAVE US ON A CLIFFHANGER WHAT HAPPENED',
          isMine: false,
          time: '03:15 AM',
        },
        {
          id: 3,
          sender: 'Tanya',
          handle: '@tanya_z',
          text: 'He looked in the rearview mirror and said "good, because the passenger in your seat told me she does too" 😭💀',
          isMine: false,
          time: '03:16 AM',
          reactions: ['😱 12', '💀 16'],
        },
        {
          id: 4,
          sender: 'ishki_sen',
          isAdmin: true,
          handle: '@ishki_sen',
          text: 'WHY ARE YOU STILL TEXTING IN THE GC RUN BRO 🏃💨',
          isMine: false,
          time: '03:16 AM',
        },
      ],
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const progress = Math.min(Math.max((window.innerHeight - rect.top) / (rect.height + window.innerHeight), 0), 1);
      
      const sceneIndex = Math.min(Math.floor(progress * 4), 3);
      setActiveScene(sceneIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentScene = scenes[activeScene];

  return (
    <section id="chat-preview" ref={containerRef} className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-violet-600/20 via-pink-600/15 to-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16 relative z-10">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-bubble border border-white/10 mb-4">
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
          <span className="text-xs font-mono text-pink-300">live_simulation // real_chats</span>
          <span className="text-cyan-400 text-xs font-bold">✓✓</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Inside The Pinned Chat
        </h2>
        <p className="text-slate-300 max-w-xl text-sm sm:text-base leading-relaxed">
          Watch a scripted sample of how a typical night unfolds in No Filter. Scroll or tap below to switch through different episodes.
        </p>

        {/* Scene Switcher Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {scenes.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => {
                playPop();
                setActiveScene(idx);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                activeScene === idx
                  ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-lg shadow-pink-500/25 scale-105'
                  : 'glass-bubble text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{s.icon}</span>
              <span>{s.badge}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mock Phone Wrapper with 3D Tilt */}
      <div className="flex justify-center relative z-10 max-w-[390px] mx-auto">
        <Card3D maxTilt={10} depth={20} glow={true} className="rounded-[48px]">
          {/* Phone Frame */}
          <div className="relative w-full h-[680px] bg-[#0c1021] rounded-[48px] p-3 sm:p-3.5 shadow-[0_0_60px_rgba(139,92,246,0.35)] border-[5px] border-slate-700/60 ring-1 ring-white/20 flex flex-col overflow-hidden">
            {/* Notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-end pr-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-900 ring-1 ring-slate-800" />
            </div>

            {/* Inner Screen */}
            <div className="relative flex-1 bg-[#0b0f1f] rounded-[40px] flex flex-col overflow-hidden border border-white/5">
              {/* Instagram Header */}
              <div className="pt-7 pb-3 px-4 bg-[#11162b]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between z-20">
                <div className="flex items-center space-x-2.5">
                  <ChevronLeft className="w-5 h-5 text-slate-300" />
                  <div className="relative">
                    <AdminAvatar className="w-9 h-9" />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#11162b]" />
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center space-x-1">
                      <span className="font-display font-bold text-xs text-white">No Filter GC</span>
                      <Sparkles className="w-3 h-3 text-pink-400" />
                    </div>
                    <span className="text-[10px] text-slate-400 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>Admin @ishki_sen</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-slate-300">
                  <Phone className="w-4 h-4 hover:text-pink-400 transition-colors cursor-pointer" />
                  <Video className="w-4 h-4 hover:text-pink-400 transition-colors cursor-pointer" />
                  <Info className="w-4 h-4 hover:text-pink-400 transition-colors cursor-pointer" />
                </div>
              </div>

              {/* Chat Body */}
              <div className="flex-1 p-3.5 overflow-y-auto space-y-3.5 flex flex-col justify-end">
                <div className="text-center my-1">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono text-slate-400 bg-white/5 border border-white/5">
                    TODAY • {currentScene.badge.toUpperCase()}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentScene.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-3"
                  >
                    {currentScene.messages.map((msg, index) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.12 }}
                        className={`flex flex-col ${msg.isMine ? 'items-end' : 'items-start'}`}
                      >
                        {!msg.isMine && (
                          <div className="flex items-center space-x-1 text-[10px] text-slate-400 mb-0.5 ml-2">
                            <span className={`font-semibold ${msg.isAdmin ? 'text-pink-400' : 'text-slate-300'}`}>
                              {msg.sender}
                            </span>
                            {msg.isAdmin && (
                              <span className="text-[9px] bg-pink-500/20 text-pink-300 px-1 rounded border border-pink-500/30">
                                Admin
                              </span>
                            )}
                            <span>•</span>
                            <span>{msg.time}</span>
                          </div>
                        )}

                        <div className="relative group max-w-[82%]">
                          {msg.isAudio ? (
                            <div className="px-3.5 py-2.5 rounded-2xl glass-bubble border border-pink-500/30 bg-violet-950/40 text-xs flex items-center space-x-2.5 shadow-lg">
                              <button
                                onClick={() => playPop()}
                                className="w-7 h-7 rounded-full bg-pink-500 flex items-center justify-center text-white cursor-pointer shadow-md shadow-pink-500/40"
                              >
                                <Play className="w-3.5 h-3.5 ml-0.5" />
                              </button>
                              <div className="flex-1">
                                <div className="flex items-center space-x-1">
                                  <span className="h-2 w-1 bg-pink-400 rounded-full" />
                                  <span className="h-4 w-1 bg-pink-400 rounded-full" />
                                  <span className="h-6 w-1 bg-violet-400 rounded-full" />
                                  <span className="h-3 w-1 bg-cyan-400 rounded-full" />
                                  <span className="h-5 w-1 bg-pink-400 rounded-full" />
                                  <span className="h-2 w-1 bg-violet-400 rounded-full" />
                                </div>
                                <span className="text-[10px] text-pink-300 block font-mono mt-0.5">{msg.audioDuration} Voice note</span>
                              </div>
                            </div>
                          ) : (
                            <div
                              className={`px-3.5 py-2 rounded-2xl text-xs leading-relaxed ${
                                msg.isMine
                                ? 'glass-bubble-mine text-white rounded-br-sm'
                                : 'glass-bubble text-slate-200 rounded-bl-sm border border-white/10'
                              }`}
                            >
                              <p>{msg.text}</p>
                            </div>
                          )}

                          {msg.reactions && (
                            <div
                              className={`absolute -bottom-2 flex items-center space-x-1 bg-[#1a2035] border border-white/20 rounded-full px-2 py-0.5 text-[9px] shadow-md z-10 ${
                                msg.isMine ? 'right-2' : 'left-2'
                              }`}
                            >
                              {msg.reactions.map((react, rIdx) => (
                                <span key={rIdx}>{react}</span>
                              ))}
                            </div>
                          )}
                        </div>

                        {msg.isMine && (
                          <div className="flex items-center space-x-1 text-[9px] text-slate-400 mt-0.5 mr-1 font-mono">
                            <span>{msg.time}</span>
                            <span className="text-cyan-400 font-bold">✓✓</span>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                {/* Typing indicator */}
                <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white/5 w-max border border-white/5">
                  <span className="text-[10px] text-slate-400">@ishki_sen is typing</span>
                  <div className="flex space-x-1">
                    <span className="w-1 h-1 bg-pink-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1 h-1 bg-pink-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1 h-1 bg-pink-400 rounded-full animate-bounce" />
                  </div>
                </div>
              </div>

              {/* Mock Message Input Bar */}
              <div className="p-3 bg-[#11162b]/90 backdrop-blur-md border-t border-white/10 flex items-center space-x-2">
                <div className="w-7 h-7 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center">
                  <ImageIcon className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-[11px] text-slate-400 flex items-center justify-between">
                  <span>Message...</span>
                  <Smile className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <button
                  onClick={() => playPop()}
                  className="w-7 h-7 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 flex items-center justify-center text-white shadow-md cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </Card3D>
      </div>
    </section>
  );
}
