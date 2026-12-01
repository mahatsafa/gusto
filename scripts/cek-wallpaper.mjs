import assert from "node:assert/strict";
import { test } from "node:test";
import { PRESET, ukuranSah, fotoSah, sisiQr, klemQr, posisiBawaan, potongCover } from "../src/lib/wallpaper.ts";

test("ukuranSah", () => {
  assert.equal(ukuranSah(320, 8000), true);
  assert.equal(ukuranSah(319, 1000), false);
  assert.equal(ukuranSah(1000, 8001), false);
  assert.equal(ukuranSah(1000.5, 1000), false);
});

test("fotoSah", () => {
  assert.equal(fotoSah("image/jpeg", 15728640), true);
  assert.equal(fotoSah("image/jpeg", 15728641), false);
  assert.equal(fotoSah("image/gif", 100), false);
  assert.equal(fotoSah("image/png", 0), false);
});

test("sisiQr", () => {
  assert.equal(sisiQr(1920, 1080, 5), 108);
  assert.equal(sisiQr(1920, 1080, 90), 648);
  assert.equal(sisiQr(1920, 1080, NaN), 238);
});

test("klemQr", () => {
  assert.deepEqual(klemQr(-5, -5, 200, 1920, 1080), {x: 0, y: 0});
  assert.deepEqual(klemQr(5000, 5000, 200, 1920, 1080), {x: 1720, y: 880});
  assert.deepEqual(klemQr(NaN, NaN, 200, 1920, 1080), {x: 0, y: 0});
});

test("posisiBawaan", () => {
  assert.deepEqual(posisiBawaan(238, 1920, 1080), {x: 1628, y: 788});
  assert.deepEqual(posisiBawaan(238, 1080, 2400), {x: 788, y: 2108});
  for (const p of [PRESET[0], PRESET[2]]) {
    const sisi = sisiQr(p.lebar, p.tinggi, 22);
    const pos = posisiBawaan(sisi, p.lebar, p.tinggi);
    assert.ok(pos.x + sisi/2 > p.lebar/2);
    assert.ok(pos.y + sisi/2 > p.tinggi/2);
  }
});

test("potongCover", () => {
  assert.deepEqual(potongCover(4000, 1000, 1080, 2400), {sx: 1775, sy: 0, sw: 450, sh: 1000});
  assert.deepEqual(potongCover(1000, 4000, 1920, 1080), {sx: 0, sy: 1718.75, sw: 1000, sh: 562.5});
});