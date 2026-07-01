'use client'

import { motion } from 'framer-motion'
import { MapPin, TrendingUp, AlertTriangle, Star, Check } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import { fadeInLeft, fadeInRight } from '@/lib/animations'

const features = [
  {
    title: 'Real-Time Tracking',
    desc: 'Track every shipment live from pickup to delivery with GPS-level precision.',
  },
  {
    title: 'Dedicated Account Manager',
    desc: 'One point of contact for all your logistics needs — always reachable.',
  },
  {
    title: 'Global Network',
    desc: '80+ country coverage with trusted local partners in every region.',
  },
  {
    title: 'Competitive Rates',
    desc: 'Best market rates with full cost transparency and no hidden fees.',
  },
  {
    title: '24/7 Support',
    desc: 'Round-the-clock support via WhatsApp, Email, and Phone.',
  },
]

const dashboardStats = [
  { label: 'Active Shipments', value: '142', change: '↑ 12%', color: 'text-emerald-400', icon: TrendingUp },
  { label: 'Delivered Today', value: '38', change: '✓', color: 'text-emerald-400', icon: null },
  { label: 'Pending Customs', value: '7', change: '⚠', color: 'text-gold', icon: AlertTriangle },
  { label: 'Client Satisfaction', value: '99%', change: '⭐', color: 'text-gold', icon: Star },
]

export default function WhyUs() {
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
            className="flex flex-col gap-8"
          >
            <SectionHeader
              label="Why Choose Us"
              title="Why"
              titleHighlight="AetherFreight?"
              subtitle="We go beyond moving cargo — we deliver peace of mind."
              align="left"
              light
            />

            <div className="flex flex-col gap-5">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4 items-start">
                  <div className="w-7 h-7 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={13} className="text-gold" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm mb-0.5">{f.title}</div>
                    <div className="text-slate-400 text-sm leading-relaxed">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Dashboard Card */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex justify-center lg:justify-end"
          >
            <div className="glass rounded-2xl p-7 w-full max-w-sm shadow-2xl border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 bg-electric/20 rounded-lg flex items-center justify-center">
                  <TrendingUp size={18} className="text-electric" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Shipment Dashboard</div>
                  <div className="text-slate-400 text-xs">Live Overview</div>
                </div>
                <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-400">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  Live
                </span>
              </div>

              <div className="h-px bg-white/10 mb-6" />

              <div className="grid grid-cols-2 gap-4 mb-6">
                {dashboardStats.map((stat) => (
                  <div key={stat.label} className="bg-white/5 rounded-xl p-4 flex flex-col gap-1">
                    <div className="text-slate-400 text-xs">{stat.label}</div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold text-xl">{stat.value}</span>
                      <span className={`text-xs font-medium ${stat.color}`}>{stat.change}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">On-Time Delivery Rate</span>
                  <span className="text-white font-semibold">87%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-electric to-electric-light h-2 rounded-full"
                    style={{ width: '87%' }}
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                <MapPin size={14} className="text-emerald-400 shrink-0" />
                <span className="text-xs text-emerald-400">
                  3 shipments arrived in the last hour
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
