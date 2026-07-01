import Link from 'next/link'
import { ArrowLeft, Plane } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy dot-grid flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy-dark pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative text-center px-4 flex flex-col items-center gap-6">
        <div className="w-20 h-20 bg-electric/15 rounded-2xl flex items-center justify-center mb-2">
          <Plane size={36} className="text-electric" />
        </div>
        <h1 className="text-8xl md:text-9xl font-bold text-white/10 leading-none select-none">
          404
        </h1>
        <div className="-mt-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Page Not Found</h2>
          <p className="text-slate-400 text-lg max-w-sm">
            Looks like this cargo went off course. Let&apos;s get you back on track.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-electric text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-electric-light transition-colors shadow-lg shadow-electric/25"
        >
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>
    </div>
  )
}
