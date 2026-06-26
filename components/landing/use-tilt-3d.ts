'use client'

import { useCallback, useRef, type MouseEvent, type RefObject } from 'react'

type TiltOptions = {
  maxTilt?: number
  perspective?: number
  scale?: number
}

export function useTilt3d<T extends HTMLElement>(
  options: TiltOptions = {},
): {
  ref: RefObject<T | null>
  style: React.CSSProperties
  onMouseMove: (e: MouseEvent<T>) => void
  onMouseLeave: () => void
} {
  const { maxTilt = 12, perspective = 1200, scale = 1.02 } = options
  const ref = useRef<T>(null)
  const raf = useRef<number>(0)

  const apply = useCallback(
    (rx: number, ry: number, s: number) => {
      const el = ref.current
      if (!el) return
      el.style.transform = `perspective(${perspective}px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(${s}, ${s}, ${s})`
    },
    [perspective],
  )

  const onMouseMove = useCallback(
    (e: MouseEvent<T>) => {
      const el = ref.current
      if (!el) return
      cancelAnimationFrame(raf.current)
      raf.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        apply(-y * maxTilt * 2, x * maxTilt * 2, scale)
      })
    },
    [apply, maxTilt, scale],
  )

  const onMouseLeave = useCallback(() => {
    cancelAnimationFrame(raf.current)
    apply(0, 0, 1)
  }, [apply])

  return {
    ref,
    style: {
      transformStyle: 'preserve-3d' as const,
      transition: 'transform 0.15s ease-out',
      willChange: 'transform',
    },
    onMouseMove,
    onMouseLeave,
  }
}
