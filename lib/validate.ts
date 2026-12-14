import validator from 'validator'

/** Values of the contact form. */
export interface ContactValues {
    name: string
    email: string
    message: string
}

/** Field-level error messages, keyed by field name. */
export type ContactErrors = Partial<Record<keyof ContactValues, string>>

/** Validates the contact form and returns one message per invalid field. */
export function validateContact(values: ContactValues): ContactErrors {
    const errors: ContactErrors = {}
    if (!values.name.trim()) errors.name = 'Please enter your name.'
    if (!values.email.trim()) errors.email = 'Please enter your email.'
    else if (!validator.isEmail(values.email)) errors.email = 'Please enter a valid email.'
    if (!values.message.trim()) errors.message = 'Please leave a message.'
    else if (!validator.isLength(values.message.trim(), { min: 10 })) errors.message = 'Message must be at least 10 characters.'
    return errors
}
