'use client'

import { Icon, type IconName } from '@/components/icons'
import { CountUp } from './count-up'
import { useTilt3d } from './use-tilt-3d'

const stats: {
  icon: IconName
  label: string
  to: number
  decimals: number
  suffix: string
}[] = [
  {
    icon: 'chart-pie',
    label: 'Prediction accuracy',
    to: 99.4,
    decimals: 1,
    suffix: '%',
  },
  {
    icon: 'arrow-trending-up',
    label: 'Events per second',
    to: 4.2,
    decimals: 1,
    suffix: 'M',
  },
  {
    icon: 'cube',
    label: 'Data processed daily',
    to: 8.4,
    decimals: 1,
    suffix: 'B',
  },
  {
    icon: 'cog',
    label: 'Avg processing time',
    to: 42,
    decimals: 0,
    suffix: 'ms',
  },
]

function MetricCard({
  icon,
  label,
  children,
}: {
  icon: IconName
  label: string
  children: React.ReactNode
}) {
  const tilt = useTilt3d<HTMLDivElement>({ maxTilt: 8, scale: 1.04 })

  return (
    <div
      ref={tilt.ref}
      style={tilt.style}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className="group relative text-center sm:text-left"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-2xl bg-primary/0 opacity-0 blur-xl transition-opacity duration-500 group-hover:bg-primary/10 group-hover:opacity-100"
      />
      <span className="relative inline-grid size-10 place-items-center rounded-xl bg-primary/15 ring-1 ring-primary/30 transition-transform duration-300 group-hover:scale-110">
        <Icon name={icon} className="size-5 text-primary" />
      </span>
      <p className="relative mt-4 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
        {children}
      </p>
      <p className="relative mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  )
}

export function Metrics() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-3xl border border-border bg-card/40 p-8 sm:p-12"
          style={{ perspective: '1200px' }}
        >
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s) => (
              <MetricCard key={s.label} icon={s.icon} label={s.label}>
                <CountUp
                  to={s.to}
                  decimals={s.decimals}
                  suffix={s.suffix}
                />
              </MetricCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
