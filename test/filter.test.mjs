import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterPlaces, distinctValues } from '../src/filter.mjs';

const P = (name, o) => ({ name, cuisine: '카페', neighborhood: '배곧동', priceRange: '1만원 이하', dogPolicy: '실내 가능', dogSizeLimit: '제한 없음', ...o });
const places = [
  P('A'),
  P('B', { cuisine: '고기구이', neighborhood: '정왕동', priceRange: '2만원 이상', dogPolicy: '테라스만', dogSizeLimit: '소형만' }),
  P('C', { neighborhood: '정왕동', dogSizeLimit: '소형만' }),
  P('D', { cuisine: '브런치', priceRange: '1만원~2만원', dogPolicy: '테라스만' }),
];
const names = (r) => r.map((p) => p.name);

test('조건이 없거나 비어 있으면 전체를 돌려준다', () => {
  assert.deepEqual(names(filterPlaces(places)), ['A', 'B', 'C', 'D']);
  assert.deepEqual(names(filterPlaces(places, {})), ['A', 'B', 'C', 'D']);
  assert.deepEqual(names(filterPlaces(places, { neighborhood: '', cuisine: null, dogPolicy: undefined })), ['A', 'B', 'C', 'D']);
});

test('동네 단독', () => assert.deepEqual(names(filterPlaces(places, { neighborhood: '정왕동' })), ['B', 'C']));
test('음식 종류 단독', () => assert.deepEqual(names(filterPlaces(places, { cuisine: '브런치' })), ['D']));
test('가격대 단독', () => assert.deepEqual(names(filterPlaces(places, { priceRange: '2만원 이상' })), ['B']));

test('테라스만과 실내 가능을 구분한다', () => {
  assert.deepEqual(names(filterPlaces(places, { dogPolicy: '실내 가능' })), ['A', 'C']);
  assert.deepEqual(names(filterPlaces(places, { dogPolicy: '테라스만' })), ['B', 'D']);
});

test('대형견 조건은 제한 없음 가게만 남긴다', () => {
  assert.deepEqual(names(filterPlaces(places, { dogSize: '대형견' })), ['A', 'D']);
});
test('소형견 조건은 아무도 제외하지 않는다', () => {
  assert.deepEqual(names(filterPlaces(places, { dogSize: '소형견' })), ['A', 'B', 'C', 'D']);
});

test('여러 조건은 AND로 결합한다', () => {
  assert.deepEqual(names(filterPlaces(places, { neighborhood: '정왕동', dogPolicy: '실내 가능' })), ['C']);
  assert.deepEqual(names(filterPlaces(places, { dogPolicy: '테라스만', dogSize: '대형견', cuisine: '브런치' })), ['D']);
});

test('일치하는 가게가 없으면 빈 배열', () => {
  assert.deepEqual(filterPlaces(places, { neighborhood: '정왕동', cuisine: '브런치' }), []);
});

test('입력 목록과 조건을 변경하지 않는다', () => {
  const before = JSON.stringify(places);
  const criteria = Object.freeze({ neighborhood: '정왕동' });
  const out = filterPlaces(places, criteria);
  assert.equal(JSON.stringify(places), before);
  assert.notEqual(out, places);
  assert.deepEqual(filterPlaces(places, {}) === places, false);
});

test('선택지는 데이터의 고유 값을 처음 나온 순서로 만든다', () => {
  assert.deepEqual(distinctValues(places, 'neighborhood'), ['배곧동', '정왕동']);
  assert.deepEqual(distinctValues(places, 'priceRange'), ['1만원 이하', '2만원 이상', '1만원~2만원']);
});
