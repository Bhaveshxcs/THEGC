import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TopicsSection from './components/TopicsSection';
import GCGamesSection from './components/GCGamesSection';
import PinnedPhoneChat from './components/PinnedPhoneChat';
import AdminSection from './components/AdminSection';
import VibeMarquee from './components/VibeMarquee';
import RulesSection from './components/RulesSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import InviteModal from './components/InviteModal';
import CursorGlow from './components/CursorGlow';
import MobileStickyCTA from './components/MobileStickyCTA';
import './App.css';

export default function App() {
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  const handleOpenInvite = () => {
    setIsInviteOpen(true);
  };

  const handleCloseInvite = () => {
    setIsInviteOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[#0b0f1f] text-slate-100 overflow-x-hidden selection:bg-pink-500 selection:text-white">
      {/* Cursor-follow glow */}
      <CursorGlow />

      {/* Navigation */}
      <Navbar onOpenInvite={handleOpenInvite} />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero onOpenInvite={handleOpenInvite} />
        <TopicsSection />
        <GCGamesSection />
        <PinnedPhoneChat />
        <AdminSection onOpenInvite={handleOpenInvite} />
        <VibeMarquee />
        <RulesSection onOpenInvite={handleOpenInvite} />
        <FinalCTA onOpenInvite={handleOpenInvite} />
      </main>

      {/* Footer */}
      <Footer onOpenInvite={handleOpenInvite} />

      {/* Mobile Sticky CTA */}
      <MobileStickyCTA onOpenInvite={handleOpenInvite} />

      {/* Invite Modal */}
      <InviteModal isOpen={isInviteOpen} onClose={handleCloseInvite} />
    </div>
  );
}
