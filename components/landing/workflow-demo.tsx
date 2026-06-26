'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon, type IconName } from '@/components/icons'
import { cn } from '@/lib/utils'

const steps: { icon: IconName; title: string; description: string }[] = [
  {
    icon: 'arrow-path',
    title: 'Upload',
    description: 'Stream files, databases, or events from any source.',
  },
  {
    icon: 'cog',
    title: 'AI Processing',
    description: 'Models clean, enrich, and predict in real time.',
  },
  {
    icon: 'chart-pie',
    title: 'Insights',
    description: 'Dashboards and alerts surface what matters now.',
  },
  {
    icon: 'link-solid',
    title: 'Export',
    description: 'Push results to your warehouse, app, or team.',
  },
]

export function WorkflowDemo() {
  const [active, setActive] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true)
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    const id = setInterval(
      () => setActive((a) => (a + 1) % steps.length),
      1800,
    )
    return () => clearInterval(id)
  }, [started])

  return (
    <section id="demo" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-accent">How it works</span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            From upload to export in one flow
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            A continuous, self-orchestrating pipeline — watch data move through
            every stage.
          </p>
        </div>

        <div
          ref={ref}
          className="mt-14 grid gap-6 lg:grid-cols-[repeat(4,1fr)] lg:gap-0"
        >
          {steps.map((s, i) => {
            const isActive = started && i <= active
            const isCurrent = started && i === active
            return (
              <div key={s.title} className="relative flex lg:flex-col">
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-6 top-12 h-[calc(100%-1rem)] w-px bg-border lg:left-auto lg:top-6 lg:h-px lg:w-full"
                  >
                    <span
                      className={cn(
                        'absolute inset-0 origin-top bg-gradient-to-b from-primary to-accent transition-transform duration-700 ease-in-out lg:origin-left lg:bg-gradient-to-r',
                        started && i < active ? 'scale-100' : 'scale-0',
                      )}
                    />
                  </span>
                )}

                <div className="flex items-start gap-4 lg:block">
                  <span
                    className={cn(
                      'relative z-10 grid size-12 shrink-0 place-items-center rounded-full border transition-all duration-300 ease-out',
                      isActive
                        ? 'border-primary/50 bg-primary/15 text-primary'
                        : 'border-border bg-card text-muted-foreground',
                      isCurrent && 'scale-110 shadow-[0_0_24px_-4px_var(--color-primary)]',
                    )}
                  >
                    <Icon name={s.icon} className="size-5" />
                  </span>

                  <div
                    className={cn(
                      'pb-8 transition-opacity duration-500 lg:pb-0 lg:pr-6 lg:pt-5',
                      isActive ? 'opacity-100' : 'opacity-55',
                    )}
                  >
                    <p className="text-xs font-medium text-accent">
                      Step {i + 1}
                    </p>
                    <h3 className="mt-0.5 text-lg font-semibold tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-1 max-w-[14rem] text-sm leading-relaxed text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
