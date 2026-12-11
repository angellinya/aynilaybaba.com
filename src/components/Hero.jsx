import aynilPortrait from '../assets/images/aynilmain.webp'
import { Link } from 'react-router-dom'
import { Button } from './ui'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-clay/15 blur-[130px]" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-sienna/10 blur-[130px]" />
      </div>

      <div className="mx-auto grid min-h-screen w-full max-w-6xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-24">
        <div className="animate-fade-up">
          <p className="mb-6 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.3em] text-ink/55">
            <span className="h-px w-10 bg-clay" />
            Psychologist · Writer · Speaker
          </p>

          <h1 className="font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl lg:text-6xl">
            Aynil <span className="text-terracotta">Aybaba</span>
          </h1>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink/65">
            I bring together psychology, neuroscience, and storytelling to help people understand
            themselves, navigate change, and create more intentional lives.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button to="/contact" variant="primary">
              Book a Session
            </Button>
            <Link
              to="/books"
              className="group text-sm font-medium uppercase tracking-[0.2em] text-ink/70 transition-colors hover:text-terracotta"
            >
              Read the Novel{' '}
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        <div className="animate-fade-up relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-2xl shadow-ink/15">
            <img
              src={aynilPortrait}
              alt="Aynil Aybaba"
              className="h-full w-full object-cover object-[50%_35%]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
