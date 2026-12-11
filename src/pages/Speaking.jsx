import Seo from '../components/Seo'
import ClosingCta from '../components/ClosingCta'
import { Eyebrow } from '../components/ui'

const topics = [
  'Psychology & neuroscience, made accessible',
  'Mental wellbeing & emotional regulation',
  'Psychological flexibility & resilience',
  'Habits, motivation & behaviour change',
  'Mindfulness & self-compassion',
]

const formats = [
  {
    title: 'Keynotes & Talks',
    text: 'A focused talk for a conference, school, or company event, translating psychological research into something your audience can actually use.',
  },
  {
    title: 'Workshops',
    text: 'Interactive, multi-session formats for teams and communities who want to go deeper than a single talk allows.',
  },
  {
    title: 'Panels & Guest Appearances',
    text: "Conversations on psychology, wellbeing, creativity, and the research I'm exploring, for panels, podcasts, and events.",
  },
  {
    title: 'Brand & Educational Collaborations',
    text: 'Thoughtful partnerships with organisations working in wellbeing, education, publishing, or lifestyle.',
  },
]

const experience = [
  'ESU Public Speaking National Champion',
  'ESU Public Speaking World Finalist',
  'İTÜ ACT Days Conference: presented to 200+ professionals on ACT and neuroscience',
  'ACT Türkiye: led a workshop on ACT in chronic physical illness',
  'HappySpace Wellbeing hosted workshops on anxiety, self-compassion, meaning, and behaviour change, drawing on ACT, CBT, and mindfulness',
]

const topicTints = ['bg-lavender/30', 'bg-butter/50', 'bg-sky/25', 'bg-sand', 'bg-sage/20']

const formatDots = ['bg-sienna', 'bg-lagoon', 'bg-mauve', 'bg-sage']

export default function Speaking() {
  return (
    <>
      <Seo
        title="Speaking & Collaborations | Aynil Aybaba"
        description="Talks, workshops, and collaborations on psychology, neuroscience, and wellbeing, for conferences, companies, schools, and communities."
      />
      <section className="relative overflow-hidden px-6 pb-24 pt-36 sm:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-sky/20 blur-[130px]" />
          <div className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-butter/40 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-4 flex items-center gap-4">
            <span className="h-px w-10 bg-clay" />
            <Eyebrow>Speaking & Collaborations</Eyebrow>
          </div>
          <h1 className="max-w-2xl font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
            Research, made worth listening to.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/60">
            I speak and run workshops on the psychology and neuroscience of everyday life, for
            conferences, companies, schools, and communities who want ideas that are actually
            useful.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow className="mb-6">Topics</Eyebrow>
          <div className="flex flex-wrap gap-3">
            {topics.map((topic, i) => (
              <span
                key={topic}
                className={`rounded-full px-5 py-2.5 text-sm text-ink/75 ${topicTints[i % topicTints.length]}`}
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-28">
        <div className="mx-auto max-w-6xl">
          <Eyebrow className="mb-10">Formats</Eyebrow>
          <div className="grid gap-6 sm:grid-cols-2">
            {formats.map((format, i) => (
              <div
                key={format.title}
                className="rounded-[1.75rem] border border-clay/15 bg-shell/80 p-8 sm:p-10"
              >
                <span className={`mb-8 block h-2.5 w-2.5 rounded-full ${formatDots[i]}`} />
                <h2 className="mb-3 font-serif text-2xl font-medium text-ink">{format.title}</h2>
                <p className="leading-relaxed text-ink/60">{format.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-sand px-8 py-16 sm:px-14 sm:py-20">
          <Eyebrow className="mb-6">Selected Experience</Eyebrow>
          <ul className="grid gap-x-12 gap-y-4 sm:grid-cols-2">
            {experience.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/70">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-sienna" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta
        title="Have an event in mind?"
        text="Tell me a little about your audience and what you're looking for, and I'll get back to you."
        action={{
          href: 'mailto:ps.aynilaybaba@gmail.com?subject=Speaking%20Enquiry',
          label: 'Enquire About Speaking',
        }}
      />
    </>
  )
}
