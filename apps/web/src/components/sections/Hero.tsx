'use client'
import { motion } from 'motion/react'
import { fadeUp, stagger, badgeFloat, idleFloat } from '@/lib/animations'

const badges = [
  { icon: '✓', text: 'Flow completed',        color: '#22C55E', pos: '-top-4 -left-8' },
  { icon: '✓', text: 'Immune System: OK',      color: '#6366F1', pos: '-bottom-4 left-1/3' },
  { icon: '✓', text: 'Scrape + Summarize',     color: '#22C55E', pos: '-top-2 -right-10' },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent-dim/20 blur-[120px] pointer-events-none" />

      <motion.div variants={fadeUp} initial="hidden" animate="visible"
        className="mb-6 px-4 py-1.5 rounded-pill border border-white/10 bg-white/5 text-xs text-text-secondary flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        AI-native workflow automation · $1/month · All agents free
      </motion.div>

      <motion.h1 variants={stagger} initial="hidden" animate="visible"
        className="text-hero text-center text-white max-w-4xl">
        <motion.span variants={fadeUp} className="block">Build AI workflows</motion.span>
        <motion.span variants={fadeUp}
          className="block bg-gradient-to-r from-accent-light to-white bg-clip-text text-transparent">
          no one else can.
        </motion.span>
      </motion.h1>

      <motion.p variants={fadeUp} initial="hidden" animate="visible"
        transition= delay: 0.3 
        className="mt-6 text-lg text-text-secondary text-center max-w-xl">
        Drag, drop, and connect AI nodes on a canvas. The only platform with a
        Workflow Immune System, Time-Travel Debugger, and Adversarial Debate Nodes.
      </motion.p>

      <motion.div variants={fadeUp} initial="hidden" animate="visible"
        transition= delay: 0.4 
        className="mt-10 flex items-center gap-4">
        <a href="/signup"
          className="px-6 py-3 rounded-pill bg-white text-black font-medium hover:bg-white/90 transition-all hover:scale-105 active:scale-95">
          Start for $1 / month
        </a>
        <a href="/demo"
          className="px-6 py-3 rounded-pill border border-white/10 text-text-secondary hover:text-white hover:border-white/20 transition-all text-sm">
          Watch demo →
        </a>
      </motion.div>

      <motion.div animate={idleFloat} className="relative mt-20 w-full max-w-3xl">
        <div className="relative rounded-[20px] border border-white/10 bg-bg-surface shadow-[0_40px_80px_rgba(0,0,0,0.6)] overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-bg-elevated">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28CA41]" />
            <span className="ml-4 text-xs text-text-muted font-mono">Company Research Agent · Running</span>
          </div>
          <div className="p-6 h-64 bg-bg-base">
            <div className="grid grid-cols-3 gap-4 h-full">
              {['Input URL', 'Scrape Site', 'Ask AI'].map((node, i) => (
                <motion.div key={node}
                  initial= opacity: 0, scale: 0.9 
                  animate= opacity: 1, scale: 1 
                  transition= delay: 0.6 + i * 0.15 
                  className="rounded-xl border border-white/10 bg-bg-elevated p-3 flex flex-col gap-1 text-xs">
                  <span className="text-text-muted uppercase tracking-widest" style= fontSize: '9px' >Node</span>
                  <span className="text-white font-medium">{node}</span>
                  <div className="mt-auto w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-accent text-xs">↓</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {badges.map((badge, i) => (
          <motion.div key={badge.text}
            variants={badgeFloat} initial="hidden" animate="visible"
            transition= delay: 0.8 + i * 0.2 
            className={`absolute flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-bg-elevated/90 backdrop-blur-xl shadow-badge text-xs text-white ${badge.pos}`}>
            <span className="w-4 h-4 rounded-full flex items-center justify-center"
              style= backgroundColor: badge.color + '20', color: badge.color >
              {badge.icon}
            </span>
            {badge.text}
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
