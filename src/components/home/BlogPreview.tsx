'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Calendar, Tag } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import Badge from '@/components/ui/Badge'
import { staggerContainer, fadeInUp } from '@/lib/animations'

const posts = [
  {
    category: 'Air Freight',
    date: 'June 2026',
    title: 'How to Cut Air Freight Costs Without Sacrificing Speed',
    excerpt:
      'Discover the strategies top importers use to reduce air freight costs by up to 30% while maintaining tight delivery windows.',
    gradient: 'from-navy to-electric',
  },
  {
    category: 'Customs',
    date: 'May 2026',
    title: '5 Common Customs Mistakes That Delay Your Shipments',
    excerpt:
      'Avoid these costly errors that cause unnecessary delays and fines at customs — and learn how to fix them fast.',
    gradient: 'from-navy-dark to-navy-light',
  },
  {
    category: 'Sea Freight',
    date: 'May 2026',
    title: 'FCL vs LCL: Which Option is Right for Your Business?',
    excerpt:
      'A complete breakdown of Full Container Load vs Less than Container Load shipping — with cost comparisons.',
    gradient: 'from-electric to-navy',
  },
]

export default function BlogPreview() {
  return (
    <section id="blog" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
        >
          <SectionHeader
            label="Latest Insights"
            title="Freight & Logistics"
            titleHighlight="Knowledge Hub"
            subtitle="Stay ahead with expert advice on shipping, customs, and global trade logistics."
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {posts.map((post) => (
            <motion.div
              key={post.title}
              variants={fadeInUp}
              className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
            >
              {/* Image placeholder */}
              <div
                className={`h-44 bg-gradient-to-br ${post.gradient} relative flex items-end p-5`}
              >
                {/* TODO: Replace with actual image */}
                <Badge variant="glass">{post.category}</Badge>
              </div>

              <div className="p-6 flex flex-col gap-3">
                <div className="flex items-center gap-3 text-slate-400 text-xs">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Tag size={12} />
                    {post.category}
                  </span>
                </div>

                <h3 className="font-bold text-navy leading-snug group-hover:text-electric transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{post.excerpt}</p>

                <Link
                  href="#"
                  className="inline-flex items-center gap-1.5 text-electric text-sm font-medium mt-1 group-hover:gap-2.5 transition-all"
                >
                  Read More <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
