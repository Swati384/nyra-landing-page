import { Icon } from '@/components/icons'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-lg bg-primary/15 ring-1 ring-primary/30"
      >
        <Icon name="cube" className="size-[18px] text-primary" />
      </span>
      <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
        Nyra
      </span>
    </span>
  )
}
