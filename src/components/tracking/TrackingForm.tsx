'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, CheckCircle2, Circle, Loader2 } from 'lucide-react'
import { fadeInUp } from '@/lib/animations'

const trackingEvents = [
  { label: 'Order Received', location: 'Dubai, UAE', date: 'Jun 15, 2026, 09:00 AM', done: true },
  { label: 'Cargo Picked Up', location: 'Dubai, UAE', date: 'Jun 15, 2026, 02:00 PM', done: true },
  { label: 'Departed Origin', location: 'Dubai Airport', date: 'Jun 16, 2026, 11:30 PM', done: true },
  { label: 'In Transit', location: 'Istanbul, Turkey', date: 'Jun 17, 2026, 08:00 AM', done: true },
  { label: 'Customs Clearance', location: '', date: 'Jun 18, 2026 (In Progress)', done: false, active: true },
  { label: 'Out for Delivery', location: '', date: 'Pending', done: false },
  { label: 'Delivered', location: '', date: 'Pending', done: false },
]

export default function TrackingForm() {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(false)
  const [searched, setSearched] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!trackingNumber.trim()) return
    setLoading(true)
    setResult(false)
    setTimeout(() => {
      setLoading(false)
      setResult(true)
      setSearched(trackingNumber.trim() || 'AEF-2024-8821')
    }, 1200)
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            placeholder="Enter your tracking number (e.g. AEF-2024-8821)"
            className="w-full pl-11 pr-4 py-4 border border-slate-200 rounded-lg text-navy placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-electric/30 focus:border-electric transition-all"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 bg-electric text-white font-semibold px-8 py-4 rounded-lg hover:bg-electric-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-electric/20"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Tracking...
            </>
          ) : (
            <>
              <Search size={18} /> Track Shipment
            </>
          )}
        </button>
      </form>

      {/* Result */}
      <AnimatePresence>
        {result && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -20 }}
            className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden"
          >
            {/* Result Header */}
            <div className="bg-navy px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Tracking Number</div>
                <div className="text-white font-mono font-bold text-lg">{searched}</div>
              </div>
              <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 text-amber-300 px-4 py-2 rounded-lg text-sm font-semibold">
                <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                IN TRANSIT
              </div>
            </div>

            {/* Timeline */}
            <div className="p-6">
              <h3 className="text-navy font-semibold mb-5">Shipment Timeline</h3>
              <div className="flex flex-col gap-0">
                {trackingEvents.map((event, i) => (
                  <div key={i} className="flex gap-4">
                    {/* Icon + line */}
                    <div className="flex flex-col items-center">
                      <div className="shrink-0 mt-1">
                        {event.done ? (
                          <CheckCircle2 size={20} className="text-emerald-500" />
                        ) : event.active ? (
                          <div className="w-5 h-5 rounded-full border-2 border-electric bg-electric/10 flex items-center justify-center">
                            <div className="w-2 h-2 bg-electric rounded-full animate-pulse" />
                          </div>
                        ) : (
                          <Circle size={20} className="text-slate-300" />
                        )}
                      </div>
                      {i < trackingEvents.length - 1 && (
                        <div className={`w-px flex-1 my-1 ${event.done ? 'bg-emerald-200' : 'bg-slate-100'}`} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="pb-5">
                      <div
                        className={`font-semibold text-sm ${
                          event.done
                            ? 'text-navy'
                            : event.active
                            ? 'text-electric'
                            : 'text-slate-400'
                        }`}
                      >
                        {event.label}
                      </div>
                      {event.location && (
                        <div className="text-slate-400 text-xs mt-0.5">{event.location}</div>
                      )}
                      <div
                        className={`text-xs mt-0.5 ${
                          event.active ? 'text-electric font-medium' : 'text-slate-400'
                        }`}
                      >
                        {event.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
