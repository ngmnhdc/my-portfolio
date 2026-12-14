import Link from 'next/link'

/** 404 page. */
export default function NotFound() {
    return (
        <div className="enter pt-16">
            <p className="page-eyebrow">404</p>
            <h1 className="mt-3 text-[1.75rem] font-semibold tracking-[-0.03em]">Page not found</h1>
            <p className="page-introduction mt-3">That page does not exist or has moved.</p>
            <Link href="/" className="mt-6 inline-block underline decoration-dotted underline-offset-4">
                Back home
            </Link>
        </div>
    )
}
