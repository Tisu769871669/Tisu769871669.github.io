import { cpSync, existsSync, mkdirSync, copyFileSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const distDir = 'dist'
const indexFile = join(distDir, 'index.html')
const postSlugs = readdirSync('src/content/posts')
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => file.replace(/\.mdx$/, ''))

const contentSource = readFileSync('src/lib/content.ts', 'utf8')
const projectBlock = contentSource.match(/export const projects:[\s\S]*?\n\]/)?.[0] ?? ''
const projectSlugs = Array.from(projectBlock.matchAll(/slug: '([^']+)'/g), (match) => match[1])

const routes = [
  'notes',
  'blog',
  'projects',
  'about',
  ...postSlugs.map((slug) => `blog/${slug}`),
  ...projectSlugs.map((slug) => `projects/${slug}`)
]

for (const route of routes) {
  const target = join(distDir, route, 'index.html')
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(indexFile, target)
}

console.log(`Generated ${routes.length} static route entries.`)

// 根地址是作品集：笔记的入口都复制好以后，再把 portfolio/ 盖到根目录，只允许它替换 index.html。
const portfolioDir = 'portfolio'
for (const name of readdirSync(portfolioDir)) {
  if (name !== 'index.html' && existsSync(join(distDir, name))) {
    throw new Error(`portfolio/${name} would overwrite a file of the notes site`)
  }
}
cpSync(portfolioDir, distDir, { recursive: true })
console.log('Placed the portfolio at the site root.')
