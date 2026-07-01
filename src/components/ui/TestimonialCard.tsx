import { Star } from 'lucide-react'

interface TestimonialCardProps {
  quote: string
  name: string
  title: string
  company: string
  initials: string
  rating?: number
}

export default function TestimonialCard({
  quote,
  name,
  title,
  company,
  initials,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-xl p-8 flex flex-col gap-5 shadow-sm border border-slate-100 h-full">
      <div className="flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-gold text-gold" />
        ))}
      </div>
      <p className="text-slate-600 leading-relaxed italic flex-1">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
        <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white text-sm font-bold shrink-0">
          {initials}
        </div>
        <div>
          <div className="font-semibold text-navy text-sm">{name}</div>
          <div className="text-slate-400 text-xs">
            {title}, {company}
          </div>
        </div>
      </div>
    </div>
  )
}
