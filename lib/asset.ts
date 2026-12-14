/** Prefixes a public asset path with the GitHub Pages base path in production. */
export function asset(path: string): string {
    return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`
}
