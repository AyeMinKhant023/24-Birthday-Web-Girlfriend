'use client';

import { useEffect, useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

const HeroHeartCanvas = dynamic(() => import('@/components/HeroHeartCanvas'), { ssr: false });
const ConfettiCanvas = dynamic(() => import('@/components/ConfettiCanvas'), { ssr: false });
const HeartsCanvas = dynamic(() => import('@/components/HeartsCanvas'), { ssr: false });

// ── Typewriter hook ──────────────────────────────────────────────────────────
function useTypewriter(text: string, speed = 40, startDelay = 300) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    setDisplayed('');
    setDone(false);
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [text, speed, startDelay]);
  return { displayed, done };
}

// ── Section wrapper ──────────────────────────────────────────────────────────
function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [animated, setAnimated] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
      onAnimationComplete={() => setAnimated(true)}
      style={animated ? { transform: 'none', opacity: 1, willChange: 'auto' } : {}}
    >
      {children}
    </motion.div>
  );
}


// ── Timeline milestones ──────────────────────────────────────────────────────
const milestones = [
  { year: '2023', emoji: '💫', title: 'The Beginning', desc: 'The magic moment everything changed, when I first realised you were my BuBu, someone I can\'t escape.' },
  { year: '2024', emoji: '🌸', title: 'Growing Together', desc: 'Every day with my BuBu became more beautiful. We built memories that I\'ll cherish forever.' },
  { year: '2025', emoji: '🫂', title: 'Closing the Distance', desc: 'Even with the miles between us, this year gave me my longest time spent together with my BuBu.' },
  { year: '2026', emoji: '🎂', title: 'Today & Always', desc: 'Three incredible years and counting. Happy 24th birthday to my BuBu, the love of my life.' },
];

function TimelineItem({ milestone, index }: { milestone: typeof milestones[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const isLeft = index % 2 === 0;
  const [animated, setAnimated] = useState(false);

  return (
    <div ref={ref} className="relative flex items-center mb-16 w-full">
      {/* Desktop empty space placeholder */}
      <div className={`hidden md:block w-5/12 ${isLeft ? 'order-3' : 'order-1'}`}></div>

      {/* Center dot */}
      <motion.div
        className="w-16 md:w-2/12 flex-shrink-0 flex justify-center order-1 md:order-2"
        initial={{ opacity: 0, scale: 0 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-xl z-10 heartbeat"
          style={{
            background: 'linear-gradient(135deg, var(--pink), var(--blue-light))',
            boxShadow: '0 0 20px rgba(255,117,143,0.5)',
          }}
        >
          {milestone.emoji}
        </div>
      </motion.div>

      {/* Card Content */}
      <motion.div
        className={`glass-card p-6 md:p-10 ${isLeft ? 'md:mr-6 md:ml-0' : 'md:ml-6'} ml-4 w-[calc(100%-4rem)] md:w-5/12 order-2 ${isLeft ? 'md:order-1' : 'md:order-3'}`}
        style={{
          border: `1px solid ${isLeft ? 'rgba(255,117,143,0.3)' : 'rgba(162,210,255,0.3)'}`,
          ...(animated ? { transform: 'none', opacity: 1, willChange: 'auto' } : {})
        }}
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1 }}
        onAnimationComplete={() => setAnimated(true)}
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">{milestone.emoji}</span>
          <span className="font-dancing text-xl" style={{ color: 'var(--blue-light)' }}>{milestone.year}</span>
        </div>
        <h3 className="font-playfair font-semibold text-xl mb-2 text-white tracking-wide">{milestone.title}</h3>
        <p className="font-inter text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>{milestone.desc}</p>
      </motion.div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function SurprisePage() {
  const loveLetter = `My Thel Thel, on your 24th birthday, I want you to know how truly grateful I am for every single day we've spent together. You walked into my life and turned everything brighter, warmer, and more beautiful.

Three years ago, something magical began, and every day since then, I've fallen for you all over again. In your smile, I found my peace. In your laughter, I found my joy. In your love, I found my home.

You are extraordinary, not just for what you do, but for who you are. The way you love, the way you are here for me, the way you exist, are all being my weakness every single day.

Today is YOUR day. You deserve every beautiful thing this world has to offer, and so much more. Happy 24th birthday, my BuBu. Here's to many more adventures together. 💕`;

  const { displayed, done } = useTypewriter(loveLetter, 25, 500);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main
      className="min-h-screen relative overflow-x-hidden"
      style={{
        background: 'radial-gradient(ellipse at top center, #17102a 0%, #0c081d 30%, #070714 60%, #000000 100%)',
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

      {/* Star field */}
      {mounted && (
        <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
          {Array.from({ length: 80 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: Math.random() * 2 + 1,
                height: Math.random() * 2 + 1,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: ['var(--pink-light)', 'var(--blue-light)', 'var(--white)', 'var(--pink)'][Math.floor(Math.random() * 4)],
              }}
              animate={{ opacity: [0.1, 0.8, 0.1] }}
              transition={{ duration: 2 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 4 }}
            />
          ))}
        </div>
      )}

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center z-10">
        {/* 3D Heart */}
        <motion.div
          className="w-72 h-72 md:w-96 md:h-96 mb-4"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: 'spring', stiffness: 100 }}
        >
          <HeroHeartCanvas />
        </motion.div>

        {/* Birthday tag */}
        <motion.div
          className="px-5 py-2 rounded-full text-sm font-inter font-medium tracking-widest uppercase mb-6"
          style={{
            background: 'rgba(20, 15, 35, 0.65)',
            border: '1px solid rgba(255, 117, 143, 0.35)',
            color: 'var(--pink-light)',
            backdropFilter: 'blur(30px) saturate(180%)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          🎂 Happy 24th Birthday, My BuBu 🎂
        </motion.div>

        <motion.h1
          className="font-playfair font-bold leading-tight mb-6 tracking-wide"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <span className="text-gradient">To the girl</span>
          <br />
          <span style={{ color: 'white' }}>who holds</span>
          <br />
          <span className="text-gradient">my heart</span>
          <br />
          <span className="font-dancing text-4xl md:text-6xl" style={{ color: 'var(--pink-light)' }}>
            always 💕
          </span>
        </motion.h1>

        <motion.p
          className="font-inter font-light text-lg mb-8 tracking-wider"
          style={{ color: 'rgba(255,255,255,0.75)', maxWidth: '480px' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Scroll down to explore everything I want to celebrate about you on this special day
        </motion.p>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ color: 'var(--pink)' }}
          className="text-2xl"
        >
          ↓
        </motion.div>
      </section>

      {/* ── COUPLE PHOTO GLASS CARD ───────────────────────────────────── */}
      <section className="relative z-10 px-6 py-20 flex justify-center">
        <FadeSection>
          <div className="max-w-lg w-full">
            <h2 className="font-playfair font-bold text-center mb-10 tracking-wide" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'white' }}>
              A Snapshot of{' '}
              <span className="text-gradient">Our Story...</span>
            </h2>

            <div
              className="glass-card p-10 md:p-14 relative overflow-hidden"
              style={{
                border: '1px solid var(--glass-border)',
                boxShadow: '0 12px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
              }}
            >
              {/* Corner decorations */}
              <div className="absolute top-3 left-3 text-2xl opacity-60">✨</div>
              <div className="absolute top-3 right-3 text-2xl opacity-60">✨</div>
              <div className="absolute bottom-3 left-3 text-2xl opacity-60">💕</div>
              <div className="absolute bottom-3 right-3 text-2xl opacity-60">💕</div>

              {/* Photo */}
              <div
                className="relative w-full rounded-2xl overflow-hidden mb-6"
                style={{
                  height: '420px',
                  boxShadow: '0 4px 30px rgba(0,0,0,0.5)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <Image
                  src="/images/us.jpg?v=2"
                  alt="Us — our story together"
                  fill
                  className="object-cover object-top"
                  priority
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(7,7,20,0.5) 0%, transparent 50%)',
                  }}
                />
              </div>

              {/* Caption */}
              <div className="text-center px-4">
                <p className="font-dancing text-2xl mb-3" style={{ color: 'var(--pink-light)' }}>
                  &quot;Us&quot; — my favourite chapter.
                </p>
                <p className="font-inter text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  Every shared glance, every soft touch, every adventure with you
                  becomes a cherished masterpiece in my heart.
                </p>

                {/* Stats row */}
                <div className="flex justify-around mt-6 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  {[
                    { label: 'Years Together', value: '3+', emoji: '💑' },
                    { label: 'Her Birthday', value: '24th', emoji: '🎂' },
                    { label: 'Love Level', value: '∞', emoji: '💖' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-2xl mb-1">{stat.emoji}</div>
                      <div className="font-playfair font-bold text-2xl text-gradient-rose">{stat.value}</div>
                      <div className="font-inter text-xs mt-1" style={{ color: 'rgba(255,255,255,0.45)' }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeSection>
      </section>

      {/* ── LOVE LETTER ───────────────────────────────────────────────── */}
      <section className="relative z-10 px-6 py-20 flex justify-center">
        <FadeSection delay={0.2}>
          <div className="max-w-2xl w-full">
            <h2 className="font-playfair font-bold text-center mb-10 tracking-wide" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'white' }}>
              A Letter{' '}
              <span className="text-gradient">Just For You, BuBu</span>
            </h2>

            <div
              className="glass-card p-12 md:p-16 relative"
              style={{
                border: '1px solid rgba(255, 117, 143, 0.25)',
                boxShadow: '0 12px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
              }}
            >
              {/* Decorative top */}
              <div className="text-center mb-6">
                <span className="font-dancing text-3xl heartbeat inline-block" style={{ color: 'var(--pink)' }}>
                  💌
                </span>
              </div>

              <div className="font-inter leading-loose whitespace-pre-line" style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem' }}>
                {displayed}
                {!done && <span className="typewriter-cursor" />}
              </div>

              {done && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-right mt-6"
                >
                  <span className="font-dancing text-2xl" style={{ color: 'var(--pink)' }}>
                    Forever yours, ❤️
                  </span>
                </motion.div>
              )}
            </div>
          </div>
        </FadeSection>
      </section>

      {/* ── OUR JOURNEY TIMELINE ──────────────────────────────────────── */}
      <section className="relative z-10 px-10 md:px-16 py-20">
        <FadeSection>
          <h2 className="font-playfair font-bold text-center mb-16 tracking-wide" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'white' }}>
            Our{' '}
            <span className="text-gradient">Journey Together</span>
          </h2>

          <div className="max-w-3xl mx-auto relative">
            {/* Vertical line */}
            <div
              className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 timeline-line"
              style={{ transform: 'translateX(-50%)' }}
            />
            {milestones.map((m, i) => (
              <TimelineItem key={i} milestone={m} index={i} />
            ))}
          </div>
        </FadeSection>
      </section>



      {/* ── FOOTER ────────────────────────────────────────────────────── */}
      <footer className="relative z-10 py-20 px-6 text-center">
        <FadeSection>
          <div
            className="max-w-xl mx-auto glass-card p-14 md:p-20"
            style={{
              border: '1px solid rgba(255,117,143,0.3)',
            }}
          >
            <motion.div
              className="text-6xl mb-6 inline-block heartbeat"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              🎂
            </motion.div>
            <h2 className="font-playfair font-bold text-3xl md:text-4xl mb-4 tracking-wide" style={{ color: 'white' }}>
              Happy <span className="text-gradient">24th Birthday, My BuBu</span>
            </h2>
            <p className="font-dancing text-2xl mb-6" style={{ color: 'var(--pink-light)' }}>
              Here&apos;s to you, to us, to forever, my BuBu 💕
            </p>
            <p className="font-inter text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Made by Your DuDu • 2026 🌹
            </p>

            <div className="flex justify-center gap-4 mt-6 text-2xl">
              {['💖', '🌹', '✨', '🎉', '💫', '🥂'].map((e, i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  className="inline-block"
                >
                  {e}
                </motion.span>
              ))}
            </div>
          </div>
        </FadeSection>
      </footer>
    </main>
  );
}
