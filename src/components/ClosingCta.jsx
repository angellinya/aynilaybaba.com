import { Link } from 'react-router-dom'
import { Button } from './ui'

export default function ClosingCta({ kicker = "Let's talk", title, text, action, secondary }) {
  return (
    <section className="bg-gradient-to-b from-transparent to-sand/70 px-6 pb-32 pt-20 sm:pb-40 sm:pt-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto mb-10 block h-14 w-px bg-clay/50" />
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-terracotta">{kicker}</p>
        <h2 className="mt-6 font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-ink/70">{text}</p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          <Button to={action.to} href={action.href} variant="primary">
            {action.label}
          </Button>
          {secondary && (
            <Link
              to={secondary.to}
              className="group text-sm font-medium uppercase tracking-[0.2em] text-ink/70 transition-colors hover:text-terracotta"
            >
              {secondary.label}{' '}
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
