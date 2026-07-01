'use client'

import { motion } from 'framer-motion'
import { Globe, Package, MapPin, Star } from 'lucide-react'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { staggerContainer, fadeInUp } from '@/lib/animations'

const stats = [
  { icon: Globe, value: 500, suffix: '+', label: 'Global Clients' },
  { icon: Package, value: 50000, suffix: '+', label: 'Shipments Handled' },
  { icon: MapPin, value: 80, suffix: '+', label: 'Countries Covered' },
  { icon: Star, value: 99.2, suffix: '%', label: 'On-time Delivery', decimals: 1 },
]

export default function StatsBar() {
  return (
    <section className="bg-electric py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              className="flex flex-col items-center text-center gap-2"
            >
              <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center mb-1">
                <stat.icon size={22} className="text-white" />
              </div>
              <div className="text-4xl font-bold text-white">
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals ?? 0}
                />
              </div>
              <div className="text-blue-100 text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
