import type { Item, Link, Person, Product } from './types'

export const company = {
  name: 'HRV Pharma',
  legal: 'HRV Global LifeSciences Pvt. Ltd.',
  tagline: 'The Elements For Life',
  positioning: 'The IP-led pharma company',
  email: 'sales@hrvpharma.com',
  phone: '+91 40 2355 4992',
  phoneHref: 'tel:+914023554992',
  address: 'Banjara Hills, Hyderabad, Telangana, India',
  year: 2026,
}

export const primaryNav: Link[] = [
  { label: 'About', href: '/about-us/' },
  { label: 'Services', href: '/services/' },
  { label: 'Products', href: '/products/' },
  { label: 'Careers', href: '/careers/' },
  { label: 'Newsroom', href: '/newsroom/' },
  { label: 'Investors', href: '/investor-relations/' },
]

export const footerNav: { title: string; links: Link[] }[] = [
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/about-us/' },
      { label: 'Leadership', href: '/management-team/' },
      { label: 'THRIVE culture', href: '/people-and-culture/' },
      { label: 'Our stories', href: '/our-stories/' },
      { label: 'Our brand', href: '/brand/' },
    ],
  },
  {
    title: 'Work with us',
    links: [
      { label: 'Services', href: '/services/' },
      { label: 'Products', href: '/products/' },
      { label: 'Partnerships', href: '/partnerships/' },
      { label: 'Global offices', href: '/global-offices/' },
      { label: 'Careers', href: '/careers/' },
    ],
  },
  {
    title: 'Group',
    links: [
      { label: 'NHG Pharma', href: '/nhg-pharma/' },
      { label: 'Phatebo GmbH', href: '/phatebo/' },
      { label: 'Investor relations', href: '/investor-relations/' },
      { label: 'Newsroom', href: '/newsroom/' },
      { label: 'Terms and privacy', href: '/terms-and-privacy-policy/' },
    ],
  },
]

export const countries = ['India', 'Germany', 'Netherlands', 'United States', 'United Arab Emirates', 'Mexico']

export const home = {
  hero: {
    title: 'When a plant stops, supply shouldn’t.',
    lead: 'We file the same molecule at two qualified sites so customers have a second source.',
    claim: 'We hold the regulatory filings and oversee each batch our partners manufacture.',
  },
  fire: {
    year: '2014',
    lines: [
      'A fire once stopped one of our plants overnight.',
      'We rebuilt HRV so that no customer’s supply would depend on a single building.',
    ],
  },
  model: {
    title: 'HRV holds the filings. Our partners run the plants.',
    lead: 'For buyers, that means one point of contact from the first filing to the finished product.',
    steps: [
      { title: 'File', text: 'HRV holds the regulatory filings, dossiers and manufacturing know-how. The drug master file stays in HRV’s name.' },
      { title: 'Qualify', text: 'We qualify each partner site against the product specification, expected volume and destination market.' },
      { title: 'Review', text: 'We review each batch before release, so every shipment answers to the same team.' },
      { title: 'Answer', text: 'When a regulator has a question, our team answers it directly and coordinates any changes with both sites.' },
    ] satisfies Item[],
  },
  partner: {
    title: 'Build a manufacturing partnership with HRV.',
    text: 'Our partnerships start with one product. Before the first batch, we review your site, documentation and quality systems together. Our regulatory team works with yours on the filing route for each market. As the relationship grows, we can develop new dossiers together, introduce products in additional markets and invest in dedicated manufacturing capacity.',
  },
  facts: [
    { value: 6, suffix: '', label: 'countries with an HRV presence' },
    { value: 25, suffix: '', label: 'APIs, pellets and IV therapy products' },
    { value: 2, suffix: '', label: 'qualified sites per molecule' },
    { value: 35, suffix: '%', label: 'EcoVadis Bronze: top 35% worldwide for sustainability', prefix: 'Top ' },
  ],
  group: {
    title: 'The HRV Group',
    text: 'HRV Pharma and its two subsidiaries work across pharmaceutical ingredients and clinical supply.',
    companies: [
      { title: 'NHG Pharma', text: 'Active pharmaceutical ingredients and advanced intermediates.', href: '/nhg-pharma/' },
      { title: 'Phatebo GmbH', text: 'Clinical trial supply and pharmaceutical distribution from Germany.', href: '/phatebo/' },
    ] satisfies Item[],
  },
}

export const about = {
  title: 'HRV Pharma connects the people who develop a medicine with the people who make it and bring it to market.',
  question: 'Who answers for a medicine when several companies make it?',
  answer: 'We founded HRV in Hyderabad around a practical answer. Our team manages the product dossier and works with qualified manufacturing partners. A customer can come back to the same team when a market, a site or a specification changes.',
  pillars: [
    { title: 'The model', text: 'We start with the requirements of the destination market. Then we match the product to a site and agree on the evidence the filing needs.', href: '/services/' },
    { title: 'The people', text: 'Meet the directors responsible for the direction and oversight of HRV Pharma.', href: '/management-team/' },
    { title: 'The markets', text: 'A hospital tender in Argentina and a filing in Europe ask different things of the same supply network.', href: '/global-offices/' },
    { title: 'The identity', text: 'Why two macaws have a place in a pharmaceutical company.', href: '/brand/' },
  ] satisfies Item[],
  macaws: {
    title: 'Max and Luna',
    text: 'HRV Pharma’s macaw pair are a living emblem of our values. Their vibrant colour mirrors our energy, their curiosity reflects our drive to explore, and their courage represents the bold choices we make together.',
  },
  subsidiaries: [
    { title: 'NHG Pharma', text: 'New Horizon Global Pharma manufactures and exports active ingredients and advanced pharmaceutical intermediates.', href: '/nhg-pharma/' },
    { title: 'Phatebo GmbH', text: 'From Hilzingen, Germany, Phatebo sources and distributes medicines for clinical trials.', href: '/phatebo/' },
  ] satisfies Item[],
}

export const services = {
  title: 'From filing to supply',
  lead: 'We manage the work between choosing a pharmaceutical ingredient and supplying it in a new market.',
  principle: {
    title: 'Start with the market. Work back to the molecule.',
    text: 'The destination affects the evidence a buyer needs, which sites can produce the medicine and how a change must be reported. We bring those questions into the first conversation.',
  },
  steps: [
    { title: 'Market access', text: 'We review the route to registration with local partners and identify who will sponsor the filing and distribute the product.' },
    { title: 'Manufacturing', text: 'We assess the site’s equipment, technical experience and quality records against the product specification and expected volume.' },
    { title: 'Regulatory affairs', text: 'Our team prepares the dossier, coordinates responses to authorities and manages updates with the manufacturing site.' },
    { title: 'BA/BE studies', text: 'When a filing calls for bioavailability or bioequivalence evidence, we coordinate study partners and documentation with the regulatory team.' },
    { title: 'Supply planning', text: 'We align batch schedules with orders and shipping windows. Where a second source is needed, we assess its qualification and filing requirements.' },
  ] satisfies Item[],
}

export const products: Product[] = [
  ...['Domperidone Base', 'Pitolisant', 'Salsalate', 'Linagliptin', 'Vildagliptin', 'Aprepitant', 'Ketoconazole', 'Minoxidil', 'Pregabalin', 'Cimetidine HCl', 'Resmetirom', 'Resmetirom (NI)', 'Vonoprazan Fumarate', 'Clomiphene Citrate', 'Enclomiphene', 'Linezolid', 'Gepirone', 'Glycerol Phenylbutyrate', 'Sodium Phenylbutyrate', 'Phenobarbital', 'Naltrexone HCl'].map((name) => ({ name, category: 'APIs' as const })),
  ...['Choline Chloride', 'Inositol', 'NAD+'].map((name) => ({ name, category: 'IV therapy' as const })),
  { name: 'Duloxetine Pellets', category: 'Pellets' },
]

export const productsPage = {
  title: 'Products',
  lead: 'Explore active pharmaceutical ingredients and pellets for your next filing or supply programme.',
  cta: 'Need a generic API or finished dosage form? Ask for the full portfolio.',
}

export const careersPage = {
  title: 'Work on the decisions that bring a medicine from its first filing to a patient.',
  story: 'A single product brings different disciplines together. A customer asks whether a medicine can reach a new market. One colleague studies the filing route. Another speaks with the manufacturer. A third works out when the first shipment could leave. At HRV, those conversations shape the same decision.',
  life: 'See how our teams share information, challenge assumptions and learn from one another.',
}

export const leadership = {
  title: 'The people responsible for the direction and oversight of HRV Pharma.',
  intro: 'Founder and Managing Director Hari Kiran Chereddi leads HRV’s partnerships and international expansion. Executive, non-executive and independent directors share responsibility for oversight.',
  people: [
    { name: 'Hari Kiran Chereddi', role: 'Managing Director', image: 'hari-kiran-chereddi' },
    { name: 'Rajiv Reddy Maddula', role: 'Executive Director', image: 'rajiv' },
    { name: 'Anshu Shrivastava', role: 'Executive Director', image: 'anshu' },
    { name: 'Suma Chereddi', role: 'Non-Executive Director', image: 'suma' },
    { name: 'Nageshwar Rao Koripalli', role: 'Independent Director', image: 'nageshwar' },
    { name: 'Sameer H. Arora', role: 'Independent Director', image: 'sameer' },
  ] satisfies Person[],
}

export const culture = {
  title: 'The most important question in the room can come from the newest person in it.',
  intro: 'We call our culture THRIVE. Its six principles matter most when the work gets difficult, a deadline moves or someone sees a risk the rest of the team missed.',
  principles: [
    { letter: 'T', title: 'Transparency', text: 'Explain why a decision changed and who needs to know before the next step.' },
    { letter: 'H', title: 'Honesty and integrity', text: 'Say what the evidence supports and where we still have questions.' },
    { letter: 'R', title: 'Respect', text: 'Ask the colleague closest to the work to explain what happened.' },
    { letter: 'I', title: 'Inclusion', text: 'Bring people from different roles into the conversation while there is still time to shape the outcome.' },
    { letter: 'V', title: 'Voice', text: 'Raise a concern early, even if it means revisiting a plan.' },
    { letter: 'E', title: 'Excellence through growth', text: 'Turn the lessons from a difficult filing or shipment into something another team can use.' },
  ],
}

export const investors = {
  title: 'Company filings, policies and governance at HRV Pharma.',
  lead: 'Annual filings and corporate policies of HRV Global LifeSciences Private Limited.',
  documents: [
    { title: 'Annual return', text: 'Financial year 2024–25, PDF', href: '/media/investor_relations/Annual_Return_FY_2024-25.pdf', external: true },
    { title: 'CSR policy', text: 'Corporate social responsibility, PDF', href: '/media/investor_relations/CSR_Policy_Updated_HRV_2026.pdf', external: true },
    { title: 'Board of directors', text: 'Executive, non-executive and independent directors.', href: '/management-team/' },
  ] satisfies Item[],
}

export const contact = {
  title: 'Tell us what you need to source, where you plan to supply it or how you would like to work together.',
  channels: [
    { title: 'Sales and supply', text: 'sales@hrvpharma.com', href: 'mailto:sales@hrvpharma.com', external: true },
    { title: 'Head office', text: '+91 40 2355 4992', href: 'tel:+914023554992', external: true },
    { title: 'Regional enquiries', text: 'Find the right market team.', href: '/global-offices/' },
    { title: 'Job applications', text: 'Browse openings and apply.', href: '/careers/' },
  ] satisfies Item[],
}

export const offices = {
  title: 'Hyderabad is home to HRV. Our network spans six countries across Asia, Europe and North America.',
  lead: 'Start with our Hyderabad team for a regional introduction. Include the product and destination so we can connect you with the people handling that market.',
  regions: [
    { title: 'India', text: 'Global headquarters in Banjara Hills, Hyderabad, with a presence in Mumbai.' },
    { title: 'Europe', text: 'Our network includes the Netherlands and Germany. Phatebo GmbH handles distribution in Germany.', href: '/phatebo/' },
    { title: 'North America', text: 'Our presence in the United States and Mexico connects customers with our international supply network.' },
    { title: 'Middle East', text: 'Dubai, United Arab Emirates, is our point of presence in the region.' },
  ] satisfies Item[],
}
