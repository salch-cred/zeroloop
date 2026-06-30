'use client'
import { motion } from 'motion/react'
import { useRef } from 'react'
import { useInView } from 'motion/react'
import { fadeUp, stagger, cardHover } from '@/lib/animations'

const features = [
  { icon: '🦠', title: 'Workflow Immune System',   desc: 'Background AI monitors flows 24/7. Quarantines bad runs and proposes patches automatically.' },
  { icon: '🕰️', title: 'Time-Travel Debugger',     desc: 'Step through any past run node-by-node. Mutate inputs mid-replay. See alternate outcomes.' },
  { icon: '🥊', title: 'Adversarial Debate Nodes',  desc: '3 AI personas — Skeptic, Optimist, Devil\'s Advocate — argue, then synthesize stronger answers.' },
  { icon: '🌙', title: 'Workflow Dreaming',          desc: 'Overnight stress-tests with 1000s of synthetic edge cases. Morning Health Forecast included.' },
  { icon: '🔍', title: 'Flow Smell Detector',        desc: 'Linter catches broken patterns before you run: infinite loops, missing fallbacks, bad prompts.' },
  { icon: '♻️', title: 'Semantic Composting',        desc: 'Intermediate results cached by semantic similarity. Future flows reuse matching outputs.' },
]

export function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section ref={ref} className="px-6 md:px-12 py-32 max-w-7xl mx-auto">
      <motion.div variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
        className="text-center mb-16">
        <p className="text-xs text-accent uppercase tracking-widest mb-4">Never-done-before</p>
        <h2 className="text-h1 text-white">Features no competitor has.</h2>
        <p className="mt-4 text-text-secondary max-w-xl mx-auto">
          Every platform does nodes and triggers. Only Zeroloop ships the intelligence layer on top.
        </p>
      </motion.div>

      <motion.div variants={stagger} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f) => (
          <motion.div key={f.title} variants={fadeUp}
            whileHover={cardHover.hover as any}
            className="relative rounded-[16px] border border-white/[0.06] bg-bg-surface p-6 overflow-hidden cursor-default">
            <div className="absolute inset-0 bg-card-shine pointer-events-none" />
            <span className="text-2xl">{f.icon}</span>
            <h3 className="mt-4 text-white font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-text-secondary leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
