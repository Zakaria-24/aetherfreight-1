import Link from 'next/link'
import { Plane, Globe, Share2, X, MessageCircle, MapPin, Phone, Mail, Clock } from 'lucide-react'

const services = [
  { label: 'Air Freight', href: '/services' },
  { label: 'Sea Freight', href: '/services' },
  { label: 'Door-to-Door', href: '/services' },
  { label: 'Customs Clearance', href: '/services' },
  { label: 'Warehousing', href: '/services' },
  { label: 'Express Delivery', href: '/services' },
]

const company = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Team', href: '/about' },
  { label: 'Blog', href: '/#blog' },
  { label: 'Careers', href: '/contact' },
  { label: 'Partner With Us', href: '/contact' },
]

const socials = [
  { icon: Globe, href: '#', label: 'LinkedIn' },
  { icon: Share2, href: '#', label: 'Facebook' },
  { icon: X, href: '#', label: 'X (Twitter)' },
  { icon: MessageCircle, href: 'https://wa.me/8801XXXXXXXXX', label: 'WhatsApp' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-electric rounded-lg flex items-center justify-center">
                <Plane size={20} className="text-white" />
              </div>
              <span className="text-2xl font-bold">
                <span className="text-white">Aether</span>
                <span className="text-electric">Freight</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Global Freight, Delivered with Precision. Your trusted partner for international logistics.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-electric hover:border-electric/30 transition-all duration-200"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {services.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 text-sm hover:text-electric transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5">
              {company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 text-sm hover:text-electric transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="flex flex-col gap-3.5">
              <li className="flex gap-3 text-slate-400 text-sm">
                <MapPin size={15} className="text-electric shrink-0 mt-0.5" />
                <span>Dhaka, Bangladesh (Head Office)</span>
              </li>
              <li className="flex gap-3 text-slate-400 text-sm">
                <Phone size={15} className="text-electric shrink-0 mt-0.5" />
                <span>+880 1XXX-XXXXXX</span>
              </li>
              <li className="flex gap-3 text-slate-400 text-sm">
                <Mail size={15} className="text-electric shrink-0 mt-0.5" />
                <span>info@aetherfreight.com</span>
              </li>
              <li className="flex gap-3 text-slate-400 text-sm">
                <Clock size={15} className="text-electric shrink-0 mt-0.5" />
                <span>Mon–Sat: 9AM–7PM (GMT+6)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
          <p>© 2026 AetherFreight. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
