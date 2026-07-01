'use client'

import { useMemo, useState } from 'react'
import { Zap } from 'lucide-react'
import { EXPRESS_DESTINATION_ZONES, EXPRESS_RATES, ORIGINS } from '@/lib/rateData'
import { calculateExpress } from '@/lib/calcUtils'
import type { RateResult } from '@/types/calculator'

const inputClass =
  'w-full px-4 py-3 border border-slate-200 rounded-lg text-navy placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-electric/30 focus:border-electric transition-all text-sm'
const labelClass = 'text-sm font-medium text-navy mb-1.5 block'

interface ExpressFormProps {
  onCalculate: (result: RateResult) => void
  calculating: boolean
}

export default function ExpressForm({ onCalculate, calculating }: ExpressFormProps) {
  const [zone, setZone] = useState(EXPRESS_DESTINATION_ZONES[0].value)
  const [pieces, setPieces] = useState(1)
  const [weight, setWeight] = useState(5)
  const [length, setLength] = useState(30)
  const [width, setWidth] = useState(30)
  const [height, setHeight] = useState(20)
  const [isDocument, setIsDocument] = useState(false)

  const volumetricWeight = useMemo(
    () => (length * width * height) / EXPRESS_RATES.volumetricDivisor,
    [length, width, height]
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const representativeCountry = EXPRESS_RATES.zones[zone][0]
    const result = calculateExpress({
      origin: ORIGINS[0],
      destination: representativeCountry,
      actualWeight: weight,
      length,
      width,
      height,
      isDocument,
      pieces,
    })
    onCalculate(result)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label className={labelClass}>Destination Zone</label>
        <select value={zone} onChange={(e) => setZone(e.target.value)} className={inputClass}>
          {EXPRESS_DESTINATION_ZONES.map((z) => (
            <option key={z.value} value={z.value}>
              {z.label}
            </option>
          ))}
        </select>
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
          <label className={labelClass}>Actual Weight per Piece (kg)</label>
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
          Volumetric: <span className="font-semibold text-electric">{volumetricWeight.toFixed(2)} kg</span> per
          piece
        </p>
      </div>

      <label className="flex items-center gap-2.5 text-sm text-navy font-medium select-none cursor-pointer">
        <input
          type="checkbox"
          checked={isDocument}
          onChange={(e) => setIsDocument(e.target.checked)}
          className="w-4 h-4 accent-electric"
        />
        This is a document shipment
      </label>

      <button
        type="submit"
        disabled={calculating}
        className="w-full inline-flex items-center justify-center gap-2 bg-electric text-white font-bold py-4 px-8 rounded-lg hover:bg-electric-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-electric/20 text-base"
      >
        <Zap size={18} /> {calculating ? 'Calculating...' : 'Calculate Rate'}
      </button>
    </form>
  )
}
