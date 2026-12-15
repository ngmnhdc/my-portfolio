'use client'

import { useTranslations } from 'next-intl'
import { useRef, useState } from 'react'
import { sendContactEmail } from '~/lib/email'
import { type ContactErrors, type ContactValues, validateContact } from '~/lib/validate'

const INITIAL: ContactValues = { name: '', email: '', message: '' }

interface Toast {
  kind: 'success' | 'error'
  text: string
}

const FIELD =
  'mt-1 w-full rounded-md bg-card px-3 py-2 text-foreground shadow-[0_0_0_1px_var(--border)] outline-none placeholder:text-muted-foreground focus:shadow-[0_0_0_1px_var(--gray-9)]'

/** Contact form with field-level validation, loading state and result toast. */
export function ContactForm() {
  const t = useTranslations('contact')
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<ContactValues>(INITIAL)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState<Toast | null>(null)

  /** Updates one field and clears its error. */
  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  /** Validates, sends the email and reports the result via toast. */
  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length > 0 || !formRef.current) return

    setLoading(true)
    try {
      await sendContactEmail(formRef.current)
      setValues(INITIAL)
      setToast({ kind: 'success', text: t('success') })
    } catch {
      setToast({ kind: 'error', text: t('error') })
    } finally {
      setLoading(false)
    }
  }

  const invalid = Object.keys(validateContact(values)).length > 0

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <label htmlFor="name" className="text-muted-foreground">
        {t('name')}
        <input
          id="name"
          name="name"
          className={FIELD}
          placeholder={t('namePlaceholder')}
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
        />
      </label>
      {errors.name && (
        <span role="alert" className="-mt-3 text-xs text-[var(--signal)]">
          {t(`errors.${errors.name}`)}
        </span>
      )}
      <label htmlFor="email" className="text-muted-foreground">
        {t('email')}
        <input
          id="email"
          name="email"
          type="email"
          className={FIELD}
          placeholder={t('emailPlaceholder')}
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
        />
      </label>
      {errors.email && (
        <span role="alert" className="-mt-3 text-xs text-[var(--signal)]">
          {t(`errors.${errors.email}`)}
        </span>
      )}
      <label htmlFor="message" className="text-muted-foreground">
        {t('message')}
        <textarea
          id="message"
          name="message"
          rows={4}
          className={FIELD}
          placeholder={t('messagePlaceholder')}
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
        />
      </label>
      {errors.message && (
        <span role="alert" className="-mt-3 text-xs text-[var(--signal)]">
          {t(`errors.${errors.message}`)}
        </span>
      )}
      <button
        type="submit"
        disabled={loading || invalid}
        className="w-fit rounded-full bg-foreground px-4 py-2 text-background transition-opacity active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {loading ? t('sending') : t('send')}
      </button>
      {toast && (
        <p role="status" className="rounded-md bg-card px-3 py-2 shadow-[0_0_0_1px_var(--border)]">
          <span className="spec-signal" style={toast.kind === 'success' ? { background: 'var(--gray-9)' } : undefined} />
          {toast.text}
        </p>
      )}
    </form>
  )
}
