import { Icon } from '@/components/icons'

export function FinalCta() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card/40 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute left-1/2 top-0 h-64 w-[640px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-accent/15 blur-[90px]" />
          </div>

          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
            Ready to automate your data pipeline?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-pretty text-muted-foreground">
            Join 12,000+ teams turning raw data into decisions. Start free — no
            credit card required.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#pricing"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-transform duration-150 ease-out hover:scale-[1.03] sm:w-auto"
            >
              Start Free
              <Icon
                name="chevron-right"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#"
              className="inline-flex w-full items-center justify-center rounded-full border border-border bg-background/40 px-7 py-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-background/70 sm:w-auto"
            >
              Talk to sales
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
