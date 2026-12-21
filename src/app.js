import { renderCard } from './render.js';
import { DOG_POLICIES, DOG_SIZES } from './validate.mjs';
import { filterPlaces, distinctValues } from './filter.mjs';

const list = document.getElementById('places');
const status = document.getElementById('status');
const form = document.getElementById('filters');
const count = document.getElementById('count');
const empty = document.getElementById('empty');

// Filter selects whose options are a fixed vocabulary (the rest are derived from data): key -> [label, options].
const FIXED_FILTER_OPTIONS = {
  dogPolicy: ['반려견 동반 조건', DOG_POLICIES],
  dogSize: ['허용 견종 크기 (내 반려견)', DOG_SIZES],
};

function buildSelect(key, label, options) {
  const wrap = document.createElement('label');
  wrap.className = 'field';
  wrap.append(Object.assign(document.createElement('span'), { textContent: label }));
  const sel = document.createElement('select');
  sel.name = key;
  sel.append(new Option('전체', ''));
  for (const o of options) sel.append(new Option(o, o));
  wrap.append(sel);
  return wrap;
}

try {
  const res = await fetch('data/places.json');
  if (!res.ok) throw new Error(res.status);
  const places = await res.json();

  form.append(
    buildSelect('neighborhood', '동네', distinctValues(places, 'neighborhood')),
    buildSelect('cuisine', '음식 종류', distinctValues(places, 'cuisine')),
    buildSelect('dogPolicy', FIXED_FILTER_OPTIONS.dogPolicy[0], FIXED_FILTER_OPTIONS.dogPolicy[1]),
    buildSelect('dogSize', FIXED_FILTER_OPTIONS.dogSize[0], FIXED_FILTER_OPTIONS.dogSize[1]),
    buildSelect('priceRange', '가격대', distinctValues(places, 'priceRange')),
  );
  const clear = Object.assign(document.createElement('button'), { type: 'reset', className: 'clear', textContent: '필터 모두 해제' });
  form.append(clear);
  form.hidden = false;

  const update = () => {
    const criteria = Object.fromEntries(new FormData(form));
    const result = filterPlaces(places, criteria);
    list.replaceChildren(...result.map((p) => renderCard(p)));
    count.textContent = `${result.length}곳`;
    empty.hidden = result.length > 0;
  };
  form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(update)); // after native reset
  update();
  status.hidden = true;
} catch {
  status.textContent = '가게 목록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.';
}
