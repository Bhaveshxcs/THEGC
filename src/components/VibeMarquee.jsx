import React from 'react';

export default function VibeMarquee() {
  const row1Quotes = [
    { sender: 'Ayaan', text: 'Who authorized this GC to be this funny at 3:45 AM 💀', tag: 'Quote' },
    { sender: 'ishki_sen', text: 'New rule: if you sleep before 2 AM you owe the GC 5 memes 👑', tag: 'Admin' },
    { sender: 'Rhea', text: 'Rate this song or your Spotify wrapped is doomed 🎧', tag: 'Music' },
    { sender: 'Kabir', text: 'Bro ordered butter chicken at 4am and asked if we want naans 😭', tag: 'Food' },
    { sender: 'Zoya', text: 'Truth or dare voice notes are canon lore now', tag: 'Game' },
    { sender: 'Dev', text: 'I whiffed my clutch and 20 people sent clown stickers instantly 🤡', tag: 'Gaming' },
    { sender: 'Tanya', text: 'Best GC on Instagram, no toxic energy at all ❤️', tag: 'Community' },
  ];

  const row2Quotes = [
    { sender: 'Mehul', text: 'Giving nicknames in this group chat is a dangerous sport 🏷️', tag: 'Nicknames' },
    { sender: 'ishki_sen', text: 'Respect the rules and this GC will feel like home 💗', tag: 'Admin' },
    { sender: 'Sam', text: 'Gojo vs Sukuna debate lasted 5 hours and nobody backed down ⚔️', tag: 'Anime' },
    { sender: 'Pooja', text: 'Can we agree that Maggi tastes 10x better during GC voice calls 🍜', tag: 'Food' },
    { sender: 'Aryan', text: 'I came for the memes and stayed for the midnight horror stories 🛸', tag: 'Stories' },
    { sender: 'Ananya', text: 'Genuinely chill group. Great people here! ✨', tag: 'Community' },
    { sender: 'Karan', text: 'One more round of truth or dare then I sleep (said 3 hours ago)', tag: 'Truth/Dare' },
  ];

  return (
    <section className="relative py-16 overflow-hidden border-y border-white/5 bg-[#080c1a]">
      {/* Background soft ambient strip */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-900/10 via-pink-900/10 to-cyan-900/10 pointer-events-none" />

      {/* Marquee Header */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-8">
        <span className="text-[11px] font-mono tracking-widest text-pink-400 uppercase">
          // REAL CHAT MOMENTS // MEMBER QUOTES //
        </span>
      </div>

      {/* First Row Moving Left */}
      <div className="flex space-x-4 mb-4 select-none">
        <div className="animate-marquee flex space-x-4">
          {[...row1Quotes, ...row1Quotes].map((quote, idx) => (
            <div
              key={idx}
              className="flex-none px-4 py-2.5 rounded-2xl glass-bubble border border-white/10 flex items-center space-x-3 text-xs shadow-lg hover:border-pink-500/30 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-violet-600 to-pink-500 flex items-center justify-center text-[10px] font-bold text-white uppercase">
                {quote.sender[0]}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-pink-300">@{quote.sender}</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-slate-400">
                    {quote.tag}
                  </span>
                </div>
                <p className="text-slate-200 font-medium mt-0.5">{quote.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Second Row Moving Right / Opposite */}
      <div className="flex space-x-4 select-none">
        <div
          className="animate-marquee flex space-x-4"
          style={{ animationDirection: 'reverse', animationDuration: '40s' }}
        >
          {[...row2Quotes, ...row2Quotes].map((quote, idx) => (
            <div
              key={idx}
              className="flex-none px-4 py-2.5 rounded-2xl glass-bubble border border-white/10 flex items-center space-x-3 text-xs shadow-lg hover:border-cyan-500/30 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-600 to-violet-600 flex items-center justify-center text-[10px] font-bold text-white uppercase">
                {quote.sender[0]}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-cyan-300">@{quote.sender}</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-slate-400">
                    {quote.tag}
                  </span>
                </div>
                <p className="text-slate-200 font-medium mt-0.5">{quote.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
