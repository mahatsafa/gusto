#!/usr/bin/env node
import fs from 'fs/promises';

const files = [
  'src/app/globals.css',
  'src/app/fonts.ts',
  'src/components/ThemeScript.tsx',
];

const PORTFOLIO_DIR = process.env.PORTFOLIO_DIR || '/mnt/d/Aaa/code/localhost/portfolio';

let gagal = false;

for (const rel of files) {
  const targetFile = rel;
  const refFile = `${PORTFOLIO_DIR}/${rel}`;
  let t, r;
  try {
    t = await fs.readFile(targetFile, 'utf8');
  } catch (e) {
    console.error(`gagal: ${targetFile}`);
    gagal = true;
    continue;
  }
  try {
    r = await fs.readFile(refFile, 'utf8');
  } catch (e) {
    console.error(`gagal: ${rel} (portfolio)`);
    gagal = true;
    continue;
  }
  if (t !== r) {
    console.error(`berbeda: ${rel}`);
    gagal = true;
  }
}
if (gagal) process.exit(1);