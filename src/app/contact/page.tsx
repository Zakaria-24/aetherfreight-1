'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { MapPin, Phone, Mail, MessageCircle, Clock, Send } from 'lucide-react'
import { fadeInLeft, fadeInRight, staggerContainer, fadeInUp } from '@/lib/animations'

const contactDetails = [
  {
    icon: MapPin,
    label: 'Head Office',
    value: 'Dhaka, Bangladesh',
    sub: 'Serving worldwide from the heart of South Asia',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+880 1XXX-XXXXXX',
    sub: 'Mon–Sat, 9AM–7PM GMT+6',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@aetherfreight.com',
    sub: 'We reply within 4 hours on business days',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Available 24/7',
    sub: 'Instant responses for urgent enquiries',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon–Sat: 9AM–7PM',
    sub: 'Emergency support available after hours',
  },
]

const subjects = [
  'General Enquiry',
  'Get a Quote',
  'Track a Shipment',
  'Customs Issue',
  'Partnership',
  'Other',
]

export default function ContactPage() {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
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
      toast.success('Message sent! We\'ll get back to you within 4 hours.')
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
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
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Have a shipment question or want to start a new freight project? We&apos;re here to help.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Info */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-4"
            >
              <motion.h2 variants={fadeInLeft} className="text-2xl font-bold text-navy mb-2">
                Contact Information
              </motion.h2>

              {contactDetails.map((item) => (
                <motion.div
                  key={item.label}
                  variants={fadeInLeft}
                  className="bg-white rounded-xl p-5 flex gap-4 items-start border border-slate-100 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-electric/10 flex items-center justify-center shrink-0">
                    <item.icon size={18} className="text-electric" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                      {item.label}
                    </div>
                    <div className="font-semibold text-navy text-sm">{item.value}</div>
                    <div className="text-slate-400 text-xs mt-0.5">{item.sub}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8"
            >
              <motion.h2 variants={fadeInRight} className="text-2xl font-bold text-navy mb-6">
                Send a Message
              </motion.h2>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>
                      Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 555 000 0000"
                      className={inputClass}
                    />
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className={labelClass}>
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={inputClass}
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className={labelClass}>Subject</label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select a subject...</option>
                    {subjects.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className={labelClass}>
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us about your freight requirements..."
                    className={`${inputClass} resize-none`}
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 bg-electric text-white font-bold py-4 px-8 rounded-lg hover:bg-electric-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-electric/20"
                  >
                    {loading ? (
                      'Sending...'
                    ) : (
                      <>
                        <Send size={18} /> Send Message
                      </>
                    )}
                  </button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  )
}
