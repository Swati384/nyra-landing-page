'use client'

import { useEffect, useState } from 'react'
import { Icon } from '@/components/icons'
import { BarChart3D, DonutChart, LiveLineChart } from './analytics-charts'
import { useTilt3d } from './use-tilt-3d'
import { cn } from '@/lib/utils'

type Tab = 'overview' | 'analytics' | '3d'

const PIPELINE_STEPS = [
  'Ingest · Stripe events',
  'Transform · enrich',
  'Predict · churn model',
  'Export · warehouse',
  'Alert · anomaly detected',
  'Retrain · model v4.2',
]

function useLiveMetric(base: number, variance: number, interval = 1400) {
  const [value, setValue] = useState(base)
  const [live, setLive] = useState(false)

  useEffect(() => {
    setLive(true)
    const t = setInterval(() => {
      setValue(base + (Math.random() - 0.5) * variance)
    }, interval)
    return () => clearInterval(t)
  }, [base, variance, interval])

  return live ? value : base
}

export function DashboardMock() {
  const [tab, setTab] = useState<Tab>('overview')
  const [pipelineIdx, setPipelineIdx] = useState(0)
  const records = useLiveMetric(2.4, 0.08)
  const latency = useLiveMetric(42, 4)
  const accuracy = useLiveMetric(99.4, 0.15)
  const tilt = useTilt3d<HTMLDivElement>({ maxTilt: 10, scale: 1.015 })

  useEffect(() => {
    const t = setInterval(
      () => setPipelineIdx((i) => (i + 1) % PIPELINE_STEPS.length),
      2200,
    )
    return () => clearInterval(t)
  }, [])

  const tabs: { id: Tab; label: string; icon: 'chart-pie' | 'arrow-trending-up' | 'cube' }[] = [
    { id: 'overview', label: 'Overview', icon: 'chart-pie' },
    { id: 'analytics', label: 'Analytics', icon: 'arrow-trending-up' },
    { id: '3d', label: '3D View', icon: 'cube' },
  ]

  return (
    <div className="relative mx-auto max-w-5xl" style={{ perspective: '1400px' }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-b from-primary/25 via-accent/10 to-transparent blur-2xl"
      />

      <div
        ref={tilt.ref}
        style={tilt.style}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        className="glass relative overflow-hidden rounded-2xl border border-border shadow-2xl"
      >
        {/* window chrome */}
        <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-destructive/70" />
            <span className="size-3 rounded-full bg-accent/70" />
            <span className="size-3 rounded-full bg-primary/70" />
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            app.nyra.ai / pipelines / {tab}
          </span>
          <div className="ml-auto flex gap-1 rounded-full border border-border bg-background/40 p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all duration-200',
                  tab === t.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon name={t.icon} className="size-3" />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-6">
          {tab === 'overview' && (
            <div className="grid gap-4 sm:grid-cols-3 animate-fade-in">
              <StatCard
                icon={<Icon name="arrow-trending-up" className="size-4 text-primary" />}
                label="Records processed"
                value={`${records.toFixed(1)}M`}
                delta="+18.2%"
                pulse
              />
              <StatCard
                icon={<Icon name="cog" className="size-4 text-accent" />}
                label="Avg latency"
                value={`${latency.toFixed(0)}ms`}
                delta="-9.1%"
              />
              <StatCard
                icon={<Icon name="chart-pie" className="size-4 text-primary" />}
                label="Model accuracy"
                value={`${accuracy.toFixed(1)}%`}
                delta="+0.6%"
                pulse
              />

              <div className="rounded-xl border border-border bg-background/40 p-4 sm:col-span-2">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-medium">Throughput</p>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="size-1.5 animate-pulse rounded-full bg-accent" />
                    Live
                  </span>
                </div>
                <div className="h-36">
                  <LiveLineChart className="h-full" />
                </div>
              </div>

              <div className="rounded-xl border border-border bg-background/40 p-4">
                <p className="mb-4 flex items-center gap-2 text-sm font-medium">
                  <Icon name="cube" className="size-4 text-accent" />
                  Live pipeline
                </p>
                <ul className="space-y-2.5 text-xs">
                  {PIPELINE_STEPS.map((step, i) => {
                    const offset = (pipelineIdx - i + PIPELINE_STEPS.length) % PIPELINE_STEPS.length
                    const active = offset === 0
                    const done = offset > 0 && offset < 3
                    return (
                      <li
                        key={step}
                        className={cn(
                          'flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-all duration-500',
                          active && 'bg-primary/10 text-foreground',
                          done && 'opacity-50',
                        )}
                      >
                        <span
                          className={cn(
                            'size-1.5 shrink-0 rounded-full',
                            active ? 'animate-pulse bg-primary' : 'bg-muted-foreground/40',
                          )}
                        />
                        <span className={active ? 'text-foreground' : 'text-muted-foreground'}>
                          {step}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          )}

          {tab === 'analytics' && (
            <AnalyticsPanel />
          )}

          {tab === '3d' && (
            <div className="animate-fade-in">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">3D throughput model</p>
                  <p className="text-xs text-muted-foreground">
                    Drag-free — bars auto-update in real time
                  </p>
                </div>
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">
                  WebGL-free CSS 3D
                </span>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-b from-card/80 to-background/60 p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                    transform: 'perspective(500px) rotateX(60deg) scale(2)',
                    transformOrigin: 'center bottom',
                  }}
                />
                <BarChart3D className="relative z-10 mx-auto max-w-lg" />

                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {[
                    { label: 'Depth', value: '12 layers' },
                    { label: 'Refresh', value: '900ms' },
                    { label: 'Nodes', value: '847' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-border bg-background/50 px-3 py-2"
                    >
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="font-mono text-sm font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function AnalyticsPanel() {
  const [tick, setTick] = useState(0)
  const [live, setLive] = useState(false)

  useEffect(() => {
    setLive(true)
    const t = setInterval(() => setTick((n) => n + 1), 1200)
    return () => clearInterval(t)
  }, [])

  const regions = ['US-East', 'EU-West', 'APAC', 'Global']
  const displayTick = live ? tick : 0

  return (
    <div className="grid gap-4 lg:grid-cols-2 animate-fade-in">
      <div className="rounded-xl border border-border bg-background/40 p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-medium">Event stream</p>
          <span className="font-mono text-xs text-primary">24h</span>
        </div>
        <div className="h-48">
          <LiveLineChart className="h-full" />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-background/40 p-4">
        <p className="mb-4 text-sm font-medium">Pipeline distribution</p>
        <DonutChart />
      </div>

      <div className="rounded-xl border border-border bg-background/40 p-4 lg:col-span-2">
        <p className="mb-3 text-sm font-medium">Regional throughput</p>
        <div className="grid gap-3 sm:grid-cols-4">
          {regions.map((region, i) => {
            const pct = 55 + Math.sin(displayTick * 0.8 + i) * 20
            return (
              <div key={region} className="rounded-lg border border-border bg-card/30 p-3">
                <p className="text-xs text-muted-foreground">{region}</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums">
                  {(pct * 12).toFixed(0)}k
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-primary transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  delta,
  pulse,
}: {
  icon: React.ReactNode
  label: string
  value: string
  delta: string
  pulse?: boolean
}) {
  const positive = delta.startsWith('+')
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-background/40 p-4 transition-colors duration-300 hover:border-primary/30 hover:bg-background/60',
        pulse && 'animate-subtle-glow',
      )}
    >
      <div className="flex items-center justify-between">
        <span className="grid size-8 place-items-center rounded-lg bg-muted">{icon}</span>
        <span
          className={cn(
            'inline-flex items-center gap-0.5 text-xs font-medium',
            positive ? 'text-accent' : 'text-muted-foreground',
          )}
        >
          {delta}
          <Icon name="chevron-right" className="size-3 rotate-[-45deg]" />
        </span>
      </div>
      <p className="mt-3 font-mono text-2xl font-semibold tracking-tight tabular-nums">
        {value}
      </p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
