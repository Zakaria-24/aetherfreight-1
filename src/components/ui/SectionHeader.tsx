interface SectionHeaderProps {
  label?: string
  title: string
  titleHighlight?: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
}

export default function SectionHeader({
  label,
  title,
  titleHighlight,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  const titleColor = light ? 'text-white' : 'text-navy'
  const subtitleColor = light ? 'text-slate-300' : 'text-slate-500'
  const labelColor = light ? 'text-electric-light' : 'text-electric'
  const labelBorderColor = light ? 'border-electric/50' : 'border-electric/30'

  return (
    <div className={`flex flex-col gap-3 mb-12 ${alignClass}`}>
      {label && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest ${labelColor}`}
        >
          <span className={`w-8 h-px border-t ${labelBorderColor}`} />
          {label}
          <span className={`w-8 h-px border-t ${labelBorderColor}`} />
        </span>
      )}
      <h2
        className={`text-4xl md:text-5xl font-bold leading-tight tracking-tight ${titleColor}`}
      >
        {titleHighlight ? (
          <>
            {title}{' '}
            <span className="text-electric">{titleHighlight}</span>
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl ${subtitleColor}`}>{subtitle}</p>
      )}
    </div>
  )
}
