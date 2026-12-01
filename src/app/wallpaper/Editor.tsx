"use client";

import { useState, useRef, useEffect, ChangeEvent, PointerEvent } from "react";
import {
  MAKS_SISI,
  PRESET,
  fotoSah,
  ukuranSah,
  potongCover,
  sisiQr,
  posisiBawaan,
  klemQr,
} from "@/lib/wallpaper";

export default function Editor() {

  const [fotoImg, setFotoImg] = useState<HTMLImageElement | null>(null);
  const [qrImg, setQrImg] = useState<HTMLImageElement | null>(null);
  const [msg, setMsg] = useState<string>("");

  // Size selection
  const [presetIdx, setPresetIdx] = useState<number>(-1);
  const [customWidth, setCustomWidth] = useState<string>("");
  const [customHeight, setCustomHeight] = useState<string>("");
  const [canvasSize, setCanvasSize] = useState<{w: number; h: number}>({w: 0, h: 0});

  // QR size & position
  const [qrPercent, setQrPercent] = useState<number>(22);
  const [qrPos, setQrPos] = useState<{x: number; y: number}>({x: 0, y: 0});
  const draggingRef = useRef<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // ---------- Handlers ----------
  const muatGambar = (file: File, simpan: (img: HTMLImageElement | null) => void, nama: string) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      if (img.naturalWidth > MAKS_SISI || img.naturalHeight > MAKS_SISI) {
        setMsg(`${nama} ditolak: sisi lebih dari ${MAKS_SISI} px.`);
        return;
      }
      simpan(img);
      setMsg("");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setMsg(`${nama} tidak bisa dibaca.`);
    };
    img.src = url;
  };

  const handleFotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFotoImg(null);
    if (!file) return;
    if (!fotoSah(file.type, file.size)) {
      setMsg("Foto ditolak: harus JPG, PNG, atau WebP, maksimal 15 MB.");
      return;
    }
    muatGambar(file, setFotoImg, "Foto");
  };

  const handleQrChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setQrImg(null);
    if (!file) return;
    const allowed = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
    if (!allowed.includes(file.type) || file.size > 1024 * 1024) {
      setMsg("QR ditolak: harus PNG, JPG, WebP, atau SVG, maksimal 1 MB.");
      return;
    }
    muatGambar(file, setQrImg, "QR");
  };

  const applySize = () => {
    let w: number, h: number;
    if (presetIdx >= 0) {
      const p = PRESET[presetIdx];
      w = p.lebar;
      h = p.tinggi;
    } else {
      const wNum = parseInt(customWidth, 10);
      const hNum = parseInt(customHeight, 10);
      if (!ukuranSah(wNum, hNum)) {
        setCanvasSize({w: 0, h: 0});
        setMsg("Ukuran tidak sah.");
        return;
      }
      w = wNum;
      h = hNum;
    }
    setCanvasSize({w, h});
    // reset QR position to default for new size
    const qrSide = sisiQr(w, h, qrPercent);
    setQrPos(posisiBawaan(qrSide, w, h));
    setMsg("");
  };

  // ---------- Drag handling ----------
  const geserKe = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = (e.clientX - rect.left) * (canvasSize.w / rect.width);
    const y = (e.clientY - rect.top) * (canvasSize.h / rect.height);
    const sisi = sisiQr(canvasSize.w, canvasSize.h, qrPercent);
    setQrPos(klemQr(x - sisi / 2, y - sisi / 2, sisi, canvasSize.w, canvasSize.h));
  };

  const startDrag = (e: PointerEvent<HTMLCanvasElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.preventDefault();
  };

  const moveDrag = (e: PointerEvent<HTMLCanvasElement>) => {
    if (draggingRef.current) geserKe(e);
  };

  const endDrag = () => {
    draggingRef.current = false;
  };

  // ---------- Drawing ----------
  useEffect(() => {
    if (!canvasRef.current || !fotoImg || !qrImg || canvasSize.w === 0) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
    const { w, h } = canvasSize;
    canvasRef.current.width = w;
    canvasRef.current.height = h;
    // Draw background (optional)
    ctx.clearRect(0, 0, w, h);
    // Photo cover
    const cover = potongCover(fotoImg.width, fotoImg.height, w, h);
    ctx.drawImage(
      fotoImg,
      cover.sx,
      cover.sy,
      cover.sw,
      cover.sh,
      0,
      0,
      w,
      h,
    );
    const qrSide = sisiQr(w, h, qrPercent);
    const pos = klemQr(qrPos.x, qrPos.y, qrSide, w, h);
    const tepi = Math.round(qrSide * 0.06);
    ctx.fillStyle = "white";
    ctx.fillRect(pos.x, pos.y, qrSide, qrSide);
    ctx.drawImage(qrImg, pos.x + tepi, pos.y + tepi, qrSide - 2 * tepi, qrSide - 2 * tepi);
  }, [fotoImg, qrImg, canvasSize, qrPos, qrPercent]);

  // ---------- Download ----------
  const downloadPng = () => {
    if (!canvasRef.current) return;
    canvasRef.current.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "wallpaper.png";
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  const siap = fotoImg !== null && qrImg !== null && canvasSize.w > 0;

  // ---------- Render ----------
  return (
    <div className="max-w-3xl mx-auto p-4 bg-surface">
      <h2 className="text-2xl font-semibold mb-4 text-fg">Editor Wallpaper</h2>
      {msg && <p className="text-red-500 mb-2">{msg}</p>}
      <div className="mb-4">
        <label className="block text-fg mb-1" htmlFor="foto">Foto</label>
        <input
          id="foto"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleFotoChange}
          className="border border-line p-1 bg-surface-2 text-fg"
        />
      </div>
      <div className="mb-4">
        <label className="block text-fg mb-1" htmlFor="qr">QR Code</label>
        <input
          id="qr"
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          onChange={handleQrChange}
          className="border border-line p-1 bg-surface-2 text-fg"
        />
      </div>
      <div className="mb-4">
        <label className="block text-fg mb-1" htmlFor="preset">Preset</label>
        <select
          id="preset"
          value={presetIdx}
          onChange={(e) => setPresetIdx(parseInt(e.target.value, 10))}
          className="border border-line p-1 bg-surface-2 text-fg"
        >
          <option value={-1}>-- Pilih Preset --</option>
          {PRESET.map((p, i) => (
            <option key={i} value={i}>{p.nama} ({p.lebar}×{p.tinggi})</option>
          ))}
        </select>
      </div>
      {presetIdx === -1 && (
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div>
            <label className="block text-fg mb-1" htmlFor="width">Lebar</label>
            <input
              id="width"
              type="number"
              value={customWidth}
              onChange={(e) => setCustomWidth(e.target.value)}
              className="border border-line p-1 bg-surface-2 text-fg w-full"
            />
          </div>
          <div>
            <label className="block text-fg mb-1" htmlFor="height">Tinggi</label>
            <input
              id="height"
              type="number"
              value={customHeight}
              onChange={(e) => setCustomHeight(e.target.value)}
              className="border border-line p-1 bg-surface-2 text-fg w-full"
            />
          </div>
        </div>
      )}
      <button
        onClick={applySize}
        className="bg-surface-2 text-fg border border-line px-4 py-2 mb-4"
      >
        Terapkan Ukuran
      </button>
      <div className="mb-4">
        <label className="block text-fg mb-1" htmlFor="qrSize">Ukuran QR (%)</label>
        <input
          id="qrSize"
          type="range"
          min={10}
          max={60}
          value={qrPercent}
          onChange={(e) => setQrPercent(parseInt(e.target.value, 10))}
          className="w-full"
        />
        <span className="text-fg">{qrPercent}%</span>
      </div>
      <div className="mb-4">
        <canvas
          ref={canvasRef}
          className={siap ? "" : "hidden"}
          aria-label="Pratinjau wallpaper"
          style={{ width: "100%", touchAction: "none" }}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        />
      </div>
      <button
        onClick={downloadPng}
        disabled={!siap}
        className="bg-surface-2 text-fg border border-line px-4 py-2 disabled:opacity-50"
      >
        Unduh PNG
      </button>
    </div>
  );
}
