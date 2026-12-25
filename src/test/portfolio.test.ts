import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'

const files = readdirSync('portfolio', { recursive: true }).map(String)
const html = readFileSync('portfolio/index.html', 'utf8')

describe('portfolio at the site root', () => {
  it('contains only the published page and its assets', () => {
    const allowed = /^(img|fonts|index\.html|style\.css|(demo|mail)\.js|img\/[\w-]+\.(webp|svg)|fonts\/(\w+\.woff2|LICENSE\.txt))$/
    expect(files.filter((file) => !allowed.test(file.replaceAll('\\', '/')))).toEqual([])
  })

  it('links to the notes and keeps the email out of the source', () => {
    expect(html).toContain('href="/notes/"')
    expect(html).not.toMatch(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i)
    expect(html).not.toContain('主人')
  })
})
