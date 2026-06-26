'use client'

import { useSyncExternalStore } from 'react'

export type Currency = 'USD' | 'INR' | 'EUR'
export type Billing = 'monthly' | 'annual'

type CurrencyConfig = {
  symbol: string
  /** FX conversion from base USD */
  rate: number
  /** regional tariff/localization multiplier */
  tariff: number
  locale: string
}

// Dynamic configuration matrix: base (USD) prices + regional variables.
export const CURRENCIES: Record<Currency, CurrencyConfig> = {
  USD: { symbol: '$', rate: 1, tariff: 1, locale: 'en-US' },
  INR: { symbol: '₹', rate: 83.2, tariff: 0.92, locale: 'en-IN' },
  EUR: { symbol: '€', rate: 0.92, tariff: 1.04, locale: 'de-DE' },
}

export const ANNUAL_DISCOUNT = 0.2 // 20% off when billed annually

type State = { currency: Currency; billing: Billing }

let state: State = { currency: 'USD', billing: 'monthly' }
const listeners = new Set<() => void>()

function emit() {
  for (const l of listeners) l()
}

export const pricingStore = {
  subscribe(cb: () => void) {
    listeners.add(cb)
    return () => listeners.delete(cb)
  },
  getSnapshot() {
    return state
  },
  setCurrency(currency: Currency) {
    if (currency === state.currency) return
    state = { ...state, currency }
    emit()
  },
  setBilling(billing: Billing) {
    if (billing === state.billing) return
    state = { ...state, billing }
    emit()
  },
}

export function usePricing() {
  return useSyncExternalStore(
    pricingStore.subscribe,
    pricingStore.getSnapshot,
    pricingStore.getSnapshot,
  )
}

/** Compute the localized, rounded price for a base USD monthly amount. */
export function computePrice(baseMonthlyUSD: number, s: State) {
  const cfg = CURRENCIES[s.currency]
  const perMonth = baseMonthlyUSD * cfg.rate * cfg.tariff
  const adjusted =
    s.billing === 'annual' ? perMonth * (1 - ANNUAL_DISCOUNT) : perMonth
  return adjusted
}

export function formatPrice(value: number, currency: Currency) {
  const cfg = CURRENCIES[currency]
  return `${cfg.symbol}${Math.round(value).toLocaleString(cfg.locale)}`
}
