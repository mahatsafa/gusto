import { Editor } from "./Editor";

export const metadata = {
  title: "Pembuat Wallpaper QR",
  description: "Buat wallpaper ponsel dengan kode QR yang kamu pilih. Foto diproses langsung di perangkatmu, tanpa diunggah atau disimpan ke server manapun.",
  alternates: { canonical: "/wallpaper" },
};

export default function Page() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-2">Pembuat Wallpaper QR</h1>
      <p className="mb-4">Foto diproses di perangkatmu dan tidak diunggah.</p>
      <Editor />
    </>
  );
}
