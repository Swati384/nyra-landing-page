import Image from 'next/image'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      'Nyra replaced three internal tools and a full data engineering sprint. We went from raw events to live churn predictions in an afternoon.',
    name: 'Priya Nair',
    role: 'VP Data, Northwind',
    avatar: '/avatars/avatar-1.png',
  },
  {
    quote:
      'The automation engine is the real deal. Pipelines that used to break weekly now run untouched — our team finally ships insights, not infrastructure.',
    name: 'Marcus Ellington',
    role: 'Head of Analytics, Quantel',
    avatar: '/avatars/avatar-2.png',
  },
  {
    quote:
      'Sub-50ms processing at our volume felt impossible. Nyra made it boring. Accuracy is up, latency is down, and security passed our audit on day one.',
    name: 'Yuki Tanaka',
    role: 'CTO, Lumaforge',
    avatar: '/avatars/avatar-3.png',
  },
]

export function Testimonials() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-accent">Testimonials</span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Loved by data teams everywhere
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-border bg-card/40 p-6 transition-colors duration-200 hover:border-primary/40 hover:bg-card/70"
            >
              <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-foreground/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={44}
                  height={44}
                  className="size-11 rounded-full object-cover ring-1 ring-border"
                />
                <span>
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
