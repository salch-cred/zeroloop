import { Navbar }   from '@/components/layout/Navbar'
import { Hero }     from '@/components/sections/Hero'
import { Marquee }  from '@/components/ui/Marquee'
import { Features } from '@/components/sections/Features'
import { Pricing }  from '@/components/sections/Pricing'

export default function LandingPage() {
  return (
    <main className="bg-bg-base text-white min-h-screen">
      <Navbar />
      <Hero />
      <Marquee />
      <Features />
      <Pricing />
    </main>
  )
}
