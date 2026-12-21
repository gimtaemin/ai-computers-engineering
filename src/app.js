import { renderCard } from './render.js';

const list = document.getElementById('places');
const status = document.getElementById('status');
try {
  const res = await fetch('data/places.json');
  if (!res.ok) throw new Error(res.status);
  const places = await res.json();
  list.replaceChildren(...places.map((p) => renderCard(p)));
  status.hidden = true;
} catch {
  status.textContent = '가게 목록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.';
}
