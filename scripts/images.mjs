// Builds responsive AVIF/WebP sets (up to 3840px) from verified real photography and writes a typed manifest.
import { mkdirSync, writeFileSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { cpus } from 'node:os'
import sharp from 'sharp'

const root = join(import.meta.dirname, '..')
const stock = join(root, 'assets-src', 'stock')
const legacy = process.env.HRV_LEGACY_DIST || join(root, '..', 'hrv-ec2', 'dist')
const apps = ['lumen', 'noir'].map((a) => join(root, 'apps', a, 'public', 'img'))
const manifestPath = join(root, 'packages', 'core', 'src', 'images', 'manifest.json')
const WIDTHS = [640, 1080, 1920, 2560, 3840]

// Visually verified real 4K photography only: HRV's own photos plus Unsplash/Pexels (free commercial licences).
const sources = {
  // Core pharma & brand photography
  flask: { file: join(stock, 'pexels-6608501.jpg'), alt: 'Scientist in a lab coat holding an Erlenmeyer flask', credit: 'Pexels 6608501' },
  cleanroom: { file: join(stock, 'pexels-38688812.jpg'), alt: 'Technicians in sterile suits operating a pharmaceutical filling line', credit: 'Elements Interactive, Pexels 38688812' },
  sealing: { file: join(stock, 'pexels-37650270.jpg'), alt: 'Glass vials being flame-sealed on a pharmaceutical production line', credit: 'Elements Interactive, Pexels 37650270' },
  capsules: { file: join(stock, 'pexels-208518.jpg'), alt: 'Amber softgel capsules spilling from a bottle', credit: 'Pixabay, Pexels 208518' },
  blister: { file: join(stock, 'pexels-4210607.jpg'), alt: 'Tablets in silver and orange blister packs', credit: 'Kaboompics, Pexels 4210607' },
  port: { file: join(stock, 'pexels-39362393.jpg'), alt: 'Container ships and cranes across a global shipping harbor', credit: 'Pexels 39362393' },
  labCorridor: { file: join(stock, '1579154204601-01588f351e67.jpg'), alt: 'Scientist working between rows of laboratory analysers', credit: 'Unsplash' },
  colleagues: { file: join(stock, 'pexels-4308104.jpg'), alt: 'Two colleagues discussing a project at a laptop', credit: 'Ketut Subiyanto, Pexels 4308104' },
  towers: { file: join(stock, '1486406146926-c627a92ad1ab.jpg'), alt: 'Glass office towers seen from street level', credit: 'Unsplash' },
  tablets: { file: join(stock, '1584308666744-24d5c474f2ae.jpg'), alt: 'Blister packs of white tablets', credit: 'Unsplash' },
  chemist: { file: join(stock, 'pexels-6208943.jpg'), alt: 'Chemist pouring liquid between flasks', credit: 'cottonbro studio, Pexels 6208943' },
  precision: { file: join(stock, 'pexels-13060612.jpg'), alt: 'Gloved hands placing a sterile amber glass ampoule onto a stainless tray', credit: 'Pexels 13060612' },

  // Moody amber vials, analytical QC & formulation (all verified 3840px landscape)
  amberVials: { file: join(stock, 'pexels-6037594.jpg'), alt: 'Warm-lit amber glass pharmaceutical bottles on a dark timber surface', credit: 'cottonbro studio, Pexels 6037594' },
  hplcCarousel: { file: join(stock, 'pexels-9259963.jpg'), alt: 'Autosampler carousel holding sealed glass analytical vials', credit: 'Pexels 9259963' },
  pharmaQc: { file: join(stock, 'pexels-37889383.jpg'), alt: 'Pharmaceutical quality control analysts running testing equipment', credit: 'Elements Interactive, Pexels 37889383' },
  batchReview: { file: join(stock, 'pexels-8442146.jpg'), alt: 'Two scientists reviewing batch records beside automated analysers', credit: 'Pavel Danilyuk, Pexels 8442146' },
  dosingBench: { file: join(stock, 'pexels-10514834.jpg'), alt: 'Laboratory analyst pipetting samples into glass reagent bottles', credit: 'Yuri Shkoda, Pexels 10514834' },
  reagentBottles: { file: join(stock, 'pexels-9628857.jpg'), alt: 'Scientist in sterile uniform inspecting amber reagent bottles and flasks', credit: 'Ivan S, Pexels 9628857' },
  labGlassware: { file: join(stock, 'pexels-8471963.jpg'), alt: 'Erlenmeyer and volumetric flasks arranged on an analytical bench', credit: 'Pexels 8471963' },
  benchTitration: { file: join(stock, 'pexels-8540821.jpg'), alt: 'Gloved hand measuring solution in a volumetric flask beside glass beakers', credit: 'Pexels 8540821' },
  capsuleTray: { file: join(stock, 'pexels-11589208.jpg'), alt: 'Gloved hands filling pharmaceutical capsules in a precision tray', credit: 'Pexels 11589208' },
  dosageForms: { file: join(stock, 'pexels-4169384.jpg'), alt: 'Pharmaceutical capsules, blister packs, and amber bottles', credit: 'Atlantic Ambience, Pexels 4169384' },
  condenserBank: { file: join(stock, 'pexels-32769363.jpg'), alt: 'Row of glass spiral condensers in an organic synthesis laboratory', credit: 'Kleison Leopoldino, Pexels 32769363' },
  digitalPipette: { file: join(stock, 'pexels-6525852.jpg'), alt: 'Chemist operating an electronic multichannel pipette beside dissolution vessels', credit: 'Engin Altundag, Pexels 6525852' },
  analyticalPipette: { file: join(stock, 'pexels-38145554.jpg'), alt: 'Analytical chemist pipetting clear reagent beside volumetric glassware', credit: 'Maikol Herrera, Pexels 38145554' },
  tyvekSample: { file: join(stock, 'pexels-10878605.jpg'), alt: 'Cleanroom specialist in Tyvek suit inspecting a sealed sample vial', credit: 'Jan Kopriva, Pexels 10878605' },
  chemistsReview: { file: join(stock, 'pexels-8540832.jpg'), alt: 'Two chemists examining solution flasks at a laboratory bench', credit: 'Pexels 8540832' },
  microscopeLab: { file: join(stock, 'pexels-4031416.jpg'), alt: 'Researcher examining a sample under a laboratory microscope', credit: 'Edward Jenner, Pexels 4031416' },
  microscopeFocus: { file: join(stock, 'pexels-4031654.jpg'), alt: 'Gloved hands focusing an analytical microscope beside a laptop', credit: 'Edward Jenner, Pexels 4031654' },
  amberShelf: { file: join(stock, 'pexels-8657301.jpg'), alt: 'Pharmacist inspecting an amber glass medicine bottle on a dark shelf', credit: 'cottonbro studio, Pexels 8657301' },
  euPharmacy: { file: join(stock, 'pexels-8657370.jpg'), alt: 'Two European pharmacists reviewing clinical medicine bottles together', credit: 'cottonbro studio, Pexels 8657370' },

  // Pharmaceutical manufacturing, cleanrooms & stainless reactors (all verified 3840px landscape)
  cleanroomHood: { file: join(stock, 'pexels-8442447.jpg'), alt: 'Technicians in sterile white cleanroom suits working inside laminar flow hoods', credit: 'Pavel Danilyuk, Pexels 8442447' },
  cleanroomWalk: { file: join(stock, 'pexels-5118462.jpg'), alt: 'Cleanroom technician moving equipment along a sterile isolator corridor', credit: 'Pexels 5118462' },
  plantDusk: { file: join(stock, 'pexels-5411674.jpg'), alt: 'Stainless steel process storage tanks and overhead piping at dusk', credit: 'Pexels 5411674' },
  steelReactors: { file: join(stock, 'pexels-7598915.jpg'), alt: 'Stainless steel reactor vessels with orange valves inside a process hall', credit: 'Daniel Dan, Pexels 7598915' },
  vesselHall: { file: join(stock, 'pexels-17765433.jpg'), alt: 'Symmetrical hall of stainless steel industrial process vessels', credit: 'Mark Stebnicki, Pexels 17765433' },
  modernHall: { file: join(stock, 'pexels-37602851.jpg'), alt: 'Clean modern industrial manufacturing interior with overhead utility piping', credit: 'Pexels 37602851' },

  // Warehousing, cold-chain logistics & global ports (all verified 3840px landscape)
  apiWarehouse: { file: join(stock, 'pexels-37912780.jpg'), alt: 'Pharmaceutical raw material warehouse with orange racking, drums, and forklift', credit: 'Elements Interactive, Pexels 37912780' },
  logisticsHub: { file: join(stock, 'pexels-4483610.jpg'), alt: 'Industrial warehouse aisles lined with orange storage racks and pallets', credit: 'Pexels 4483610' },
  hamburgPort: { file: join(stock, 'pexels-30825820.jpg'), alt: 'Cargo vessel and port cranes docked in Hamburg harbour', credit: 'Wolfgang Weiser, Pexels 30825820' },
  terminalMono: { file: join(stock, 'pexels-30350734.jpg'), alt: 'Monochrome view of a container vessel and gantry cranes at a European port', credit: 'Wolfgang Weiser, Pexels 30350734' },
  cargoHarbor: { file: join(stock, 'pexels-36062754.jpg'), alt: 'Container vessel with port cranes in soft daylight', credit: 'Bastian Struck, Pexels 36062754' },
  reeferTerminal: { file: join(stock, 'pexels-24244230.jpg'), alt: 'High-angle view of temperature-controlled shipping containers and logistics cranes', credit: 'Diego F. Parra, Pexels 24244230' },

  // Workplace, offices, collaboration, partnerships & global architecture (all verified 3840px landscape)
  glassBoardroom: { file: join(stock, 'pexels-34823909.jpg'), alt: 'Modern glass-walled conference room with oak flooring and skyline views', credit: 'Rana Matloob Hussain, Pexels 34823909' },
  officeDesks: { file: join(stock, 'pexels-31709104.jpg'), alt: 'Diverse corporate team working at contemporary workstations by skyline windows', credit: 'Misbaa eri, Pexels 31709104' },
  openOffice: { file: join(stock, 'pexels-1170412.jpg'), alt: 'Warm sunlit open-plan office with colleagues working at desks', credit: 'CadoMaestro, Pexels 1170412' },
  windowWorkspace: { file: join(stock, 'pexels-7653465.jpg'), alt: 'Two colleagues working at a timber desk beside curved glass windows', credit: 'Thirdman, Pexels 7653465' },
  teamTable: { file: join(stock, 'pexels-18999146.jpg'), alt: 'Diverse colleagues collaborating with laptops around a warm wooden table', credit: 'Matheus Bertelli, Pexels 18999146' },
  strategyRoom: { file: join(stock, 'pexels-7255389.jpg'), alt: 'Team reviewing strategy on a flipchart in a daylight conference room', credit: 'MART PRODUCTION, Pexels 7255389' },
  workspacePods: { file: join(stock, 'pexels-35203646.jpg'), alt: 'Contemporary wood-accented open workspace with private focus booths', credit: 'Rana Matloob Hussain, Pexels 35203646' },
  officeLounge: { file: join(stock, 'pexels-7652246.jpg'), alt: 'Colleagues collaborating in a bright modern office lounge', credit: 'Thirdman, Pexels 7652246' },
  boardTeam: { file: join(stock, 'pexels-1367274.jpg'), alt: 'Executive team seated around a bright modern boardroom table', credit: 'Pexels 1367274' },
  partnerHandshake: { file: join(stock, 'pexels-8837510.jpg'), alt: 'Business partners shaking hands across a desk with strategy documents', credit: 'ANTONI SHKRABA, Pexels 8837510' },
  supplyContract: { file: join(stock, 'pexels-8112180.jpg'), alt: 'Formal handshake over a signed agreement and laptop in an office', credit: 'Pavel Danilyuk, Pexels 8112180' },
  dealMeeting: { file: join(stock, 'pexels-5668510.jpg'), alt: 'Business leaders shaking hands across a meeting room table', credit: 'Sora Shimazaki, Pexels 5668510' },
  frankfurtHub: { file: join(stock, 'pexels-39802715.jpg'), alt: 'Modern glass office towers in Frankfurt business district', credit: 'Tanita Lupa, Pexels 39802715' },
  dubaiSkyline: { file: join(stock, 'pexels-35791369.jpg'), alt: 'Modern commercial skyline in Dubai', credit: 'San Photography, Pexels 35791369' },
  amberFacade: { file: join(stock, 'pexels-34418166.jpg'), alt: 'Warm bronze perforated architectural facade panels', credit: 'Tom Fisk, Pexels 34418166' },
  archGeometry: { file: join(stock, 'pexels-27077493.jpg'), alt: 'Monochrome geometric planes of contemporary architecture', credit: 'Pexels 27077493' },
  atriumLobby: { file: join(stock, 'pexels-37515158.jpg'), alt: 'Sunlit glass corporate atrium lobby with colleagues walking', credit: 'Chermiti Mohamed, Pexels 37515158' },
  ecoCampus: { file: join(stock, 'pexels-37731380.jpg'), alt: 'Sustainable green glass building with climbing foliage and solar canopy', credit: 'Krystian B, Pexels 37731380' },
  solarFacility: { file: join(stock, 'pexels-22032343.jpg'), alt: 'Clean modern facility roof lined with solar panels behind green trees', credit: 'Vladimir Srajber, Pexels 22032343' },
  animalClinic: { file: join(stock, 'pexels-6235114.jpg'), alt: 'Veterinarian examining a German Shepherd in a sterile clinic', credit: 'Tima Miroshnichenko, Pexels 6235114' },
  apiSynthesis: { file: join(stock, 'pexels-7230331.jpg'), alt: 'Crystalline white active pharmaceutical powder and volumetric flasks on a lab bench', credit: 'MART PRODUCTION, Pexels 7230331' },
  scienceTeam: { file: join(stock, 'pexels-8851722.jpg'), alt: 'Pharmaceutical scientists in lab coats reviewing technical documentation together', credit: 'Mikhail Nilov, Pexels 8851722' },
  airFreight: { file: join(stock, 'pexels-9749472.jpg'), alt: 'Export cargo pallets being loaded into a wide-body aircraft hold', credit: 'Ethan Nguyen, Pexels 9749472' },

  // HRV Pharma's own brand photography & leadership portraits
  team: { file: join(legacy, 'company', 'hrv_team.webp'), alt: 'The HRV and NHG Pharma team at their exhibition stand', credit: 'HRV Pharma' },
  macaws: { file: join(legacy, 'company', 'maxluna.webp'), alt: 'Max and Luna, the HRV macaw mascots, wearing HRV shirts', credit: 'HRV Pharma' },
  lobby: { file: join(legacy, 'company', 'HRV_lobby.webp'), alt: 'HRV Pharma office reception in Hyderabad', credit: 'HRV Pharma' },
  microscope: { file: join(legacy, 'microscope.webp'), alt: 'Researcher at a microscope', credit: 'HRV Pharma' },
  'hari-kiran-chereddi': { file: join(legacy, 'company', 'hari-kiran-chereddi.webp'), alt: 'Hari Kiran Chereddi', credit: 'HRV Pharma' },
  rajiv: { file: join(legacy, 'company', 'rajiv.webp'), alt: 'Rajiv Reddy Maddula', credit: 'HRV Pharma' },
  anshu: { file: join(legacy, 'company', 'anshu.webp'), alt: 'Anshu Shrivastava', credit: 'HRV Pharma' },
  suma: { file: join(legacy, 'company', 'suma.webp'), alt: 'Suma Chereddi', credit: 'HRV Pharma' },
  nageshwar: { file: join(legacy, 'company', 'nageshwar.webp'), alt: 'Nageshwar Rao Koripalli', credit: 'HRV Pharma' },
  sameer: { file: join(legacy, 'company', 'sameer.webp'), alt: 'Sameer H. Arora', credit: 'HRV Pharma' },
}

for (const dir of apps) {
  mkdirSync(dir, { recursive: true })
}
mkdirSync(join(root, 'packages', 'core', 'src', 'images'), { recursive: true })

const entries = Object.entries(sources)
const manifest = {}
const concurrency = Math.max(2, Math.min(4, Math.floor(cpus().length / 2)))
let cursor = 0

function isFresh(outPath, srcMtimeMs) {
  return existsSync(outPath) && statSync(outPath).mtimeMs >= srcMtimeMs
}

async function worker() {
  while (cursor < entries.length) {
    const idx = cursor++
    const [name, src] = entries[idx]
    if (!existsSync(src.file)) throw new Error(`Missing source for ${name}: ${src.file}`)
    const srcMtimeMs = statSync(src.file).mtimeMs
    const meta = await sharp(src.file).metadata()
    const widths = WIDTHS.filter((w) => w < meta.width).concat(Math.min(meta.width, 3840)).filter((w, i, a) => a.indexOf(w) === i)
    let built = 0
    for (const w of widths) {
      const needsBuild = apps.some((dir) => !isFresh(join(dir, `${name}-${w}.avif`), srcMtimeMs) || !isFresh(join(dir, `${name}-${w}.webp`), srcMtimeMs))
      if (!needsBuild) continue
      const base = sharp(src.file).rotate().resize({ width: w, withoutEnlargement: true })
      const [avif, webp] = await Promise.all([
        base.clone().avif({ quality: w >= 2560 ? 50 : 55, effort: 3 }).toBuffer(),
        base.clone().webp({ quality: w >= 2560 ? 76 : 80 }).toBuffer(),
      ])
      for (const dir of apps) {
        writeFileSync(join(dir, `${name}-${w}.avif`), avif)
        writeFileSync(join(dir, `${name}-${w}.webp`), webp)
      }
      built++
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
    console.log(`[${idx + 1}/${entries.length}] ${name}: ${meta.width}x${meta.height} (${built ? `built ${built}` : 'cached'})`)
  }
}

await Promise.all(Array.from({ length: concurrency }, () => worker()))

// Preserve deterministic key order from `sources`.
const ordered = {}
for (const [name] of entries) ordered[name] = manifest[name]
writeFileSync(manifestPath, JSON.stringify(ordered, null, 2) + '\n')
console.log(`Done: ${entries.length} images written to manifest.`)
