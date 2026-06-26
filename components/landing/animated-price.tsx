'use client'

import { useEffect, useRef, useState } from 'react'
import {
  usePricing,
  computePrice,
  CURRENCIES,
  type Currency,
} from './pricing-store'

/**
 * Subscribes to the pricing store independently, so only this small node
 * re-renders when currency/billing change — not the whole pricing section.
 * Animates the number smoothly between values.
 */
export function AnimatedPrice({ baseMonthlyUSD }: { baseMonthlyUSD: number }) {
  const state = usePricing()
  const target = computePrice(baseMonthlyUSD, state)
  const [display, setDisplay] = useState(target)
  const fromRef = useRef(target)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const from = fromRef.current
    const start = performance.now()
    const duration = 450
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      const next = from + (target - from) * eased
      setDisplay(next)
      if (p < 1) rafRef.current = requestAnimationFrame(tick)
      else fromRef.current = target
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [target])

  const cfg = CURRENCIES[state.currency as Currency]
  return (
    <span className="tabular-nums">
      <span className="align-top text-2xl font-medium">{cfg.symbol}</span>
      {Math.round(display).toLocaleString(cfg.locale)}
    </span>
  )
}
