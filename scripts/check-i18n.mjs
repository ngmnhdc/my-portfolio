import { readFileSync } from 'node:fs'

/** Flattens a message tree into `path -> value-kind` entries; arrays contribute their length. */
function flatten(value, prefix = '', out = {}) {
  if (Array.isArray(value)) {
    out[prefix + '[]'] = value.length
    value.forEach((item, index) => flatten(item, `${prefix}[${index}]`, out))
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) flatten(child, prefix ? `${prefix}.${key}` : key, out)
  } else {
    out[prefix] = typeof value
  }
  return out
}

const load = (locale) => flatten(JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), 'utf8')))

const reference = load('en')
let failed = false

for (const locale of ['vi']) {
  const target = load(locale)
  for (const key of Object.keys(reference)) {
    if (!(key in target)) {
      console.error(`[${locale}] missing: ${key}`)
      failed = true
    } else if (reference[key] !== target[key]) {
      console.error(`[${locale}] mismatch at ${key}: en=${reference[key]} ${locale}=${target[key]}`)
      failed = true
    }
  }
  for (const key of Object.keys(target)) {
    if (!(key in reference)) {
      console.error(`[${locale}] extra: ${key}`)
      failed = true
    }
  }
}

if (failed) process.exit(1)
console.log('i18n: en.json and vi.json have the same keys')
