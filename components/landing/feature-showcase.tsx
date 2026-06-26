'use client'

import { useState } from 'react'
import { Icon } from '@/components/icons'
import { features, type Feature } from './features-data'
import { useTilt3d } from './use-tilt-3d'
import { cn } from '@/lib/utils'

export function FeatureShowcase() {
  const [activeId, setActiveId] = useState<string>(features[0].id)

  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-accent">Capabilities</span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            One platform for the entire data lifecycle
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            From ingestion to insight — every capability you need to automate
            decisions, built to work together.
          </p>
        </div>

        <div className="mt-14 hidden auto-rows-[minmax(180px,1fr)] grid-cols-2 gap-4 md:grid lg:grid-cols-4">
          {features.map((f) => (
            <BentoCard
              key={f.id}
              feature={f}
              active={activeId === f.id}
              onActivate={() => setActiveId(f.id)}
            />
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 md:hidden">
          {features.map((f) => (
            <AccordionItem
              key={f.id}
              feature={f}
              open={activeId === f.id}
              onToggle={() =>
                setActiveId((cur) => (cur === f.id ? '' : f.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function BentoCard({
  feature,
  active,
  onActivate,
}: {
  feature: Feature
  active: boolean
  onActivate: () => void
}) {
  const tilt = useTilt3d<HTMLButtonElement>({ maxTilt: 6, scale: 1.02 })

  return (
    <button
      ref={tilt.ref}
      style={tilt.style}
      onMouseMove={(e) => {
        tilt.onMouseMove(e)
        onActivate()
      }}
      onMouseLeave={tilt.onMouseLeave}
      type="button"
      onFocus={onActivate}
      onClick={onActivate}
      aria-pressed={active}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border p-6 text-left transition-[border-color,background,box-shadow] duration-300 ease-in-out',
        feature.span,
        active
          ? 'border-primary/50 bg-card shadow-[0_20px_50px_-20px_var(--primary)]'
          : 'border-border bg-card/40 hover:border-border hover:bg-card/70',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/20 blur-2xl transition-opacity duration-300',
          active ? 'opacity-100' : 'opacity-0',
        )}
      />
      <span
        className={cn(
          'grid size-11 place-items-center rounded-xl ring-1 transition-colors duration-200',
          active
            ? 'bg-primary/15 ring-primary/40'
            : 'bg-muted ring-border group-hover:bg-primary/10',
        )}
      >
        <Icon name={feature.icon} className="size-5 text-primary" />
      </span>

      <h3 className="mt-4 text-lg font-semibold tracking-tight">
        {feature.title}
      </h3>
      <p className="mt-1 text-sm text-accent">{feature.tagline}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {feature.description}
      </p>

      <ul
        className={cn(
          'mt-auto grid gap-1.5 pt-4 transition-[max-height,opacity] duration-300 ease-in-out',
          active ? 'max-h-40 opacity-100' : 'max-h-0 overflow-hidden opacity-0',
        )}
      >
        {feature.points.map((p) => (
          <li
            key={p}
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Icon name="chevron-up-solid" className="size-3.5 text-primary" />
            {p}
          </li>
        ))}
      </ul>
    </button>
  )
}

function AccordionItem({
  feature,
  open,
  onToggle,
}: {
  feature: Feature
  open: boolean
  onToggle: () => void
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border transition-colors duration-300',
        open ? 'border-primary/50 bg-card' : 'border-border bg-card/40',
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-4 text-left"
      >
        <span
          className={cn(
            'grid size-9 shrink-0 place-items-center rounded-lg ring-1 transition-colors',
            open ? 'bg-primary/15 ring-primary/40' : 'bg-muted ring-border',
          )}
        >
          <Icon name={feature.icon} className="size-4 text-primary" />
        </span>
        <span className="flex-1">
          <span className="block text-sm font-semibold">{feature.title}</span>
          <span className="block text-xs text-accent">{feature.tagline}</span>
        </span>
        <Icon
          name="chevron-down"
          className={cn(
            'size-5 shrink-0 text-muted-foreground transition-transform duration-300',
            open && 'rotate-180',
          )}
        />
      </button>

      <div
        className={cn(
          'grid transition-all duration-300 ease-in-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="min-h-0">
          <div className="px-4 pb-4 pl-16">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
            <ul className="mt-3 grid gap-1.5">
              {feature.points.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <Icon name="chevron-up-solid" className="size-3.5 text-primary" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
