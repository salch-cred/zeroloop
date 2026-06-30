'use client'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <motion.nav
      initial= opacity: 0, y: -16 
      animate= opacity: 1, y: 0 
      transition= duration: 0.5, ease: 'easeOut' 
      className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between
        px-6 md:px-12 h-16 transition-all duration-300
        ${scrolled ? 'bg-[#080808]/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'}`}
    >
      <Link href="/" className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center">
          <span className="text-white text-xs font-bold">Z</span>
        </div>
        <span className="font-semibold text-white tracking-tight">Zeroloop</span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
        {['Features', 'Marketplace', 'Pricing', 'Docs'].map(link => (
          <Link key={link} href={`/${link.toLowerCase()}`}
            className="hover:text-white transition-colors">
            {link}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Link href="/login" className="text-sm text-text-secondary hover:text-white transition-colors">
          Log in
        </Link>
        <Link href="/signup"
          className="px-4 py-2 rounded-pill bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors">
          Start for $1 →
        </Link>
      </div>
    </motion.nav>
  )
}
