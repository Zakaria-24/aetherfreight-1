'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Plane, Ship, Package, CheckCircle2, Zap } from 'lucide-react'
import { staggerContainer, fadeInUp, fadeInRight } from '@/lib/animations'
import Badge from '@/components/ui/Badge'

const trackingSteps = [
  { label: 'Picked Up', location: 'Dubai, UAE', done: true },
  { label: 'In Transit', location: 'Istanbul, Turkey', done: true },
  { label: 'Customs Clearance', location: '', done: false, active: true },
  { label: 'Out for Delivery', location: '', done: false },
  { label: 'Delivered', location: '', done: false },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-navy dot-grid overflow-hidden">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy-dark pointer-events-none" />

      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-7"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp}>
              <Badge variant="glass">
                <Zap size={12} className="text-electric" />
                Trusted by 500+ Global Businesses
              </Badge>
            </motion.div>

            {/* H1 */}
            <motion.div variants={fadeInUp} className="flex flex-col gap-2">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
                Global Freight,
              </h1>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                <span className="text-white">Delivered with </span>
                <span className="text-electric">Precision.</span>
              </h1>
            </motion.div>

            {/* Subheading */}
            <motion.p
              variants={fadeInUp}
              className="text-lg text-slate-400 max-w-xl leading-relaxed"
            >
              AetherFreight connects your cargo to the world — Air, Sea, Express, and Door-to-Door.
              Fully managed. Real-time tracked. Zero hassle.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-electric text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-electric-light transition-colors shadow-lg shadow-electric/25"
              >
                Get a Free Quote <ArrowRight size={18} />
              </Link>
              <Link
                href="/tracking"
                className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-white/10 transition-colors"
              >
                Track Your Shipment
              </Link>
            </motion.div>

            {/* Trust Row */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-5 pt-2"
            >
              {[
                { icon: Plane, label: 'Air Freight' },
                { icon: Ship, label: 'Sea Freight' },
                { icon: Package, label: 'Door to Door' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-slate-400 text-sm">
                  <item.icon size={16} className="text-electric" />
                  {item.label}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Floating Tracking Card */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            className="flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="glass rounded-2xl p-6 w-full max-w-xs shadow-2xl"
            >
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 bg-electric/20 rounded-lg flex items-center justify-center">
                  <Package size={18} className="text-electric" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">Live Tracking</div>
                  <div className="text-white font-mono font-semibold text-sm">AEF-2024-8821</div>
                </div>
                <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-400">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  Live
                </span>
              </div>

              <div className="h-px bg-white/10 mb-5" />

              {/* Steps */}
              <div className="flex flex-col gap-3.5">
                {trackingSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="shrink-0 mt-0.5">
                      {step.done ? (
                        <CheckCircle2 size={16} className="text-emerald-400" />
                      ) : step.active ? (
                        <div className="w-4 h-4 rounded-full border-2 border-electric bg-electric/20 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 bg-electric rounded-full" />
                        </div>
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-600" />
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span
                        className={`text-sm font-medium ${
                          step.done
                            ? 'text-white'
                            : step.active
                            ? 'text-electric'
                            : 'text-slate-600'
                        }`}
                      >
                        {step.label}
                      </span>
                      {step.location && (
                        <span className="text-xs text-slate-500">{step.location}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
