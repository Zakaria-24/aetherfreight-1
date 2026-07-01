import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Plane,
  Ship,
  Truck,
  Stamp,
  Warehouse,
  Zap,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import Badge from '@/components/ui/Badge'

export const metadata: Metadata = {
  title: 'Services | AetherFreight',
  description:
    'AetherFreight offers air freight, sea freight, door-to-door delivery, customs clearance, warehousing, and express delivery services worldwide.',
}

const services = [
  {
    icon: Plane,
    title: 'Air Freight',
    badge: 'Fastest Option',
    badgeVariant: 'gold' as const,
    description:
      'When time is critical, our air freight services connect your cargo to destinations worldwide in the shortest possible timeframe. We have established partnerships with 40+ airlines to secure priority cargo space.',
    features: [
      'Priority cargo booking on 40+ airlines',
      'Door-to-airport and airport-to-door options',
      'Dangerous goods handling (IATA certified)',
      'Real-time flight tracking',
      'Same-day collection available',
      'Consolidated air cargo (LCL air)',
    ],
    gradient: 'from-electric to-blue-700',
  },
  {
    icon: Ship,
    title: 'Sea Freight',
    badge: 'Most Economical',
    badgeVariant: 'green' as const,
    description:
      'Our ocean freight services offer the most cost-effective solution for large cargo volumes. With FCL and LCL options, we optimize your container space for maximum value.',
    features: [
      'Full Container Load (FCL) & LCL',
      'Weekly sailings on major trade lanes',
      'Reefer containers for perishables',
      'Hazardous cargo expertise',
      'Port-to-port and door-to-door',
      'Charter vessel options for oversized cargo',
    ],
    gradient: 'from-navy to-navy-light',
  },
  {
    icon: Truck,
    title: 'Door-to-Door',
    badge: 'Full Service',
    badgeVariant: 'blue' as const,
    description:
      'Our door-to-door service is the complete logistics solution — from collection at your warehouse to delivery at the final destination, with everything handled in between.',
    features: [
      'Origin pickup and packing assistance',
      'Customs clearance at both ends',
      'Last-mile delivery included',
      'Single point of contact throughout',
      'Proof of delivery documentation',
      'Insurance options available',
    ],
    gradient: 'from-slate-700 to-slate-900',
  },
  {
    icon: Stamp,
    title: 'Customs Clearance',
    badge: 'Expert Brokers',
    badgeVariant: 'gold' as const,
    description:
      'Customs clearance is often the most complex part of international shipping. Our licensed customs brokers have decades of combined experience across 80+ jurisdictions.',
    features: [
      'Licensed customs brokers',
      'HS code classification',
      'Import/export documentation',
      'Duty drawback management',
      'AEO/Trusted Trader applications',
      'Compliance audits',
    ],
    gradient: 'from-amber-700 to-amber-900',
  },
  {
    icon: Warehouse,
    title: 'Warehousing',
    badge: 'Secure Storage',
    badgeVariant: 'blue' as const,
    description:
      'Our bonded and commercial warehouses offer secure, flexible storage with full inventory management capabilities across strategic global locations.',
    features: [
      'Bonded and general warehousing',
      'Temperature-controlled storage',
      'Inventory management system',
      'Pick, pack and kitting services',
      'Cross-docking options',
      '24/7 CCTV and security',
    ],
    gradient: 'from-teal-700 to-teal-900',
  },
  {
    icon: Zap,
    title: 'Express Delivery',
    badge: 'Next Day',
    badgeVariant: 'gold' as const,
    description:
      'For urgent documents, samples, and small parcels, our express courier service guarantees the fastest possible transit times with priority handling at every touchpoint.',
    features: [
      'Next-day delivery to major cities',
      'Document and parcel express',
      'Saturday delivery available',
      'Electronic proof of delivery',
      'Dangerous goods expertise',
      'Dedicated courier tracking portal',
    ],
    gradient: 'from-purple-700 to-purple-900',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-navy dot-grid relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy to-navy-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
            Complete <span className="text-electric">Freight Solutions</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            From air to sea, from warehouse to door — AetherFreight provides end-to-end logistics
            services tailored to your business needs.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-electric text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-electric-light transition-colors shadow-lg shadow-electric/25"
            >
              Get a Free Quote <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-white/10 transition-colors"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </div>

      {/* Services Detail */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="What We Offer"
            title="Every Freight Need,"
            titleHighlight="Covered"
            subtitle="Six comprehensive service lines designed to handle any cargo, any destination, any timeline."
          />

          <div className="flex flex-col gap-10">
            {services.map((service, i) => (
              <div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-8 items-center ${
                  i % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image placeholder */}
                <div
                  className={`h-56 lg:h-72 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center ${
                    i % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  {/* TODO: Replace with actual image */}
                  <service.icon size={64} className="text-white/30" />
                </div>

                {/* Content */}
                <div className={`flex flex-col gap-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-electric/10 flex items-center justify-center">
                      <service.icon size={20} className="text-electric" />
                    </div>
                    <Badge variant={service.badgeVariant}>{service.badge}</Badge>
                  </div>
                  <h2 className="text-3xl font-bold text-navy">{service.title}</h2>
                  <p className="text-slate-500 leading-relaxed">{service.description}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/quote"
                    className="inline-flex items-center gap-2 bg-electric text-white font-semibold px-6 py-3 rounded-lg hover:bg-electric-light transition-colors w-fit text-sm"
                  >
                    Get a Quote <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
