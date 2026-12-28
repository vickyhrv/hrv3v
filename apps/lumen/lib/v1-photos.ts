import type { ImageName } from '@hrv/core/images'

/** Each primary slot across the V1 marketing site uses a distinct, visually verified 4K photograph. */
export const v1 = {
  home: {
    hero: 'flask' satisfies ImageName,
    fire: 'plantDusk' satisfies ImageName,
    twinA: 'cleanroom' satisfies ImageName,
    twinB: 'cleanroomHood' satisfies ImageName,
    model: 'batchReview' satisfies ImageName,
    partnerBand: 'vesselHall' satisfies ImageName,
    portfolio: ['amberVials', 'capsules', 'sealing', 'dosingBench'] as const satisfies readonly ImageName[],
    process: ['reagentBottles', 'steelReactors', 'pharmaQc', 'benchTitration', 'apiWarehouse'] as const satisfies readonly ImageName[],
  },
} as const
