'use client'

import { motion } from 'framer-motion'
import { fadeInUp } from '@/lib/animations'

const partners = [
  'DHL Partner',
  'FedEx Network',
  'MSC Lines',
  'Emirates SkyCargo',
  'Maersk Agent',
  'Qatar Airways Cargo',
]

export default function Partners() {
  const doubled = [...partners, ...partners]

  return (
    <section className="bg-navy py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center text-slate-400 text-xs font-semibold uppercase tracking-widest"
        >
          Trusted by Companies Worldwide
        </motion.p>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-navy to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-navy to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden">
          <div className="flex gap-16 marquee whitespace-nowrap">
            {doubled.map((partner, i) => (
              <div
                key={`${partner}-${i}`}
                className="flex items-center gap-2 text-white/40 hover:text-white/90 transition-colors duration-300 cursor-default shrink-0"
              >
                <div className="w-2 h-2 bg-electric/50 rounded-full" />
                <span className="text-sm font-semibold tracking-wide">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
