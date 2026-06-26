import { Icon } from '@/components/icons'
import { DashboardMock } from './dashboard-mock'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24"
    >
      {/* soft ambient glow background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute right-[8%] top-[30%] h-[280px] w-[280px] rounded-full bg-accent/15 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(to right, color-mix(in oklch, var(--foreground) 8%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 8%, transparent) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage:
              'radial-gradient(ellipse 70% 55% at 50% 30%, black 40%, transparent 80%)',
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <a
            href="#features"
            className="reveal inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
            style={{ animationDelay: '0ms' }}
          >
            <Icon name="cog" className="size-3.5 text-accent" />
            Introducing Nyra Pipelines v3
            <Icon name="chevron-right" className="size-3.5" />
          </a>

          <h1
            className="reveal mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '80ms' }}
          >
            Turn raw data into{' '}
            <span className="text-glow bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              decisions
            </span>
            , automatically.
          </h1>

          <p
            className="reveal mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            The next-gen AI platform that ingests, processes, and acts on your
            data in real time — predictive analytics and workflow automation
            without the engineering overhead.
          </p>

          <div
            className="reveal mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href="#pricing"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform duration-150 ease-out hover:scale-[1.03] sm:w-auto"
            >
              Start Free
              <Icon
                name="chevron-right"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#demo"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors duration-150 hover:bg-card sm:w-auto"
            >
              <Icon name="arrow-path" className="size-4 text-accent" />
              Watch demo
            </a>
          </div>
        </div>

        <div
          className="reveal mt-14 animate-float sm:mt-16"
          style={{ animationDelay: '320ms' }}
        >
          <DashboardMock />
        </div>
      </div>
    </section>
  )
}
