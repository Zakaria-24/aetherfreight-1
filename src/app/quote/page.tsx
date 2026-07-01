'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Send, FileText } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const shipmentTypes = [
  'Air Freight',
  'Sea Freight',
  'Express Delivery',
  'Door-to-Door',
  'Customs Only',
]

export default function QuotePage() {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    shipmentType: '',
    originCountry: '',
    destinationCountry: '',
    weight: '',
    dimensions: '',
    cargoDescription: '',
    pickupDate: '',
    notes: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast.success('Quote request submitted! We\'ll contact you within 24 hours.')
      setForm({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        shipmentType: '',
        originCountry: '',
        destinationCountry: '',
        weight: '',
        dimensions: '',
        cargoDescription: '',
        pickupDate: '',
        notes: '',
      })
    }, 1000)
  }

  const inputClass =
    'w-full px-4 py-3 border border-slate-200 rounded-lg text-navy placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-electric/30 focus:border-electric transition-all text-sm'
  const labelClass = 'text-sm font-medium text-navy mb-1.5 block'

  return (
    <>
      {/* Hero */}
      <div className="bg-navy dot-grid relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy to-navy-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 text-center">
          <div className="inline-flex w-16 h-16 bg-gold/20 rounded-2xl items-center justify-center mb-5 mx-auto">
            <FileText size={32} className="text-gold" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Request a Free Quote</h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Fill in the details below and our team will get back to you within 24 hours with a
            competitive quote.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-slate-50 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8"
          >
            <motion.h2 variants={fadeInUp} className="text-xl font-bold text-navy mb-8">
              Shipment Details
            </motion.h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Row 1 */}
              <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Company Name</label>
                  <input
                    type="text"
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="Acme Corp"
                    className={inputClass}
                  />
                </div>
              </motion.div>

              {/* Row 2 */}
              <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Phone Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 555 000 0000"
                    className={inputClass}
                  />
                </div>
              </motion.div>

              {/* Shipment Type */}
              <motion.div variants={fadeInUp}>
                <label className={labelClass}>
                  Shipment Type <span className="text-red-400">*</span>
                </label>
                <select
                  name="shipmentType"
                  required
                  value={form.shipmentType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select shipment type...</option>
                  {shipmentTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </motion.div>

              {/* Row 3 */}
              <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    Origin Country <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="originCountry"
                    required
                    value={form.originCountry}
                    onChange={handleChange}
                    placeholder="e.g. United Arab Emirates"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    Destination Country <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="destinationCountry"
                    required
                    value={form.destinationCountry}
                    onChange={handleChange}
                    placeholder="e.g. United Kingdom"
                    className={inputClass}
                  />
                </div>
              </motion.div>

              {/* Row 4 */}
              <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Estimated Weight (kg)</label>
                  <input
                    type="text"
                    name="weight"
                    value={form.weight}
                    onChange={handleChange}
                    placeholder="e.g. 500"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Dimensions (L × W × H cm)</label>
                  <input
                    type="text"
                    name="dimensions"
                    value={form.dimensions}
                    onChange={handleChange}
                    placeholder="e.g. 100 × 80 × 60"
                    className={inputClass}
                  />
                </div>
              </motion.div>

              {/* Cargo Description */}
              <motion.div variants={fadeInUp}>
                <label className={labelClass}>
                  Cargo Description <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="cargoDescription"
                  required
                  value={form.cargoDescription}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Describe your cargo — type of goods, packaging, special handling requirements..."
                  className={`${inputClass} resize-none`}
                />
              </motion.div>

              {/* Pickup Date */}
              <motion.div variants={fadeInUp}>
                <label className={labelClass}>Preferred Pickup Date</label>
                <input
                  type="date"
                  name="pickupDate"
                  value={form.pickupDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </motion.div>

              {/* Notes */}
              <motion.div variants={fadeInUp}>
                <label className={labelClass}>Additional Notes</label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Any special requirements, preferred carriers, or other details..."
                  className={`${inputClass} resize-none`}
                />
              </motion.div>

              {/* Submit */}
              <motion.div variants={fadeInUp}>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 bg-electric text-white font-bold py-4 px-8 rounded-lg hover:bg-electric-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-electric/20 text-base"
                >
                  {loading ? (
                    'Submitting...'
                  ) : (
                    <>
                      <Send size={18} /> Submit Quote Request
                    </>
                  )}
                </button>
                <p className="text-center text-slate-400 text-xs mt-3">
                  We&apos;ll respond within 24 hours. No hidden fees or commitments.
                </p>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  )
}
