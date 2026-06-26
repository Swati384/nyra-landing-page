'use client'

import { Icon } from '@/components/icons'
import { AnimatedPrice } from './animated-price'
import {
  usePricing,
  pricingStore,
  ANNUAL_DISCOUNT,
  type Currency,
} from './pricing-store'
import { cn } from '@/lib/utils'

type Tier = {
  id: string
  name: string
  baseMonthlyUSD: number
  blurb: string
  features: string[]
  recommended?: boolean
  cta: string
}

const tiers: Tier[] = [
  {
    id: 'starter',
    name: 'Starter',
    baseMonthlyUSD: 24,
    blurb: 'For individuals exploring automated analytics.',
    features: [
      'Up to 1M records / mo',
      '3 active pipelines',
      'Core predictive models',
      'Community support',
    ],
    cta: 'Start Free',
  },
  {
    id: 'pro',
    name: 'Pro',
    baseMonthlyUSD: 64,
    blurb: 'For growing teams shipping data products.',
    features: [
      'Up to 50M records / mo',
      'Unlimited pipelines',
      'NLP & custom models',
      '300+ integrations',
      'Priority support',
    ],
    recommended: true,
    cta: 'Start Free',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    baseMonthlyUSD: 160,
    blurb: 'For organizations with security & scale needs.',
    features: [
      'Unlimited records',
      'Dedicated infrastructure',
      'SSO, RBAC & SOC 2',
      'Custom SLAs',
      'Solutions engineer',
    ],
    cta: 'Contact Sales',
  },
]

const currencies: Currency[] = ['USD', 'INR', 'EUR']

export function Pricing() {
  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-accent">Pricing</span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Simple pricing that scales with you
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Switch billing and currency — prices update instantly. Save 20% with
            annual billing.
          </p>
        </div>

        <Controls />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {tiers.map((t) => (
            <PlanCard key={t.id} tier={t} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** Only this isolated component re-renders on toggle changes. */
function Controls() {
  const { currency, billing } = usePricing()
  return (
    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
      {/* billing toggle */}
      <div className="inline-flex items-center rounded-full border border-border bg-card/50 p-1">
        {(['monthly', 'annual'] as const).map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => pricingStore.setBilling(b)}
            aria-pressed={billing === b}
            className={cn(
              'relative rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors duration-150',
              billing === b
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {b}
            {b === 'annual' && (
              <span className="ml-1.5 hidden text-xs text-accent sm:inline">
                -{ANNUAL_DISCOUNT * 100}%
              </span>
            )}
          </button>
        ))}
      </div>

      {/* currency switcher */}
      <div className="inline-flex items-center rounded-full border border-border bg-card/50 p-1">
        {currencies.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => pricingStore.setCurrency(c)}
            aria-pressed={currency === c}
            className={cn(
              'rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-150',
              currency === c
                ? 'bg-secondary text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}

function PlanCard({ tier }: { tier: Tier }) {
  return (
    <div
      className={cn(
        'relative flex flex-col rounded-2xl border p-6 transition-colors sm:p-8',
        tier.recommended
          ? 'border-primary/50 bg-card shadow-[0_0_60px_-20px_var(--color-primary)]'
          : 'border-border bg-card/40',
      )}
    >
      {tier.recommended && (
        <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
          <Icon name="cog" className="size-3.5" />
          Most popular
        </span>
      )}

      <h3 className="text-lg font-semibold">{tier.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{tier.blurb}</p>

      <div className="mt-6 flex items-end gap-1">
        <span className="text-5xl font-semibold tracking-tight">
          <AnimatedPrice baseMonthlyUSD={tier.baseMonthlyUSD} />
        </span>
        <span className="mb-1.5 text-sm text-muted-foreground">/mo</span>
      </div>
      <BillingNote />

      <a
        href="#"
        className={cn(
          'mt-6 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-transform duration-150 ease-out hover:scale-[1.02]',
          tier.recommended
            ? 'bg-primary text-primary-foreground'
            : 'border border-border bg-secondary text-foreground hover:bg-secondary/80',
        )}
      >
        {tier.cta}
      </a>

      <ul className="mt-8 space-y-3">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <Icon name="chevron-up-solid" className="mt-0.5 size-4 shrink-0 text-primary" />
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function BillingNote() {
  const { billing } = usePricing()
  return (
    <p className="mt-1 h-4 text-xs text-muted-foreground">
      {billing === 'annual' ? 'Billed annually' : 'Billed monthly'}
    </p>
  )
}
