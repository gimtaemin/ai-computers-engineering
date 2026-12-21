// DOM-free validation of the hand-edited places data (shared with the filter ticket).
export const DOG_POLICIES = ['실내 가능', '테라스만', '불가'];
export const DOG_SIZE_LIMITS = ['소형만', '제한 없음'];
export const REQUIRED_TEXT = ['name', 'cuisine', 'neighborhood', 'priceRange', 'note', 'mapUrl'];

export function validatePlaces(places) {
  if (!Array.isArray(places) || places.length === 0) {
    return ['가게 목록은 비어 있지 않은 배열이어야 합니다'];
  }
  const errors = [];
  places.forEach((p, i) => {
    const label = `#${i + 1}${p && p.name ? ` (${p.name})` : ''}`;
    for (const key of REQUIRED_TEXT) {
      if (typeof p?.[key] !== 'string' || p[key].trim() === '') errors.push(`${label}: ${key} 누락`);
    }
    if (!DOG_POLICIES.includes(p?.dogPolicy)) errors.push(`${label}: dogPolicy 값이 허용되지 않음 (${DOG_POLICIES.join('/')})`);
    if (!DOG_SIZE_LIMITS.includes(p?.dogSizeLimit)) errors.push(`${label}: dogSizeLimit 값이 허용되지 않음 (${DOG_SIZE_LIMITS.join('/')})`);
    if (typeof p?.mapUrl === 'string' && p.mapUrl.trim() && !/^https?:\/\//.test(p.mapUrl)) errors.push(`${label}: mapUrl 은 http(s) 주소여야 함`);
  });
  return errors;
}
