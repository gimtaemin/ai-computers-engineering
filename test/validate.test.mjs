import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validatePlaces } from '../src/validate.mjs';

const valid = () => ({
  name: '멍멍 카페', cuisine: '카페', neighborhood: '배곧동', priceRange: '1만원 이하',
  dogPolicy: '실내 가능', dogSizeLimit: '제한 없음', note: '넓어서 좋아요',
  mapUrl: 'https://map.naver.com/p/search/test',
});

test('실제 데이터 파일은 검증을 통과한다', () => {
  const data = JSON.parse(readFileSync(new URL('../data/places.json', import.meta.url)));
  assert.deepEqual(validatePlaces(data), []);
  assert.ok(data.length >= 3 && data.length <= 4);
});

test('올바른 가게는 오류가 없다', () => {
  assert.deepEqual(validatePlaces([valid()]), []);
});

test('사진은 없어도 된다', () => {
  assert.deepEqual(validatePlaces([{ ...valid(), photo: 'img/a.jpg' }]), []);
});

test('필수 항목 누락을 잡아낸다', () => {
  for (const key of Object.keys(valid())) {
    const p = valid(); delete p[key];
    const errors = validatePlaces([p]);
    assert.equal(errors.length, 1, key);
    assert.match(errors[0], new RegExp(key));
  }
});

test('빈 문자열은 누락으로 본다', () => {
  assert.equal(validatePlaces([{ ...valid(), note: '  ' }]).length, 1);
});

test('허용되지 않은 반려견 동반 조건을 잡아낸다', () => {
  assert.equal(validatePlaces([{ ...valid(), dogPolicy: '실내가능' }]).length, 1);
});

test('허용되지 않은 허용 견종 크기를 잡아낸다', () => {
  assert.equal(validatePlaces([{ ...valid(), dogSizeLimit: '대형만' }]).length, 1);
});

test('지도 링크는 http(s) 주소여야 한다', () => {
  assert.equal(validatePlaces([{ ...valid(), mapUrl: 'javascript:alert(1)' }]).length, 1);
});

test('목록이 배열이 아니거나 비어 있으면 오류', () => {
  assert.ok(validatePlaces({}).length > 0);
  assert.ok(validatePlaces([]).length > 0);
});

test('photo 는 선택 항목이며 있으면 비어 있지 않은 http(s) 또는 상대 경로 문자열이어야 한다', () => {
  for (const photo of ['https://example.com/a.jpg', 'images/a.jpg', './a.jpg']) {
    assert.deepEqual(validatePlaces([{ ...valid(), photo }]), [], photo);
  }
  for (const photo of ['', '   ', 42, null, 'javascript:alert(1)']) {
    const errors = validatePlaces([{ ...valid(), photo }]);
    assert.equal(errors.length, 1, String(photo));
    assert.match(errors[0], /photo/);
  }
});
