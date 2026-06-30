'use client'
import { motion } from 'motion/react'
import { useRef } from 'react'
import { useInView } from 'motion/react'
import { fadeUp } from '@/lib/animations'

const perks = [
  'Unlimited flows & runs',
  'All marketplace agents — free',
  'Multi-model AI (Groq, Gemini, GPT-4o, Claude)',
  'Bring Your Own API Key (BYOK)',
  'Time-Travel Debugger',
  'Workflow Immune System',
  'Flow Smell Detector',
  'Adversarial Debate Nodes',
  'Semantic Composting cache',
  'Self-host option (docker-compose)',
]

export function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section ref={ref} className="px-6 py-32 flex flex-col items-center">
      <motion.p variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
        className="text-xs text-accent uppercase tracking-widest mb-4">Pricing</motion.p>

      <motion.h2 variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
        transition= delay: 0.1  className="text-h1 text-white text-center">
        Everything. One price.
      </motion.h2>

      <motion.p variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
        transition= delay: 0.2  className="mt-4 text-text-secondary text-center max-w-md">
        No credits. No tiers. No tricks. Gumloop is $37/month with confusing limits.
        We're $1/month — unlimited everything.
      </motion.p>

      <motion.div variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
        transition= delay: 0.3  className="mt-12 w-full max-w-md relative">
        <div className="absolute inset-0 rounded-[20px] bg-accent/10 blur-2xl" />
        <div className="relative rounded-[20px] border border-white/10 bg-bg-surface p-8 overflow-hidden">
          <div className="absolute inset-0 bg-card-shine pointer-events-none" />
          <div className="flex items-end gap-2">
            <span className="text-[72px] font-bold text-white leading-none">$1</span>
            <span className="text-text-secondary mb-3">/month</span>
          </div>
          <p className="text-text-muted text-sm mt-1">Everything included. Cancel anytime.</p>
          <div className="my-6 h-px bg-white/5" />
          <ul className="space-y-3">
            {perks.map(p => (
              <li key={p} className="flex items-center gap-3 text-sm text-text-secondary">
                <span className="w-4 h-4 rounded-full bg-success/20 text-success flex items-center justify-center text-xs">✓</span>
                {p}
              </li>
            ))}
          </ul>
          <a href="/signup"
            className="mt-8 w-full flex items-center justify-center px-6 py-3.5 rounded-pill bg-white text-black font-semibold hover:bg-white/90 transition-all hover:scale-[1.02] active:scale-[0.98]">
            Start for $1 →
          </a>
          <p className="mt-4 text-center text-xs text-text-muted">
            Enterprise? <a href="/contact" className="underline">Talk to us</a>
          </p>
        </div>
      </motion.div>
    </section>
  )
}
