'use client'

import { useEffect, useId, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'

const HOURS = ['00', '02', '04', '06', '08', '10', '12', '14', '16', '18', '20', '22']

/** Stable SVG numbers — avoids server/client float hydration mismatches. */
function svgNum(n: number) {
  return Number(n.toFixed(2))
}

function seeded(base: number, i: number) {
  return base + Math.sin(i * 0.9) * 18 + Math.cos(i * 1.4) * 12
}

function buildPoints(tick: number) {
  return Array.from({ length: 24 }, (_, i) => {
    const wave = Math.sin((i + tick * 0.3) * 0.55) * 22
    const trend = i * 1.8
    return svgNum(Math.max(12, Math.min(92, seeded(38, i) + wave + trend * 0.15)))
  })
}

function ChartSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex h-full items-end gap-1 rounded-lg bg-muted/20 px-2 pb-6',
        className,
      )}
      aria-hidden="true"
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="flex-1 animate-pulse rounded-t bg-primary/20"
          style={{ height: `${30 + ((i * 17) % 55)}%` }}
        />
      ))}
    </div>
  )
}

export function LiveLineChart({ className }: { className?: string }) {
  const id = useId()
  const [mounted, setMounted] = useState(false)
  const [tick, setTick] = useState(0)
  const [hover, setHover] = useState<number | null>(null)

  useEffect(() => {
    setMounted(true)
    const t = setInterval(() => setTick((n) => n + 1), 2200)
    return () => clearInterval(t)
  }, [])

  const points = useMemo(() => buildPoints(tick), [tick])

  const path = points
    .map((y, i) => {
      const x = svgNum((i / (points.length - 1)) * 100)
      const py = svgNum(100 - y)
      return `${i === 0 ? 'M' : 'L'} ${x} ${py}`
    })
    .join(' ')

  const area = `${path} L 100 100 L 0 100 Z`

  if (!mounted) {
    return <ChartSkeleton className={className} />
  }

  return (
    <div className={cn('relative', className)}>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-full w-full"
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--primary)" />
          </linearGradient>
        </defs>

        {[20, 40, 60, 80].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="100"
            y2={y}
            stroke="var(--border)"
            strokeWidth="0.3"
            vectorEffect="non-scaling-stroke"
          />
        ))}

        <path d={area} fill={`url(#${id}-fill)`} className="chart-area" />
        <path
          d={path}
          fill="none"
          stroke={`url(#${id}-line)`}
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="chart-line"
        />

        {points.map((y, i) => (
          <circle
            key={i}
            cx={svgNum((i / (points.length - 1)) * 100)}
            cy={svgNum(100 - y)}
            r={hover === i ? 2.2 : 0}
            fill="var(--primary)"
            className="transition-all duration-200"
            onMouseEnter={() => setHover(i)}
          />
        ))}
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between px-1 text-[10px] text-muted-foreground">
        {HOURS.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>

      {hover !== null && (
        <div
          className="pointer-events-none absolute top-2 rounded-md border border-border bg-card/95 px-2 py-1 text-xs shadow-lg backdrop-blur"
          style={{ left: `${svgNum((hover / (points.length - 1)) * 88)}%` }}
        >
          <span className="font-mono font-semibold text-primary">
            {Math.round(points[hover] * 42)}k
          </span>
          <span className="ml-1 text-muted-foreground">evt/s</span>
        </div>
      )}
    </div>
  )
}

const SEGMENTS = [
  { label: 'Ingest', value: 28, color: 'var(--primary)' },
  { label: 'Transform', value: 24, color: 'var(--accent)' },
  { label: 'Predict', value: 31, color: '#d9e8e2' },
  { label: 'Export', value: 17, color: '#114c5a' },
]

export function DonutChart({ className }: { className?: string }) {
  const [active, setActive] = useState(0)
  const total = SEGMENTS.reduce((s, seg) => s + seg.value, 0)
  let offset = 0

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % SEGMENTS.length), 2800)
    return () => clearInterval(t)
  }, [])

  return (
    <div className={cn('flex flex-col items-center gap-4 sm:flex-row', className)}>
      <div className="relative size-36 shrink-0">
        <svg viewBox="0 0 36 36" className="size-full -rotate-90">
          {SEGMENTS.map((seg, i) => {
            const pct = (seg.value / total) * 100
            const dash = `${pct} ${100 - pct}`
            const el = (
              <circle
                key={seg.label}
                cx="18"
                cy="18"
                r="15.9"
                fill="none"
                stroke={seg.color}
                strokeWidth={active === i ? 3.8 : 3}
                strokeDasharray={dash}
                strokeDashoffset={-offset}
                className="transition-all duration-500"
                style={{ opacity: active === i ? 1 : 0.65 }}
              />
            )
            offset += pct
            return el
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center">
            <p className="font-mono text-lg font-semibold text-foreground">
              {SEGMENTS[active].value}%
            </p>
            <p className="text-[10px] text-muted-foreground">
              {SEGMENTS[active].label}
            </p>
          </div>
        </div>
      </div>

      <ul className="grid w-full gap-2 text-xs">
        {SEGMENTS.map((seg, i) => (
          <li key={seg.label}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                'flex w-full items-center justify-between rounded-lg border px-3 py-2 transition-colors',
                active === i
                  ? 'border-primary/40 bg-primary/10'
                  : 'border-border bg-background/30 hover:bg-background/50',
              )}
            >
              <span className="flex items-center gap-2">
                <span
                  className="size-2 rounded-full"
                  style={{ background: seg.color }}
                />
                {seg.label}
              </span>
              <span className="font-mono text-muted-foreground">{seg.value}%</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const INITIAL_BAR_HEIGHTS = Array.from({ length: 12 }, (_, i) => 30 + ((i * 17) % 55))

export function BarChart3D({ className }: { className?: string }) {
  const [mounted, setMounted] = useState(false)
  const [heights, setHeights] = useState(INITIAL_BAR_HEIGHTS)

  useEffect(() => {
    setMounted(true)
    const t = setInterval(() => {
      setHeights((prev) =>
        prev.map((h, i) => {
          const next = h + (Math.random() - 0.48) * 14
          return Math.max(18, Math.min(95, Math.round(next + Math.sin(i + Date.now() / 800) * 4)))
        }),
      )
    }, 900)
    return () => clearInterval(t)
  }, [])

  if (!mounted) {
    return (
      <div
        className={cn('flex h-44 items-end justify-center gap-2 sm:gap-3', className)}
      >
        {INITIAL_BAR_HEIGHTS.map((h, i) => (
          <div
            key={i}
            className="w-4 animate-pulse rounded-t-sm bg-primary/30 sm:w-5"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    )
  }

  return (
    <div
      className={cn('scene-3d flex h-44 items-end justify-center gap-2 sm:gap-3', className)}
      style={{ perspective: '900px' }}
    >
      {heights.map((h, i) => (
        <div
          key={i}
          className="bar-3d relative w-4 sm:w-5"
          style={{
            height: `${h}%`,
            animationDelay: `${i * 80}ms`,
          }}
        >
          <div
            className="absolute inset-0 rounded-t-sm bg-gradient-to-t from-primary/30 to-primary shadow-[0_0_20px_-4px_var(--primary)]"
            style={{ transform: 'translateZ(12px)' }}
          />
          <div
            className="absolute inset-x-0 top-0 h-2 rounded-t-sm bg-primary/80"
            style={{ transform: 'rotateX(90deg) translateZ(6px)', transformOrigin: 'top' }}
          />
        </div>
      ))}
    </div>
  )
}
