'use client'

import { useMemo, useState } from 'react'
import { Ship } from 'lucide-react'
import { ORIGINS, SEA_DESTINATIONS } from '@/lib/rateData'
import { calculateSeaLCL } from '@/lib/calcUtils'
import type { RateResult } from '@/types/calculator'

const inputClass =
  'w-full px-4 py-3 border border-slate-200 rounded-lg text-navy placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-electric/30 focus:border-electric transition-all text-sm'
const labelClass = 'text-sm font-medium text-navy mb-1.5 block'

interface SeaFreightLCLFormProps {
  onCalculate: (result: RateResult) => void
  calculating: boolean
}

export default function SeaFreightLCLForm({ onCalculate, calculating }: SeaFreightLCLFormProps) {
  const [origin, setOrigin] = useState('Chittagong')
  const [destination, setDestination] = useState(SEA_DESTINATIONS[0])
  const [pieces, setPieces] = useState(1)
  const [weight, setWeight] = useState(200)
  const [length, setLength] = useState(100)
  const [width, setWidth] = useState(100)
  const [height, setHeight] = useState(100)

  const totalCBM = useMemo(
    () => ((length * width * height) / 1000000) * pieces,
    [length, width, height, pieces]
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const result = calculateSeaLCL({
      origin,
      destination,
      weightKg: weight,
      lengthCm: length,
      widthCm: width,
      heightCm: height,
      pieces,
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
            {SEA_DESTINATIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Number of Pieces</label>
          <input
            type="number"
            min={1}
            value={pieces}
            onChange={(e) => setPieces(Math.max(1, Number(e.target.value)))}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Weight per Piece (kg)</label>
          <input
            type="number"
            min={0.1}
            step={0.1}
            value={weight}
            onChange={(e) => setWeight(Math.max(0, Number(e.target.value)))}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Dimensions per Piece (cm)</label>
        <div className="grid grid-cols-3 gap-4">
          <input
            type="number"
            min={1}
            value={length}
            onChange={(e) => setLength(Math.max(1, Number(e.target.value)))}
            placeholder="Length"
            className={inputClass}
          />
          <input
            type="number"
            min={1}
            value={width}
            onChange={(e) => setWidth(Math.max(1, Number(e.target.value)))}
            placeholder="Width"
            className={inputClass}
          />
          <input
            type="number"
            min={1}
            value={height}
            onChange={(e) => setHeight(Math.max(1, Number(e.target.value)))}
            placeholder="Height"
            className={inputClass}
          />
        </div>
        <p className="text-xs text-slate-400 mt-2">
          Total CBM: <span className="font-semibold text-electric">{totalCBM.toFixed(3)} CBM</span>
        </p>
      </div>

      <button
        type="submit"
        disabled={calculating}
        className="w-full inline-flex items-center justify-center gap-2 bg-electric text-white font-bold py-4 px-8 rounded-lg hover:bg-electric-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-electric/20 text-base"
      >
        <Ship size={18} /> {calculating ? 'Calculating...' : 'Calculate Rate'}
      </button>
    </form>
  )
}
