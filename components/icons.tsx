import { cn } from '@/lib/utils'

export const iconPaths = {
  'arrow-path': '/icons/arrow-path.png',
  'arrow-trending-up': '/icons/arrow-trending-up.png',
  'chart-pie': '/icons/chart-pie.png',
  'chevron-down': '/icons/chevron-down.png',
  'chevron-left': '/icons/chevron-left.png',
  'chevron-right': '/icons/chevron-right.png',
  'chevron-up': '/icons/chevron-up.png',
  'chevron-up-solid': '/icons/chevron-up-solid.png',
  cog: '/icons/cog.png',
  cube: '/icons/cube.png',
  link: '/icons/link.png',
  'link-solid': '/icons/link-solid.png',
  search: '/icons/search.png',
  'x-mark': '/icons/x-mark.png',
} as const

export type IconName = keyof typeof iconPaths

type IconProps = {
  name: IconName
  className?: string
  label?: string
}

/** Masked PNG icon — inherits color from `text-*` / `bg-current` parent. */
export function Icon({ name, className, label }: IconProps) {
  const src = iconPaths[name]
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('inline-block shrink-0 bg-current', className)}
      style={{
        WebkitMaskImage: `url(${src})`,
        WebkitMaskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskImage: `url(${src})`,
        maskRepeat: 'no-repeat',
        maskPosition: 'center',
        maskSize: 'contain',
      }}
    />
  )
}
