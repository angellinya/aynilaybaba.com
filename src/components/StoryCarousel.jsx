import { useRef, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')

function ArrowButton({ direction, target, onClick, className = '' }) {
  const isPrev = direction === 'prev'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? `Previous: ${pad(target + 1)}` : `Next: ${pad(target + 1)}`}
      className={`flex items-center gap-2 rounded-full border border-terracotta/30 bg-sand/70 px-4 py-3 font-display text-ink/80 backdrop-blur-sm transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream lg:flex-col lg:gap-1.5 lg:px-3 lg:py-4 ${className}`}
    >
      <span className="font-sans text-sm" aria-hidden="true">
        {isPrev ? '←' : '→'}
      </span>
      <span className="text-xl leading-none">{pad(target + 1)}</span>
    </button>
  )
}

export default function StoryCarousel({ slides }) {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)
  const last = slides.length - 1

  const goTo = (index) => {
    const track = trackRef.current
    if (!track || index < 0 || index > last) return
    track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' })
  }

  const handleScroll = () => {
    const track = trackRef.current
    if (!track) return
    const index = Math.round(track.scrollLeft / track.clientWidth)
    setActive(Math.min(Math.max(index, 0), last))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') goTo(active + 1)
    if (e.key === 'ArrowLeft') goTo(active - 1)
  }

  return (
    <section
      className="px-4 pb-24 sm:px-6 sm:pb-28"
      aria-roledescription="carousel"
      aria-label="About"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-clay/15 bg-sand/60">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-butter/30 blur-[110px]" />
            <div className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-lavender/20 blur-[120px]" />
            <div className="absolute left-1/2 top-1/3 h-64 w-64 rounded-full bg-sienna/10 blur-[110px]" />
          </div>

          {active > 0 && (
            <ArrowButton
              direction="prev"
              target={active - 1}
              onClick={() => goTo(active - 1)}
              className="absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 lg:flex"
            />
          )}
          {active < last && (
            <ArrowButton
              direction="next"
              target={active + 1}
              onClick={() => goTo(active + 1)}
              className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 lg:flex"
            />
          )}

          <div
            ref={trackRef}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus:outline-none"
          >
            {slides.map((slide, i) => {
              const [summary, ...rest] = slide.paragraphs
              return (
                <article
                  key={slide.title}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${pad(i + 1)} / ${pad(slides.length)}`}
                  className="flex w-full flex-none snap-start flex-col justify-center px-7 pb-10 pt-12 text-center sm:px-12 sm:pt-16 lg:px-28 lg:py-16 lg:text-left"
                >
                  <div className="mx-auto grid max-w-2xl items-center gap-6 lg:max-w-none lg:grid-cols-[4fr_8fr] lg:gap-14">
                    <h2 className="font-display text-3xl font-medium leading-tight text-terracotta sm:text-4xl">
                      {slide.title}
                    </h2>
                    <div className="space-y-4">
                      <p className="leading-relaxed text-ink/70">{summary}</p>
                      {rest.map((block, j) =>
                        typeof block === 'string' ? (
                          <p key={block} className="leading-[1.8] text-ink/70">
                            {block}
                          </p>
                        ) : (
                          <ul key={j} className="space-y-2.5 leading-relaxed text-ink/70">
                            {block.list.map((item) => (
                              <li key={item}>
                                <span
                                  className="mr-3 inline-block h-1 w-1 rounded-full bg-terracotta/70 align-middle"
                                  aria-hidden="true"
                                />
                                {item}
                              </li>
                            ))}
                          </ul>
                        ),
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="flex items-center justify-between gap-4 px-7 pb-8 sm:px-12 lg:justify-center lg:pb-10">
            <div className="w-24 lg:hidden">
              {active > 0 && (
                <ArrowButton
                  direction="prev"
                  target={active - 1}
                  onClick={() => goTo(active - 1)}
                />
              )}
            </div>
            <nav className="hidden gap-2 lg:flex" aria-label="Slides">
              {slides.map((slide, i) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`${pad(i + 1)}: ${slide.title}`}
                  aria-current={active === i ? 'true' : undefined}
                  className={`border-b px-2.5 py-1.5 font-display text-xl transition-colors ${
                    active === i
                      ? 'border-ink text-ink'
                      : 'border-transparent text-ink/50 hover:text-ink'
                  }`}
                >
                  {pad(i + 1)}
                </button>
              ))}
            </nav>
            <p className="font-display text-xl text-ink/60 lg:hidden">
              {pad(active + 1)} / {pad(slides.length)}
            </p>
            <div className="flex w-24 justify-end lg:hidden">
              {active < last && (
                <ArrowButton
                  direction="next"
                  target={active + 1}
                  onClick={() => goTo(active + 1)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
