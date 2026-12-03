/**
 * Builds the share image (Open Graph / Twitter card) used by every page: public/brand/og-default.png,
 * 1200×630.
 *
 *   npm run og
 *
 * It is drawn from the brand's own vectors only (the reversed logo, whose lettering is already
 * outlines, and the hero room illustration), so no font has to be installed and the result is
 * the same on every machine. Run it again after changing the logo or the hero scene, then commit
 * the PNG.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { renderToStaticMarkup } from 'react-dom/server'
import sharp from 'sharp'
import { HeroScene } from '../src/components/home/HeroScene'

const WIDTH = 1200
const HEIGHT = 630
const OUT = fileURLToPath(new URL('../public/brand/og-default.png', import.meta.url))

const logoFile = readFileSync(fileURLToPath(new URL('../public/brand/RHS-logo-horizontal-reversed.svg', import.meta.url)), 'utf8')
const logoViewBox = /viewBox="([^"]+)"/.exec(logoFile)?.[1] ?? '0 0 1049.1 327.7'
const logoInner = logoFile.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')

// The finished room: the same markup the site ships, minus the outer <svg>.
const sceneMarkup = renderToStaticMarkup(<HeroScene label="" />)
const sceneInner = sceneMarkup.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')

const SCENE = { x: 628, y: 129, width: 496, height: 372, radius: 26 }
const LOGO = { x: 62, y: 232, width: 500 }
const [, , logoW = '1049.1', logoH = '327.7'] = logoViewBox.split(/\s+/)
const logoHeight = (LOGO.width * Number(logoH)) / Number(logoW)

const grid = Array.from({ length: 22 }, (_, i) => `<path d="M${i * 56} 0V${HEIGHT}"/>`)
  .concat(Array.from({ length: 12 }, (_, i) => `<path d="M0 ${i * 56}H${WIDTH}"/>`))
  .join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <radialGradient id="og-light" cx="0.86" cy="0.08" r="0.75">
      <stop offset="0" stop-color="#3BA3D9" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#3BA3D9" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="og-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.5" stop-color="#071A33" stop-opacity="0"/>
      <stop offset="1" stop-color="#071A33" stop-opacity="0.6"/>
    </linearGradient>
    <linearGradient id="og-fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="1"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <mask id="og-grid-mask"><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#og-fade)"/></mask>
    <clipPath id="og-scene-clip"><rect x="${SCENE.x}" y="${SCENE.y}" width="${SCENE.width}" height="${SCENE.height}" rx="${SCENE.radius}"/></clipPath>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#0B2545"/>
  <g stroke="#FFFFFF" stroke-opacity="0.07" stroke-width="1" fill="none" mask="url(#og-grid-mask)">${grid}</g>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#og-light)"/>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#og-shade)"/>

  <rect x="${LOGO.x + 20}" y="${LOGO.y - 44}" width="64" height="6" rx="3" fill="#F28C28"/>
  <svg x="${LOGO.x}" y="${LOGO.y}" width="${LOGO.width}" height="${logoHeight.toFixed(1)}" viewBox="${logoViewBox}">${logoInner}</svg>

  <rect x="${SCENE.x - 1}" y="${SCENE.y + 14}" width="${SCENE.width + 2}" height="${SCENE.height}" rx="${SCENE.radius}" fill="#071A33" opacity="0.55"/>
  <g clip-path="url(#og-scene-clip)">
    <svg x="${SCENE.x}" y="${SCENE.y}" width="${SCENE.width}" height="${SCENE.height}" viewBox="0 0 640 480">${sceneInner}</svg>
  </g>
  <rect x="${SCENE.x}" y="${SCENE.y}" width="${SCENE.width}" height="${SCENE.height}" rx="${SCENE.radius}" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2"/>
  <rect y="${HEIGHT - 10}" width="${WIDTH}" height="10" fill="#F28C28"/>
</svg>`

const info = await sharp(Buffer.from(svg), { density: 144 })
  .resize(WIDTH, HEIGHT)
  .png({ compressionLevel: 9, palette: true, quality: 90, colours: 200 })
  .toFile(OUT)
console.log(`brand/og-default.png: ${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB`)
