'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Check, DoorOpen, Package, Plane, Ship, Zap } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import Badge from '@/components/ui/Badge'
import { fadeInLeft, fadeInRight } from '@/lib/animations'

const features = [
  'Volumetric weight calculated automatically',
  'All major trade routes covered',
  'Instant estimate, no waiting',
]

const previewTabs = [
  { label: 'Air', icon: Plane, active: true },
  { label: 'Sea LCL', icon: Ship, active: false },
  { label: 'Sea FCL', icon: Package, active: false },
  { label: 'Express', icon: Zap, active: false },
  { label: 'D2D', icon: DoorOpen, active: false },
]

export default function CalculatorPreview() {
  return (
    <section className="bg-navy dot-grid py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy/90 to-navy-dark/90 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-col gap-6"
          >
            <Badge variant="gold" className="w-fit">
              ⚡ Instant Estimates
            </Badge>

            <SectionHeader
              title="Calculate Your Shipping Cost"
              titleHighlight="Instantly"
              subtitle="Enter your shipment details and get an estimated cost in seconds — for Air, Sea, Express, or Door-to-Door. No signup required."
              align="left"
              light
            />

            <div className="flex flex-col gap-3">
              {features.map((f) => (
                <div key={f} className="flex gap-3 items-center">
                  <div className="w-6 h-6 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center shrink-0">
                    <Check size={12} className="text-gold" />
                  </div>
                  <span className="text-slate-300 text-sm">{f}</span>
                </div>
              ))}
            </div>

            <Link
              href="/calculator"
              className="inline-flex items-center gap-2 bg-electric text-white font-bold px-6 py-3.5 rounded-lg hover:bg-electric-light transition-colors shadow-lg shadow-electric/25 w-fit"
            >
              Open Calculator <ArrowRight size={18} />
            </Link>
          </motion.div>

          {/* Right — Preview Card */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex justify-center lg:justify-end"
          >
            <div className="animate-float glass rounded-2xl w-full max-w-md shadow-2xl border border-white/10 overflow-hidden pointer-events-none select-none">
              {/* Tab bar */}
              <div className="flex bg-white/5 border-b border-white/10 overflow-x-auto">
                {previewTabs.map((tab) => (
                  <div
                    key={tab.label}
                    className={`flex items-center gap-1.5 px-4 py-3 text-xs font-semibold whitespace-nowrap ${
                      tab.active ? 'text-white border-b-2 border-electric' : 'text-slate-500'
                    }`}
                  >
                    <tab.icon size={13} />
                    {tab.label}
                  </div>
                ))}
              </div>

              {/* Fake form */}
              <div className="p-6 flex flex-col gap-3">
                <div className="h-9 rounded-lg bg-white/10 w-full" />
                <div className="h-9 rounded-lg bg-white/10 w-full" />
                <div className="grid grid-cols-3 gap-2">
                  <div className="h-9 rounded-lg bg-white/10" />
                  <div className="h-9 rounded-lg bg-white/10" />
                  <div className="h-9 rounded-lg bg-white/10" />
                </div>

                {/* Blurred demo result */}
                <div className="mt-2 rounded-xl bg-white/5 border border-white/10 p-4 blur-[2px]">
                  <div className="text-[10px] uppercase tracking-widest text-slate-400 mb-1">
                    Estimated Cost
                  </div>
                  <div className="text-2xl font-bold text-white">$320 – $380 USD</div>
                  <div className="text-xs text-slate-400 mt-1">Transit: 2–3 days</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
