import { Plane } from 'lucide-react'

export default function Loading() {
  return (
    <div className="min-h-screen bg-navy flex items-center justify-center">
      <div className="flex flex-col items-center gap-5">
        {/* Animated logo */}
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-electric/20 flex items-center justify-center">
            <Plane size={28} className="text-electric" />
          </div>
          <div className="absolute inset-0 rounded-2xl border-2 border-electric/40 animate-ping" />
        </div>

        {/* Spinner */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-electric/20 border-t-electric rounded-full animate-spin" />
          <span className="text-slate-400 text-sm font-medium">Loading...</span>
        </div>

        {/* Logo text */}
        <div className="text-lg font-bold">
          <span className="text-white">Aether</span>
          <span className="text-electric">Freight</span>
        </div>
      </div>
    </div>
  )
}
