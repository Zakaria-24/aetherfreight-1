'use client'

import { motion } from 'framer-motion'
import { Plane, Ship, Truck, Stamp, Warehouse, Zap } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import ServiceCard from '@/components/ui/ServiceCard'
import { staggerContainer, fadeInUp } from '@/lib/animations'

const services = [
  {
    icon: <Plane size={22} />,
    title: 'Air Freight',
    description:
      'Fast, reliable air cargo services for time-sensitive shipments worldwide. Real-time tracking on every flight.',
  },
  {
    icon: <Ship size={22} />,
    title: 'Sea Freight',
    description:
      'Cost-effective ocean freight for large volume cargo with full container (FCL) and LCL options.',
  },
  {
    icon: <Truck size={22} />,
    title: 'Door-to-Door',
    description:
      'Complete pickup to delivery service — we handle everything from origin to destination seamlessly.',
  },
  {
    icon: <Stamp size={22} />,
    title: 'Customs Clearance',
    description:
      'Expert customs documentation and clearance services to avoid costly delays at international borders.',
  },
  {
    icon: <Warehouse size={22} />,
    title: 'Warehousing',
    description:
      'Secure storage facilities with inventory management, fulfillment, and distribution services.',
  },
  {
    icon: <Zap size={22} />,
    title: 'Express Delivery',
    description:
      'Priority express shipping for urgent documents and small parcels globally — delivered next day.',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
        >
          <SectionHeader
            label="Our Services"
            title="End-to-End Freight"
            titleHighlight="Solutions"
            subtitle="From single parcels to full container loads — we cover every freight need with global reach and local expertise."
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={fadeInUp}>
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
