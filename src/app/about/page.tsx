import type { Metadata } from 'next'
import { Users, Target, Lightbulb, Shield, Award, Globe } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import Badge from '@/components/ui/Badge'

export const metadata: Metadata = {
  title: 'About Us | AetherFreight',
  description:
    'Learn about AetherFreight — our mission, story, team, and values behind one of the fastest-growing freight forwarding companies.',
}

const team = [
  {
    name: 'Ahmad Hassan',
    title: 'Chief Executive Officer',
    initials: 'AH',
    desc: '15+ years in global logistics and freight forwarding across Asia & Middle East.',
  },
  {
    name: 'Priya Sharma',
    title: 'Chief Operations Officer',
    initials: 'PS',
    desc: 'Former DHL operations head with expertise in supply chain optimization.',
  },
  {
    name: 'Marcus Webb',
    title: 'Head of Operations',
    initials: 'MW',
    desc: 'Specialized in air freight routing and carrier relationships across 40+ countries.',
  },
  {
    name: 'Nadia Al-Farsi',
    title: 'Head of Customer Success',
    initials: 'NA',
    desc: 'Passionate about client experience with 10 years in enterprise account management.',
  },
]

const values = [
  {
    icon: Shield,
    title: 'Transparency',
    desc: 'Full cost visibility upfront. No hidden charges. No surprises.',
  },
  {
    icon: Award,
    title: 'Reliability',
    desc: '99.2% on-time delivery rate backed by proven carrier partnerships worldwide.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    desc: 'Continuous improvement through technology — real-time tracking, digital documentation.',
  },
]

const stats = [
  { value: '500+', label: 'Global Clients' },
  { value: '80+', label: 'Countries Covered' },
  { value: '10+', label: 'Years of Experience' },
  { value: '99.2%', label: 'On-time Rate' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-navy dot-grid relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy to-navy-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 text-center">
          <Badge variant="glass" className="mb-5 inline-flex">
            <Globe size={12} className="text-electric" />
            Our Story
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
            Moving the World&apos;s <span className="text-electric">Cargo</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            AetherFreight was founded with a single mission: to make international freight
            accessible, transparent, and stress-free for businesses of all sizes.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="flex flex-col gap-5">
              <SectionHeader
                label="Our Story"
                title="Built on Precision,"
                titleHighlight="Driven by Trust"
                align="left"
              />
              <p className="text-slate-500 leading-relaxed">
                Founded in 2015 in Dhaka, Bangladesh, AetherFreight started as a small customs
                brokerage serving local exporters. Over the next decade, we expanded into a
                full-service freight forwarding company operating in 80+ countries.
              </p>
              <p className="text-slate-500 leading-relaxed">
                Our mission is to bridge the gap between growing businesses and global markets —
                removing the complexity from international shipping so you can focus on what matters
                most: your business.
              </p>
              <p className="text-slate-500 leading-relaxed">
                Today, we&apos;re proud to serve 500+ clients ranging from e-commerce startups to
                large manufacturing conglomerates — all with the same commitment to transparency,
                reliability, and innovation.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-slate-50 rounded-2xl p-7 flex flex-col gap-1 border border-slate-100"
                >
                  <div className="text-4xl font-bold text-electric">{s.value}</div>
                  <div className="text-slate-500 text-sm font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Our Team"
            title="The People Behind"
            titleHighlight="AetherFreight"
            subtitle="A team of logistics experts, technologists, and customer advocates."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl p-6 flex flex-col items-center text-center gap-4 border border-slate-100 shadow-sm"
              >
                <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center text-white text-lg font-bold">
                  {/* TODO: Replace with actual image */}
                  {member.initials}
                </div>
                <div>
                  <div className="font-bold text-navy">{member.name}</div>
                  <div className="text-electric text-xs font-medium mt-0.5">{member.title}</div>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Our Values"
            title="What We Stand"
            titleHighlight="For"
            subtitle="Three core principles that guide every decision we make."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-slate-50 rounded-xl p-8 flex flex-col gap-4 border border-slate-100"
              >
                <div className="w-12 h-12 rounded-lg bg-electric/10 flex items-center justify-center">
                  <v.icon size={22} className="text-electric" />
                </div>
                <h3 className="text-xl font-bold text-navy">{v.title}</h3>
                <p className="text-slate-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
