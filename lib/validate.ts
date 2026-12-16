import validator from 'validator'

/** Values of the contact form. */
export interface ContactValues {
  name: string
  email: string
  message: string
}

/** Keys of the translated validation messages (`contact.errors.<code>` in messages/*.json). */
export type ContactErrorCode = 'nameRequired' | 'emailRequired' | 'emailInvalid' | 'messageRequired' | 'messageTooShort'

/** Field-level error codes, keyed by field name. */
export type ContactErrors = Partial<Record<keyof ContactValues, ContactErrorCode>>

/** Validates the contact form and returns one error code per invalid field. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (!values.name.trim()) errors.name = 'nameRequired'
  if (!values.email.trim()) errors.email = 'emailRequired'
  else if (!validator.isEmail(values.email)) errors.email = 'emailInvalid'
  if (!values.message.trim()) errors.message = 'messageRequired'
  else if (!validator.isLength(values.message.trim(), { min: 10 })) errors.message = 'messageTooShort'
  return errors
}
