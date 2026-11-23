import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Film, Laugh, Gamepad2, Swords, MessageCircle } from 'lucide-react';
import { playPop } from '../utils/sound';

export default function TopicsSection() {
  const scrollContainerRef = useRef(null);

  const topics = [
    {
      id: 'food',
      title: 'Midnight Cravings & Food Wars',
      category: 'Food',
      emoji: '🍜',
      icon: UtensilsCrossed,
      accent: 'from-amber-500 to-orange-600',
      badgeColor: 'text-amber-300 bg-amber-500/20 border-amber-500/30',
      glowColor: 'group-hover:shadow-amber-500/20',
      description: '3:00 AM Maggi experiments, Biryani vs Shawarma bloodbaths, momo stall recommendations, and tempting everyone when they are starving.',
      sampleChat: [
        { sender: 'Simran', text: 'Who wants to see my double cheese butter maggi?', time: '03:02 AM' },
        { sender: 'Kabir', text: 'DO NOT SEND IT I AM ON A DIET 😭', time: '03:03 AM' },
      ],
      tags: ['#MaggiAt3AM', '#BiryaniIsSuperior', '#MomoAddicts'],
    },
    {
      id: 'movies',
      title: 'Cinema & Watch Parties',
      category: 'Movies',
      emoji: '🍿',
      icon: Film,
      accent: 'from-cyan-500 to-blue-600',
      badgeColor: 'text-cyan-300 bg-cyan-500/20 border-cyan-500/30',
      glowColor: 'group-hover:shadow-cyan-500/20',
      description: 'Psychological thriller breakdowns, roast sessions of terrible blockbuster endings, and sharing plot twists without dropping spoilers.',
      sampleChat: [
        { sender: 'Ishki', text: 'Movie watch party this Saturday! Vote in poll 🍿', time: '11:15 PM' },
        { sender: 'Rohan', text: 'Horror only or no deal!', time: '11:16 PM' },
      ],
      tags: ['#WatchParty', '#PlotTwists', '#HorrorNights'],
    },
    {
      id: 'jokes',
      title: 'Unhinged Memes & Chaos',
      category: 'Jokes',
      emoji: '💀',
      icon: Laugh,
      accent: 'from-emerald-500 to-teal-600',
      badgeColor: 'text-emerald-300 bg-emerald-500/20 border-emerald-500/30',
      glowColor: 'group-hover:shadow-emerald-500/20',
      description: 'The reels you can never show your family, sticker wars that crash the Instagram app, and laughing till your stomach hurts at 4 AM.',
      sampleChat: [
        { sender: 'Mehul', text: 'Guys look at what my professor just posted on LinkedIn 💀', time: '04:11 AM' },
        { sender: 'Tanya', text: 'I AM CHOKING ON MY WATER LMFAOOO', time: '04:12 AM' },
      ],
      tags: ['#StickerSpam', '#UnhingedReels', '#InstaChaos'],
    },
    {
      id: 'games',
      title: 'Gaming & Clutches',
      category: 'Games',
      emoji: '🎮',
      icon: Gamepad2,
      accent: 'from-violet-500 to-indigo-600',
      badgeColor: 'text-violet-300 bg-violet-500/20 border-violet-500/30',
      glowColor: 'group-hover:shadow-violet-500/20',
      description: 'Late night 1v1s, Valorant rants, BGMI room matches, and the eternal lie: "just one more match and I swear I am sleeping".',
      sampleChat: [
        { sender: 'ViperX', text: 'Bro pick Sage or I am throwing', time: '02:14 AM' },
        { sender: 'Rhea', text: 'You whiffed 4 times in a row bro stop 😭', time: '02:15 AM' },
      ],
      tags: ['#Valorant', '#BGMI', '#DiscordCalls', '#LateNightQueue'],
    },
    {
      id: 'anime',
      title: 'Anime Wars & Theories',
      category: 'Anime',
      emoji: '⚔️',
      icon: Swords,
      accent: 'from-pink-500 to-rose-600',
      badgeColor: 'text-pink-300 bg-pink-500/20 border-pink-500/30',
      glowColor: 'group-hover:shadow-pink-500/20',
      description: 'Heated debates over who is the best protagonist, crying over studio MAPPA animation, and sharing recommendations that destroy sleep schedules.',
      sampleChat: [
        { sender: 'GojoStan', text: 'He is coming back next chapter I can feel it', time: '01:42 AM' },
        { sender: 'Aman', text: 'Copium level is over 9000 right now', time: '01:43 AM' },
      ],
      tags: ['#JJK', '#OnePiece', '#MappaTrauma', '#TierLists'],
    },
  ];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Chat header decor */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-bubble border border-white/10 mb-4">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono text-cyan-300">chat_channels // unfiltered_topics</span>
          <span className="text-cyan-400 text-xs font-bold">✓✓</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-4">
          What We Talk About
        </h2>
        <p className="text-slate-300 max-w-xl text-sm sm:text-base leading-relaxed">
          Zero awkward silences. No icebreakers needed. Jump straight into ongoing debates or start your own late-night rabbit hole.
        </p>
      </div>

      {/* Horizontal Scroll Cards Container */}
      <div
        ref={scrollContainerRef}
        className="flex space-x-6 overflow-x-auto pb-8 pt-2 px-2 no-scrollbar snap-x snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'thin' }}
      >
        {topics.map((topic) => {
          const Icon = topic.icon;

          return (
            <motion.div
              key={topic.id}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`flex-none w-[320px] sm:w-[360px] snap-center rounded-3xl glass-panel border border-white/10 hover:border-white/20 p-6 sm:p-7 flex flex-col justify-between transition-shadow duration-300 shadow-xl ${topic.glowColor} group`}
            >
              <div>
                {/* Header & Gradient Icon Tile */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${topic.accent} p-0.5 shadow-lg flex items-center justify-center`}>
                    <div className="w-full h-full bg-[#0b0f1f]/80 rounded-[14px] flex items-center justify-center">
                      <Icon size={24} strokeWidth={2} className="text-white" />
                    </div>
                  </div>
                  <span className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${topic.badgeColor}`}>
                    {topic.category}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2 group-hover:text-pink-300 transition-colors">
                  {topic.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  {topic.description}
                </p>

                {/* Sample Chat Bubble within the card */}
                <div className="space-y-2 mb-6 bg-black/30 rounded-2xl p-3 border border-white/5">
                  {topic.sampleChat.map((msg, i) => (
                    <div key={i} className="text-xs flex flex-col">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 mb-0.5">
                        <span className="font-semibold text-pink-300">@{msg.sender}</span>
                        <span>{msg.time}</span>
                      </div>
                      <div className="bg-white/5 rounded-xl px-2.5 py-1.5 text-slate-200">
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Hash tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {topic.tags.map((tag, idx) => (
                    <span key={idx} className="text-[10px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer bar */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-slate-400">
                  <span className="flex items-center space-x-1.5">
                    <MessageCircle className="w-3.5 h-3.5 text-pink-400" />
                    <span>Always active</span>
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Open for all
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="text-center mt-4">
        <span className="text-xs text-slate-400 font-mono">
          ← swipe or scroll horizontally to explore more topics →
        </span>
      </div>
    </section>
  );
}
