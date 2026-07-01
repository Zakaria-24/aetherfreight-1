'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface ServiceCardProps {
  icon: ReactNode
  title: string
  description: string
  href?: string
}

export default function ServiceCard({ icon, title, description, href = '/services' }: ServiceCardProps) {
  return (
    <motion.div
      className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-4 group cursor-pointer"
      whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.1)', borderColor: '#2563EB' }}
      transition={{ duration: 0.2 }}
    >
      <div className="w-12 h-12 rounded-lg bg-electric/10 flex items-center justify-center text-electric">
        {icon}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-navy">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 text-electric text-sm font-medium mt-auto group-hover:gap-2.5 transition-all"
      >
        Learn More <ArrowRight size={14} />
      </Link>
    </motion.div>
  )
}
