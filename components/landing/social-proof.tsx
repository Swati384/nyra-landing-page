const companies = [
  'Northwind',
  'Quantel',
  'Lumaforge',
  'Vertexa',
  'Cobalt',
  'Heliux',
  'Datapine',
  'Orbital',
]

const metrics = [
  { value: '12,000+', label: 'Teams onboarded' },
  { value: '8.4B', label: 'Records / day' },
  { value: '99.99%', label: 'Uptime SLA' },
]

export function SocialProof() {
  return (
    <section className="border-y border-border bg-card/30 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Trusted by data teams at fast-growing companies
        </p>

        {/* marquee */}
        <div
          className="group relative mt-8 overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
          }}
        >
          <div className="flex w-max animate-marquee items-center gap-12 group-hover:[animation-play-state:paused]">
            {[...companies, ...companies].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap text-lg font-semibold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground"
                aria-hidden={i >= companies.length}
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-8 sm:grid-cols-3">
          {metrics.map((m) => (
            <div key={m.label} className="text-center">
              <dt className="sr-only">{m.label}</dt>
              <dd>
                <span className="block font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                  {m.value}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {m.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
