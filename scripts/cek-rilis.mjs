import { uraiRilis } from "../src/lib/rilis.ts";
import { test } from "node:test";
import assert from "node:assert";

const rilisSah = {
  tag_name: "v1.0.0",
  draft: false,
  prerelease: false,
  assets: [
    {
      name: "bmahOS-v1.0.0.iso",
      browser_download_url: "https://github.com/mahatsafa/bmahOS/releases/download/v1.0.0/bmahOS-v1.0.0.iso",
      size: 1024,
      digest: "sha256:1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    },
  ],
};

const rilisDraft = {
  tag_name: "v1.0.1",
  draft: true,
  prerelease: false,
  assets: [
    {
      name: "bmahOS-v1.0.1.iso",
      browser_download_url: "https://github.com/mahatsafa/bmahOS/releases/download/v1.0.1/bmahOS-v1.0.1.iso",
      size: 1024,
      digest: "sha256:1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    },
  ],
};

const rilisAsetSalah = {
  tag_name: "v1.0.2",
  draft: false,
  prerelease: false,
  assets: [
    {
      name: "bmahOS-v1.0.2.zip",
      browser_download_url: "https://github.com/mahatsafa/bmahOS/releases/download/v1.0.2/bmahOS-v1.0.2.zip",
      size: 1024,
      digest: "sha256:1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    },
    {
      name: "bmahOS-v1.0.2.iso",
      browser_download_url: "https://github.com/mahatsafa/bmahOS/releases/download/v1.0.2/bmahOS-v1.0.2.iso",
      size: 1024,
      digest: "sha256:1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    },
  ],
};

const rilisUrlSalah = {
  tag_name: "v1.0.3",
  draft: false,
  prerelease: false,
  assets: [
    {
      name: "bmahOS-v1.0.3.iso",
      browser_download_url: "https://contoh.invalid/x.iso",
      size: 1024,
      digest: "sha256:1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    },
  ],
};

const rilisDigestSalah = {
  tag_name: "v1.0.4",
  draft: false,
  prerelease: false,
  assets: [
    {
      name: "bmahOS-v1.0.4.iso",
      browser_download_url: "https://github.com/mahatsafa/bmahOS/releases/download/v1.0.4/bmahOS-v1.0.4.iso",
      size: 1024,
      digest: "sha256:1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcde",
    },
  ],
};

const rilisSizeSalah = {
  tag_name: "v1.0.5",
  draft: false,
  prerelease: false,
  assets: [
    {
      name: "bmahOS-v1.0.5.iso",
      browser_download_url: "https://github.com/mahatsafa/bmahOS/releases/download/v1.0.5/bmahOS-v1.0.5.iso",
      size: 0,
      digest: "sha256:1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    },
  ],
};

const rilisTeksSalah = "ini bukan JSON";

const rilisTeksBesar = "a".repeat(524289);

const rilisArrayKosong = [];

const rilisBukanArray = {};

test("uraiRilis", () => {
  const urai = (...daftar) => uraiRilis(JSON.stringify(daftar));
  const aset = rilisSah.assets[0];

  assert.strictEqual(urai(rilisSah)?.tag, "v1.0.0");
  assert.strictEqual(urai(rilisSah)?.sha256, aset.digest.slice(7));
  assert.strictEqual(urai(rilisDraft, rilisSah)?.tag, "v1.0.0");
  assert.strictEqual(urai(rilisAsetSalah)?.nama, "bmahOS-v1.0.2.iso");

  const tanpaDigest = { ...rilisSah, assets: [{ ...aset, digest: undefined }] };
  for (const rusak of [rilisDraft, rilisUrlSalah, rilisDigestSalah, rilisSizeSalah, tanpaDigest,
    { ...rilisSah, tag_name: "" }, { ...rilisSah, tag_name: undefined }]) {
    assert.strictEqual(urai(rusak), null);
  }

  assert.strictEqual(uraiRilis(rilisTeksSalah), null);
  assert.strictEqual(uraiRilis(rilisTeksBesar), null);
  assert.strictEqual(uraiRilis(JSON.stringify(rilisArrayKosong)), null);
  assert.strictEqual(uraiRilis(JSON.stringify(rilisBukanArray)), null);
});
