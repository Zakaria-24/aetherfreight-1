'use client'

import { useState } from 'react'
import { Package } from 'lucide-react'
import { CONTAINER_TYPES, ORIGINS, SEA_DESTINATIONS } from '@/lib/rateData'
import { calculateSeaFCL } from '@/lib/calcUtils'
import type { ContainerType, RateResult } from '@/types/calculator'

const inputClass =
  'w-full px-4 py-3 border border-slate-200 rounded-lg text-navy placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-electric/30 focus:border-electric transition-all text-sm'
const labelClass = 'text-sm font-medium text-navy mb-1.5 block'

interface SeaFreightFCLFormProps {
  onCalculate: (result: RateResult) => void
  calculating: boolean
}

export default function SeaFreightFCLForm({ onCalculate, calculating }: SeaFreightFCLFormProps) {
  const [origin, setOrigin] = useState('Chittagong')
  const [destination, setDestination] = useState(SEA_DESTINATIONS[0])
  const [containerType, setContainerType] = useState<ContainerType>('20FT')
  const [commodity, setCommodity] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const result = calculateSeaFCL({ origin, destination, containerType, commodity })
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
            {SEA_DESTINATIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Container Type</label>
        <select
          value={containerType}
          onChange={(e) => setContainerType(e.target.value as ContainerType)}
          className={inputClass}
        >
          {CONTAINER_TYPES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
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
        <Package size={18} /> {calculating ? 'Calculating...' : 'Calculate Rate'}
      </button>
    </form>
  )
}
