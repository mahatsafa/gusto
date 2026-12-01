// Pasang class tema dari cookie "theme" sebelum paint, supaya halaman statis tidak berkedip.
// Tanpa pilihan tersimpan tidak ada class dan CSS mengikuti pengaturan sistem (globals.css).
const SCRIPT = `(function(){try{var m=document.cookie.match(/(?:^|; )theme=(light|dark)(?:;|$)/);if(m)document.documentElement.classList.add(m[1])}catch(e){}})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
