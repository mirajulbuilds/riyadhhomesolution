/**
 * Exports drawn service pictures (design/service-art/<slug>.svg) to public/service-photos/<slug>.webp,
 * for services that have no real photo yet (owner 2026-12-08: "draw the missing ones in code").
 *
 *   npm run service-art
 *
 * Each 400×400 sticker is placed on a 4:3 card (800×600) with a soft tint and a white circle, the
 * same look as the card placeholder. Add the slug to SERVICE_PHOTOS in src/content/service-photos.ts.
 * A real photo later simply replaces the .webp (then delete the SVG).
 */
import { mkdirSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const SRC = fileURLToPath(new URL('../design/service-art/', import.meta.url))
const OUT = fileURLToPath(new URL('../public/service-photos/', import.meta.url))
const W = 800
const H = 600
const ART = 470

/** Card tint per service (brand palette, light); default navy tint. */
const TINT: Record<string, string> = {
  'smart-lock-installation': '#FDEEDC',
}

mkdirSync(OUT, { recursive: true })

for (const file of readdirSync(SRC).filter((f) => f.endsWith('.svg'))) {
  const slug = file.slice(0, -4)
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">` +
      `<rect width="${W}" height="${H}" fill="${TINT[slug] ?? '#EAF0F6'}"/>` +
      `<circle cx="${W / 2}" cy="${H / 2}" r="${H * 0.43}" fill="#FFFFFF" fill-opacity="0.6"/></svg>`,
  )
  const art = await sharp(`${SRC}${file}`, { density: (72 * ART) / 400 }).resize(ART, ART).png().toBuffer()
  await sharp(bg)
    .composite([{ input: art, left: (W - ART) / 2, top: (H - ART) / 2 }])
    .webp({ quality: 82, effort: 6 })
    .toFile(`${OUT}${slug}.webp`)
  console.log(`service-photos/${slug}.webp`)
}
