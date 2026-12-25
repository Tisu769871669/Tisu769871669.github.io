import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { posts, projects, readContactEmail, siteProfile } from '../lib/content'

const portfolio = readFileSync('portfolio/index.html', 'utf8')

describe('public content privacy', () => {
  it('does not expose phone numbers or company-specific interview material', () => {
    const serialized = JSON.stringify({ posts, projects, siteProfile })
    const interviewNotes = '面' + '经'
    const companyName = '大' + '疆'

    expect(serialized).not.toMatch(/1[3-9]\d{9}/)
    expect(serialized).not.toContain(interviewNotes)
    expect(serialized).not.toContain(companyName)
  })

  it('keeps contact surface to email and GitHub only', () => {
    expect(readContactEmail()).toMatch(/^[^@\s]+@[^@\s]+$/)
    expect(portfolio).toContain(`data-m="${siteProfile.contact.emailCode}"`)
    expect(siteProfile.contact.github).toBe('https://github.com/Tisu769871669')
    expect(Object.keys(siteProfile.contact)).toEqual(['emailCode', 'github'])
  })

  it('never spells the email out in the source', () => {
    const sources = ['src', 'scripts', 'public'].flatMap((dir) =>
      readdirSync(dir, { recursive: true })
        .map((file) => `${dir}/${file}`)
        .filter((file) => /\.(tsx?|mdx|mjs|css|html)$/.test(file))
    )
    for (const file of [...sources, 'index.html', 'README.md']) {
      expect(readFileSync(file, 'utf8').includes(readContactEmail()), file).toBe(false)
    }
  })

  it('avoids first-person self-packaging in public copy', () => {
    const publicCopyFiles = [
      'index.html',
      'src/App.tsx',
      'src/lib/content.ts',
      ...readdirSync('src/content/posts').map((file) => `src/content/posts/${file}`)
    ]
    const publicCopy = publicCopyFiles.map((file) => readFileSync(file, 'utf8')).join('\n')

    // 真名只出现在作品集里，从那边读出来比对，不写在这里。
    const realName = portfolio.match(/<title>(.+?)的作品集/)?.[1]
    expect(realName).toBeTruthy()
    expect(publicCopy).not.toContain(realName)
    expect(publicCopy).not.toContain('ZJ')
    expect(publicCopy).not.toContain('我')
  })
})
