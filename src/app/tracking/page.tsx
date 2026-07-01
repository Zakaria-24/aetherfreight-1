import type { Metadata } from 'next'
import TrackingForm from '@/components/tracking/TrackingForm'
import { Package } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Track Your Shipment | AetherFreight',
  description:
    'Track your AetherFreight shipment in real-time. Enter your tracking number for live updates.',
}

export default function TrackingPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-navy dot-grid relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy to-navy-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 text-center">
          <div className="inline-flex w-16 h-16 bg-electric/20 rounded-2xl items-center justify-center mb-5 mx-auto">
            <Package size={32} className="text-electric" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Track Your Shipment
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Enter your AetherFreight tracking number to get real-time updates on your cargo.
          </p>
        </div>
      </div>

      {/* Tracking Form */}
      <div className="bg-slate-50 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
            <h2 className="text-xl font-bold text-navy mb-6">Enter Tracking Number</h2>
            <TrackingForm />
          </div>

          {/* Help text */}
          <div className="mt-8 bg-electric/5 border border-electric/15 rounded-xl p-5 text-sm text-slate-500">
            <strong className="text-navy">Need help?</strong> Your tracking number was provided in
            your shipment confirmation email. It starts with <code className="text-electric font-mono">AEF-</code> followed by the year and order number.
            Contact us at{' '}
            <span className="text-electric">info@aetherfreight.com</span> if you have trouble
            locating your tracking number.
          </div>
        </div>
      </div>
    </>
  )
}
