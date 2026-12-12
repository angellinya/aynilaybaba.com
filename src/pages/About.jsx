import Seo from '../components/Seo'
import ClosingCta from '../components/ClosingCta'
import StoryCarousel from '../components/StoryCarousel'
import aynilSecondary from '../assets/images/idefix2.webp'

const credentials = [
  'BSc (Hons) Psychology, University of Surrey',
  "MSc Applied Neuroscience, King's College London",
  'Creative Writing, University of Oxford',
  'Member, British Psychological Society',
]

const sections = [
  {
    title: 'In the Room',
    paragraphs: [
      "Here's what I actually do: I sit with people while they do the slow, unglamorous work of changing a pattern that's been running their life for years. Not a breakthrough moment, an actual process, which takes longer and is far less photogenic than therapy looks on TV.",
      "I work in ACT, CBT, and mindfulness-based approaches, because different problems need different tools and I'm not precious about which one wins. I've done this with more than a hundred people now, and I still find it the most interesting thing I do.",
      'I also build workshops through HappySpace Wellbeing, the company I co-founded with my sister, on things like anxiety, self-compassion, and the actual mechanics of changing a habit.',
    ],
  },
  {
    title: "Questions I Can't Stop Asking",
    paragraphs: [
      "I don't have a lab, a research post, or a tidy answer to any of this, just a psychologist's stubborn interest in the questions that keep nagging at me:",
      {
        list: [
          'What is the mind?',
          'How does it affect the body, and how does the body affect it right back?',
          'Is the soul the thing noticing all of it?',
          'What actually makes healing happen?',
          "And what's the best way to bring technology and mental health together without losing the human part?",
        ],
      },
      "I read about these the way other people read true crime: compulsively, and slightly too late at night. If you want the unfiltered version of my brain, that's what my social media is for.",
    ],
  },
  {
    title: "The World I'm Building",
    paragraphs: [
      "I'm writing a book about a girl who's worshipped for a lie. She must defy the people who raised her to discover who she really is. But when the world has already decided who she should be, what if the truth is more dangerous than the lie?",
      "The Rise of Chaos is a YA fantasy inspired by Central Asian mythology and the spirit of Avatar: The Last Airbender. It's the most purely fun thing I make, and also, somehow, the thing I take most seriously.",
      "Targeting 2027. I'll tell you more when I'm allowed to.",
    ],
  },
  {
    title: 'On Stage',
    paragraphs: [
      'I was a national public speaking champion and world finalist before I was a psychologist, which tells you something about where my instincts actually started.',
      "Now I use that instinct for work that matters more: making psychology and neuroscience make sense to actual rooms of actual people. 200+ professionals at İTÜ's ACT Days Conference, a workshop for ACT Türkiye on chronic illness, sessions for HappySpace Wellbeing on anxiety and self-compassion. I'm not interested in talks that sound smart. I'm interested in talks people still think about on the drive home.",
    ],
  },
]

export default function About() {
  return (
    <>
      <Seo
        title="About | Aynil Aybaba"
        description="Aynil Aybaba is a psychologist, writer, and speaker working across psychology, neuroscience, and a debut fantasy novel, The Rise of Chaos."
      />

      <section className="relative isolate overflow-hidden px-6 pb-24 pt-24 sm:pt-32 lg:pb-32">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-clay/15 blur-[130px]" />
          <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-sienna/10 blur-[130px]" />
        </div>

        <div className="mx-auto grid max-w-6xl items-start gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="animate-fade-up grid max-w-xl gap-10">
            <div className="space-y-5 text-ink/70">
              <h1 className="-mt-1 pb-4 font-serif text-2xl leading-none text-terracotta">
                Hello there,
              </h1>
              <p className="leading-relaxed">
                I spend most of my week helping people figure out why they keep doing the thing that
                isn't working. Then I go home and invent people who do the same thing, except with
                magic and significantly higher stakes.
              </p>
              <p className="leading-relaxed">Both jobs run on the same instinct, if I'm honest.</p>
              <p className="leading-relaxed">
                I'm a psychologist, BSc (Hons) in Psychology, MSc in Applied Neuroscience from
                King's College London, trained in ACT, CBT, and mindfulness, which mostly means I've
                spent years learning that "just think positive" is not, in fact, a treatment plan. I
                was also a national public speaking champion and world finalist, which explains a
                lot about how I ended up on stages talking about the brain to rooms full of
                strangers. And somewhere in the gaps, I wrote a YA fantasy novel. It's now in the
                revision stage, which is mostly me arguing with my past self. More on that soon.
              </p>
              <p className="leading-relaxed">
                Probably on a horse, or about to be, when I'm not doing any of the above.
              </p>
              <p className="pt-4 font-serif text-2xl text-ink">— Aynil</p>
            </div>

            <p className="border-t border-terracotta/20 pt-6 text-sm text-ink/50">
              {credentials.join(' · ')}
            </p>
          </div>

          <figure className="animate-fade-up mx-auto w-full max-w-sm lg:max-w-md">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-ink/10">
              <img
                src={aynilSecondary}
                alt="Aynil Aybaba with a horse"
                className="h-full w-full object-cover object-[52%_center]"
              />
            </div>
            <figcaption className="mt-6 font-serif text-lg leading-snug text-ink/70">
              "Turns out most growth looks suspiciously like standing still and refusing to bolt."
            </figcaption>
          </figure>
        </div>
      </section>

      <StoryCarousel slides={sections} />

      <ClosingCta
        title="Say hello."
        text="If any of this is interesting to you, a session, a talk, the book, or just a good conversation, get in touch. I reply to most things, usually with more enthusiasm than the message warranted."
        action={{ to: '/contact', label: 'Get in Touch' }}
      />
    </>
  )
}
