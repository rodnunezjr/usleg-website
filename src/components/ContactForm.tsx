import { useState, type FormEvent } from 'react'
import { chapterOptions, contact } from '../data/site'

const formspreeId = import.meta.env.VITE_FORMSPREE_ID

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

type Fields = {
  name: string
  titleCompany: string
  email: string
  chapter: string
  message: string
}

const empty: Fields = {
  name: '',
  titleCompany: '',
  email: '',
  chapter: '',
  message: '',
}

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty)
  const [status, setStatus] = useState<Status>('idle')

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }))
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!formspreeId) {
      const subject = encodeURIComponent(`US LEG inquiry from ${fields.name}`)
      const body = encodeURIComponent(
        [
          `Name: ${fields.name}`,
          `Title / Company: ${fields.titleCompany}`,
          `Email: ${fields.email}`,
          `Chapter of interest: ${fields.chapter}`,
          '',
          fields.message,
        ].join('\n'),
      )
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: fields.name,
          titleCompany: fields.titleCompany,
          email: fields.email,
          chapter: fields.chapter,
          message: fields.message,
        }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const inputCls =
    'w-full border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/45 focus:border-brand-gold focus:outline-none'

  if (status === 'sent' || status === 'mailto') {
    return (
      <div className="border border-brand-gold/50 bg-white/5 px-4 py-4 text-sm leading-relaxed text-white">
        {status === 'sent' ? (
          <p>Thank you. Your inquiry has been sent, and we will get back to you.</p>
        ) : (
          <p>
            Your email client should open with a pre-filled message to{' '}
            <a className="underline decoration-brand-gold underline-offset-4" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            . If it does not, please email us directly.
          </p>
        )}
        <button
          type="button"
          className="mt-4 text-sm font-semibold text-brand-gold-light underline underline-offset-4"
          onClick={() => {
            setFields(empty)
            setStatus('idle')
          }}
        >
          Send another inquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Name</span>
        <input
          type="text"
          required
          value={fields.name}
          onChange={(e) => update('name', e.target.value)}
          autoComplete="name"
          className={inputCls}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Title / Company</span>
        <input
          type="text"
          required
          value={fields.titleCompany}
          onChange={(e) => update('titleCompany', e.target.value)}
          autoComplete="organization"
          className={inputCls}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Email</span>
        <input
          type="email"
          required
          value={fields.email}
          onChange={(e) => update('email', e.target.value)}
          autoComplete="email"
          className={inputCls}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Chapter of interest</span>
        <select
          required
          value={fields.chapter}
          onChange={(e) => update('chapter', e.target.value)}
          className={`${inputCls} bg-brand-navy-deep`}
        >
          <option value="">Select a chapter</option>
          {chapterOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Message</span>
        <textarea
          required
          value={fields.message}
          onChange={(e) => update('message', e.target.value)}
          rows={4}
          className={inputCls}
        />
      </label>
      <button type="submit" disabled={status === 'sending'} className="btn-gold w-full disabled:opacity-60">
        {status === 'sending' ? 'Sending…' : 'Send inquiry'}
      </button>
      {status === 'error' && (
        <p className="text-sm text-red-200">
          Something went wrong. Email us directly at{' '}
          <a className="underline" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          .
        </p>
      )}
    </form>
  )
}
