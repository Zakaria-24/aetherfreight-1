'use client'

import { motion } from 'framer-motion'
import { ClipboardList, PackageCheck, Plane, Home } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import { staggerContainerSlow, fadeInUp } from '@/lib/animations'

const steps = [
  {
    number: '01',
    icon: ClipboardList,
    title: 'Request a Quote',
    description:
      'Fill our simple form with your shipment details and destination. Takes under 2 minutes.',
  },
  {
    number: '02',
    icon: PackageCheck,
    title: 'We Plan & Confirm',
    description:
      'Our team creates the optimal route and confirms pricing within 24 hours — no surprises.',
  },
  {
    number: '03',
    icon: Plane,
    title: 'Cargo is Dispatched',
    description:
      'Your shipment is picked up and dispatched with real-time tracking enabled from day one.',
  },
  {
    number: '04',
    icon: Home,
    title: 'Delivered to Door',
    description:
      'Your cargo arrives safely at the destination with digital proof of delivery.',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
        >
          <SectionHeader
            label="How It Works"
            title="Simple Process,"
            titleHighlight="Professional Results"
            subtitle="From quote to delivery — a seamless 4-step experience designed around your cargo."
          />
        </motion.div>

        <motion.div
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
        >
          {/* Connector line (desktop only) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px border-t-2 border-dashed border-electric/30 z-0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              variants={fadeInUp}
              className="relative flex flex-col items-center text-center gap-4 z-10"
            >
              {/* Number circle */}
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-navy flex items-center justify-center shadow-lg shadow-navy/20 border-4 border-white">
                  <step.icon size={28} className="text-electric" />
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 bg-electric rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {i + 1}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-bold text-navy text-lg">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
