'use client'
import { motion } from 'motion/react'

const items = [
  '⚡ Ask AI Node', '🌐 Web Scraper', '🔀 Conditional', '♾️ Loop Mode',
  '🥊 Debate Node', '📧 Send Email', '🐍 Python Sandbox', '🔗 MCP Hub',
  '🔍 Flow Linter', '🦠 Immune System', '🕰️ Time-Travel', '🌡️ IoT Triggers',
]

export function Marquee() {
  return (
    <div className="py-10 overflow-hidden border-y border-white/5 bg-bg-elevated">
      <motion.div
        animate= x: ['0%', '-50%'] 
        transition= duration: 25, repeat: Infinity, ease: 'linear' 
        className="flex gap-8 whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i}
            className="text-sm text-text-muted px-4 py-2 rounded-pill border border-white/5 bg-bg-surface">
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
