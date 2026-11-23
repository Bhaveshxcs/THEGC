import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { playPop } from '../utils/sound';

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="rounded-2xl glass-panel border border-white/10 overflow-hidden transition-colors hover:border-white/20">
      <button
        onClick={onToggle}
        className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
      >
        <span className="font-display font-bold text-base sm:text-lg text-white">
          {question}
        </span>
        <div
          className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-300 transition-transform duration-300 flex-shrink-0 ${
            isOpen ? 'rotate-180 bg-pink-500/20 text-pink-300' : ''
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-slate-300 leading-relaxed border-t border-white/5">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'Who can join the group chat?',
      answer: 'No Filter is open to everyone — both boys and girls! Whether you love video games, anime, cooking, movies, or simply looking for friendly late-night conversations with chill people, you are welcome here.',
    },
    {
      question: 'Is it completely free to join?',
      answer: 'Yes, 100% free forever. No fees, subscriptions, or weird VIP tiers. All you need is an active Instagram account to enter the group chat.',
    },
    {
      question: 'What do members actually do here?',
      answer: 'We play interactive GC games (Rate the Song 🎧, Truth or Dare 🎲, Nickname Round 🏷️, and Weird Experiences 🛸), discuss anime and movies, share food photos at 3 AM, roast each other playfully, and share memes without judgment.',
    },
    {
      question: 'How active is the group chat?',
      answer: 'The GC is consistently active throughout the day, with high activity and spontaneous voice-note banter starting from 9:00 PM and running well into the early morning (until 4:00 AM+).',
    },
    {
      question: 'How are rules enforced and is it safe?',
      answer: 'Admin @ishki_sen takes safety seriously. Any abuse, unwanted personal calls, or disrespectful behavior is met with a swift warning or immediate removal. We prioritize a welcoming, drama-free vibe for all members.',
    },
  ];

  const handleToggle = (idx) => {
    playPop();
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-14">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-bubble border border-white/10 mb-4">
          <HelpCircle className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono text-cyan-300">faq_desk // common_questions</span>
          <span className="text-cyan-400 text-xs font-bold">✓✓</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-3">
          Frequently Asked Questions
        </h2>
        <p className="text-slate-300 max-w-lg text-sm sm:text-base">
          Got questions before dropping your filter? Everything you need to know about joining our circle.
        </p>
      </div>

      {/* Accordion list */}
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <FAQItem
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </section>
  );
}
