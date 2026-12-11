import emailjs from '@emailjs/browser'

/** Sends the contact form via EmailJS using the NEXT_PUBLIC_EMAILJS_* credentials. */
export function sendContactEmail(form: HTMLFormElement): Promise<unknown> {
    return emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? '',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? '',
        form,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? '' }
    )
}
