// DOM-free filter over the curated list. Empty/absent criteria = no restriction.
// criteria: { neighborhood, cuisine, dogPolicy, dogSize ('소형견'|'대형견'), priceRange }
const active = (v) => v !== undefined && v !== null && v !== '';

export function filterPlaces(places, criteria = {}) {
  const c = criteria ?? {};
  return places.filter((p) =>
    (!active(c.neighborhood) || p.neighborhood === c.neighborhood) &&
    (!active(c.cuisine) || p.cuisine === c.cuisine) &&
    (!active(c.dogPolicy) || p.dogPolicy === c.dogPolicy) &&
    (!active(c.priceRange) || p.priceRange === c.priceRange) &&
    // 대형견 requires 제한 없음; 소형견 excludes nothing.
    (c.dogSize !== '대형견' || p.dogSizeLimit === '제한 없음'));
}

export function distinctValues(places, key) {
  return [...new Set(places.map((p) => p[key]))];
}
