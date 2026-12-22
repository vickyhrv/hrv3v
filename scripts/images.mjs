// Builds responsive AVIF/WebP sets (up to 3840px) from real photography and writes a typed manifest.
import { mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const root = join(import.meta.dirname, '..')
const stock = join(root, 'assets-src', 'stock')
const legacy = process.env.HRV_LEGACY_DIST || join(root, '..', 'hrv-ec2', 'dist')
const apps = ['lumen', 'noir'].map((a) => join(root, 'apps', a, 'public', 'img'))
const manifestPath = join(root, 'packages', 'core', 'src', 'images', 'manifest.json')
const WIDTHS = [640, 1080, 1920, 2560, 3840]

// Real photography only: HRV's own photos plus Unsplash/Pexels (free commercial licences).
const sources = {
  flask: { file: join(stock, 'pexels-6608501.jpg'), alt: 'Scientist in a lab coat holding an Erlenmeyer flask', credit: 'Pexels 6608501' },
  cleanroom: { file: join(stock, 'pexels-38688812.jpg'), alt: 'Technicians in sterile suits operating a pharmaceutical filling line', credit: 'Elements Interactive, Pexels 38688812' },
  sealing: { file: join(stock, 'pexels-37650270.jpg'), alt: 'Glass vials being flame-sealed on a pharmaceutical production line', credit: 'Elements Interactive, Pexels 37650270' },
  capsules: { file: join(stock, 'pexels-208518.jpg'), alt: 'Amber softgel capsules spilling from a bottle', credit: 'Pixabay, Pexels 208518' },
  blister: { file: join(stock, 'pexels-4210607.jpg'), alt: 'Tablets in silver and orange blister packs', credit: 'Kaboompics, Pexels 4210607' },
  port: { file: join(stock, 'us-container-yard.jpg'), alt: 'Aerial view of a shipping container terminal', credit: 'CHUTTERSNAP, Unsplash' },
  labCorridor: { file: join(stock, '1579154204601-01588f351e67.jpg'), alt: 'Scientist working between rows of laboratory analysers', credit: 'Unsplash' },
  colleagues: { file: join(stock, 'pexels-4308104.jpg'), alt: 'Two colleagues discussing a project at a laptop', credit: 'Ketut Subiyanto, Pexels 4308104' },
  towers: { file: join(stock, '1486406146926-c627a92ad1ab.jpg'), alt: 'Glass office towers seen from street level', credit: 'Unsplash' },
  tablets: { file: join(stock, '1584308666744-24d5c474f2ae.jpg'), alt: 'Blister packs of white tablets', credit: 'Unsplash' },
  chemist: { file: join(stock, 'pexels-6208943.jpg'), alt: 'Chemist pouring liquid between flasks', credit: 'cottonbro studio, Pexels 6208943' },
  team: { file: join(legacy, 'company', 'hrv_team.webp'), alt: 'The HRV and NHG Pharma team at their exhibition stand', credit: 'HRV Pharma' },
  macaws: { file: join(legacy, 'company', 'maxluna.webp'), alt: 'Max and Luna, the HRV macaw mascots, wearing HRV shirts', credit: 'HRV Pharma' },
  lobby: { file: join(legacy, 'company', 'HRV_lobby.webp'), alt: 'HRV Pharma office reception in Hyderabad', credit: 'HRV Pharma' },
  precision: { file: join(legacy, 'company', 'precision.webp'), alt: 'Scientist pipetting samples into a rack of tubes', credit: 'HRV Pharma' },
  microscope: { file: join(legacy, 'microscope.webp'), alt: 'Researcher at a microscope', credit: 'HRV Pharma' },
  'hari-kiran-chereddi': { file: join(legacy, 'company', 'hari-kiran-chereddi.webp'), alt: 'Hari Kiran Chereddi', credit: 'HRV Pharma' },
  rajiv: { file: join(legacy, 'company', 'rajiv.webp'), alt: 'Rajiv Reddy Maddula', credit: 'HRV Pharma' },
  anshu: { file: join(legacy, 'company', 'anshu.webp'), alt: 'Anshu Shrivastava', credit: 'HRV Pharma' },
  suma: { file: join(legacy, 'company', 'suma.webp'), alt: 'Suma Chereddi', credit: 'HRV Pharma' },
  nageshwar: { file: join(legacy, 'company', 'nageshwar.webp'), alt: 'Nageshwar Rao Koripalli', credit: 'HRV Pharma' },
  sameer: { file: join(legacy, 'company', 'sameer.webp'), alt: 'Sameer H. Arora', credit: 'HRV Pharma' },
}

for (const dir of apps) {
  if (existsSync(dir)) rmSync(dir, { recursive: true })
  mkdirSync(dir, { recursive: true })
}
mkdirSync(join(root, 'packages', 'core', 'src', 'images'), { recursive: true })

const manifest = {}
for (const [name, src] of Object.entries(sources)) {
  if (!existsSync(src.file)) throw new Error(`Missing source for ${name}: ${src.file}`)
  const meta = await sharp(src.file).metadata()
  const widths = WIDTHS.filter((w) => w < meta.width).concat(Math.min(meta.width, 3840)).filter((w, i, a) => a.indexOf(w) === i)
  for (const w of widths) {
    const base = sharp(src.file).rotate().resize({ width: w, withoutEnlargement: true })
    const [avif, webp] = await Promise.all([
      base.clone().avif({ quality: w >= 2560 ? 50 : 55, effort: 4 }).toBuffer(),
      base.clone().webp({ quality: w >= 2560 ? 76 : 80 }).toBuffer(),
    ])
    for (const dir of apps) {
      writeFileSync(join(dir, `${name}-${w}.avif`), avif)
      writeFileSync(join(dir, `${name}-${w}.webp`), webp)
    }
  }
  const blur = await sharp(src.file).resize(24).webp({ quality: 40 }).toBuffer()
  manifest[name] = {
    width: meta.width,
    height: meta.height,
    widths,
    alt: src.alt,
    credit: src.credit,
    blur: `data:image/webp;base64,${blur.toString('base64')}`,
  }
  console.log(`${name}: ${meta.width}x${meta.height} -> ${widths.join(', ')}`)
}
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
