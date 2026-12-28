// HRV copy arranged into the sections shared by the Studio (V2) and Alpha (V3) designs. Every line comes from the HRV site content.
import { home, services, products, offices, company, about, countries } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import type { LottieName } from '@hrv/core/motion'

export const stats = [
  { value: 6, suffix: '', label: 'Countries', detail: 'India, Germany, the Netherlands, the United States, the UAE and Mexico.' },
  { value: 25, suffix: '', label: 'Products', detail: 'APIs, pellets and IV therapy products in the current portfolio.' },
  { value: 2, suffix: '', label: 'Sites per molecule', detail: 'The same molecule filed at two qualified sites.' },
  { value: 35, suffix: '%', label: 'EcoVadis Bronze', detail: 'Top 35% worldwide for sustainability.' },
]

const count = (c: string) => products.filter((p) => p.category === c).map((p) => p.name)

export const portfolio = [
  { id: 'apis', tag: 'APIs', title: 'Active ingredients', body: 'Active pharmaceutical ingredients for your next filing or supply programme.', items: count('APIs'), image: 'amberVials' as ImageName, icon: 'batchCheck' as LottieName },
  { id: 'pellets', tag: 'Pellets', title: 'Pellets', body: 'Duloxetine pellets, supplied under the same dossier and the same team.', items: count('Pellets'), image: 'capsules' as ImageName, icon: 'twinSites' as LottieName },
  { id: 'iv', tag: 'IV', title: 'IV therapy', body: 'Choline chloride, inositol and NAD+ for IV therapy programmes.', items: count('IV therapy'), image: 'sealing' as ImageName, icon: 'network' as LottieName },
  { id: 'filing', tag: 'Filing', title: 'Regulatory filings', body: home.model.steps[0].text, items: ['Drug master files', 'Dossiers', 'Manufacturing know-how'], image: 'dosingBench' as ImageName, icon: 'answer' as LottieName },
]

/** The four-step model; each step has its own brand animation. */
export const model = home.model.steps.map((s, i) => ({ ...s, icon: (['twinSites', 'network', 'batchCheck', 'answer'] as LottieName[])[i] }))

export const process = services.steps.map((s, i) => ({ step: String(i + 1).padStart(2, '0'), title: s.title, text: s.text }))

export const partner = {
  eyebrow: 'Partnerships',
  title: home.partner.title,
  quote: home.fire.lines[1],
  quoteBy: 'HRV Pharma, after the 2014 fire',
  cards: [
    { title: 'One product first', body: 'Our partnerships start with one product.' },
    { title: 'Your site, reviewed', body: 'Before the first batch, we review your site, documentation and quality systems together.' },
    { title: 'The filing route', body: 'Our regulatory team works with yours on the filing route for each market.' },
    { title: 'Room to grow', body: 'New dossiers, additional markets and dedicated manufacturing capacity as the relationship grows.' },
  ],
}

export const hubs = [
  { city: 'Hyderabad', role: 'Global headquarters, Banjara Hills', tz: 'Asia/Kolkata', coords: '17.41°N 78.44°E' },
  { city: 'Mumbai', role: 'India presence', tz: 'Asia/Kolkata', coords: '19.08°N 72.88°E' },
  { city: 'Hilzingen', role: 'Phatebo GmbH, Germany', tz: 'Europe/Berlin', coords: '47.77°N 8.78°E' },
  { city: 'Dubai', role: 'Middle East presence', tz: 'Asia/Dubai', coords: '25.20°N 55.27°E' },
]

export const reach = { eyebrow: 'Global offices', body: offices.lead, countries }

export const quality = {
  eyebrow: 'Quality',
  points: [
    { title: 'One dossier', body: 'The drug master file stays in HRV’s name, at both qualified sites.' },
    { title: 'Qualified sites', body: home.model.steps[1].text },
    { title: 'Batch review', body: home.model.steps[2].text },
  ],
}

export const faq = [
  { q: 'What does IP-led mean at HRV?', a: `${home.model.steps[0].text} ${home.model.title.split('. ')[1]}` },
  { q: 'Why file the same molecule at two sites?', a: 'If one plant stops, the second site keeps supply moving under the same dossier and the same team. A fire once stopped one of our plants overnight, so we rebuilt HRV so that no customer’s supply would depend on a single building.' },
  { q: 'Who answers when a regulator has a question?', a: home.model.steps[3].text },
  { q: 'Which products can HRV supply?', a: 'Active pharmaceutical ingredients, pellets and IV therapy products: 25 in the current portfolio. If a molecule is not listed, ask us: we may be able to source it.' },
  { q: 'How does a manufacturing partnership start?', a: 'With one product. Before the first batch, we review your site, documentation and quality systems together, and our regulatory team works with yours on the filing route for each market.' },
]

export const timeline = [
  { year: 'HQ', text: 'HRV was founded in Hyderabad, where the global headquarters sits in Banjara Hills.' },
  { year: '2014', text: home.fire.lines.join(' ') },
  { year: 'NHG', text: about.subsidiaries[0].text },
  { year: 'EU', text: about.subsidiaries[1].text },
  { year: 'Top 35%', text: 'EcoVadis Bronze: top 35% worldwide for sustainability.' },
]

export const mail = company.email

const rebuilt = ['/about-us/', '/services/', '/products/', '/careers/', '/newsroom/', '/investor-relations/', '/management-team/', '/people-and-culture/', '/global-offices/', '/contact-us/']

/** Pages rebuilt in every version stay inside it; the rest (brand, partnerships, subsidiaries, terms) are legacy pages at the root. */
export const inKit = (path: string) => path === '/' || rebuilt.some((r) => path.startsWith(r))
