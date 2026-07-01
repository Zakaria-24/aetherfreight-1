'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { AlertTriangle, CheckCircle, Clock, MessageCircle, Plane, Ship, Package, Zap, DoorOpen } from 'lucide-react'
import type { RateResult as RateResultType } from '@/types/calculator'
import { fadeInDown, staggerContainerFast, fadeInUp } from '@/lib/animations'

const SHIPMENT_META: Record<
  RateResultType['shipmentType'],
  { label: string; icon: typeof Plane }
> = {
  air: { label: 'Air Freight Estimate', icon: Plane },
  'sea-lcl': { label: 'Sea Freight (LCL) Estimate', icon: Ship },
  'sea-fcl': { label: 'Sea Freight (FCL) Estimate', icon: Package },
  express: { label: 'Express Delivery Estimate', icon: Zap },
  d2d: { label: 'Door-to-Door Estimate', icon: DoorOpen },
}

interface RateResultProps {
  result: RateResultType
}

export default function RateResult({ result }: RateResultProps) {
  const meta = SHIPMENT_META[result.shipmentType]
  const Icon = meta.icon
  const hasEstimate = result.estimatedCost.max > 0

  const whatsappMessage = encodeURIComponent(
    `Hi, I used the shipping calculator and need a confirmed quote for ${meta.label.replace(' Estimate', '')} from ${result.origin ?? 'N/A'} to ${result.destination ?? 'N/A'}.`
  )

  return (
    <motion.div
      variants={fadeInDown}
      initial="hidden"
      animate="visible"
      className="mt-8 rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
    >
      {/* Header */}
      <div className="blue-gradient bg-gradient-to-r from-electric to-electric-light px-6 py-5 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/15 rounded-lg flex items-center justify-center">
            <Icon size={20} className="text-white" />
          </div>
          <div>
            <div className="text-white font-bold text-lg">{meta.label}</div>
            {result.origin && result.destination && (
              <div className="text-blue-100 text-sm">
                {result.origin} → {result.destination}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 flex flex-col gap-6">
        {hasEstimate ? (
          <>
            {/* Estimate Range */}
            <div className="text-center py-4">
              <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">
                Estimated Cost
              </div>
              <div className="text-4xl md:text-5xl font-bold text-navy">
                ${result.estimatedCost.min.toLocaleString()} – ${result.estimatedCost.max.toLocaleString()}{' '}
                <span className="text-2xl text-slate-400 font-semibold">USD</span>
              </div>
            </div>

            {/* Transit badge */}
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2 bg-gold/10 text-gold border border-gold/20 px-4 py-2 rounded-full text-sm font-semibold">
                <Clock size={15} /> Transit: {result.transitTime}
              </span>
            </div>

            {/* Breakdown */}
            <motion.div
              variants={staggerContainerFast}
              initial="hidden"
              animate="visible"
              className="rounded-xl border border-slate-100 overflow-hidden"
            >
              {result.breakdown.map((item, i) => (
                <motion.div
                  key={item.label}
                  variants={fadeInUp}
                  className={`flex items-center justify-between px-4 py-3 text-sm ${
                    i % 2 === 0 ? 'bg-slate-50' : 'bg-white'
                  }`}
                >
                  <div>
                    <div className="text-slate-600 font-medium">{item.label}</div>
                    {item.note && <div className="text-slate-400 text-xs">{item.note}</div>}
                  </div>
                  <div className="text-navy font-semibold">{item.value}</div>
                </motion.div>
              ))}
            </motion.div>
          </>
        ) : (
          <div className="text-center py-6 text-slate-500 text-sm">
            We don&apos;t have a demo rate for this exact route yet — request a quote below and our team
            will get you a confirmed price.
          </div>
        )}

        {/* Disclaimer */}
        <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <AlertTriangle size={18} className="text-amber-500 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700 leading-relaxed">{result.disclaimer}</p>
        </div>

        {/* CTA */}
        <div className="bg-navy dot-grid rounded-xl p-6 text-center flex flex-col items-center gap-4">
          <div className="text-white font-bold text-lg">Want a confirmed price?</div>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href={`/quote?type=${result.shipmentType}`}
              className="inline-flex items-center gap-2 bg-gold text-navy font-bold px-5 py-3 rounded-lg hover:bg-gold-light transition-colors shadow-lg shadow-gold/20"
            >
              <CheckCircle size={18} /> Get Exact Quote
            </Link>
            <a
              href={`https://wa.me/8801XXXXXXXXX?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 text-white font-bold px-5 py-3 rounded-lg hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/20"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
          <p className="text-slate-400 text-xs">Our team responds within 24 hours.</p>
        </div>
      </div>
    </motion.div>
  )
}
