import test from "node:test";
import assert from "node:assert";
import { uraiProyek } from "../src/lib/proyek.ts";

const sah = {
  versi: 1,
  proyek: [
    {
      slug: "proyek-1",
      title: "Judul 1",
      summary: { id: "Sum 1", en: "Sum 1 en" },
      tags: ["tag1"],
      gusto: {
        jenis: "tautan",
        url: "https://example.com",
        catatan: { id: "Cat 1", en: "Cat 1 en" },
      },
    },
    {
      slug: "proyek-2",
      title: "Judul 2",
      summary: { id: "Sum 2", en: "Sum 2 en" },
      tags: ["tag2"],
      gusto: {
        jenis: "unduhan",
        url: "https://example.com/file",
        catatan: { id: "Cat 2", en: "Cat 2 en" },
      },
    },
  ],
};

test("uraiProyek", () => {
  assert.deepStrictEqual(uraiProyek(JSON.stringify(sah))?.length, 2);
  assert.strictEqual(uraiProyek(JSON.stringify({ versi: 2 })), null);
  assert.strictEqual(uraiProyek("bukan json"), null);

  const banyak = {
    versi: 1,
    proyek: Array.from({ length: 51 }, (_, i) => ({
      slug: `p-${i}`,
      title: "Title",
      summary: { id: "S", en: "S" },
      tags: [],
      gusto: {
        jenis: "tautan",
        url: "https://x.com",
        catatan: { id: "C", en: "C" },
      },
    })),
  };
  assert.strictEqual(uraiProyek(JSON.stringify(banyak)), null);

  const batas = {
    versi: 1,
    proyek: Array.from({ length: 50 }, (_, i) => ({
      slug: `p-${i}`,
      title: "Title",
      summary: { id: "S", en: "S" },
      tags: [],
      gusto: {
        jenis: "tautan",
        url: "https://x.com",
        catatan: { id: "C", en: "C" },
      },
    })),
  };
  assert.strictEqual(uraiProyek(JSON.stringify(batas))?.length, 50);

  const kotor = {
    versi: 1,
    proyek: [
      {
        slug: "../x",
        title: "Bad Slug",
        summary: { id: "S", en: "S" },
        tags: [],
        gusto: {
          jenis: "tautan",
          url: "https://x.com",
          catatan: { id: "C", en: "C" },
        },
      },
      {
        slug: "p1",
        title: "P1",
        summary: { id: "S", en: "S" },
        tags: [],
        gusto: {
          jenis: "tautan",
          url: "http://bad-proto.com",
          catatan: { id: "C", en: "C" },
        },
      },
      {
        slug: "p2",
        title: "P2",
        summary: { id: "S", en: "S" },
        tags: [],
        gusto: {
          jenis: "aneh",
          url: "https://ok.com",
          catatan: { id: "C", en: "C" },
        },
      },
      ...sah.proyek,
    ],
  };
  assert.strictEqual(uraiProyek(JSON.stringify(kotor))?.length, 2);
  const liar = {
    versi: 1,
    proyek: [{
      ...sah.proyek[0],
      liar: "bidang-liar",
      summary: { ...sah.proyek[0].summary, liar: "liar" },
      repo: "http://x"
    }, {
      ...sah.proyek[0],
      slug: "duplikat"
    }, {
      ...sah.proyek[0],
      slug: "duplikat"
    }]
  };
  const hasilLiar = uraiProyek(JSON.stringify(liar));
  assert.strictEqual(hasilLiar?.length, 2);
  assert.strictEqual(hasilLiar[0].repo, "");

  const berat = {
    versi: 1,
    proyek: [{
      slug: "berat",
      title: "Title",
      summary: { id: "S".repeat(65536), en: "S" },
      tags: [],
      gusto: { jenis: "tautan", url: "https://x.com", catatan: { id: "C", en: "C" } }
    }]
  };
  assert.strictEqual(uraiProyek(JSON.stringify(berat)), null);
});
