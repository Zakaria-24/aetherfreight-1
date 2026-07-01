'use client'

import { useState } from 'react'
import { DoorOpen, Info } from 'lucide-react'
import { D2D_DESTINATIONS, INCOTERMS, INCOTERMS_INFO, ORIGINS } from '@/lib/rateData'
import { calculateD2D } from '@/lib/calcUtils'
import type { IncotermsType, RateResult } from '@/types/calculator'

const inputClass =
  'w-full px-4 py-3 border border-slate-200 rounded-lg text-navy placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-electric/30 focus:border-electric transition-all text-sm'
const labelClass = 'text-sm font-medium text-navy mb-1.5 block'

interface D2DFormProps {
  onCalculate: (result: RateResult) => void
  calculating: boolean
}

export default function D2DForm({ onCalculate, calculating }: D2DFormProps) {
  const [origin, setOrigin] = useState(ORIGINS[0])
  const [destination, setDestination] = useState(D2D_DESTINATIONS[0])
  const [weight, setWeight] = useState(100)
  const [cbm, setCbm] = useState(1)
  const [incoterms, setIncoterms] = useState<IncotermsType>('DAP')
  const [commodity, setCommodity] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const result = calculateD2D({
      origin,
      destination,
      weightKg: weight,
      cbm,
      incoterms,
      commodity,
    })
    onCalculate(result)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Origin</label>
          <select value={origin} onChange={(e) => setOrigin(e.target.value)} className={inputClass}>
            {ORIGINS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Destination</label>
          <select value={destination} onChange={(e) => setDestination(e.target.value)} className={inputClass}>
            {D2D_DESTINATIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Total Weight (kg)</label>
          <input
            type="number"
            min={0.1}
            step={0.1}
            value={weight}
            onChange={(e) => setWeight(Math.max(0, Number(e.target.value)))}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Total Volume (CBM)</label>
          <input
            type="number"
            min={0.01}
            step={0.01}
            value={cbm}
            onChange={(e) => setCbm(Math.max(0, Number(e.target.value)))}
            className={inputClass}
          />
          <p className="text-xs text-slate-400 mt-1.5">1 CBM = 100cm × 100cm × 100cm</p>
        </div>
      </div>

      <div>
        <label className={labelClass}>Incoterms</label>
        <select
          value={incoterms}
          onChange={(e) => setIncoterms(e.target.value as IncotermsType)}
          className={inputClass}
        >
          {INCOTERMS.map((term) => (
            <option key={term} value={term}>
              {term}
            </option>
          ))}
        </select>
        <p className="flex items-start gap-1.5 text-xs text-slate-400 mt-2">
          <Info size={13} className="shrink-0 mt-0.5" />
          {INCOTERMS_INFO[incoterms]}
        </p>
      </div>

      <div>
        <label className={labelClass}>Commodity (optional)</label>
        <input
          type="text"
          value={commodity}
          onChange={(e) => setCommodity(e.target.value)}
          placeholder="e.g. Garments, Electronics"
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={calculating}
        className="w-full inline-flex items-center justify-center gap-2 bg-electric text-white font-bold py-4 px-8 rounded-lg hover:bg-electric-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-electric/20 text-base"
      >
        <DoorOpen size={18} /> {calculating ? 'Calculating...' : 'Calculate Rate'}
      </button>
    </form>
  )
}
