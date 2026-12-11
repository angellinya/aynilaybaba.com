import { useState } from 'react'
import Seo from '../components/Seo'
import { Button, Eyebrow } from '../components/ui'

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/angellinya.writes/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@aynilaybaba' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@aynilaybaba' },
  { label: 'Email', href: 'mailto:ps.aynilaybaba@gmail.com' },
]

const inquiryTypes = [
  'Wellbeing session',
  'Speaking or workshop',
  'Writing or press',
  'Research or collaboration',
  'Partnership',
  'Something else',
]

const initialForm = { name: '', email: '', type: inquiryTypes[0], message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please share your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email.'
    if (!form.message.trim()) next.message = "Let me know what you'd like to talk about."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const subject = `${form.type}: enquiry from ${form.name}`
    const body = `${form.message}\n\n${form.name} (${form.email})`
    window.location.href = `mailto:ps.aynilaybaba@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const fieldClass = (field) =>
    `w-full rounded-xl border bg-white/80 px-4 py-3 text-ink placeholder:text-ink/35 focus:border-clay/50 focus:outline-none focus:ring-2 focus:ring-sienna/20 ${
      errors[field] ? 'border-plum/60' : 'border-clay/20'
    }`

  return (
    <section className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-lavender/25 blur-[130px]" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-butter/40 blur-[120px]" />
      </div>
      <div className="mx-auto max-w-5xl px-6 pb-28 pt-36">
        <Seo
          title="Contact | Aynil Aybaba"
          description="Get in touch with Aynil Aybaba about wellbeing sessions, speaking, writing, research, or a partnership."
        />
        <div className="mb-20 max-w-xl">
          <Eyebrow className="mb-3">Get in Touch</Eyebrow>
          <h1 className="font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
            Let's start a conversation.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/60">
            Sessions, speaking, writing, research, or a partnership idea, I'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-[1fr_20rem] md:gap-10">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 rounded-[2rem] border border-clay/15 bg-shell/80 p-8 sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink/70">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={update('name')}
                  className={fieldClass('name')}
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1.5 text-xs text-plum">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink/70">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  className={fieldClass('email')}
                  placeholder="you@email.com"
                />
                {errors.email && <p className="mt-1.5 text-xs text-plum">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="type" className="mb-2 block text-sm font-medium text-ink/70">
                What's this about?
              </label>
              <select
                id="type"
                value={form.type}
                onChange={update('type')}
                className={fieldClass('type')}
              >
                {inquiryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink/70">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={update('message')}
                className={fieldClass('message')}
                placeholder="Tell me a little about what you're looking for."
              />
              {errors.message && <p className="mt-1.5 text-xs text-plum">{errors.message}</p>}
            </div>

            <Button type="submit" variant="primary">
              Send Message
            </Button>
            <p className="text-xs text-ink/40">
              This opens your email client with the message pre-filled; nothing is sent without your
              confirmation.
            </p>
          </form>

          <div className="self-start rounded-[2rem] bg-sand p-8 sm:p-10">
            <div>
              <Eyebrow className="mb-3 text-xs">Find me</Eyebrow>
              <div className="flex flex-col gap-2">
                {socials
                  .filter((s) => s.label !== 'Email')
                  .map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-ink/60 transition-colors hover:text-clay"
                    >
                      {social.label}
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
