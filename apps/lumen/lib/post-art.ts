import type { ImageName } from '@hrv/core/images'

/** Verified 4K landscape editorial photography pool for newsroom previews and archive articles (no portraits). */
export const editorialPool: ImageName[] = [
  'flask',
  'cleanroom',
  'cleanroomHood',
  'cleanroomWalk',
  'sealing',
  'capsules',
  'blister',
  'tablets',
  'dosageForms',
  'amberVials',
  'precision',
  'amberShelf',
  'euPharmacy',
  'hplcCarousel',
  'pharmaQc',
  'batchReview',
  'dosingBench',
  'reagentBottles',
  'labGlassware',
  'benchTitration',
  'capsuleTray',
  'condenserBank',
  'digitalPipette',
  'analyticalPipette',
  'tyvekSample',
  'chemistsReview',
  'apiSynthesis',
  'scienceTeam',
  'microscopeLab',
  'microscopeFocus',
  'labCorridor',
  'chemist',
  'plantDusk',
  'steelReactors',
  'vesselHall',
  'modernHall',
  'apiWarehouse',
  'logisticsHub',
  'port',
  'hamburgPort',
  'terminalMono',
  'cargoHarbor',
  'reeferTerminal',
  'airFreight',
  'frankfurtHub',
  'dubaiSkyline',
  'towers',
  'atriumLobby',
  'ecoCampus',
  'solarFacility',
  'partnerHandshake',
  'supplyContract',
  'dealMeeting',
  'glassBoardroom',
  'officeDesks',
  'strategyRoom',
  'boardTeam',
  'animalClinic',
]

const bySlug: Record<string, ImageName> = {
  // Featured V1 stories — unique 4K images consistent from Home & Newsroom cards to Article heroes
  'the-boos-the-fire-and-the-voice-that-kept-count': 'amberShelf',
  'licensed-in-germany-ready-for-europe': 'frankfurtHub',
  'keeping-clinical-trials-on-schedule': 'microscopeFocus',

  // Key archive stories
  'hrv-global-life-sciences-facilitates-historic-first-shipment-of-indian-anti-diabetic-drugs-to-argentina': 'cargoHarbor',
  'hrv-pharma-earns-great-place-to-work-certification-for-20252026': 'officeDesks',
  'hrv-pharma-shodhana-partnership-next-gen-api-development': 'condenserBank',
  'hrv-pharma-and-metrochem-strategic-cdmo-alliance-for-high-value-nce-1-apis': 'apiSynthesis',
  'hrv-pharma-partners-with-haleos-labs-to-accelerate-orphan-and-niche-api-development': 'amberVials',
  'hrv-pharma-honoured-at-et-re-pharma-awards-2026-for-excellence-in-pharma-global-business-support': 'atriumLobby',
  'from-manufacturing-to-drug-visas-how-hrv-pharma-is-redefining-pharma-value-creation': 'labCorridor',
  'indian-cdmos-reshaping-global-pharma-supply-chain-advantage': 'hamburgPort',
  'how-virtual-manufacturing-is-solving-structural-causes-of-global-drug-shortages': 'vesselHall',
  'pharma-40-smart-manufacturing-redefining-generic-drug-production': 'modernHall',
  'green-pharma-20-ai-and-digital-twins-revolutionizing-indian-pharmaceutical-manufacturing': 'ecoCampus',
}

const themeRules: [RegExp, ImageName][] = [
  [/clinical|trial|glp-1|obesity|diabetic|semaglutide/i, 'hplcCarousel'],
  [/tariff|supply-chain|shipment|export|resilien|shortage/i, 'reeferTerminal'],
  [/award|great-place|dcat|cphi|conference/i, 'boardTeam'],
  [/budget|union-budget|policy|investor|market-momentum/i, 'towers'],
  [/partnership|alliance|cdmo/i, 'partnerHandshake'],
  [/virtual|platform|ai|digital|pharma-40|forecasting/i, 'pharmaQc'],
  [/manufacturing|factory|bulk-drug/i, 'steelReactors'],
  [/api|intermediate|biosimilar|biopharma/i, 'labGlassware'],
  [/esg|safety|green|sustainab/i, 'solarFacility'],
]

function slugHash(slug: string): number {
  let h = 0
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0
  return h
}

/** Best-matching editorial photo for a newsroom post slug. */
export function postImage(slug: string): ImageName {
  if (bySlug[slug]) return bySlug[slug]
  for (const [re, img] of themeRules) {
    if (re.test(slug)) return img
  }
  return editorialPool[slugHash(slug) % editorialPool.length]
}

export function postPreviewIndex(slug: string, poolSize: number): number {
  return slugHash(slug) % poolSize
}
