// Small brand animations authored as Lottie JSON (bodymovin 5.x schema), bundled so no network fetch is needed.

type RGBA = [number, number, number, number]
const hex = (h: string, a = 1): RGBA => {
  const n = parseInt(h.slice(1), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, a]
}
const ease = { i: { x: [0.2], y: [1] }, o: { x: [0.7], y: [0] } }
const still = (k: unknown) => ({ a: 0, k })
const keys = (frames: [number, number[]][]) => ({
  a: 1,
  k: frames.map(([t, s], i) => (i < frames.length - 1 ? { t, s, ...ease } : { t, s })),
})

const transform = (p: unknown = still([0, 0]), s: unknown = still([100, 100]), o: unknown = still(100), r: unknown = still(0)) => ({
  ty: 'tr', p, a: still([0, 0]), s, r, o, sk: still(0), sa: still(0),
})

const square = (size: number, color: RGBA, p: unknown, s?: unknown, o?: unknown, r?: unknown) => ({
  ty: 'gr',
  it: [
    { ty: 'rc', d: 1, s: still([size, size]), p: still([0, 0]), r: still(size * 0.12) },
    { ty: 'fl', c: still(color), o: still(100), r: 1 },
    transform(p, s, o, r),
  ],
})

const layer = (shapes: unknown[], op: number, w: number, h: number) => ({
  ddd: 0, ind: 1, ty: 4, nm: 'shapes', sr: 1, ao: 0, ip: 0, op, st: 0, bm: 0,
  ks: { o: still(100), r: still(0), p: still([w / 2, h / 2, 0]), a: still([0, 0, 0]), s: still([100, 100, 100]) },
  shapes,
})

const comp = (name: string, op: number, shapes: unknown[], w = 240, h = 240) => ({
  v: '5.7.4', fr: 60, ip: 0, op, w, h, nm: name, ddd: 0, assets: [], layers: [layer(shapes, op, w, h)],
})

/** One facet splits into two identical sites: the dual-source idea. */
export function twinSites(accent = '#F26A21', ink = '#101214') {
  const a = hex(accent)
  const b = hex(ink, 0.9)
  return comp('twin-sites', 180, [
    square(56, a, keys([[0, [0, 0]], [50, [0, 0]], [90, [-46, 0]], [150, [-46, 0]], [179, [0, 0]]])),
    square(56, b, keys([[0, [0, 0]], [50, [0, 0]], [90, [46, 0]], [150, [46, 0]], [179, [0, 0]]]), keys([[0, [0, 0]], [50, [0, 0]], [90, [100, 100]], [150, [100, 100]], [179, [0, 0]]])),
    square(16, a, keys([[0, [0, -70]], [90, [0, -70]], [120, [0, -52]], [150, [0, -70]], [179, [0, -70]]]), undefined, keys([[0, [0]], [90, [0]], [110, [100]], [150, [100]], [170, [0]]])),
  ])
}

/** Batch review: a ring draws itself, then a check confirms release. */
export function batchCheck(accent = '#F26A21', ink = '#101214') {
  const c = hex(accent)
  const k = hex(ink)
  const trim = (start: number, end: number) => ({ ty: 'tm', s: still(0), e: keys([[start, [0]], [end, [100]]]), o: still(0), m: 1 })
  return comp('batch-check', 150, [
    {
      ty: 'gr',
      it: [
        { ty: 'el', d: 1, s: still([150, 150]), p: still([0, 0]) },
        { ty: 'st', c: still(k), o: still(22), w: still(3), lc: 2, lj: 2 },
        transform(),
      ],
    },
    {
      ty: 'gr',
      it: [
        { ty: 'el', d: 1, s: still([150, 150]), p: still([0, 0]) },
        { ty: 'st', c: still(c), o: still(100), w: still(6), lc: 2, lj: 2 },
        trim(0, 70),
        transform(still([0, 0]), still([100, 100]), still(100), still(-90)),
      ],
    },
    {
      ty: 'gr',
      it: [
        { ty: 'sh', ks: still({ c: false, v: [[-30, 2], [-8, 24], [34, -22]], i: [[0, 0], [0, 0], [0, 0]], o: [[0, 0], [0, 0], [0, 0]] }) },
        { ty: 'st', c: still(c), o: still(100), w: still(8), lc: 2, lj: 2 },
        trim(60, 100),
        transform(),
      ],
    },
  ])
}

/** Six presence points pulse around a centre, one per country. */
export function network(accent = '#F26A21', ink = '#101214') {
  const c = hex(accent)
  const k = hex(ink, 0.35)
  const dots = Array.from({ length: 6 }, (_, i) => {
    const ang = (i / 6) * Math.PI * 2 - Math.PI / 2
    const x = Math.cos(ang) * 82
    const y = Math.sin(ang) * 82
    const t = i * 14
    return {
      ty: 'gr',
      it: [
        { ty: 'el', d: 1, s: still([16, 16]), p: still([0, 0]) },
        { ty: 'fl', c: still(c), o: still(100), r: 1 },
        transform(still([x, y]), keys([[t, [0, 0]], [t + 24, [120, 120]], [t + 40, [100, 100]], [239, [100, 100]]])),
      ],
    }
  })
  const ring = {
    ty: 'gr',
    it: [
      { ty: 'el', d: 1, s: still([164, 164]), p: still([0, 0]) },
      { ty: 'st', c: still(k), o: still(100), w: still(2), lc: 2, lj: 2, d: [{ n: 'd', nm: 'dash', v: still(4) }, { n: 'g', nm: 'gap', v: still(8) }] },
      transform(still([0, 0]), still([100, 100]), still(100), keys([[0, [0]], [239, [60]]])),
    ],
  }
  const core = square(34, c, still([0, 0]), keys([[0, [92, 92]], [60, [104, 104]], [120, [92, 92]], [180, [104, 104]], [239, [92, 92]]]), undefined, still(45))
  return comp('network', 240, [...dots, ring, core])
}

/** A reply bubble: three dots type in sequence, the regulator's question being answered. */
export function answer(accent = '#F26A21', ink = '#101214') {
  const c = hex(accent)
  const k = hex(ink, 0.9)
  const dots = [-28, 0, 28].map((x, i) => {
    const t = i * 12
    return {
      ty: 'gr',
      it: [
        { ty: 'el', d: 1, s: still([16, 16]), p: still([0, 0]) },
        { ty: 'fl', c: still(c), o: still(100), r: 1 },
        transform(
          keys([[t, [x, -6]], [t + 18, [x, -20]], [t + 36, [x, -6]], [119, [x, -6]]]),
          still([100, 100]),
          keys([[t, [40]], [t + 18, [100]], [t + 36, [40]], [119, [40]]]),
        ),
      ],
    }
  })
  const bubble = {
    ty: 'gr',
    it: [
      { ty: 'rc', d: 1, s: still([150, 100]), p: still([0, -6]), r: still(26) },
      { ty: 'st', c: still(k), o: still(100), w: still(4), lc: 2, lj: 2 },
      transform(),
    ],
  }
  const tail = {
    ty: 'gr',
    it: [
      { ty: 'sh', ks: still({ c: false, v: [[-40, 44], [-52, 70], [-14, 44]], i: [[0, 0], [0, 0], [0, 0]], o: [[0, 0], [0, 0], [0, 0]] }) },
      { ty: 'st', c: still(k), o: still(100), w: still(4), lc: 2, lj: 2 },
      transform(),
    ],
  }
  return comp('answer', 120, [...dots, bubble, tail])
}

export const lottieLibrary = { twinSites, batchCheck, network, answer }
export type LottieName = keyof typeof lottieLibrary
