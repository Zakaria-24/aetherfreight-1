import type { Metadata } from 'next'
import Link from 'next/link'
import { BarChart3, Lock, MessageCircle } from 'lucide-react'
import ShippingCalculator from '@/components/calculator/ShippingCalculator'

export const metadata: Metadata = {
  title: 'Shipping Rate Calculator | AetherFreight',
  description:
    'Get an instant estimated cost for Air Freight, Sea Freight (LCL/FCL), Express, and Door-to-Door shipments.',
}

const infoCards = [
  {
    icon: BarChart3,
    title: 'Rates Updated Regularly',
    description: 'Our rates reflect current market conditions across major trade routes.',
  },
  {
    icon: Lock,
    title: 'Your Data is Safe',
    description: "We don't store calculator inputs — everything stays in your browser.",
  },
  {
    icon: MessageCircle,
    title: 'Need Help?',
    description: 'WhatsApp our team any time for a custom quote tailored to your cargo.',
  },
]

export default function CalculatorPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-navy dot-grid relative overflow-hidden h-48 flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-navy to-navy-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">Calculator</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Instant Shipping Rate Calculator
          </h1>
          <p className="text-slate-400 max-w-xl">
            Get an estimated cost for your shipment in seconds.
          </p>
        </div>
      </div>

      {/* Calculator */}
      <div className="bg-slate-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ShippingCalculator />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {infoCards.map((card) => (
              <div
                key={card.title}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-3"
              >
                <div className="w-11 h-11 rounded-lg bg-electric/10 flex items-center justify-center text-electric">
                  <card.icon size={20} />
                </div>
                <h3 className="font-semibold text-navy">{card.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
