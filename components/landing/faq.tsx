'use client'

import { useState } from 'react'
import { Icon } from '@/components/icons'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'How long does it take to get started?',
    a: 'Most teams connect a source and see their first automated insight within 10 minutes. No infrastructure setup or data engineering is required.',
  },
  {
    q: 'Do I need to know how to code?',
    a: 'No. Nyra is fully no-code for building pipelines and forecasts, but exposes a typed SDK, REST, and GraphQL APIs whenever your team wants deeper control.',
  },
  {
    q: 'How is my data secured?',
    a: 'All data is encrypted in transit and at rest. Nyra is SOC 2 Type II certified with role-based access control, SSO, and optional dedicated infrastructure on Enterprise.',
  },
  {
    q: 'Can I change plans or currency later?',
    a: 'Yes. You can switch between monthly and annual billing at any time, and pricing is automatically localized to your region and preferred currency.',
  },
  {
    q: 'What happens when I exceed my record limit?',
    a: 'We never drop your data. You will be notified before reaching a limit and can upgrade instantly or enable usage-based overages.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-accent">FAQ</span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Frequently asked questions
          </h2>
        </div>

        <dl className="mt-12 flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div
                key={f.q}
                className={cn(
                  'overflow-hidden rounded-xl border transition-colors duration-200',
                  isOpen ? 'border-primary/40 bg-card' : 'border-border bg-card/40',
                )}
              >
                <dt>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-medium sm:text-base">
                      {f.q}
                    </span>
                    <Icon
                      name="chevron-down"
                      className={cn(
                        'size-5 shrink-0 text-muted-foreground transition-transform duration-300',
                        isOpen && 'rotate-180 text-primary',
                      )}
                    />
                  </button>
                </dt>
                <dd
                  className={cn(
                    'grid transition-all duration-300 ease-in-out',
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="min-h-0">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </div>
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
