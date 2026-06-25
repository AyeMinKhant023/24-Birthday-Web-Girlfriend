'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';

const HeartsCanvas = dynamic(() => import('@/components/HeartsCanvas'), { ssr: false });
const ConfettiCanvas = dynamic(() => import('@/components/ConfettiCanvas'), { ssr: false });

const emojis = ['🎂', '🎉', '💕', '🌸', '✨', '🎁', '💖', '🥂'];

function FloatingEmoji({ emoji, style }: { emoji: string; style: React.CSSProperties }) {
  return (
    <motion.div
      className="fixed text-3xl select-none pointer-events-none z-20"
      style={style}
      animate={{
        y: [0, -30, 0],
        rotate: [-10, 10, -10],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: Math.random() * 2,
      }}
    >
      {emoji}
    </motion.div>
  );
}

export default function LandingPage() {
  const router = useRouter();
  const [clicked, setClicked] = useState(false);
  const [showExit, setShowExit] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const emojiPositions = [
    { top: '8%', left: '5%' },
    { top: '12%', right: '6%' },
    { top: '30%', left: '3%' },
    { top: '55%', right: '4%' },
    { top: '70%', left: '7%' },
    { top: '80%', right: '8%' },
    { top: '20%', left: '15%' },
    { top: '40%', right: '12%' },
  ];

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => {
      setShowExit(true);
      setTimeout(() => router.push('/surprise'), 800);
    }, 600);
  };

  return (
    <main
      className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{
        background: 'radial-gradient(ellipse at 30% 20%, #17102a 0%, #0c081d 40%, #070714 70%, #000000 100%)',
      }}
    >
      {/* 3D Hearts Background */}
      <HeartsCanvas />

      {/* Confetti */}
      <ConfettiCanvas />

      {/* Glass blur overlay covering background particles */}
      <div
        className="fixed inset-0 backdrop-blur-[8px] pointer-events-none z-0"
        style={{ background: 'rgba(7, 7, 20, 0.25)' }}
      />

      {/* Floating emojis */}
      {mounted && emojiPositions.map((pos, i) => (
        <FloatingEmoji key={i} emoji={emojis[i % emojis.length]} style={pos as React.CSSProperties} />
      ))}

      {/* Ambient glow orbs */}
      <div
        className="fixed top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 117, 143, 0.12) 0%, transparent 70%)',
          filter: 'blur(45px)',
        }}
      />
      <div
        className="fixed bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(162, 210, 255, 0.12) 0%, transparent 70%)',
          filter: 'blur(45px)',
        }}
      />

      {/* Main Content */}
      <AnimatePresence>
        {!showExit && (
          <motion.div
            className="relative z-30 flex flex-col items-center text-center px-6 max-w-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40, scale: 0.9 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Birthday badge */}
            <motion.div
              className="mb-6 px-5 py-2 rounded-full text-sm font-inter font-medium tracking-widest uppercase"
              style={{
                background: 'rgba(20, 15, 35, 0.65)',
                border: '1px solid rgba(255, 117, 143, 0.35)',
                color: 'var(--pink-light)',
                backdropFilter: 'blur(30px) saturate(180%)',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              🎂 June 2026 · A Special Day 🎂
            </motion.div>

            {/* Main heading */}
            <motion.h1
              className="font-playfair font-bold leading-tight mb-4 tracking-wide"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              <span className="text-gradient">Something</span>
              <br />
              <span style={{ color: 'white' }}>very special</span>
              <br />
              <span className="text-gradient">awaits you...</span>
            </motion.h1>

            {/* Sub text */}
            <motion.p
              className="font-inter font-light mb-4 leading-relaxed tracking-wider"
              style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', maxWidth: '440px' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              I&apos;ve been planning this for a while...
              <br />
              just for you 💕
            </motion.p>

            {/* Typewriter-style hint */}
            <motion.p
              className="font-dancing mb-10"
              style={{ color: 'var(--blue-light)', fontSize: '1.45rem', textShadow: '0 0 10px rgba(162, 210, 255, 0.4)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              &quot;My favourite person deserves the world&quot;
            </motion.p>

            {/* CTA Button */}
            <motion.button
              id="open-gift-btn"
              className="glass-btn font-inter font-semibold px-12 py-5 text-lg tracking-wide relative overflow-hidden"
              onClick={handleClick}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5, type: 'spring', stiffness: 200 }}
              whileTap={{ scale: 0.96 }}
              disabled={clicked}
            >
              {clicked ? (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2"
                >
                  <span>Opening...</span>
                  <span className="heartbeat inline-block">💖</span>
                </motion.span>
              ) : (
                <span className="flex items-center gap-3">
                  <span>Open Your Gift</span>
                  <span className="heartbeat inline-block text-2xl">🎁</span>
                </span>
              )}

              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)',
                }}
                animate={{ x: ['-200%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
            </motion.button>

            {/* Small hint */}
            <motion.p
              className="mt-6 font-inter text-sm"
              style={{ color: 'rgba(255,255,255,0.35)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
            >
              ↓ with all my love ↓
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stars background dots */}
      {mounted && (
        <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
          {Array.from({ length: 60 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: Math.random() * 3 + 1,
                height: Math.random() * 3 + 1,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: ['var(--pink-light)', 'var(--blue-light)', 'var(--white)', 'var(--pink)'][Math.floor(Math.random() * 4)],
              }}
              animate={{ opacity: [0.1, 1, 0.1] }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
      )}
    </main>
  );
}
