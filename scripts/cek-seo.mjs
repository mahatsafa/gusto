#!/usr/bin/env node
import { readFile } from 'fs/promises';

const BASIS = "https://mahatsafa.vercel.app";
const PORTFOLIO_URL = "https://gustomahatsafa.vercel.app";

const URL = process.argv[2] || 'http://localhost:3000';
const fetchTimeout = 8000;
const maxBytes = 1024*1024;

// Unified fetch, limit 1 MB, covered by timeout
async function get(url, {text, headers}={}) {
  const abort = new AbortController();
  const tm = setTimeout(()=>abort.abort(), fetchTimeout);
  let res;
  try {
    res = await fetch(url, {signal: abort.signal});
  } catch (e) {
    clearTimeout(tm); throw e;
  }
  clearTimeout(tm);
  let total = 0;
  const reader = res.body?.getReader?.();
  if (reader) {
    let chunks = [];
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      total += value.length;
      if (total > maxBytes) throw new Error('res > 1MB');
      chunks.push(value);
    }
    let buf = Buffer.concat(chunks);
    if (text) return buf.toString('utf8');
    if (headers) return res.headers;
    return res;
  } else {
    // fallback, no .body
    let buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > maxBytes) throw new Error('res > 1MB');
    if (text) return buf.toString('utf8');
    if (headers) return res.headers;
    return res;
  }
}

async function berandaTidakTersedia() { const html = await get(`${URL}/`, {text: true}); return !html.includes("sedang tidak tersedia"); }

async function berandaMain() { const html = await get(`${URL}/`, {text: true}); return (html.match(/<main/g) || []).length === 1; }
async function berandaH1() { const html = await get(`${URL}/`, {text: true}); return /<h1[^>]*>Bima Gusto Mahatsafa<\/h1>/i.test(html); }

const tests = [ mainPageStatus, titleTest, descTest, canonicalTest, noNoindex, jsonldTest, robotsHasSitemap,
sitemapHasSiteurl, llmsTxt, cspHeader, berandaMain, berandaH1, berandaTidakTersedia, bmahosStatus, bmahosCanonical,
bmahosStatusJujur ];

let lulusAll = true;

(async()=>{
  for (const t of tests) {
    try {
      let ok = await t();
      if (ok === true) {
        console.log(`${t.name}: lulus`);
      } else {
        lulusAll = false;
        console.log(`${t.name}: gagal` + (typeof ok==='string'?` (${ok})`:''));
      }
    } catch (e) {
      lulusAll = false;
      console.log(`${t.name}: gagal (error)`);
    }
  }
  if (!lulusAll) process.exit(1);
})();

async function bmahosStatus() { const res = await fetch(`${URL}/bmahos`); return res.status === 200; }
async function bmahosCanonical() { const html = await get(`${URL}/bmahos`, {text: true}); return /<link +rel="canonical" +href="https:\/\/mahatsafa.vercel.app\/bmahos"/i.test(html); }
async function bmahosStatusJujur() { const html = await get(`${URL}/bmahos`, {text: true}); return html.includes("belum diuji di perangkat keras asli"); }

// --- TESTS ---
async function mainPageStatus() {
  let res = await fetch(`${URL}/`, {method: 'GET'});
  return res.status === 200;
}

async function titleTest() {
  const html = await get(`${URL}/`, {text: true});
  // Judul cukup mengandung "Bima Gusto Mahatsafa"
  return /<title>[^<]*Bima Gusto Mahatsafa/i.test(html);
}

async function descTest() {
  const html = await get(`${URL}/`, {text: true});
  return /<meta +name="description" +content="Proyek-proyek Bima Gusto Mahatsafa/i.test(html);
}

async function canonicalTest() {
  const html = await get(`${URL}/`, {text: true});
  return /<link +rel="canonical" +href="https:\/\/mahatsafa.vercel.app"/i.test(html);
}

async function noNoindex() {
  const html = await get(`${URL}/`, {text: true});
  return !/noindex/i.test(html);
}

// Uji JSON-LD: parse langsung, tidak boleh ada "<"
async function jsonldTest() {
  const html = await get(`${URL}/`, {text: true});
  const m = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]+?)<\/script>/i);
  if (!m) return 'no-script';
  let txt = m[1];
  if (txt.includes('<')) return 'mengandung <';
  let j;
  try {
    j = JSON.parse(txt);
  } catch {
    return 'cannot-parse';
  }
  if (!j['@graph']) return 'no-@graph';
  if (!j['@graph'].some(n=>n['@type']==='Person' && n.name && /Bima/i.test(n.name))) return 'no-person';
  return true;
}

async function robotsHasSitemap() {
  const txt = await get(`${URL}/robots.txt`, {text: true});
  return /sitemap/i.test(txt);
}

// Setiap <loc> harus diawali https://mahatsafa.vercel.app
async function sitemapHasSiteurl() {
  const xml = await get(`${URL}/sitemap.xml`, {text: true});
  return Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/gi)).every(m=>m[1].startsWith(BASIS));
}

async function llmsTxt() {
  const res = await fetch(`${URL}/llms.txt`);
  return res.status === 200;
}

// Uji CSP: harus ada frame-ancestors 'none' dan form-action 'self', tanpa 'unsafe-eval'
async function cspHeader() {
  const res = await fetch(`${URL}/`, {method:'HEAD'});
  if (!res.headers.has('content-security-policy')) return false;
  let csp = res.headers.get('content-security-policy');
  return csp.includes("frame-ancestors 'none'")
    && csp.includes("form-action 'self'")
    && !csp.includes("'unsafe-eval'");
}
