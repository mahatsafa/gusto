import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { ukuranSah, fotoSah, sisiQr, klemQr, posisiBawahan, potongCover } from '../src/lib/wallpaper.js';

test('ukuranSah', () => {
  assert.equal(ukuranSah(320, 8000), true);
  assert.equal(ukuranSah(319, 8001), false);
  assert.equal(ukuranSah(1000.5, 1000.5), false);
});

test('fotoSah', () => {
  assert.equal(fotoSah(15 * 1024 * 1024, 'image/jpeg'), true);
  assert.equal(fotoSah(15 * 1024 * 1024 + 1, 'image/jpeg'), false);
  assert.equal(fotoSah(15 * 1024 * 1024, 'image/gif'), false);
  assert.equal(fotoSah(0, 'image/jpeg'), false);
});

test('sisiQr', () => {
  assert.equal(sisiQr(10), 10);
  assert.equal(sisiQr(60), 60);
  assert.equal(sisiQr(NaN), 30);
});

test('klemQr', () => {
  assert.equal(klemQr(-1), 0);
  assert.equal(klemQr(101), 100);
  assert.equal(klemQr(NaN), 50);
});

test('posisiBawahan', () => {
  assert.deepEqual(posisiBawahan('kanan bawah'), { x: 0.75, y: 0.75 });
  assert.notDeepEqual(posisiBawahan('tengah'), { x: 0.5, y: 0.5 });
});

test('potongCover', () => {
  assert.deepEqual(potongCover(1080, 1920, 1080, 1920), { x: 0, y: 0, width: 1080, height: 1920 });
  assert.deepEqual(potongCover(1920, 1080, 1080, 1920), { x: 0, y: 0, width: 1080, height: 1080 });
});