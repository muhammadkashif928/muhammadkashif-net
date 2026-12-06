#!/usr/bin/env node
/**
 * Prepare the portfolio images used inside blog posts.
 *
 *   node scripts/work-images.mjs
 *
 * Finds every /case-studies/ image used by a brief or a post, makes the
 * missing -640 / -1280 webp versions from the full-size original, and records
 * dimensions in data/work-images.json for components/WorkThumbs.jsx.
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const pub = (src) => path.join('public', src)
// The furniture salve originals sit in nested folders from an older layout.
const masterFor = (src) => {
  const base = src.replace(/-\d+\.webp$/, '')
  const name = path.basename(base)
  return [`${base}.jpg`, `/case-studies/leather-hero/after/${name}.jpg`, `/case-studies/leather-hero/before/${name}.jpg`]
    .slice(0, src.includes('/leather-hero-furniture-salve/') ? 3 : 1)
    .find((f) => fs.existsSync(pub(f)))
}

const files = [
  ...fs.readdirSync('content/scheduled').map((f) => `content/scheduled/${f}`),
  ...fs.readdirSync('app').map((d) => `app/${d}/page.js`).filter((f) => fs.existsSync(f) && fs.readFileSync(f, 'utf8').includes('<WorkThumbs')),
]
const used = new Set(files.flatMap((f) => fs.readFileSync(f, 'utf8').match(/\/case-studies\/[a-z0-9-]+\/[\w.-]+\.webp/g) || []))

const out = {}
for (const src of [...used].sort()) {
  const master = /-\d+\.webp$/.test(src) ? masterFor(src) : null
  if (!fs.existsSync(pub(src))) {
    if (!master) throw new Error(`No image and no original for ${src}`)
    await sharp(pub(master)).resize({ width: Number(src.match(/-(\d+)\.webp$/)[1]) }).webp({ quality: 80 }).toFile(pub(src))
  }
  const { width: w, height: h } = await sharp(pub(src)).metadata()
  out[src] = { w, h }
  if (master && w < 1000) {
    const large = src.replace(/-\d+\.webp$/, '-1280.webp')
    if (!fs.existsSync(pub(large))) await sharp(pub(master)).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 78 }).toFile(pub(large))
    const lw = (await sharp(pub(large)).metadata()).width
    if (lw > w) Object.assign(out[src], { large, lw })
  }
}
fs.writeFileSync('data/work-images.json', JSON.stringify(out, null, 1) + '\n')
console.log(`${Object.keys(out).length} images recorded`)
