import { DOG_SIZES } from './validate.mjs';
// DOM-free filter over the curated list. Empty/absent criteria = no restriction.
// criteria: { neighborhood, cuisine, dogPolicy, dogSize (DOG_SIZES), priceRange }
const LARGE = DOG_SIZES[1];
const active = (v) => v !== undefined && v !== null && v !== '';

export function filterPlaces(places, criteria) {
  const c = criteria ?? {};
  return places.filter((p) =>
    (!active(c.neighborhood) || p.neighborhood === c.neighborhood) &&
    (!active(c.cuisine) || p.cuisine === c.cuisine) &&
    (!active(c.dogPolicy) || p.dogPolicy === c.dogPolicy) &&
    (!active(c.priceRange) || p.priceRange === c.priceRange) &&
    // 대형견 requires 제한 없음; 소형견 excludes nothing.
    (c.dogSize !== LARGE || p.dogSizeLimit === '제한 없음'));
}

export function distinctValues(places, key) {
  return [...new Set(places.map((p) => p[key]))];
}
