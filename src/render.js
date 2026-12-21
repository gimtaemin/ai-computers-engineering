// Builds a place card element (needs a DOM document).
export function renderCard(place, doc = document) {
  const el = (tag, cls, text) => {
    const e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const card = el('li', 'card');
  if (place.photo) {
    const img = el('img');
    img.src = place.photo;
    img.alt = `${place.name} 사진`;
    img.loading = 'lazy';
    card.append(img);
  }
  const body = el('div', 'card-body');
  body.append(el('h2', '', place.name));
  body.append(el('p', 'meta', `${place.cuisine} · ${place.neighborhood} · ${place.priceRange}`));
  const tags = el('ul', 'tags');
  tags.append(el('li', '', `반려견 ${place.dogPolicy}`), el('li', '', `견종 크기: ${place.dogSizeLimit}`));
  body.append(tags, el('p', 'note', place.note));
  const a = el('a', 'map-link', '지도에서 보기');
  a.href = place.mapUrl;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  body.append(a);
  card.append(body);
  return card;
}
