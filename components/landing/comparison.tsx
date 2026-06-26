import { Icon } from '@/components/icons'

const rows = [
  { label: 'Time to first insight', traditional: 'Weeks of setup', ai: 'Minutes' },
  { label: 'Engineering required', traditional: 'Dedicated team', ai: 'None' },
  { label: 'Model maintenance', traditional: 'Manual retraining', ai: 'Automatic' },
  { label: 'Scaling', traditional: 'Provision & tune', ai: 'Elastic, instant' },
  { label: 'Real-time processing', traditional: false, ai: true },
  { label: 'Natural language queries', traditional: false, ai: true },
]

export function Comparison() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-accent">
            Why switch
          </span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Traditional workflow vs Nyra automation
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-border">
          <div className="grid grid-cols-[1.4fr_1fr_1fr] bg-card/40">
            <div className="p-4 text-sm font-medium text-muted-foreground sm:p-5">
              Capability
            </div>
            <div className="border-l border-border p-4 text-center text-sm font-medium text-muted-foreground sm:p-5">
              Traditional
            </div>
            <div className="border-l border-border bg-primary/10 p-4 text-center text-sm font-semibold text-foreground sm:p-5">
              Nyra
            </div>
          </div>

          {rows.map((r, i) => (
            <div
              key={r.label}
              className={`grid grid-cols-[1.4fr_1fr_1fr] border-t border-border ${
                i % 2 ? 'bg-card/20' : ''
              }`}
            >
              <div className="p-4 text-sm sm:p-5">{r.label}</div>
              <div className="flex items-center justify-center border-l border-border p-4 text-center text-sm text-muted-foreground sm:p-5">
                {typeof r.traditional === 'boolean' ? (
                  r.traditional ? (
                    <Icon name="chevron-up-solid" className="size-4 text-muted-foreground" />
                  ) : (
                    <Icon name="x-mark" className="size-4 text-muted-foreground/60" />
                  )
                ) : (
                  r.traditional
                )}
              </div>
              <div className="flex items-center justify-center border-l border-border bg-primary/5 p-4 text-center text-sm font-medium sm:p-5">
                {typeof r.ai === 'boolean' ? (
                  r.ai ? (
                    <Icon name="chevron-up-solid" className="size-4 text-primary" />
                  ) : (
                    <Icon name="x-mark" className="size-4 text-muted-foreground/60" />
                  )
                ) : (
                  <span className="text-foreground">{r.ai}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
