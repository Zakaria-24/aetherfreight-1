'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, MessageSquare } from 'lucide-react'
import { scaleIn } from '@/lib/animations'

export default function CTABanner() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="bg-gradient-to-r from-electric to-blue-700 rounded-2xl p-12 md:p-16 text-center relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col items-center gap-6 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Ready to Ship Smarter?
            </h2>
            <p className="text-blue-100 text-lg max-w-xl">
              Get a free quote in under 24 hours. No hidden fees. No surprises.
              Just world-class freight, delivered.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-white text-navy font-bold px-7 py-3.5 rounded-lg hover:bg-blue-50 transition-colors shadow-lg shadow-black/10"
              >
                Get Free Quote <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border-2 border-white/50 text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-white/10 hover:border-white transition-all"
              >
                <MessageSquare size={18} /> Talk to an Expert
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
