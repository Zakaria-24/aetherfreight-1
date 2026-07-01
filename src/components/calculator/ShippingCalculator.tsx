'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { DoorOpen, Package, Plane, Ship, Zap } from 'lucide-react'
import type { RateResult as RateResultType, ShipmentType } from '@/types/calculator'
import AirFreightForm from '@/components/calculator/AirFreightForm'
import SeaFreightLCLForm from '@/components/calculator/SeaFreightLCLForm'
import SeaFreightFCLForm from '@/components/calculator/SeaFreightFCLForm'
import ExpressForm from '@/components/calculator/ExpressForm'
import D2DForm from '@/components/calculator/D2DForm'
import RateResult from '@/components/calculator/RateResult'

const TABS: { value: ShipmentType; label: string; icon: typeof Plane }[] = [
  { value: 'air', label: 'Air Freight', icon: Plane },
  { value: 'sea-lcl', label: 'Sea Freight (LCL)', icon: Ship },
  { value: 'sea-fcl', label: 'Sea Freight (FCL)', icon: Package },
  { value: 'express', label: 'Express', icon: Zap },
  { value: 'd2d', label: 'Door-to-Door', icon: DoorOpen },
]

export default function ShippingCalculator() {
  const [activeTab, setActiveTab] = useState<ShipmentType>('air')
  const [result, setResult] = useState<RateResultType | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const handleTabChange = (tab: ShipmentType) => {
    setActiveTab(tab)
    setResult(null)
  }

  const handleCalculate = (rateResult: RateResultType) => {
    setIsCalculating(true)
    setResult(null)
    setTimeout(() => {
      setResult(rateResult)
      setIsCalculating(false)
    }, 800)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Tab Bar */}
      <div className="bg-navy overflow-x-auto">
        <div className="flex min-w-max">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.value
            return (
              <button
                key={tab.value}
                onClick={() => handleTabChange(tab.value)}
                className={`relative flex items-center gap-2 px-6 py-4 text-sm font-semibold whitespace-nowrap transition-colors ${
                  active ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon size={16} />
                {tab.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-electric" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Form Area */}
      <div className="p-6 md:p-8">
        {activeTab === 'air' && <AirFreightForm onCalculate={handleCalculate} calculating={isCalculating} />}
        {activeTab === 'sea-lcl' && (
          <SeaFreightLCLForm onCalculate={handleCalculate} calculating={isCalculating} />
        )}
        {activeTab === 'sea-fcl' && (
          <SeaFreightFCLForm onCalculate={handleCalculate} calculating={isCalculating} />
        )}
        {activeTab === 'express' && <ExpressForm onCalculate={handleCalculate} calculating={isCalculating} />}
        {activeTab === 'd2d' && <D2DForm onCalculate={handleCalculate} calculating={isCalculating} />}

        <AnimatePresence mode="wait">
          {result && <RateResult key={JSON.stringify(result)} result={result} />}
        </AnimatePresence>
      </div>
    </div>
  )
}
