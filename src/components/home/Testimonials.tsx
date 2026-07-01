'use client'

import { motion } from 'framer-motion'
import SectionHeader from '@/components/ui/SectionHeader'
import TestimonialCard from '@/components/ui/TestimonialCard'
import { staggerContainer, fadeInUp } from '@/lib/animations'

const testimonials = [
  {
    quote:
      'AetherFreight completely transformed how we handle our imports from China. The real-time tracking and dedicated support is unmatched in this industry.',
    name: 'Karim Al-Rashid',
    title: 'CEO',
    company: 'Gulf Trading Co.',
    initials: 'KA',
    rating: 5,
  },
  {
    quote:
      'We switched from our old provider and the difference is night and day. Faster, cheaper, and an incredibly professional team that actually cares.',
    name: 'Sarah Mitchell',
    title: 'Operations Director',
    company: 'EuroGoods Ltd.',
    initials: 'SM',
    rating: 5,
  },
  {
    quote:
      'Their customs clearance expertise saved us from a major delay that would have cost us tens of thousands. Highly recommend AetherFreight for any international cargo.',
    name: 'Tanvir Ahmed',
    title: 'Managing Director',
    company: 'BD Exports',
    initials: 'TA',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="bg-slate-100 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
        >
          <SectionHeader
            label="Client Testimonials"
            title="What Our"
            titleHighlight="Clients Say"
            subtitle="Don't just take our word for it — here's what businesses worldwide say about working with AetherFreight."
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t) => (
            <motion.div key={t.name} variants={fadeInUp}>
              <TestimonialCard {...t} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
